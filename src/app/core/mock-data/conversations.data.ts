import { Conversation } from '../models';
import { hoursAgo } from './time';

export const CONVERSATIONS: Conversation[] = [
  {
    id: 'c_morning', title: 'Morning briefing', updatedAt: hoursAgo(3), channel: 'web',
    messages: [
      { id: 'm1', role: 'user', at: hoursAgo(3.1), content: 'What should I focus on this morning?' },
      {
        id: 'm2', role: 'assistant', at: hoursAgo(3),
        steps: [
          { id: 's1', tool: 'list_submissions', label: 'Checked 9 open submissions assigned to you', status: 'done' },
          { id: 's2', tool: 'check_sla', label: 'Checked SLA timers', status: 'done' },
        ],
        content:
          'Good morning Alex. Here is your focus list, ranked by urgency × value:\n\n1. **Northwind Pharma (renewal)**: the SLA is **breached**. A renewal quote at +4.6% is ready.\n2. **Harborview Cold Storage**: hot (88) and in appetite. About 7h of SLA left.\n3. **Bayou Petrochem**: out of appetite. A decline letter is drafted for your approval.\n4. **Coastal Breeze**: your referral to Daniel has been pending for 26h. Consider a nudge.\n\nShould I prepare the Northwind renewal quote now?',
        citations: [{ label: 'SUB-2026-10466', submissionId: 'sub_northwind' }, { label: 'SUB-2026-10482', submissionId: 'sub_harborview' }],
      },
    ],
  },
  {
    id: 'c_bayou', title: 'Bayou Petrochem – appetite check', updatedAt: hoursAgo(1.2), channel: 'outlook', submissionId: 'sub_bayou',
    messages: [
      { id: 'm1', role: 'user', at: hoursAgo(1.3), content: 'Is Bayou Petrochem in appetite? If not, draft a decline.' },
      {
        id: 'm2', role: 'assistant', at: hoursAgo(1.2),
        steps: [
          { id: 's1', tool: 'get_submission', label: 'Read SUB-2026-10479', status: 'done' },
          { id: 's2', tool: 'check_appetite', label: 'Checked PROP-UG & CAT-UG guidelines', status: 'done' },
          { id: 's3', tool: 'draft_decline_letter', label: 'Drafted decline letter', status: 'done' },
        ],
        content: 'No. Bayou Petrochem is **out of appetite**:\n\n- Petrochemical processing is a **prohibited class** (PROP-UG §2.4)\n- 100% of TIV is in Tier 1 wind, and the 5-yr loss ratio is 112%\n\nI drafted a constructive decline letter that points the broker to our target classes. It is waiting for your approval.',
        actionIds: ['act_decline_bayou'],
      },
    ],
  },
  {
    id: 'c_portfolio', title: 'Coastal exposure in Southeast', updatedAt: hoursAgo(26), channel: 'teams',
    messages: [
      { id: 'm1', role: 'user', at: hoursAgo(26.1), content: 'How much coastal TIV do we have in the Southeast pipeline?' },
      {
        id: 'm2', role: 'assistant', at: hoursAgo(26),
        content: 'Open Southeast submissions with locations within 5 mi of the coast:\n\n| Insured | State | Coastal TIV |\n|---|---|---|\n| Coastal Breeze | SC | $57.3M |\n| Harborview | GA | $16.4M |\n| Bayou Petrochem | LA | $112M |\n\nExcluding Bayou (out of appetite), that is **$73.7M** of coastal TIV.',
      },
    ],
  },
];

export const SUGGESTED_PROMPTS = [
  { icon: 'bi-sunrise', label: 'Morning briefing', prompt: 'What should I focus on today?' },
  { icon: 'bi-alarm', label: 'SLA risks', prompt: 'Which submissions are at risk of breaching SLA?' },
  { icon: 'bi-file-earmark-text', label: 'Prepare a quote', prompt: 'Prepare a quote for Harborview Cold Storage' },
  { icon: 'bi-x-octagon', label: 'Draft a decline', prompt: 'Draft a decline letter for Bayou Petrochem' },
  { icon: 'bi-arrow-up-right-square', label: 'Referral note', prompt: 'Write a referral note for Meridian Tech Campus' },
  { icon: 'bi-question-circle', label: 'Missing info', prompt: 'What information is missing on Lakeshore Logistics? Request it from the broker.' },
];
