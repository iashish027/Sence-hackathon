import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScoreRingComponent } from '../../shared/ui/charts.component';

/**
 * Public product home page. Static marketing content lives in this file so
 * it can later be moved to a CMS without touching the template structure.
 */
@Component({
  selector: 'sense-landing',
  standalone: true,
  imports: [RouterLink, NgClass, ScoreRingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss',
})
export class LandingComponent {
  private destroyRef = inject(DestroyRef);

  readonly year = new Date().getFullYear();
  readonly menuOpen = signal(false);
  /** Index of the pipeline stage currently "running" in the hero mock. */
  readonly activeStage = signal(0);

  readonly navLinks = [
    { id: 'platform', label: 'Platform' },
    { id: 'how', label: 'How it works' },
    { id: 'integrations', label: 'Outlook & Teams' },
    { id: 'agents', label: 'Agents' },
    { id: 'security', label: 'Security' },
  ];

  readonly heroStages = ['Received', 'Extract', 'Enrich', 'Appetite', 'Triage', 'Route'];

  readonly workflows = [
    { icon: 'bi-envelope-paper', label: 'Submission intake' },
    { icon: 'bi-file-earmark-spreadsheet', label: 'SOV mapping' },
    { icon: 'bi-clipboard-data', label: 'ACORD extraction' },
    { icon: 'bi-graph-down-arrow', label: 'Loss run analysis' },
    { icon: 'bi-bullseye', label: 'Appetite check' },
    { icon: 'bi-speedometer2', label: 'Triage scoring' },
    { icon: 'bi-question-diamond', label: 'Missing info requests' },
    { icon: 'bi-person-up', label: 'Referrals' },
    { icon: 'bi-file-earmark-text', label: 'Quote drafting' },
    { icon: 'bi-x-octagon', label: 'Decline letters' },
    { icon: 'bi-arrow-repeat', label: 'Renewal prep' },
    { icon: 'bi-alarm', label: 'SLA tracking' },
  ];

  readonly segments = ['Carriers', 'MGAs', 'Wholesalers', 'Program administrators', 'Specialty & E&S', 'Reinsurers'];

  readonly stats = [
    { value: 'Minutes', unit: 'not days', label: 'from broker email to a triaged, decision-ready submission' },
    { value: '90%+', unit: 'fields', label: 'of ACORD, SOV and loss-run data extracted without re-keying' },
    { value: '2×', unit: 'capacity', label: 'more submissions reviewed per underwriter, with the same team' },
    { value: '0', unit: 'surprises', label: 'SLA breaches that slip by. Sense nudges you before they happen' },
  ];

  readonly problems = [
    { icon: 'bi-inbox', title: 'Inboxes are the system of record', body: 'Submissions arrive as emails with ten attachments. Underwriters spend hours re-keying before they can underwrite.' },
    { icon: 'bi-hourglass-split', title: 'The best risks wait in the queue', body: 'First-in, first-out queues mean hot, in-appetite submissions sit behind risks you would never write.' },
    { icon: 'bi-chat-dots', title: 'Follow-ups live in people\'s heads', body: 'Referrals stall, brokers go unanswered and renewals sneak up because nothing nudges the underwriter.' },
  ];

  readonly features = [
    {
      icon: 'bi-clipboard2-pulse', title: 'Decision-ready submissions',
      body: 'Every submission opens with extracted details, a plain-English risk summary, CAT exposure and loss history, each with field-level confidence and source citations.',
      points: ['ACORD, SOV, loss runs, email body', 'Field-level confidence & source page', 'Edit once, Sense learns'],
    },
    {
      icon: 'bi-bullseye', title: 'Appetite fit & triage score',
      body: 'Your guidelines become explainable rules. Sense shows which rules pass or fail and scores every risk against portfolio goals, so the best business is worked first.',
      points: ['Hard & soft rules per LOB', 'Explainable score factors', 'Authority-aware routing'],
    },
    {
      icon: 'bi-question-diamond', title: 'Missing information, handled',
      body: 'Sense spots what is missing before you do and drafts the broker request in the original Outlook thread, ready to send with one click.',
      points: ['Required vs. recommended', 'Drafted in-thread', 'Auto-resolves on reply'],
    },
    {
      icon: 'bi-grid-1x2', title: 'A dashboard that runs your day',
      body: 'Pipeline funnel, SLA risk, appetite mix and approvals waiting, all in one workspace that every underwriter, manager and assistant shares.',
      points: ['Personal & team views', 'SLA heat & aging', 'Quote ratio & time-to-quote'],
    },
  ];

  readonly steps = [
    { icon: 'bi-envelope-arrow-down', title: 'Broker emails your submissions inbox', body: 'Sense subscribes to shared Outlook mailboxes through Microsoft Graph. No forwarding rules or portals required.' },
    { icon: 'bi-cpu', title: 'The pipeline extracts & enriches', body: 'Classify, extract, geocode and add hazard scores, firmographics and web intel within minutes of arrival.' },
    { icon: 'bi-bullseye', title: 'Appetite, triage & missing info', body: 'Rules and scoring run against your guidelines. Gaps are flagged and a broker request is drafted.' },
    { icon: 'bi-send-check', title: 'Routed to the right underwriter', body: 'Assigned by authority, LOB and workload, then announced in Teams with a one-click summary card.' },
  ];

  readonly nudges = [
    { icon: 'bi-alarm-fill', tone: 'danger', title: 'SLA breached', body: 'Renewal quote was due 4h ago. Draft is ready.' },
    { icon: 'bi-person-up', tone: 'warning', title: 'Referral pending 26h', body: 'Nudge your manager without leaving Teams.' },
    { icon: 'bi-reply-fill', tone: 'info', title: 'Broker follow-up', body: 'Broker replied with the VIN schedule. Asking for an indication.' },
    { icon: 'bi-arrow-repeat', tone: 'primary', title: 'Renewal in 30 days', body: 'No updated SOV yet. Request it now?' },
    { icon: 'bi-check2-circle', tone: 'success', title: 'Status change', body: 'Broker accepted the quote. Ready to bind.' },
  ];

  readonly agentActions = [
    { icon: 'bi-file-earmark-text', title: 'Quotes', body: 'Priced through your rating engine, with subjectivities for missing items.' },
    { icon: 'bi-person-up', title: 'Referral notes', body: 'Strengths, concerns and a recommendation, posted to your manager in Teams.' },
    { icon: 'bi-x-octagon', title: 'Decline letters', body: 'Constructive, guideline-cited, replied in the broker\'s original thread.' },
    { icon: 'bi-envelope', title: 'Broker emails', body: 'Info requests and follow-ups that keep deals moving.' },
  ];

  readonly security = [
    { icon: 'bi-building-lock', title: 'Tenant isolation', body: 'Each carrier\'s data, guidelines and models are logically isolated, with optional dedicated deployments.' },
    { icon: 'bi-microsoft', title: 'Microsoft Entra ID SSO', body: 'Least-privilege Graph scopes, admin consent and conditional access you already manage.' },
    { icon: 'bi-shield-lock', title: 'Encryption everywhere', body: 'TLS 1.2+ in transit and AES-256 at rest, with customer-managed keys available.' },
    { icon: 'bi-journal-check', title: 'Full audit trail', body: 'Every agent draft, edit, approval and rejection is logged with who, what and when.' },
    { icon: 'bi-person-check', title: 'Human in the loop', body: 'Agents prepare; underwriters decide. Nothing is sent or bound without explicit approval.' },
    { icon: 'bi-database-lock', title: 'Your data stays yours', body: 'Never used to train shared models. Retention policies are configurable per tenant.' },
  ];

  readonly testimonials = [
    { quote: 'Our underwriters used to open a submission and start typing. Now they open it and start underwriting.', name: 'Head of Property', org: 'Specialty carrier' },
    { quote: 'The Teams nudges changed our referral turnaround overnight. Managers approve from their phone in seconds.', name: 'Chief Underwriting Officer', org: 'Regional MGA' },
    { quote: 'Declines used to take a day because nobody wanted to write them. Sense drafts them, we click approve.', name: 'Underwriting Manager', org: 'E&S wholesaler' },
  ];

  constructor() {
    const t = setInterval(() => this.activeStage.update((i) => (i + 1) % (this.heroStages.length + 2)), 1100);
    this.destroyRef.onDestroy(() => clearInterval(t));
  }

  scrollTo(id: string, e?: Event): void {
    e?.preventDefault();
    this.menuOpen.set(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
