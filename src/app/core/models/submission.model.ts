/**
 * Submission domain model.
 * These interfaces are the contract between UI and backend — the HTTP layer should
 * map API DTOs into these shapes (see core/api/http/mappers.ts) so components never change.
 */

export type LineOfBusiness =
  | 'Commercial Property'
  | 'General Liability'
  | 'Workers Compensation'
  | 'Commercial Auto'
  | 'Cyber'
  | 'Inland Marine'
  | 'Umbrella';

export type SubmissionStatus =
  | 'new'
  | 'processing'
  | 'in_review'
  | 'awaiting_info'
  | 'referred'
  | 'quoted'
  | 'bound'
  | 'declined';

export type AppetiteFit = 'in' | 'borderline' | 'out';
export type TriageBand = 'hot' | 'warm' | 'cold';
export type Priority = 'high' | 'medium' | 'low';
export type Channel = 'outlook' | 'teams' | 'web' | 'system';

export interface Person {
  id: string;
  name: string;
  initials: string;
  email: string;
  title?: string;
}

export interface Broker {
  name: string;
  agency: string;
  email: string;
  phone?: string;
  tier: 'Platinum' | 'Gold' | 'Silver' | 'New';
  /** Hit ratio with this broker, 0-1 */
  hitRatio: number;
}

export interface TriageFactor {
  label: string;
  /** Points contributed to score (positive or negative) */
  impact: number;
  detail: string;
}

export interface TriageScore {
  score: number; // 0-100
  band: TriageBand;
  factors: TriageFactor[];
  recommendation: string;
}

export interface AppetiteRule {
  id: string;
  rule: string;
  result: 'pass' | 'warn' | 'fail';
  detail: string;
  guidelineRef?: string;
}

export interface AppetiteAssessment {
  fit: AppetiteFit;
  score: number; // 0-100
  rules: AppetiteRule[];
  summary: string;
}

export interface RiskSummary {
  headline: string;
  narrative: string;
  strengths: string[];
  concerns: string[];
  catExposure: { peril: string; level: 'Low' | 'Moderate' | 'High' | 'Severe' }[];
}

export interface ExtractedField {
  key: string;
  label: string;
  value: string;
  confidence: number; // 0-1
  source: string; // document name
  page?: number;
  group: 'Insured' | 'Coverage' | 'Exposure' | 'Broker' | 'Financials';
  edited?: boolean;
}

export interface MissingInfo {
  id: string;
  field: string;
  importance: 'required' | 'recommended';
  reason: string;
  requestedAt?: string;
  resolved?: boolean;
}

export type DocumentType =
  | 'ACORD 125'
  | 'ACORD 140'
  | 'ACORD 126'
  | 'SOV'
  | 'Loss Run'
  | 'Broker Email'
  | 'Financials'
  | 'Supplemental App'
  | 'Prior Quote';

export interface SubmissionDocument {
  id: string;
  name: string;
  type: DocumentType;
  pages: number;
  sizeKb: number;
  confidence: number;
  extractedFields: number;
  receivedAt: string;
}

export interface Location {
  id: string;
  address: string;
  city: string;
  state: string;
  tiv: number;
  occupancy: string;
  construction: string;
  yearBuilt: number;
  sprinklered: boolean;
  floodZone: string;
  distanceToCoastMi: number;
}

export interface LossYear {
  year: number;
  claims: number;
  incurred: number;
  paid: number;
  largestLoss: number;
  description: string;
}

export interface Coverage {
  name: string;
  limit: string;
  deductible: string;
}

export interface TimelineEvent {
  id: string;
  at: string;
  channel: Channel;
  actor: string;
  text: string;
  kind: 'email' | 'pipeline' | 'status' | 'note' | 'agent' | 'approval' | 'nudge';
}

export interface Submission {
  id: string;
  reference: string;
  insuredName: string;
  lob: LineOfBusiness;
  status: SubmissionStatus;
  priority: Priority;
  isRenewal: boolean;
  priorPolicyNumber?: string;

  broker: Broker;
  underwriter: Person;

  receivedAt: string;
  effectiveDate: string;
  slaDueAt: string;

  industry: string;
  naics: string;
  state: string;
  annualRevenue: number;
  employees: number;
  yearsInBusiness: number;

  tiv: number;
  locationsCount: number;
  requestedLimit: string;
  targetPremium: number;
  expiringPremium?: number;
  indicatedPremium?: number;

  triage: TriageScore;
  appetite: AppetiteAssessment;
  riskSummary: RiskSummary;
  extraction: { overallConfidence: number; fields: ExtractedField[] };
  missingInfo: MissingInfo[];
  documents: SubmissionDocument[];
  locations: Location[];
  lossHistory: LossYear[];
  coverages: Coverage[];
  timeline: TimelineEvent[];

  sourceEmailId?: string;
  tags: string[];
}

/** Light projection used by list views. */
export type SubmissionListItem = Pick<
  Submission,
  | 'id'
  | 'reference'
  | 'insuredName'
  | 'lob'
  | 'status'
  | 'priority'
  | 'isRenewal'
  | 'broker'
  | 'underwriter'
  | 'receivedAt'
  | 'effectiveDate'
  | 'slaDueAt'
  | 'state'
  | 'tiv'
  | 'targetPremium'
  | 'tags'
> & {
  triageScore: number;
  triageBand: TriageBand;
  appetiteFit: AppetiteFit;
  missingCount: number;
};

export interface SubmissionQuery {
  search?: string;
  status?: SubmissionStatus | 'all';
  lob?: LineOfBusiness | 'all';
  appetite?: AppetiteFit | 'all';
  assignedToMe?: boolean;
  sort?: { field: keyof SubmissionListItem; dir: 'asc' | 'desc' };
  page?: number;
  pageSize?: number;
}

export interface Paged<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
