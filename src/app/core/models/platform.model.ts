import { AppetiteFit, Channel, LineOfBusiness, SubmissionStatus, TriageBand } from './submission.model';

/* ==========================================================================
   Outlook mailbox (Microsoft Graph: /users/{mailbox}/mailFolders/inbox/messages)
   ========================================================================== */

export interface MailAttachment {
  id: string;
  name: string;
  contentType: string;
  sizeKb: number;
  /** Classified by pipeline */
  detectedType?: string;
}

/** Ingestion state of a mail message in the submission pipeline. */
export type MailPipelineState = 'queued' | 'processing' | 'completed' | 'failed' | 'not_submission';

export interface MailMessage {
  id: string; // Graph message id
  conversationId: string;
  from: { name: string; address: string };
  to: string[];
  subject: string;
  preview: string;
  body: string; // HTML/plain body
  receivedAt: string;
  isRead: boolean;
  hasAttachments: boolean;
  attachments: MailAttachment[];
  importance: 'low' | 'normal' | 'high';
  categories: string[];
  pipeline: {
    state: MailPipelineState;
    submissionId?: string;
    classification?: 'New Business' | 'Renewal' | 'Endorsement' | 'Broker Follow-up' | 'Other';
    confidence?: number;
    error?: string;
  };
}

/* ==========================================================================
   Ingestion pipeline (email -> submission)
   ========================================================================== */

export type PipelineStageId =
  | 'received'
  | 'classify'
  | 'extract'
  | 'enrich'
  | 'appetite'
  | 'triage'
  | 'route';

export interface PipelineStage {
  id: PipelineStageId;
  label: string;
  description: string;
}

export interface PipelineEvent {
  stage: PipelineStageId;
  status: 'running' | 'done' | 'failed';
  message: string;
  at: string;
  /** Populated on the final 'route' stage. */
  submissionId?: string;
  detail?: Record<string, string | number>;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  { id: 'received', label: 'Received', description: 'Email picked up from your Outlook inbox' },
  { id: 'classify', label: 'Classify', description: 'Is this a submission? New business, renewal, follow-up' },
  { id: 'extract', label: 'Extract', description: 'Read ACORD forms, SOV, loss runs & email body' },
  { id: 'enrich', label: 'Enrich', description: 'Add location hazards, CAT scores & company details' },
  { id: 'appetite', label: 'Appetite', description: 'Check against underwriting guidelines' },
  { id: 'triage', label: 'Triage', description: 'Score & prioritise against portfolio goals' },
  { id: 'route', label: 'Route', description: 'Assign underwriter & notify in Teams' },
];

/* ==========================================================================
   Proactive nudges
   ========================================================================== */

export type NudgeType =
  | 'sla_breach'
  | 'sla_risk'
  | 'pending_referral'
  | 'broker_follow_up'
  | 'renewal_reminder'
  | 'status_change'
  | 'new_submission'
  | 'approval_needed';

export interface Nudge {
  id: string;
  type: NudgeType;
  severity: 'critical' | 'warning' | 'info' | 'success';
  title: string;
  body: string;
  at: string;
  read: boolean;
  submissionId?: string;
  submissionRef?: string;
  /** Where Sense delivered this nudge */
  deliveredVia: Channel[];
  /** Optional one-click action suggested by Sense */
  suggestedAction?: { label: string; kind: ActionKind | 'open' };
}

export interface NudgeRule {
  id: string;
  type: NudgeType;
  name: string;
  description: string;
  enabled: boolean;
  channels: Channel[];
  threshold?: string;
}

/* ==========================================================================
   Agentic actions — human-in-the-loop approvals
   ========================================================================== */

export type ActionKind =
  | 'quote'
  | 'referral_note'
  | 'decline_letter'
  | 'broker_email'
  | 'info_request'
  | 'status_update';

export type ActionStatus = 'pending' | 'approved' | 'rejected' | 'sent' | 'failed';

export interface AgentAction {
  id: string;
  kind: ActionKind;
  title: string;
  submissionId: string;
  submissionRef: string;
  insuredName: string;
  createdAt: string;
  createdBy: 'Sense Agent';
  /** Where the request originated (underwriter asked in Teams / Outlook / web) */
  origin: Channel;
  status: ActionStatus;
  /** What happens on approval */
  effect: string;
  draft: {
    to?: string[];
    cc?: string[];
    subject?: string;
    body: string; // markdown
    attachments?: string[];
    fields?: { label: string; value: string }[];
  };
  reasoning: string[];
  confidence: number;
  decidedAt?: string;
  decidedBy?: string;
}

