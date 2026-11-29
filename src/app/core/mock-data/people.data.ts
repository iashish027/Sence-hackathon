import { Broker, CurrentUser, Person } from '../models';

export const CURRENT_USER: CurrentUser = {
  id: 'u_alex',
  name: 'Alex Morgan',
  initials: 'AM',
  email: 'alex.morgan@northbridge-demo.com',
  title: 'Senior Property Underwriter',
  authorityLimit: 75_000_000,
  lobs: ['Commercial Property', 'General Liability', 'Cyber', 'Commercial Auto', 'Umbrella'],
};

export const UNDERWRITERS: Person[] = [
  { id: 'u_alex', name: 'Alex Morgan', initials: 'AM', email: CURRENT_USER.email, title: 'Senior Property Underwriter' },
  { id: 'u_priya', name: 'Priya Shah', initials: 'PS', email: 'priya.shah@northbridge-demo.com', title: 'Casualty Underwriter' },
  { id: 'u_daniel', name: 'Daniel Kim', initials: 'DK', email: 'daniel.kim@northbridge-demo.com', title: 'Underwriting Manager' },
  { id: 'u_maria', name: 'Maria Lopez', initials: 'ML', email: 'maria.lopez@northbridge-demo.com', title: 'Cyber Underwriter' },
];

export const BROKERS: Broker[] = [
  { name: 'Jordan Ellis', agency: 'Marsh & Partners', email: 'jordan.ellis@marshpartners-demo.com', phone: '(404) 555-0142', tier: 'Platinum', hitRatio: 0.34 },
  { name: 'Sam Whitaker', agency: 'Hightower Risk Advisors', email: 'sam.w@hightower-demo.com', phone: '(312) 555-0198', tier: 'Gold', hitRatio: 0.27 },
  { name: 'Taylor Brooks', agency: 'Crestline Insurance Brokers', email: 'tbrooks@crestline-demo.com', phone: '(214) 555-0110', tier: 'Gold', hitRatio: 0.22 },
  { name: 'Casey Nguyen', agency: 'Pacific Coast Wholesale', email: 'casey@pcwholesale-demo.com', phone: '(415) 555-0176', tier: 'Silver', hitRatio: 0.18 },
  { name: 'Riley Chen', agency: 'Atlantic Specialty Brokerage', email: 'riley.chen@atlanticsb-demo.com', phone: '(201) 555-0163', tier: 'Platinum', hitRatio: 0.31 },
  { name: 'Morgan Reyes', agency: 'Gulf South Risk', email: 'mreyes@gulfsouth-demo.com', phone: '(504) 555-0121', tier: 'New', hitRatio: 0.08 },
];
