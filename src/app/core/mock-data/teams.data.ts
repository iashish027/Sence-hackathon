import { TeamsChat } from '../models';
import { hoursAgo, minutesAgo } from './time';

const SENSE = { name: 'Sense', initials: 'S', isBot: true };
const ME = { name: 'Alex Morgan', initials: 'AM' };

export const TEAMS_CHATS: TeamsChat[] = [
  {
    id: 'tc_sense', name: 'Sense', kind: 'bot', preview: 'SLA breached – Northwind Pharma renewal', updatedAt: minutesAgo(12), unread: 3,
    messages: [
      {
        id: 'tm1', from: SENSE, at: hoursAgo(3),
        card: {
          kind: 'summary', title: 'Good morning, Alex ☀️', subtitle: 'Your underwriting briefing',
          facts: [
            { label: 'Open submissions', value: '9' }, { label: 'SLA at risk', value: '2' },
            { label: 'Approvals waiting', value: '4' }, { label: 'New since yesterday', value: '3' },
          ],
          actions: [{ label: 'Open dashboard', route: '/app/dashboard' }],
        },
      },
      {
        id: 'tm2', from: SENSE, at: minutesAgo(40),
        card: {
          kind: 'approval', accent: 'primary', title: 'Quote ready for approval',
          subtitle: 'Harborview Cold Storage LLC · SUB-2026-10482',
          facts: [{ label: 'Premium', value: '$228,500' }, { label: 'Target', value: '$214,000' }, { label: 'Confidence', value: '91%' }],
          body: 'Prepared from your request in this chat. Missing roof ages added as pre-bind subjectivities.',
          actions: [
            { label: 'Approve & send', style: 'primary', actionId: 'act_quote_harborview' },
            { label: 'Review', route: '/app/approvals' },
          ],
        },
      },
      { id: 'tm3', from: ME, at: minutesAgo(30), text: 'Anything else urgent?' },
      {
        id: 'tm4', from: SENSE, at: minutesAgo(12),
        card: {
          kind: 'nudge', accent: 'danger', title: 'SLA breached – Northwind Pharma renewal',
          subtitle: 'SUB-2026-10466 · Atlantic Specialty Brokerage',
          body: 'Renewal quote was due 4 hours ago. Account LR 11%. Suggested renewal at +4.6% ($181.9K).',
          actions: [
            { label: 'Prepare renewal quote', style: 'primary' },
            { label: 'Open in Sense', route: '/app/submissions/sub_northwind' },
          ],
        },
      },
    ],
  },
  {
    id: 'tc_channel', name: 'Property UW · Southeast', kind: 'channel', preview: 'Sense: New hot submission routed to Alex', updatedAt: hoursAgo(5), unread: 0,
    messages: [
      {
        id: 'tc1', from: SENSE, at: hoursAgo(5),
        card: {
          kind: 'submission', accent: 'success', title: 'New hot submission routed to Alex Morgan',
          subtitle: 'Harborview Cold Storage LLC · Commercial Property · GA',
          facts: [{ label: 'TIV', value: '$48.2M' }, { label: 'Triage', value: '88 · Hot' }, { label: 'Appetite', value: 'In appetite' }, { label: 'Broker', value: 'Marsh & Partners' }],
          actions: [{ label: 'Open submission', route: '/app/submissions/sub_harborview' }],
        },
      },
      { id: 'tc2', from: { name: 'Daniel Kim', initials: 'DK' }, at: hoursAgo(4.5), text: 'Nice one. Cold storage is exactly what we want in Savannah. 👍' },
    ],
  },
  {
    id: 'tc_daniel', name: 'Daniel Kim', kind: 'person', preview: 'Will look at Coastal Breeze this afternoon', updatedAt: hoursAgo(20), unread: 0,
    messages: [
      {
        id: 'td1', from: SENSE, at: hoursAgo(26),
        card: {
          kind: 'approval', accent: 'warning', title: 'Referral from Alex Morgan',
          subtitle: 'Coastal Breeze Hospitality Group · $94M TIV',
          body: 'TIV exceeds $75M authority. Recommend approve with 5% named-storm deductible on beachfront locations.',
          actions: [{ label: 'Approve referral', style: 'primary' }, { label: 'Decline', style: 'danger' }],
        },
      },
      { id: 'td2', from: { name: 'Daniel Kim', initials: 'DK' }, at: hoursAgo(20), text: 'Will look at Coastal Breeze this afternoon' },
    ],
  },
];
