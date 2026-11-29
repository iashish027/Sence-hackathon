import {
  AppetiteAssessment,
  AppetiteRule,
  Coverage,
  DocumentType,
  ExtractedField,
  LineOfBusiness,
  Location,
  LossYear,
  MissingInfo,
  Priority,
  RiskSummary,
  Submission,
  SubmissionDocument,
  SubmissionStatus,
  TimelineEvent,
  TriageFactor,
} from '../models';
import { BROKERS, UNDERWRITERS } from './people.data';
import { daysFromNow, hoursAgo, hoursFromNow } from './time';

/**
 * Compact description of a dummy submission. The factory expands it into a full
 * `Submission` (documents, locations, loss history, extraction, timeline…).
 */
export interface SubmissionSeed {
  id: string;
  reference: string;
  insuredName: string;
  lob: LineOfBusiness;
  status: SubmissionStatus;
  priority: Priority;
  isRenewal?: boolean;
  brokerIdx: number;
  uwIdx: number;
  receivedHoursAgo: number;
  effectiveInDays: number;
  /** Hours until SLA due; negative = breached */
  slaInHours: number;
  industry: string;
  naics: string;
  state: string;
  city: string;
  revenue: number;
  employees: number;
  years: number;
  tiv: number;
  locations: number;
  limit: string;
  targetPremium: number;
  expiringPremium?: number;
  indicatedPremium?: number;
  triage: { score: number; factors: TriageFactor[]; recommendation: string };
  appetite: { fit: AppetiteAssessment['fit']; score: number; summary: string; rules: Omit<AppetiteRule, 'id'>[] };
  risk: RiskSummary;
  missing: Omit<MissingInfo, 'id'>[];
  lossProfile: 'clean' | 'moderate' | 'adverse';
  construction?: string;
  occupancy?: string;
  coastal?: boolean;
  tags: string[];
  sourceEmailId?: string;
}

const STREETS = ['Industrial Pkwy', 'Commerce Dr', 'Harbor Rd', 'Market St', 'Enterprise Blvd', 'Riverside Ave', 'Logistics Way', 'Oak Ridge Rd'];
const CONSTRUCTIONS = ['Joisted Masonry', 'Non-Combustible', 'Masonry Non-Combustible', 'Fire Resistive', 'Frame'];

const DOCS_BY_LOB: Record<LineOfBusiness, DocumentType[]> = {
  'Commercial Property': ['Broker Email', 'ACORD 125', 'ACORD 140', 'SOV', 'Loss Run'],
  'General Liability': ['Broker Email', 'ACORD 125', 'ACORD 126', 'Loss Run', 'Supplemental App'],
  'Workers Compensation': ['Broker Email', 'ACORD 125', 'Loss Run', 'Financials'],
  'Commercial Auto': ['Broker Email', 'ACORD 125', 'Supplemental App', 'Loss Run'],
  Cyber: ['Broker Email', 'Supplemental App', 'Financials', 'Loss Run'],
  'Inland Marine': ['Broker Email', 'ACORD 125', 'SOV', 'Loss Run'],
  Umbrella: ['Broker Email', 'ACORD 125', 'Prior Quote', 'Loss Run'],
};