/* ==========================================================================
   Sense agent (chat)
   ========================================================================== */

export interface AgentToolStep {
  id: string;
  tool: string; // e.g. "search_submissions"
  label: string; // human readable
  status: 'running' | 'done' | 'failed';
  detail?: string;
}

/** A file the user attached in chat. Uploaded first (POST /agent/attachments), then referenced by id. */
export interface ChatAttachment {
  id: string;
  name: string;
  size: number; // bytes
  contentType: string;
}

/** A source behind an answer: a submission, a document in its file, or a web page. */
export interface ChatCitation {
  label: string;
  submissionId?: string;
  doc?: string;
  url?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string; // markdown
  at: string;
  steps?: AgentToolStep[];
  actionIds?: string[];
  citations?: ChatCitation[];
  /** User messages: files attached to this message */
  attachments?: ChatAttachment[];
  /** User messages: web search was switched on for this message */
  webSearch?: boolean;
  streaming?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  submissionId?: string;
  channel: Channel;
  messages: ChatMessage[];
}

/** Server-sent events emitted by POST /agent/conversations/{id}/messages */
export type AgentStreamEvent =
  | { type: 'step'; step: AgentToolStep }
  | { type: 'token'; text: string }
  | { type: 'action'; action: AgentAction }
  | { type: 'citation'; citation: ChatCitation }
  | { type: 'done'; messageId: string };

export interface AgentContext {
  submissionId?: string;
  channel: Channel;
  /** Ids returned by POST /agent/attachments for files attached to this message */
  attachmentIds?: string[];
  /** Let the agent search the public web for this message */
  webSearch?: boolean;
}

/* ==========================================================================
   Teams
   ========================================================================== */

export interface TeamsCard {
  kind: 'nudge' | 'approval' | 'submission' | 'summary';
  title: string;
  subtitle?: string;
  facts?: { label: string; value: string }[];
  body?: string;
  actions?: { label: string; style?: 'primary' | 'default' | 'danger'; actionId?: string; route?: string }[];
  accent?: 'primary' | 'danger' | 'warning' | 'success';
}

export interface TeamsMessage {
  id: string;
  from: { name: string; initials: string; isBot?: boolean };
  at: string;
  text?: string;
  card?: TeamsCard;
}

export interface TeamsChat {
  id: string;
  name: string;
  kind: 'bot' | 'channel' | 'person';
  preview: string;
  updatedAt: string;
  unread: number;
  messages: TeamsMessage[];
}

/* ==========================================================================
   Dashboard
   ========================================================================== */

export interface DashboardKpi {
  id: string;
  label: string;
  value: number;
  format: 'number' | 'currency' | 'percent' | 'hours';
  delta: number; // % vs previous period
  trend: number[];
  goodWhen: 'up' | 'down';
}

export interface DashboardSummary {
  kpis: DashboardKpi[];
  funnel: { stage: string; count: number }[];
  byLob: { lob: LineOfBusiness; count: number; premium: number }[];
  appetiteMix: { fit: AppetiteFit; count: number }[];
  triageMix: { band: TriageBand; count: number }[];
  weeklyVolume: { label: string; received: number; quoted: number }[];
  statusCounts: Partial<Record<SubmissionStatus, number>>;
  slaAtRisk: number;
  automation: { autoExtracted: number; avgExtractionConfidence: number; hoursSaved: number };
}

/* ==========================================================================
   Settings / integrations
   ========================================================================== */

export interface IntegrationStatus {
  id: 'outlook' | 'teams' | 'policy_admin' | 'rater' | 'cat_model' | 'data_enrichment';
  name: string;
  description: string;
  connected: boolean;
  account?: string;
  lastSyncAt?: string;
  scopes?: string[];
  health: 'healthy' | 'degraded' | 'disconnected';
}

export interface AppetiteGuideline {
  id: string;
  lob: LineOfBusiness;
  rule: string;
  type: 'hard' | 'soft';
  enabled: boolean;
}

export interface CurrentUser {
  id: string;
  name: string;
  initials: string;
  email: string;
  title: string;
  authorityLimit: number;
  lobs: LineOfBusiness[];
}
