import { AgentAction } from '../models';
import { hoursAgo, minutesAgo } from './time';

/** Agent-prepared drafts awaiting human approval (and some history). */
export const AGENT_ACTIONS: AgentAction[] = [
  {
    id: 'act_quote_harborview', kind: 'quote', title: 'Quote – Harborview Cold Storage',
    submissionId: 'sub_harborview', submissionRef: 'SUB-2026-10482', insuredName: 'Harborview Cold Storage LLC',
    createdAt: minutesAgo(40), createdBy: 'Sense Agent', origin: 'teams', status: 'pending', confidence: 0.91,
    effect: 'Creates quote QT-10482-01 in the rating system and emails the quote letter to Jordan Ellis (Marsh & Partners).',
    draft: {
      to: ['jordan.ellis@marshpartners-demo.com'], cc: ['alex.morgan@northbridge-demo.com'],
      subject: 'Quote – Harborview Cold Storage LLC – Commercial Property',
      attachments: ['Quote_Harborview_QT-10482-01.pdf'],
      fields: [
        { label: 'Premium', value: '$228,500' }, { label: 'TIV', value: '$48,200,000' },
        { label: 'AOP Deductible', value: '$25,000' }, { label: 'Named Storm Ded.', value: '3% per location' },
        { label: 'Flood', value: '$10M agg / $100K ded' }, { label: 'Valid until', value: '30 days' },
      ],
      body:
        'Hi Jordan,\n\nThank you for the opportunity to quote **Harborview Cold Storage LLC**. We are pleased to offer the following terms:\n\n- **Premium:** $228,500 (excl. taxes & fees)\n- **Limit:** $48.2M blanket building, contents & BI (12 months ALS)\n- **Deductibles:** $25,000 AOP · 3% named storm per location · $100,000 flood\n- **Spoilage:** $2.5M sub-limit (ammonia contamination included)\n\n**Subject to:**\n1. Roof age confirmation for Locations 3 & 5 prior to binding\n2. Signed SOV\n\nThe full quote letter is attached. Terms are valid for 30 days.\n\nKind regards,\nAlex Morgan\nSenior Property Underwriter',
    },
    reasoning: [
      'Technical premium $228.5K vs. broker target $214K (+6.8%) — within the 10% negotiation band',
      'Applied 3% named-storm deductible per CAT-UG §1.2 for 34% coastal TIV',
      'Missing roof ages converted into a pre-bind subjectivity rather than blocking the quote',
    ],
  },
  {
    id: 'act_decline_bayou', kind: 'decline_letter', title: 'Decline letter – Bayou Petrochem',
    submissionId: 'sub_bayou', submissionRef: 'SUB-2026-10479', insuredName: 'Bayou Petrochem Services Inc.',
    createdAt: hoursAgo(1.2), createdBy: 'Sense Agent', origin: 'outlook', status: 'pending', confidence: 0.96,
    effect: 'Sets submission status to Declined (reason: Class – prohibited) and replies to Morgan Reyes in the original Outlook thread.',
    draft: {
      to: ['mreyes@gulfsouth-demo.com'],
      subject: 'RE: Submission – Bayou Petrochem Services – $112M TIV',
      fields: [{ label: 'Decline reason', value: 'Class outside appetite' }, { label: 'Secondary', value: 'Tier 1 wind accumulation' }],
      body:
        'Hi Morgan,\n\nThank you for submitting **Bayou Petrochem Services Inc.** for our consideration.\n\nAfter careful review we are unable to offer terms on this risk. Petrochemical processing operations fall outside our current property underwriting appetite, and the location\'s coastal wind exposure exceeds our accumulation guidelines for the Gulf region.\n\nWe appreciate you thinking of us and look forward to reviewing other opportunities — we are actively growing in **cold storage, food processing and light manufacturing** in the Southeast.\n\nBest regards,\nAlex Morgan',
    },
    reasoning: ['Prohibited class (PROP-UG §2.4) — hard rule failure', '100% TIV in Tier 1 wind', 'Kept tone constructive for a new broker relationship and pointed to target classes'],
  },
  {
    id: 'act_referral_coastal', kind: 'referral_note', title: 'Referral note – Coastal Breeze Hospitality',
    submissionId: 'sub_coastal', submissionRef: 'SUB-2026-10471', insuredName: 'Coastal Breeze Hospitality Group',
    createdAt: hoursAgo(26), createdBy: 'Sense Agent', origin: 'web', status: 'sent', confidence: 0.88,
    decidedAt: hoursAgo(25.5), decidedBy: 'Alex Morgan',
    effect: 'Posts referral to Daniel Kim (UW Manager) in Teams and sets status to Referred.',
    draft: {
      to: ['daniel.kim@northbridge-demo.com'], subject: 'Referral – Coastal Breeze Hospitality – $94M TIV',
      body: '**Referral requested:** TIV $94M exceeds my $75M authority.\n\n- Indicated premium $742K (target $690K)\n- 61% TIV within 1 mi of coast — propose 5% named-storm deductible on beachfront locations\n- Post-2002 construction, impact glazing\n\nRecommend: **approve** with wind deductible and $25M named-storm sub-limit.',
    },
    reasoning: ['Authority Matrix requires manager approval above $75M', 'Included mitigation proposal to speed decision'],
  },
  {
    id: 'act_info_meridian', kind: 'info_request', title: 'Info request – Meridian Tech Campus',
    submissionId: 'sub_meridian', submissionRef: 'SUB-2026-10477', insuredName: 'Meridian Tech Campus LP',
    createdAt: hoursAgo(2.5), createdBy: 'Sense Agent', origin: 'web', status: 'pending', confidence: 0.93,
    effect: 'Emails Casey Nguyen requesting the seismic PML study and sets status to Awaiting Info.',
    draft: {
      to: ['casey@pcwholesale-demo.com'], subject: 'Meridian Tech Campus – additional information needed',
      body: 'Hi Casey,\n\nThanks for sending Meridian Tech Campus. To complete our review of the $25M xs $25M layer, could you please provide:\n\n1. **Seismic PML study** (SEL/SUL) for all three buildings\n2. Confirmation of any seismic retrofits since 2010\n\nOnce received we can turn around an indication within 24 hours.\n\nThanks,\nAlex',
    },
    reasoning: ['CAT-UG §2.1 requires a PML study for EQ zone 1', 'Bay Area EQ PML at 92% of budget — need accurate SEL'],
  },
  {
    id: 'act_follow_ironclad', kind: 'broker_email', title: 'Broker follow-up – Ironclad Construction',
    submissionId: 'sub_ironclad', submissionRef: 'SUB-2026-10469', insuredName: 'Ironclad Construction Co.',
    createdAt: hoursAgo(3), createdBy: 'Sense Agent', origin: 'teams', status: 'pending', confidence: 0.9,
    effect: 'Sends a follow-up email to Casey Nguyen in the existing Outlook thread.',
    draft: {
      to: ['casey@pcwholesale-demo.com'], subject: 'RE: Ironclad Construction – outstanding items',
      body: 'Hi Casey,\n\nFollowing up on our request from Monday for Ironclad Construction. We still need:\n\n- Residential work % (last 3 years and projected)\n- A sample subcontractor agreement showing AI & hold-harmless wording\n\nThe effective date is in 33 days — if we can get these by Friday we\'ll have terms to you early next week.\n\nThanks,\nAlex',
    },
    reasoning: ['Info outstanding 70h — SLA at risk', 'Both items are hard requirements in GL-UG'],
  },
  {
    id: 'act_quote_granite', kind: 'quote', title: 'Renewal quote – Granite Peak Manufacturing',
    submissionId: 'sub_granite', submissionRef: 'SUB-2026-10431', insuredName: 'Granite Peak Manufacturing',
    createdAt: hoursAgo(100), createdBy: 'Sense Agent', origin: 'web', status: 'sent', confidence: 0.94,
    decidedAt: hoursAgo(99), decidedBy: 'Alex Morgan',
    effect: 'Quote QT-10431-01 issued and emailed to broker.',
    draft: { to: ['sam.w@hightower-demo.com'], subject: 'Renewal Quote – Granite Peak Manufacturing', body: 'Renewal terms attached at **$146,800** (+8% vs. expiring, exposure +6%).' },
    reasoning: ['Rate change +1.9% net of exposure'],
  },
  {
    id: 'act_decline_pinecrest_rej', kind: 'broker_email', title: 'Counter-offer – Pinecrest Charter Schools',
    submissionId: 'sub_pinecrest', submissionRef: 'SUB-2026-10415', insuredName: 'Pinecrest Charter Schools',
    createdAt: hoursAgo(180), createdBy: 'Sense Agent', origin: 'outlook', status: 'rejected', confidence: 0.62,
    decidedAt: hoursAgo(179), decidedBy: 'Alex Morgan',
    effect: 'Would have offered terms with A&M exclusion.',
    draft: { to: ['tbrooks@crestline-demo.com'], subject: 'Pinecrest – terms with A&M exclusion', body: 'Offer with abuse & molestation exclusion.' },
    reasoning: ['Low confidence — class is excluded'],
  },
];