const COVERAGES_BY_LOB: Record<LineOfBusiness, Coverage[]> = {
  'Commercial Property': [
    { name: 'Building & Contents', limit: 'Blanket per SOV', deductible: '$25,000 AOP' },
    { name: 'Business Income', limit: '12 months ALS', deductible: '72 hours' },
    { name: 'Named Windstorm', limit: 'Full limits', deductible: '3% TIV per location' },
    { name: 'Flood', limit: '$10,000,000 annual agg', deductible: '$100,000' },
    { name: 'Earth Movement', limit: '$10,000,000 annual agg', deductible: '5% min $100,000' },
  ],
  'General Liability': [
    { name: 'Each Occurrence', limit: '$1,000,000', deductible: '$10,000 SIR' },
    { name: 'General Aggregate', limit: '$2,000,000', deductible: '—' },
    { name: 'Products / Completed Ops', limit: '$2,000,000', deductible: '—' },
    { name: 'Personal & Advertising Injury', limit: '$1,000,000', deductible: '—' },
  ],
  'Workers Compensation': [
    { name: 'Statutory', limit: 'Statutory', deductible: '—' },
    { name: "Employer's Liability", limit: '$1M / $1M / $1M', deductible: '—' },
  ],
  'Commercial Auto': [
    { name: 'Combined Single Limit', limit: '$1,000,000', deductible: '—' },
    { name: 'Physical Damage', limit: 'ACV', deductible: '$2,500' },
    { name: 'Hired & Non-Owned', limit: '$1,000,000', deductible: '—' },
  ],
  Cyber: [
    { name: 'Network Security & Privacy', limit: '$5,000,000', deductible: '$50,000' },
    { name: 'Business Interruption', limit: '$5,000,000', deductible: '12 hours' },
    { name: 'Cyber Extortion', limit: '$2,500,000', deductible: '$50,000' },
    { name: 'Regulatory Fines', limit: '$1,000,000', deductible: '$50,000' },
  ],
  'Inland Marine': [
    { name: 'Contractors Equipment', limit: 'Scheduled', deductible: '$5,000' },
    { name: 'Motor Truck Cargo', limit: '$250,000', deductible: '$2,500' },
  ],
  Umbrella: [
    { name: 'Each Occurrence', limit: '$10,000,000', deductible: '$10,000 SIR' },
    { name: 'Aggregate', limit: '$10,000,000', deductible: '—' },
  ],
};

