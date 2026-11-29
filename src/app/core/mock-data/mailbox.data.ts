import { MailMessage } from '../models';
import { hoursAgo, minutesAgo } from './time';

const SIG = (name: string, agency: string, phone: string) =>
  `\n\nBest regards,\n${name}\n${agency}\n${phone}`;

/** Dummy Outlook messages from the shared submissions mailbox. */
export const MAIL_MESSAGES: MailMessage[] = [
  {
    id: 'msg_silverline', conversationId: 'conv_silverline',
    from: { name: 'Riley Chen', address: 'riley.chen@atlanticsb-demo.com' },
    to: ['submissions@northbridge-demo.com'],
    subject: 'New Submission – Silverline Marine Terminals – Property eff. 12/26',
    preview: 'Please find attached the submission for Silverline Marine Terminals, a port terminal operator in Newark…',
    body:
      'Hi team,\n\nPlease find attached the submission for Silverline Marine Terminals, a port terminal and warehouse operator at Port Newark, NJ. They are looking for a blanket property program with a TIV of approx. $61.5M across 4 locations.\n\nTarget premium is $248,000. Incumbent is non-renewing due to a portfolio exit from marine terminals. Clean loss history — loss runs attached.\n\nWe need terms by end of next week if possible.' +
      SIG('Riley Chen', 'Atlantic Specialty Brokerage', '(201) 555-0163'),
    receivedAt: minutesAgo(14), isRead: false, hasAttachments: true, importance: 'high', categories: [],
    attachments: [
      { id: 'a1', name: 'Silverline_ACORD125_140.pdf', contentType: 'application/pdf', sizeKb: 812 },
      { id: 'a2', name: 'Silverline_SOV_2026.xlsx', contentType: 'application/vnd.ms-excel', sizeKb: 146 },
      { id: 'a3', name: 'Silverline_LossRuns_5yr.pdf', contentType: 'application/pdf', sizeKb: 1290 },
    ],
    pipeline: { state: 'queued' },
  },
  {
    id: 'msg_cascade', conversationId: 'conv_cascade',
    from: { name: 'Casey Nguyen', address: 'casey@pcwholesale-demo.com' },
    to: ['submissions@northbridge-demo.com'],
    subject: 'Cascade Brewing Co. – property submission',
    preview: 'Attached is a new property submission for Cascade Brewing — 2 locations in Portland, OR…',
    body:
      'Hello,\n\nAttached is a new property submission for Cascade Brewing Co. — production brewery and taproom, 2 locations in Portland, OR. TIV $14.8M. Target $61K.\n\nLet me know if you need anything else.' +
      SIG('Casey Nguyen', 'Pacific Coast Wholesale', '(415) 555-0176'),
    receivedAt: minutesAgo(38), isRead: false, hasAttachments: true, importance: 'normal', categories: [],
    attachments: [
      { id: 'a1', name: 'Cascade_ACORD.pdf', contentType: 'application/pdf', sizeKb: 640 },
      { id: 'a2', name: 'Cascade_SOV.xlsx', contentType: 'application/vnd.ms-excel', sizeKb: 72 },
    ],
    pipeline: { state: 'queued' },
  },
  {
    id: 'msg_brightline', conversationId: 'conv_brightline',
    from: { name: 'Taylor Brooks', address: 'tbrooks@crestline-demo.com' },
    to: ['submissions@northbridge-demo.com'],
    subject: 'Cyber Submission: Brightline Dental Partners ($5M)',
    preview: 'Looking for $5M cyber limits for Brightline Dental Partners, a 24-office dental group in Texas…',
    body:
      'Hi,\n\nLooking for $5M cyber limits for Brightline Dental Partners, a 24-office dental group in Texas. Supplemental application and financials attached. They have MFA, EDR (CrowdStrike) and immutable backups.\n\nTarget premium around $58K.' +
      SIG('Taylor Brooks', 'Crestline Insurance Brokers', '(214) 555-0110'),
    receivedAt: hoursAgo(2), isRead: true, hasAttachments: true, importance: 'normal', categories: ['Sense: Processed'],
    attachments: [
      { id: 'a1', name: 'Brightline_CyberApp.pdf', contentType: 'application/pdf', sizeKb: 420, detectedType: 'Supplemental App' },
      { id: 'a2', name: 'Brightline_Financials.pdf', contentType: 'application/pdf', sizeKb: 980, detectedType: 'Financials' },
    ],
    pipeline: { state: 'completed', submissionId: 'sub_brightline', classification: 'New Business', confidence: 0.97 },
  },
  {
    id: 'msg_harborview', conversationId: 'conv_harborview',
    from: { name: 'Jordan Ellis', address: 'jordan.ellis@marshpartners-demo.com' },
    to: ['submissions@northbridge-demo.com'],
    subject: 'Harborview Cold Storage – Property Submission – Target $214K',
    preview: 'Sharing a great cold storage risk in Savannah — 6 locations, $48.2M TIV, clean losses…',
    body:
      'Team,\n\nSharing a great cold storage risk in Savannah — 6 locations, $48.2M TIV, clean losses. Insured has a robust ammonia PSM program and backup generators at every site.\n\nTarget premium $214K. Effective in 3 weeks.' +
      SIG('Jordan Ellis', 'Marsh & Partners', '(404) 555-0142'),
    receivedAt: hoursAgo(5), isRead: true, hasAttachments: true, importance: 'high', categories: ['Sense: Processed'],
    attachments: [
      { id: 'a1', name: 'Harborview_ACORD125.pdf', contentType: 'application/pdf', sizeKb: 760, detectedType: 'ACORD 125' },
      { id: 'a2', name: 'Harborview_SOV_2026.xlsx', contentType: 'application/vnd.ms-excel', sizeKb: 210, detectedType: 'SOV' },
      { id: 'a3', name: 'Harborview_LossRuns_5yr.pdf', contentType: 'application/pdf', sizeKb: 1440, detectedType: 'Loss Run' },
    ],
    pipeline: { state: 'completed', submissionId: 'sub_harborview', classification: 'New Business', confidence: 0.99 },
  },
  {
    id: 'msg_lakeshore_fu', conversationId: 'conv_lakeshore',
    from: { name: 'Sam Whitaker', address: 'sam.w@hightower-demo.com' },
    to: ['alex.morgan@northbridge-demo.com'],
    subject: 'RE: Lakeshore Logistics – info request',
    preview: 'Thanks for the quick turnaround. MVRs are being pulled — expect them by Thursday. VIN schedule attached…',
    body:
      'Thanks for the quick turnaround. MVRs are being pulled — expect them by Thursday. Vehicle schedule with VINs attached.\n\nCan you share an indication in the meantime?' +
      SIG('Sam Whitaker', 'Hightower Risk Advisors', '(312) 555-0198'),
    receivedAt: hoursAgo(3), isRead: false, hasAttachments: true, importance: 'normal', categories: ['Sense: Follow-up'],
    attachments: [{ id: 'a1', name: 'Lakeshore_VehicleSchedule.xlsx', contentType: 'application/vnd.ms-excel', sizeKb: 88, detectedType: 'Vehicle Schedule' }],
    pipeline: { state: 'completed', submissionId: 'sub_lakeshore', classification: 'Broker Follow-up', confidence: 0.94 },
  },
  {
    id: 'msg_bayou', conversationId: 'conv_bayou',
    from: { name: 'Morgan Reyes', address: 'mreyes@gulfsouth-demo.com' },
    to: ['submissions@northbridge-demo.com'],
    subject: 'Submission – Bayou Petrochem Services – $112M TIV',
    preview: 'Please consider the attached submission for Bayou Petrochem Services in Lake Charles, LA…',
    body:
      'Please consider the attached submission for Bayou Petrochem Services in Lake Charles, LA. $112M TIV across 4 processing units. Prior carrier non-renewed after the 2023 hurricane loss.' +
      SIG('Morgan Reyes', 'Gulf South Risk', '(504) 555-0121'),
    receivedAt: hoursAgo(9), isRead: true, hasAttachments: true, importance: 'normal', categories: ['Sense: Processed'],
    attachments: [
      { id: 'a1', name: 'Bayou_ACORD.pdf', contentType: 'application/pdf', sizeKb: 990, detectedType: 'ACORD 140' },
      { id: 'a2', name: 'Bayou_SOV.xlsx', contentType: 'application/vnd.ms-excel', sizeKb: 190, detectedType: 'SOV' },
    ],
    pipeline: { state: 'completed', submissionId: 'sub_bayou', classification: 'New Business', confidence: 0.98 },
  },
  {
    id: 'msg_meridian', conversationId: 'conv_meridian',
    from: { name: 'Casey Nguyen', address: 'casey@pcwholesale-demo.com' },
    to: ['submissions@northbridge-demo.com'],
    subject: 'Meridian Tech Campus – $25M xs $25M property',
    preview: 'Looking for excess participation on Meridian Tech Campus in San Jose…',
    body: 'Looking for excess participation on Meridian Tech Campus in San Jose. $25M xs $25M, EQ included.' + SIG('Casey Nguyen', 'Pacific Coast Wholesale', '(415) 555-0176'),
    receivedAt: hoursAgo(20), isRead: true, hasAttachments: true, importance: 'normal', categories: ['Sense: Processed'],
    attachments: [{ id: 'a1', name: 'Meridian_Submission.pdf', contentType: 'application/pdf', sizeKb: 1820, detectedType: 'ACORD 140' }],
    pipeline: { state: 'completed', submissionId: 'sub_meridian', classification: 'New Business', confidence: 0.96 },
  },
  {
    id: 'msg_coastal', conversationId: 'conv_coastal',
    from: { name: 'Taylor Brooks', address: 'tbrooks@crestline-demo.com' },
    to: ['submissions@northbridge-demo.com'],
    subject: 'Coastal Breeze Hospitality – Property – 5 hotels',
    preview: 'Five-hotel schedule on the Grand Strand, $94M TIV…',
    body: 'Five-hotel schedule on the Grand Strand, $94M TIV. Post-2002 construction with impact glass throughout.' + SIG('Taylor Brooks', 'Crestline Insurance Brokers', '(214) 555-0110'),
    receivedAt: hoursAgo(30), isRead: true, hasAttachments: true, importance: 'normal', categories: ['Sense: Processed'],
    attachments: [{ id: 'a1', name: 'CoastalBreeze_SOV.xlsx', contentType: 'application/vnd.ms-excel', sizeKb: 160, detectedType: 'SOV' }],
    pipeline: { state: 'completed', submissionId: 'sub_coastal', classification: 'New Business', confidence: 0.97 },
  },
  {
    id: 'msg_northwind', conversationId: 'conv_northwind',
    from: { name: 'Riley Chen', address: 'riley.chen@atlanticsb-demo.com' },
    to: ['submissions@northbridge-demo.com'],
    subject: 'Renewal – Northwind Pharma Distribution – exp. soon',
    preview: 'Renewal submission attached. Updated SOV (+3.1% TIV). No losses this term…',
    body: 'Renewal submission attached. Updated SOV (+3.1% TIV). No losses this term. Please send renewal terms ASAP.' + SIG('Riley Chen', 'Atlantic Specialty Brokerage', '(201) 555-0163'),
    receivedAt: hoursAgo(52), isRead: true, hasAttachments: true, importance: 'high', categories: ['Sense: Processed'],
    attachments: [{ id: 'a1', name: 'Northwind_SOV_Renewal.xlsx', contentType: 'application/vnd.ms-excel', sizeKb: 98, detectedType: 'SOV' }],
    pipeline: { state: 'completed', submissionId: 'sub_northwind', classification: 'Renewal', confidence: 0.99 },
  },
  {
    id: 'msg_newsletter', conversationId: 'conv_news',
    from: { name: 'Insurance Journal', address: 'newsletter@ij-demo.com' },
    to: ['submissions@northbridge-demo.com'],
    subject: 'This week in E&S: property rates soften in Q4',
    preview: 'Property rates continued to moderate in Q4 as capacity returned to the market…',
    body: 'Property rates continued to moderate in Q4 as capacity returned to the market…',
    receivedAt: hoursAgo(11), isRead: true, hasAttachments: false, importance: 'low', categories: [],
    attachments: [],
    pipeline: { state: 'not_submission', classification: 'Other', confidence: 0.99 },
  },
  {
    id: 'msg_lakeshore', conversationId: 'conv_lakeshore',
    from: { name: 'Sam Whitaker', address: 'sam.w@hightower-demo.com' },
    to: ['submissions@northbridge-demo.com'],
    subject: 'Lakeshore Logistics Group – Auto – 85 units',
    preview: 'New auto submission for Lakeshore Logistics — 85 power units, dry van…',
    body: 'New auto submission for Lakeshore Logistics — 85 power units, dry van, Joliet IL. Target $410K.' + SIG('Sam Whitaker', 'Hightower Risk Advisors', '(312) 555-0198'),
    receivedAt: hoursAgo(28), isRead: true, hasAttachments: true, importance: 'normal', categories: ['Sense: Processed'],
    attachments: [{ id: 'a1', name: 'Lakeshore_AutoApp.pdf', contentType: 'application/pdf', sizeKb: 540, detectedType: 'Supplemental App' }],
    pipeline: { state: 'completed', submissionId: 'sub_lakeshore', classification: 'New Business', confidence: 0.95 },
  },
];
