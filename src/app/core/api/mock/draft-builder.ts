import { ActionKind, AgentAction, Channel, Submission } from '../../models';
import { CURRENT_USER, UNDERWRITERS } from '../../mock-data/people.data';
import { uid } from '../../mock-data/time';

const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const firstName = (n: string) => n.split(' ')[0];

/**
 * Mock "agent" draft generator. In production these drafts come from the
 * backend agent (LLM + rating engine + templates); the UI only renders AgentAction.
 */
export function buildActionDraft(kind: ActionKind, s: Submission, origin: Channel): AgentAction {
  const base = {
    id: uid('act'), kind, submissionId: s.id, submissionRef: s.reference, insuredName: s.insuredName,
    createdAt: new Date().toISOString(), createdBy: 'Sense Agent' as const, origin, status: 'pending' as const,
  };
  const premium = s.indicatedPremium ?? Math.round(s.targetPremium * 1.05);
  const openMissing = s.missingInfo.filter((m) => !m.resolved);
  const manager = UNDERWRITERS.find((u) => u.id === 'u_daniel')!;

  switch (kind) {
    case 'quote':
      return {
        ...base, title: `Quote – ${s.insuredName}`, confidence: 0.9,
        effect: `Creates a quote in the rating system and emails the quote letter to ${s.broker.name} (${s.broker.agency}).`,
        draft: {
          to: [s.broker.email], cc: [CURRENT_USER.email],
          subject: `Quote – ${s.insuredName} – ${s.lob}`,
          attachments: [`Quote_${s.insuredName.split(' ')[0]}_${s.reference.slice(-5)}.pdf`],
          fields: [
            { label: 'Premium', value: usd(premium) },
            { label: 'Target', value: usd(s.targetPremium) },
            { label: 'Limit', value: s.requestedLimit },
            ...(s.coverages[0] ? [{ label: 'Deductible', value: s.coverages[0].deductible }] : []),
            { label: 'Valid until', value: '30 days' },
          ],
          body:
            `Hi ${firstName(s.broker.name)},\n\nThank you for the opportunity to quote **${s.insuredName}**. We are pleased to offer the following terms:\n\n` +
            `- **Premium:** ${usd(premium)} (excl. taxes & fees)\n- **Limit:** ${s.requestedLimit}\n` +
            s.coverages.slice(0, 3).map((c) => `- **${c.name}:** ${c.limit} · ded. ${c.deductible}`).join('\n') +
            (openMissing.length ? `\n\n**Subject to:**\n${openMissing.map((m, i) => `${i + 1}. ${m.field}`).join('\n')}` : '') +
            `\n\nThe full quote letter is attached. Terms are valid for 30 days.\n\nKind regards,\n${CURRENT_USER.name}\n${CURRENT_USER.title}`,
        },
        reasoning: [
          `Indicated premium ${usd(premium)} vs. broker target ${usd(s.targetPremium)} (${(((premium - s.targetPremium) / s.targetPremium) * 100).toFixed(1)}%)`,
          `Appetite: ${s.appetite.summary}`,
          openMissing.length ? `${openMissing.length} missing item(s) converted to pre-bind subjectivities` : 'No outstanding information',
        ],
      };

    case 'decline_letter': {
      const failed = s.appetite.rules.filter((r) => r.result === 'fail');
      return {
        ...base, title: `Decline letter – ${s.insuredName}`, confidence: failed.length ? 0.95 : 0.7,
        effect: `Sets status to Declined and replies to ${s.broker.name} in the original Outlook thread.`,
        draft: {
          to: [s.broker.email], subject: `RE: Submission – ${s.insuredName}`,
          fields: [{ label: 'Decline reason', value: failed[0]?.rule ?? 'Underwriting judgement' }],
          body:
            `Hi ${firstName(s.broker.name)},\n\nThank you for submitting **${s.insuredName}** for our consideration.\n\n` +
            `After careful review we are unable to offer terms on this risk. ${failed.length ? 'The submission falls outside our current underwriting guidelines (' + failed.map((f) => f.rule.toLowerCase()).join('; ') + ').' : 'The risk profile does not fit our current portfolio objectives.'}\n\n` +
            `We appreciate you thinking of us and look forward to reviewing other opportunities with you.\n\nBest regards,\n${CURRENT_USER.name}`,
        },
        reasoning: failed.length ? failed.map((f) => `${f.rule}: ${f.detail} (${f.guidelineRef})`) : ['No hard-rule failures — decline based on underwriter judgement'],
      };
    }

    case 'referral_note':
      return {
        ...base, title: `Referral note – ${s.insuredName}`, confidence: 0.88,
        effect: `Posts the referral to ${manager.name} (UW Manager) in Teams and sets status to Referred.`,
        draft: {
          to: [manager.email], subject: `Referral – ${s.insuredName} – ${s.reference}`,
          fields: [
            { label: 'TIV / Exposure', value: usd(s.tiv) }, { label: 'Indicated premium', value: usd(premium) },
            { label: 'Triage', value: `${s.triage.score} (${s.triage.band})` }, { label: 'Appetite', value: s.appetite.fit },
          ],
          body:
            `**Referral requested for ${s.insuredName}** (${s.lob}, ${s.state})\n\n` +
            `**Why referral:** ${s.appetite.rules.filter((r) => r.result !== 'pass').map((r) => r.detail).join('; ') || 'Underwriter discretion'}\n\n` +
            `**Risk summary:** ${s.riskSummary.headline}.\n\n**Strengths**\n${s.riskSummary.strengths.map((x) => `- ${x}`).join('\n')}\n\n**Concerns**\n${s.riskSummary.concerns.map((x) => `- ${x}`).join('\n')}\n\n` +
            `**Recommendation:** approve at ${usd(premium)} with conditions above.\n\n— ${CURRENT_USER.name}`,
        },
        reasoning: ['Authority Matrix / soft-rule warnings require manager sign-off', 'Summarised strengths & concerns for a fast decision'],
      };

    case 'info_request':
      return {
        ...base, title: `Info request – ${s.insuredName}`, confidence: 0.93,
        effect: `Emails ${s.broker.name} requesting ${openMissing.length} item(s) and sets status to Awaiting Info.`,
        draft: {
          to: [s.broker.email], subject: `${s.insuredName} – additional information needed`,
          body:
            `Hi ${firstName(s.broker.name)},\n\nThanks for sending **${s.insuredName}**. To complete our review, could you please provide:\n\n` +
            (openMissing.length ? openMissing.map((m, i) => `${i + 1}. **${m.field}** — ${m.reason}`).join('\n') : '1. Updated statement of values') +
            `\n\nOnce received we can turn around terms within 24 hours.\n\nThanks,\n${firstName(CURRENT_USER.name)}`,
        },
        reasoning: openMissing.map((m) => `${m.importance === 'required' ? 'Required' : 'Recommended'}: ${m.field}`),
      };

    case 'broker_email':
    case 'status_update':
    default:
      return {
        ...base, title: `Broker follow-up – ${s.insuredName}`, confidence: 0.9,
        effect: `Sends a follow-up email to ${s.broker.name} in the existing Outlook thread.`,
        draft: {
          to: [s.broker.email], subject: `RE: ${s.insuredName}`,
          body:
            `Hi ${firstName(s.broker.name)},\n\nQuick check-in on **${s.insuredName}**. ` +
            (s.status === 'quoted'
              ? 'Our quote is still open. Is there anything we can adjust to help you bind?'
              : openMissing.length
                ? `We are still waiting on: ${openMissing.map((m) => m.field).join(', ')}.`
                : 'Please let us know if you need anything further from us.') +
            `\n\nThanks,\n${firstName(CURRENT_USER.name)}`,
        },
        reasoning: ['Follow-up cadence rule: 72h without broker response'],
      };
  }
}