function seededRandom(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function money(n: number): string {
  return '$' + Math.round(n).toLocaleString('en-US');
}

function buildDocuments(s: SubmissionSeed, rnd: () => number): SubmissionDocument[] {
  const slug = s.insuredName.split(' ')[0];
  return DOCS_BY_LOB[s.lob].map((type, i) => {
    const name =
      type === 'Broker Email'
        ? `Email – ${s.insuredName}.eml`
        : type === 'SOV'
          ? `${slug}_SOV_2026.xlsx`
          : type === 'Loss Run'
            ? `${slug}_LossRuns_5yr.pdf`
            : `${slug}_${type.replace(/\s/g, '')}.pdf`;
    return {
      id: `${s.id}_doc${i}`,
      name,
      type,
      pages: type === 'Broker Email' ? 1 : Math.round(2 + rnd() * 14),
      sizeKb: Math.round(80 + rnd() * 2400),
      confidence: +(0.82 + rnd() * 0.17).toFixed(2),
      extractedFields: Math.round(6 + rnd() * 40),
      receivedAt: hoursAgo(s.receivedHoursAgo),
    };
  });
}

function buildLocations(s: SubmissionSeed, rnd: () => number): Location[] {
  const n = Math.min(s.locations, 8);
  const weights = Array.from({ length: n }, () => 0.4 + rnd());
  const total = weights.reduce((a, b) => a + b, 0);
  return weights.map((w, i) => ({
    id: `${s.id}_loc${i + 1}`,
    address: `${100 + Math.round(rnd() * 8800)} ${STREETS[Math.floor(rnd() * STREETS.length)]}`,
    city: s.city,
    state: s.state,
    tiv: Math.round((s.tiv * w) / total / 1000) * 1000,
    occupancy: s.occupancy ?? s.industry,
    construction: s.construction ?? CONSTRUCTIONS[Math.floor(rnd() * CONSTRUCTIONS.length)],
    yearBuilt: 1968 + Math.round(rnd() * 52),
    sprinklered: rnd() > 0.25,
    floodZone: s.coastal ? (rnd() > 0.5 ? 'AE' : 'X500') : rnd() > 0.85 ? 'X500' : 'X',
    distanceToCoastMi: s.coastal ? +(0.3 + rnd() * 6).toFixed(1) : Math.round(40 + rnd() * 300),
  }));
}

function buildLosses(s: SubmissionSeed, rnd: () => number): LossYear[] {
  const year = new Date().getFullYear();
  const scale = s.lob === 'Commercial Property' ? s.tiv * 0.0012 : s.targetPremium * 0.4;
  const factor = s.lossProfile === 'clean' ? 0.15 : s.lossProfile === 'moderate' ? 0.6 : 1.6;
  const descr = {
    clean: ['No losses reported', 'Minor water damage', 'No losses reported', 'Glass breakage', 'No losses reported'],
    moderate: ['Water damage – burst pipe', 'Wind damage to roof', 'Slip & fall claim', 'Equipment breakdown', 'Theft of inventory'],
    adverse: ['Fire – warehouse section', 'Hail damage – multiple bldgs', 'Named storm – roof & BI', 'Large liability settlement', 'Water intrusion – ongoing'],
  }[s.lossProfile];
  return Array.from({ length: 5 }, (_, i) => {
    const claims = s.lossProfile === 'clean' ? Math.round(rnd() * 1.4) : Math.round(1 + rnd() * (s.lossProfile === 'adverse' ? 5 : 3));
    const incurred = claims === 0 ? 0 : Math.round(scale * factor * (0.3 + rnd() * 1.4));
    return {
      year: year - 1 - i,
      claims,
      incurred,
      paid: Math.round(incurred * (0.55 + rnd() * 0.45)),
      largestLoss: claims === 0 ? 0 : Math.round(incurred * (0.5 + rnd() * 0.45)),
      description: claims === 0 ? 'No losses reported' : descr[i],
    };
  });
}

function buildExtraction(s: SubmissionSeed, docs: SubmissionDocument[], rnd: () => number): ExtractedField[] {
  const acord = docs.find((d) => d.type.startsWith('ACORD'))?.name ?? docs[1]?.name ?? docs[0].name;
  const email = docs[0].name;
  const sov = docs.find((d) => d.type === 'SOV')?.name ?? acord;
  const conf = () => +(0.78 + rnd() * 0.21).toFixed(2);
  const broker = BROKERS[s.brokerIdx];
  const f = (key: string, label: string, value: string, source: string, group: ExtractedField['group'], page?: number): ExtractedField => ({
    key, label, value, source, group, page, confidence: conf(),
  });
  return [
    f('insured_name', 'Named Insured', s.insuredName, acord, 'Insured', 1),
    f('mailing_address', 'Mailing Address', `${200 + Math.round(rnd() * 700)} Main St, ${s.city}, ${s.state}`, acord, 'Insured', 1),
    f('fein', 'FEIN', `${10 + Math.round(rnd() * 80)}-${1000000 + Math.round(rnd() * 8999999)}`, acord, 'Insured', 1),
    f('naics', 'NAICS', `${s.naics} – ${s.industry}`, acord, 'Insured', 1),
    f('years', 'Years in Business', `${s.years}`, acord, 'Insured', 2),
    f('revenue', 'Annual Revenue', money(s.revenue), acord, 'Financials', 2),
    f('employees', 'Employees', s.employees.toLocaleString('en-US'), acord, 'Financials', 2),
    f('eff_date', 'Proposed Effective', new Date(daysFromNow(s.effectiveInDays)).toLocaleDateString('en-US'), email, 'Coverage'),
    f('limit', 'Requested Limit', s.limit, email, 'Coverage'),
    f('target_premium', 'Target Premium', money(s.targetPremium), email, 'Coverage'),
    ...(s.expiringPremium ? [f('expiring', 'Expiring Premium', money(s.expiringPremium), email, 'Coverage')] : []),
    f('tiv', s.lob === 'Commercial Property' ? 'Total Insured Value' : 'Exposure Base', money(s.tiv), sov, 'Exposure', 1),
    f('locations', 'Locations', `${s.locations}`, sov, 'Exposure', 1),
    f('broker', 'Producer', `${broker.name}, ${broker.agency}`, email, 'Broker'),
    f('broker_email', 'Producer Email', broker.email, email, 'Broker'),
  ];
}

function buildTimeline(s: SubmissionSeed): TimelineEvent[] {
  const broker = BROKERS[s.brokerIdx];
  const uw = UNDERWRITERS[s.uwIdx];
  const t0 = s.receivedHoursAgo;
  const events: TimelineEvent[] = [
    { id: `${s.id}_t1`, at: hoursAgo(t0), channel: 'outlook', actor: broker.name, kind: 'email', text: `Submission emailed to submissions inbox with ${DOCS_BY_LOB[s.lob].length - 1} attachments` },
    { id: `${s.id}_t2`, at: hoursAgo(t0 - 0.02), channel: 'system', actor: 'Sense Pipeline', kind: 'pipeline', text: 'Classified as ' + (s.isRenewal ? 'Renewal' : 'New Business') + ' and extracted' },
    { id: `${s.id}_t3`, at: hoursAgo(t0 - 0.04), channel: 'system', actor: 'Sense Pipeline', kind: 'pipeline', text: `Triage score ${s.triage.score} · appetite ${s.appetite.fit === 'in' ? 'In appetite' : s.appetite.fit === 'borderline' ? 'Borderline' : 'Out of appetite'}` },
    { id: `${s.id}_t4`, at: hoursAgo(t0 - 0.05), channel: 'teams', actor: 'Sense', kind: 'nudge', text: `Routed to ${uw.name} and posted to Teams` },
  ];
  if (s.missing.length) {
    events.push({ id: `${s.id}_t5`, at: hoursAgo(t0 - 1), channel: 'outlook', actor: 'Sense Agent', kind: 'agent', text: `Drafted info request for ${s.missing.length} missing item(s)` });
  }
  const statusText: Partial<Record<SubmissionStatus, string>> = {
    in_review: `${uw.name} opened the submission`,
    awaiting_info: 'Info request approved & sent to broker',
    referred: 'Referral note approved & sent to Underwriting Manager',
    quoted: 'Quote approved & sent to broker',
    bound: 'Bind order received — policy issued',
    declined: 'Decline letter approved & sent to broker',
  };
  if (statusText[s.status]) {
    events.push({
      id: `${s.id}_t6`, at: hoursAgo(Math.max(0.3, t0 * 0.4)), channel: s.status === 'in_review' ? 'web' : 'outlook',
      actor: s.status === 'in_review' ? uw.name : uw.name, kind: s.status === 'in_review' ? 'status' : 'approval', text: statusText[s.status]!,
    });
  }
  return events.sort((a, b) => +new Date(b.at) - +new Date(a.at));
}

export function buildSubmission(s: SubmissionSeed): Submission {
  const rnd = seededRandom(s.id);
  const documents = buildDocuments(s, rnd);
  const fields = buildExtraction(s, documents, rnd);
  const band = s.triage.score >= 75 ? 'hot' : s.triage.score >= 50 ? 'warm' : 'cold';
  return {
    id: s.id,
    reference: s.reference,
    insuredName: s.insuredName,
    lob: s.lob,
    status: s.status,
    priority: s.priority,
    isRenewal: !!s.isRenewal,
    priorPolicyNumber: s.isRenewal ? `NB-${s.reference.slice(-5)}-25` : undefined,
    broker: BROKERS[s.brokerIdx],
    underwriter: UNDERWRITERS[s.uwIdx],
    receivedAt: hoursAgo(s.receivedHoursAgo),
    effectiveDate: daysFromNow(s.effectiveInDays),
    slaDueAt: hoursFromNow(s.slaInHours),
    industry: s.industry,
    naics: s.naics,
    state: s.state,
    annualRevenue: s.revenue,
    employees: s.employees,
    yearsInBusiness: s.years,
    tiv: s.tiv,
    locationsCount: s.locations,
    requestedLimit: s.limit,
    targetPremium: s.targetPremium,
    expiringPremium: s.expiringPremium,
    indicatedPremium: s.indicatedPremium,
    triage: { score: s.triage.score, band, factors: s.triage.factors, recommendation: s.triage.recommendation },
    appetite: { fit: s.appetite.fit, score: s.appetite.score, summary: s.appetite.summary, rules: s.appetite.rules.map((r, i) => ({ ...r, id: `${s.id}_r${i}` })) },
    riskSummary: s.risk,
    extraction: {
      overallConfidence: +(fields.reduce((a, f) => a + f.confidence, 0) / fields.length).toFixed(2),
      fields,
    },
    missingInfo: s.missing.map((m, i) => ({ ...m, id: `${s.id}_m${i}` })),
    documents,
    locations: s.lob === 'Commercial Property' || s.lob === 'Inland Marine' ? buildLocations(s, rnd) : [],
    lossHistory: buildLosses(s, rnd),
    coverages: COVERAGES_BY_LOB[s.lob],
    timeline: buildTimeline(s),
    sourceEmailId: s.sourceEmailId,
    tags: s.tags,
  };
}
