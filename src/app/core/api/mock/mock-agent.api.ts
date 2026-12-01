import { Injectable, inject } from '@angular/core';
import { Observable, concatMap, defer, delay, from, of } from 'rxjs';
import {
  ActionKind,
  AgentContext,
  AgentStreamEvent,
  AgentToolStep,
  ChatAttachment,
  ChatCitation,
  ChatMessage,
  Conversation,
  Submission,
} from '../../models';
import { CURRENT_USER } from '../../mock-data/people.data';
import { uid } from '../../mock-data/time';
import { AgentApi } from '../api.contracts';
import { buildActionDraft } from './draft-builder';
import { MockDb, respond } from './mock-db';

interface Plan {
  steps: { tool: string; label: string }[];
  content: string;
  actionKind?: ActionKind;
  submission?: Submission;
  citations?: ChatCitation[];
}

const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const usdM = (n: number) => '$' + (n / 1_000_000).toFixed(1) + 'M';
const hoursLeft = (iso: string) => Math.round((+new Date(iso) - Date.now()) / 3600_000);

/**
 * Rule-based stand-in for the Sense agent. It mimics the real contract:
 * tool steps -> streamed tokens -> optional action (HITL draft) -> done.
 * Replace with HttpAgentApi (SSE) once the LLM backend is live.
 */
@Injectable()
export class MockAgentApi extends AgentApi {
  private db = inject(MockDb);
  private uploads = new Map<string, ChatAttachment>();

  upload(file: File): Observable<ChatAttachment> {
    return defer(() => {
      const att: ChatAttachment = { id: uid('att'), name: file.name, size: file.size, contentType: file.type || 'application/octet-stream' };
      this.uploads.set(att.id, att);
      return respond(att, 500 + Math.min(file.size / 20_000, 1500));
    });
  }

