import { Nudge, NudgeRule } from '../models';
import { hoursAgo, minutesAgo } from './time';

export const NUDGES: Nudge[] = [
  {
    id: 'n1', type: 'sla_breach', severity: 'critical', at: minutesAgo(12), read: false,
    title: 'SLA breached – Northwind Pharma renewal',
    body: 'Renewal quote was due 4 hours ago. Sense has a renewal quote ready at +4.6% rate for your approval.',
    submissionId: 'sub_northwind', submissionRef: 'SUB-2026-10466', deliveredVia: ['teams', 'web'],
    suggestedAction: { label: 'Prepare renewal quote', kind: 'quote' },
  },
  {
    id: 'n2', type: 'new_submission', severity: 'info', at: minutesAgo(14), read: false,
    title: 'New submission in Outlook – Silverline Marine Terminals',
    body: 'Riley Chen (Platinum) sent a $61.5M property submission. Let Sense process it to extract the details and triage it.',
    deliveredVia: ['teams', 'outlook', 'web'], suggestedAction: { label: 'Open inbox', kind: 'open' },
  },
  {
    id: 'n3', type: 'pending_referral', severity: 'warning', at: hoursAgo(2), read: false,
    title: 'Referral pending 26h – Coastal Breeze Hospitality',
    body: 'Daniel Kim has not responded to your referral ($94M TIV). Effective date is in 18 days.',
    submissionId: 'sub_coastal', submissionRef: 'SUB-2026-10471', deliveredVia: ['teams'],
    suggestedAction: { label: 'Nudge Daniel in Teams', kind: 'status_update' },
  },
  {
    id: 'n4', type: 'broker_follow_up', severity: 'warning', at: hoursAgo(3), read: false,
    title: 'Broker replied – Lakeshore Logistics',
    body: 'Sam Whitaker sent the VIN schedule; MVRs expected Thursday. Broker is asking for an indication.',
    submissionId: 'sub_lakeshore', submissionRef: 'SUB-2026-10474', deliveredVia: ['outlook', 'teams'],
    suggestedAction: { label: 'Draft indication email', kind: 'broker_email' },
  },
  {
    id: 'n5', type: 'sla_risk', severity: 'warning', at: hoursAgo(1), read: false,
    title: 'SLA at risk – Harborview Cold Storage (7h left)',
    body: 'Hot submission (score 88). Quote is ready to prepare — 2 missing items can be conditions.',
    submissionId: 'sub_harborview', submissionRef: 'SUB-2026-10482', deliveredVia: ['teams', 'web'],
    suggestedAction: { label: 'Prepare quote', kind: 'quote' },
  },
  {
    id: 'n6', type: 'renewal_reminder', severity: 'info', at: hoursAgo(6), read: true,
    title: 'Renewal in 30 days – Evergreen Organic Foods',
    body: 'Expiring premium $99.5K. No exposure changes reported yet. Request updated SOV?',
    submissionId: 'sub_evergreen', submissionRef: 'SUB-2026-10402', deliveredVia: ['outlook'],
    suggestedAction: { label: 'Request renewal SOV', kind: 'info_request' },
  },
  {
    id: 'n7', type: 'status_change', severity: 'success', at: hoursAgo(8), read: true,
    title: 'Bound – Evergreen Organic Foods',
    body: 'Broker accepted the quote. Policy issued in policy admin.',
    submissionId: 'sub_evergreen', submissionRef: 'SUB-2026-10402', deliveredVia: ['teams', 'web'],
  },
  {
    id: 'n8', type: 'broker_follow_up', severity: 'info', at: hoursAgo(20), read: true,
    title: 'Follow up due – Atlas Fitness quote',
    body: 'Quote sent 3 days ago with no broker response. Sense can draft a check-in email.',
    submissionId: 'sub_atlas', submissionRef: 'SUB-2026-10452', deliveredVia: ['outlook'],
    suggestedAction: { label: 'Draft follow-up', kind: 'broker_email' },
  },
  {
    id: 'n9', type: 'approval_needed', severity: 'warning', at: hoursAgo(1.5), read: false,
    title: '4 agent drafts waiting for your approval',
    body: 'Quote, referral note, decline letter and info request are ready to review.',
    deliveredVia: ['teams', 'web'], suggestedAction: { label: 'Review approvals', kind: 'open' },
  },
];

/** Pool of nudges the mock stream emits over time to simulate real-time pushes. */
export const LIVE_NUDGE_POOL: Omit<Nudge, 'id' | 'at' | 'read'>[] = [
  {
    type: 'status_change', severity: 'success', title: 'Broker accepted – Granite Peak Manufacturing',
    body: 'Sam Whitaker requested to bind the renewal at $146.8K. Review bind conditions.',
    submissionId: 'sub_granite', submissionRef: 'SUB-2026-10431', deliveredVia: ['teams', 'outlook', 'web'],
  },
  {
    type: 'sla_risk', severity: 'warning', title: 'SLA at risk – Ironclad Construction',
    body: 'Info request outstanding for 70h. Broker follow-up recommended.',
    submissionId: 'sub_ironclad', submissionRef: 'SUB-2026-10469', deliveredVia: ['teams', 'web'],
    suggestedAction: { label: 'Draft follow-up', kind: 'broker_email' },
  },
  {
    type: 'pending_referral', severity: 'info', title: 'Daniel Kim commented on Coastal Breeze referral',
    body: '"OK to proceed at $742K with 5% named-storm deductible on beachfront locations."',
    submissionId: 'sub_coastal', submissionRef: 'SUB-2026-10471', deliveredVia: ['teams', 'web'],
  },
  {
    type: 'renewal_reminder', severity: 'info', title: 'Renewal in 45 days – Granite Peak Manufacturing',
    body: 'Sense pre-filled the renewal with last year\'s terms and +6% exposure change.',
    submissionId: 'sub_granite', submissionRef: 'SUB-2026-10431', deliveredVia: ['outlook', 'web'],
  },
];

export const NUDGE_RULES: NudgeRule[] = [
  { id: 'r1', type: 'sla_breach', name: 'SLA breached', description: 'Submission passed its SLA without a decision', enabled: true, channels: ['teams', 'web'], threshold: '0h' },
  { id: 'r2', type: 'sla_risk', name: 'SLA at risk', description: 'Hot submissions approaching SLA', enabled: true, channels: ['teams', 'web'], threshold: '8h before due' },
  { id: 'r3', type: 'pending_referral', name: 'Pending referrals', description: 'Referral awaiting manager decision', enabled: true, channels: ['teams'], threshold: '24h' },
  { id: 'r4', type: 'broker_follow_up', name: 'Broker follow-ups', description: 'Broker replied, or quote has had no response', enabled: true, channels: ['outlook', 'teams'], threshold: '72h after quote' },
  { id: 'r5', type: 'renewal_reminder', name: 'Renewal reminders', description: 'Upcoming renewals without submission', enabled: true, channels: ['outlook', 'web'], threshold: '90 / 60 / 30 days' },
  { id: 'r6', type: 'status_change', name: 'Status changes', description: 'Bound, declined, broker accepted, etc.', enabled: true, channels: ['teams', 'web'] },
  { id: 'r7', type: 'new_submission', name: 'New hot submissions', description: 'Triage score ≥ 75 routed to you', enabled: true, channels: ['teams', 'outlook', 'web'], threshold: 'score ≥ 75' },
  { id: 'r8', type: 'approval_needed', name: 'Approvals waiting', description: 'Agent drafts ready for one-click approval', enabled: true, channels: ['teams', 'web'] },
];