  conversations(): Observable<Conversation[]> {
    return defer(() =>
      respond([...this.db.conversations].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))),
    );
  }

  conversation(id: string): Observable<Conversation> {
    return defer(() => respond(this.db.conversations.find((c) => c.id === id)!, 150));
  }

  create(context: AgentContext, title = 'New conversation'): Observable<Conversation> {
    return defer(() => {
      const conv: Conversation = {
        id: uid('c'), title, updatedAt: new Date().toISOString(), channel: context.channel,
        submissionId: context.submissionId, messages: [],
      };
      this.db.conversations.unshift(conv);
      return respond(conv, 100);
    });
  }

  remove(id: string): Observable<void> {
    return defer(() => {
      this.db.conversations = this.db.conversations.filter((c) => c.id !== id);
      return respond(undefined as void, 100);
    });
  }

  send(conversationId: string, text: string, context: AgentContext): Observable<AgentStreamEvent> {
    return defer(() => {
      const conv = this.db.conversations.find((c) => c.id === conversationId);
      const now = new Date().toISOString();
      const attachments = (context.attachmentIds ?? []).map((id) => this.uploads.get(id)).filter((a): a is ChatAttachment => !!a);
      const plan = this.withExtras(this.plan(text, context), text, context, attachments);
      const assistantId = uid('m');
      const steps: AgentToolStep[] = plan.steps.map((s) => ({ id: uid('s'), ...s, status: 'running' }));

      // Persist the exchange (the real backend does this server-side)
      const action = plan.actionKind && plan.submission ? buildActionDraft(plan.actionKind, plan.submission, context.channel) : undefined;
      if (action) this.db.actions.unshift(action);
      if (conv) {
        conv.messages.push({
          id: uid('m'), role: 'user', content: text, at: now,
          attachments: attachments.length ? attachments : undefined, webSearch: context.webSearch || undefined,
        });
        const msg: ChatMessage = {
          id: assistantId, role: 'assistant', content: plan.content, at: now,
          steps: steps.map((s) => ({ ...s, status: 'done' })), actionIds: action ? [action.id] : undefined,
          citations: plan.citations,
        };
        conv.messages.push(msg);
        conv.updatedAt = now;
        if (conv.title === 'New conversation') conv.title = text.length > 48 ? text.slice(0, 45) + '…' : text;
      }

      const events: { e: AgentStreamEvent; wait: number }[] = [];
      for (const st of steps) {
        events.push({ e: { type: 'step', step: { ...st, status: 'running' } }, wait: 150 });
        events.push({ e: { type: 'step', step: { ...st, status: 'done' } }, wait: 450 + Math.random() * 400 });
      }
      const tokens = plan.content.match(/\S+\s*|\n+/g) ?? [plan.content];
      for (let i = 0; i < tokens.length; i += 3) {
        events.push({ e: { type: 'token', text: tokens.slice(i, i + 3).join('') }, wait: 28 });
      }
      plan.citations?.forEach((c) => events.push({ e: { type: 'citation', citation: c }, wait: 0 }));
      if (action) events.push({ e: { type: 'action', action: structuredClone(action) }, wait: 250 });
      events.push({ e: { type: 'done', messageId: assistantId }, wait: 50 });

      return from(events).pipe(concatMap(({ e, wait }) => of(e).pipe(delay(wait))));
    });
  }

  /* ---------------------------------------------------------------- intents */

  private plan(raw: string, ctx: AgentContext): Plan {
    const text = raw.toLowerCase();
    const sub = this.db.findSubmissionByText(raw) ?? (ctx.submissionId ? this.db.submissions.find((s) => s.id === ctx.submissionId) : undefined);
    const cite = (s: Submission) => ({ label: s.reference, submissionId: s.id });
    const has = (...w: string[]) => w.some((x) => text.includes(x));

    if (has('decline')) {
      if (!sub) return this.needSubmission('draft a decline letter');
      return {
        submission: sub, actionKind: 'decline_letter', citations: [cite(sub)],
        steps: [
          { tool: 'get_submission', label: `Read ${sub.reference}` },
          { tool: 'check_appetite', label: 'Checked underwriting guidelines' },
          { tool: 'draft_decline_letter', label: 'Drafted decline letter' },
        ],
        content:
          `I drafted a decline letter for **${sub.insuredName}**.\n\n` +
          (sub.appetite.fit === 'out'
            ? `It is **out of appetite**:\n${sub.appetite.rules.filter((r) => r.result === 'fail').map((r) => `- ${r.rule}: ${r.detail}`).join('\n')}`
            : `Note: this risk is **${sub.appetite.fit === 'in' ? 'in appetite' : 'borderline'}** (score ${sub.appetite.score}). Make sure the decline is intentional.`) +
          `\n\nThe letter replies in the broker's original Outlook thread and keeps the relationship positive. **Nothing is sent until you approve it.**`,
      };
    }

    if (has('referral', 'refer ')) {
      if (!sub) return this.needSubmission('write a referral note');
      return {
        submission: sub, actionKind: 'referral_note', citations: [cite(sub)],
        steps: [
          { tool: 'get_submission', label: `Read ${sub.reference}` },
          { tool: 'check_authority', label: `Checked authority (${usdM(CURRENT_USER.authorityLimit)})` },
          { tool: 'draft_referral', label: 'Drafted referral note for UW Manager' },
        ],
        content:
          `The referral note for **${sub.insuredName}** is ready.\n\n` +
          `- **Exposure:** ${usdM(sub.tiv)} ${sub.tiv > CURRENT_USER.authorityLimit ? '(**exceeds** your authority)' : '(within your authority)'}\n` +
          `- **Triage:** ${sub.triage.score} (${sub.triage.band}) · **Appetite:** ${sub.appetite.fit}\n- **Key concern:** ${sub.riskSummary.concerns[0] ?? '—'}\n\n` +
          `On approval I'll post it to Daniel Kim in Teams and set the status to *Referred*.`,
      };
    }

    if (has('quote', 'price', 'pricing')) {
      if (!sub) return this.needSubmission('prepare a quote');
      const premium = sub.indicatedPremium ?? Math.round(sub.targetPremium * 1.05);
      return {
        submission: sub, actionKind: 'quote', citations: [cite(sub), { label: 'Rating engine', doc: 'Rater API v3' }],
        steps: [
          { tool: 'get_submission', label: `Read ${sub.reference}` },
          { tool: 'run_rater', label: 'Priced in rating engine' },
          { tool: 'check_guidelines', label: 'Applied deductible & sub-limit guidelines' },
          { tool: 'draft_quote', label: 'Generated quote letter' },
        ],
        content:
          `I prepared a quote for **${sub.insuredName}**:\n\n| | |\n|---|---|\n| Indicated premium | **${usd(premium)}** |\n| Broker target | ${usd(sub.targetPremium)} |\n| Difference | ${(((premium - sub.targetPremium) / sub.targetPremium) * 100).toFixed(1)}% |\n| Limit | ${sub.requestedLimit} |\n\n` +
          (sub.missingInfo.filter((m) => !m.resolved).length
            ? `I added ${sub.missingInfo.filter((m) => !m.resolved).length} missing item(s) as **pre-bind subjectivities** rather than holding the quote.\n\n`
            : '') +
          `Review the draft below. Approving creates the quote and emails ${sub.broker.name}.`,
      };
    }

    if (has('missing', 'request info', 'information', 'outstanding')) {
      if (!sub) return this.needSubmission('check missing information');
      const open = sub.missingInfo.filter((m) => !m.resolved);
      return {
        submission: sub, actionKind: open.length ? 'info_request' : undefined, citations: [cite(sub)],
        steps: [{ tool: 'get_submission', label: `Read ${sub.reference}` }, { tool: 'completeness_check', label: 'Ran completeness check' }],
        content: open.length
          ? `**${sub.insuredName}** has ${open.length} open item(s):\n\n${open.map((m) => `- **${m.field}** (${m.importance}): ${m.reason}`).join('\n')}\n\nI drafted an info request to ${sub.broker.name}. Approve it to send.`
          : `Good news: **${sub.insuredName}** has no outstanding information. Extraction confidence is ${Math.round(sub.extraction.overallConfidence * 100)}%.`,
      };
    }

    if (has('follow up', 'follow-up', 'nudge broker', 'chase')) {
      if (!sub) return this.needSubmission('draft a broker follow-up');
      return {
        submission: sub, actionKind: 'broker_email', citations: [cite(sub)],
        steps: [{ tool: 'get_email_thread', label: 'Read Outlook thread' }, { tool: 'draft_email', label: 'Drafted follow-up email' }],
        content: `I drafted a follow-up to **${sub.broker.name}** (${sub.broker.agency}) on ${sub.insuredName}. It replies in the existing thread.`,
      };
    }

    if (has('appetite', 'eligible', 'guideline')) {
      if (!sub) return this.needSubmission('check appetite');
      return {
        submission: sub, citations: [cite(sub)],
        steps: [{ tool: 'check_appetite', label: 'Evaluated appetite rules' }],
        content:
          `**${sub.insuredName}**: ${sub.appetite.summary}\n\n| Rule | Result | Detail |\n|---|---|---|\n` +
          sub.appetite.rules.map((r) => `| ${r.rule} | ${r.result === 'pass' ? '✅ Pass' : r.result === 'warn' ? '⚠️ Warn' : '❌ Fail'} | ${r.detail} |`).join('\n'),
      };
    }

    if (has('triage', 'score', 'why')) {
      if (!sub) return this.needSubmission('explain the triage score');
      return {
        submission: sub, citations: [cite(sub)],
        steps: [{ tool: 'get_triage', label: 'Loaded triage model output' }],
        content:
          `**${sub.insuredName}** scored **${sub.triage.score}/100 (${sub.triage.band})**.\n\n` +
          sub.triage.factors.map((f) => `- ${f.impact > 0 ? '▲' : '▼'} **${f.label}** (${f.impact > 0 ? '+' : ''}${f.impact}): ${f.detail}`).join('\n') +
          `\n\n**Recommendation:** ${sub.triage.recommendation}`,
      };
    }

    if (has('sla', 'breach', 'overdue', 'at risk')) {
      const open = this.openSubs().sort((a, b) => +new Date(a.slaDueAt) - +new Date(b.slaDueAt)).slice(0, 5);
      return {
        citations: open.map(cite),
        steps: [{ tool: 'list_submissions', label: 'Listed open submissions' }, { tool: 'check_sla', label: 'Checked SLA timers' }],
        content:
          `Here are the submissions closest to their SLA:\n\n| Submission | Status | SLA |\n|---|---|---|\n` +
          open.map((s) => { const h = hoursLeft(s.slaDueAt); return `| ${s.insuredName} | ${s.status.replace('_', ' ')} | ${h < 0 ? `**breached ${-h}h ago**` : `${h}h left`} |`; }).join('\n') +
          `\n\nI can prepare the next action for any of these. For example: *"Prepare a quote for ${open[0]?.insuredName}"*.`,
      };
    }

    if (has('focus', 'today', 'briefing', 'morning', 'priorit')) {
      const open = this.openSubs().sort((a, b) => b.triage.score - a.triage.score);
      const pending = this.db.actions.filter((a) => a.status === 'pending').length;
      return {
        citations: open.slice(0, 3).map(cite),
        steps: [
          { tool: 'list_submissions', label: `Checked ${open.length} open submissions` },
          { tool: 'check_sla', label: 'Checked SLA timers' },
          { tool: 'list_actions', label: `Found ${pending} drafts awaiting approval` },
        ],
        content:
          `Here's your focus list, ${CURRENT_USER.name.split(' ')[0]}:\n\n` +
          open.slice(0, 4).map((s, i) => { const h = hoursLeft(s.slaDueAt); return `${i + 1}. **${s.insuredName}**: score ${s.triage.score}, ${s.appetite.fit === 'in' ? 'in appetite' : s.appetite.fit}, ${h < 0 ? '**SLA breached**' : `${h}h to SLA`}`; }).join('\n') +
          `\n\nYou also have **${pending} agent drafts** waiting in Approvals.`,
      };
    }

    if (has('coastal', 'portfolio', 'exposure', 'accumulation', 'how much', 'total')) {
      const open = this.openSubs();
      const byState = new Map<string, number>();
      open.forEach((s) => byState.set(s.state, (byState.get(s.state) ?? 0) + s.tiv));
      return {
        steps: [{ tool: 'portfolio_query', label: 'Aggregated open pipeline exposure' }],
        content:
          `Open pipeline exposure by state:\n\n| State | TIV / Exposure |\n|---|---|\n` +
          [...byState.entries()].sort((a, b) => b[1] - a[1]).map(([st, v]) => `| ${st} | ${usdM(v)} |`).join('\n') +
          `\n\nTotal: **${usdM(open.reduce((a, s) => a + s.tiv, 0))}** across ${open.length} submissions.`,
      };
    }

    if (sub) {
      return {
        submission: sub, citations: [cite(sub), ...sub.documents.slice(1, 3).map((d) => ({ label: d.name, doc: d.name, submissionId: sub.id }))],
        steps: [{ tool: 'get_submission', label: `Read ${sub.reference}` }, { tool: 'summarise', label: 'Summarised risk' }],
        content:
          `### ${sub.insuredName}\n${sub.riskSummary.narrative}\n\n**Strengths**\n${sub.riskSummary.strengths.map((x) => `- ${x}`).join('\n')}\n\n**Concerns**\n${sub.riskSummary.concerns.map((x) => `- ${x}`).join('\n')}\n\n` +
          `Triage **${sub.triage.score}** · Appetite **${sub.appetite.fit}** · Target ${usd(sub.targetPremium)}\n\nWant me to prepare a quote, referral note or decline letter?`,
      };
    }

    return {
      steps: [],
      content:
        `I can help you work your book. Try:\n\n- *"What should I focus on today?"*\n- *"Summarise Harborview Cold Storage"*\n- *"Prepare a quote for Northwind Pharma"*\n- *"Draft a decline letter for Bayou Petrochem"*\n- *"What's missing on Lakeshore Logistics?"*\n- *"Which submissions are at risk of breaching SLA?"*\n\nAnything I draft (quotes, referral notes, letters, emails) waits for your one-click approval before it is sent.`,
    };
  }

  /**
   * Layers attached files and web search on top of the intent plan:
   * extra tool steps up front, an extra paragraph, and web citations with a url.
   */
  private withExtras(plan: Plan, raw: string, ctx: AgentContext, files: ChatAttachment[]): Plan {
    if (!files.length && !ctx.webSearch) return plan;
    const sub = plan.submission
      ?? this.db.findSubmissionByText(raw)
      ?? (ctx.submissionId ? this.db.submissions.find((s) => s.id === ctx.submissionId) : undefined);
    const steps = [...plan.steps];
    const citations = [...(plan.citations ?? [])];
    const extra: string[] = [];
    const generic = plan.steps.length === 0; // no intent matched: answer about the files / web instead of the help text

    if (files.length) {
      steps.unshift(...files.map((f) => ({ tool: 'read_attachment', label: `Read ${f.name}` })));
      citations.push(...files.map((f) => ({ label: f.name, doc: f.name })));
      const list = files.map((f) => `**${f.name}**`).join(', ');
      extra.push(
        generic
          ? `I read ${list}${sub ? ` in the context of **${sub.insuredName}**` : ''}. I can:\n\n` +
            `- Extract the fields (ACORD, SOV, loss runs) and compare them with ${sub ? 'the submission' : 'an existing submission'}\n` +
            `- Check the risk against your appetite guidelines\n- Flag anything missing or inconsistent\n\nWhat would you like me to do with ${files.length > 1 ? 'them' : 'it'}?`
          : `I also reviewed ${list}.`,
      );
    }

    if (ctx.webSearch) {
      const query = sub ? `${sub.insuredName} ${sub.state}` : raw.slice(0, 80);
      steps.push({ tool: 'web_search', label: `Searched the web for "${query}"` });
      citations.push({ label: `Web results: ${query}`, url: `https://www.bing.com/search?q=${encodeURIComponent(query)}` });
      extra.push(
        sub
          ? `**From the web** (verify before relying on it):\n\n` +
            `- Public information about **${sub.insuredName}** is consistent with the stated industry (${sub.industry}).\n` +
            `- No recent news of major losses, litigation or regulatory action turned up in the search.\n` +
            `- Open the web results below to review the sources.`
          : `**From the web:** I searched for "${query}". Open the web results below to review the sources, and verify anything before relying on it.`,
      );
    }

    const content = (generic ? extra : [plan.content, ...extra]).join('\n\n');
    return { ...plan, steps, citations, content };
  }

  private needSubmission(what: string): Plan {
    const open = this.openSubs().slice(0, 4);
    return {
      steps: [],
      content: `Which submission should I ${what} for? For example:\n\n${open.map((s) => `- ${s.insuredName} (${s.reference})`).join('\n')}`,
    };
  }

  private openSubs(): Submission[] {
    return this.db.submissions.filter((s) => !['bound', 'declined'].includes(s.status));
  }
}
