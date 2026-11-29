import { SubmissionSeed } from './submission.factory';

/* --------------------------------------------------------------------------
   Dummy submissions. Each seed is expanded by buildSubmission().
   -------------------------------------------------------------------------- */

export const SUBMISSION_SEEDS: SubmissionSeed[] = [
  {
    id: 'sub_harborview', reference: 'SUB-2026-10482', insuredName: 'Harborview Cold Storage LLC',
    lob: 'Commercial Property', status: 'in_review', priority: 'high', brokerIdx: 0, uwIdx: 0,
    receivedHoursAgo: 5, effectiveInDays: 21, slaInHours: 7, industry: 'Refrigerated Warehousing', naics: '493120',
    state: 'GA', city: 'Savannah', revenue: 62_000_000, employees: 310, years: 18, tiv: 48_200_000, locations: 6,
    limit: '$48.2M blanket', targetPremium: 214_000, indicatedPremium: 228_500, construction: 'Masonry Non-Combustible',
    occupancy: 'Cold storage warehouse', coastal: true, lossProfile: 'clean', sourceEmailId: 'msg_harborview',
    tags: ['Target class', 'Platinum broker'],
    triage: {
      score: 88,
      recommendation: 'Prioritise — target class from a Platinum broker with a clean 5-year loss history. Quote within 24h.',
      factors: [
        { label: 'Target class (Cold storage)', impact: 18, detail: 'Class 493120 is a 2026 growth target in the Southeast portfolio plan' },
        { label: 'Loss history', impact: 14, detail: '5-yr loss ratio 6% — well below 45% threshold' },
        { label: 'Broker relationship', impact: 10, detail: 'Marsh & Partners — Platinum tier, 34% hit ratio' },
        { label: 'Wind exposure', impact: -6, detail: '2 of 6 locations within 5 mi of coast (Tier 2 wind)' },
        { label: 'Data completeness', impact: -3, detail: 'Roof age missing on 2 locations' },
      ],
    },
    appetite: {
      fit: 'in', score: 86, summary: 'In appetite. All hard rules pass; one soft rule (coastal concentration) needs a deductible check.',
      rules: [
        { rule: 'Occupancy class is eligible', result: 'pass', detail: 'Refrigerated warehousing — Preferred', guidelineRef: 'PROP-UG §2.1' },
        { rule: 'TIV within authority ($75M)', result: 'pass', detail: '$48.2M TIV', guidelineRef: 'Authority Matrix' },
        { rule: 'Construction ≥ Joisted Masonry', result: 'pass', detail: 'All locations MNC / Fire Resistive', guidelineRef: 'PROP-UG §3.4' },
        { rule: 'Sprinklered ≥ 75% TIV', result: 'pass', detail: '91% of TIV sprinklered', guidelineRef: 'PROP-UG §3.6' },
        { rule: 'Coastal TIV concentration < 40%', result: 'warn', detail: '34% of TIV within 5 mi — requires 3% named-storm deductible', guidelineRef: 'CAT-UG §1.2' },
        { rule: '5-yr loss ratio < 45%', result: 'pass', detail: '6% loss ratio', guidelineRef: 'PROP-UG §5.1' },
      ],
    },
    risk: {
      headline: 'Well-protected cold-storage portfolio with modest coastal wind exposure',
      narrative:
        'Harborview operates six refrigerated warehouses around the Port of Savannah. Buildings are predominantly masonry non-combustible (avg. year built 2004) with 91% of TIV sprinklered and ammonia refrigeration systems under a documented PSM program. Two locations (34% of TIV) sit within 5 miles of the coast, creating named-storm accumulation. Loss history is clean with one minor water claim in 5 years.',
      strengths: ['91% of TIV sprinklered with central-station alarms', 'Clean 5-yr loss history (LR 6%)', 'Documented ammonia PSM & backup generators', 'Long-tenured management (18 yrs)'],
      concerns: ['34% TIV concentration in Tier 2 wind zone', 'Spoilage / BI exposure from refrigeration failure', 'Roof age missing on 2 locations'],
      catExposure: [
        { peril: 'Named Windstorm', level: 'High' }, { peril: 'Storm Surge', level: 'Moderate' },
        { peril: 'Flood', level: 'Moderate' }, { peril: 'Earthquake', level: 'Low' }, { peril: 'Severe Convective', level: 'Moderate' },
      ],
    },
    missing: [
      { field: 'Roof age – Loc 3 & Loc 5', importance: 'required', reason: 'Needed for wind rating and roof-age deductible' },
      { field: 'Spoilage coverage limit', importance: 'recommended', reason: 'Broker did not specify a spoilage sub-limit' },
    ],
  },
  {
    id: 'sub_northwind', reference: 'SUB-2026-10466', insuredName: 'Northwind Pharma Distribution', isRenewal: true,
    lob: 'Commercial Property', status: 'in_review', priority: 'high', brokerIdx: 4, uwIdx: 0,
    receivedHoursAgo: 52, effectiveInDays: 9, slaInHours: -4, industry: 'Pharmaceutical Wholesale', naics: '424210',
    state: 'NJ', city: 'Edison', revenue: 140_000_000, employees: 520, years: 27, tiv: 58_400_000, locations: 3,
    limit: '$58.4M blanket', targetPremium: 176_000, expiringPremium: 168_200, indicatedPremium: 181_900,
    construction: 'Fire Resistive', occupancy: 'Pharma distribution center', lossProfile: 'clean', sourceEmailId: 'msg_northwind',
    tags: ['Renewal', 'SLA breached'],
    triage: {
      score: 84,
      recommendation: 'Renewal of a profitable account — SLA already breached. Issue renewal quote today at +4.6% rate.',
      factors: [
        { label: 'Renewal – 4 yrs with us', impact: 16, detail: 'Account loss ratio 11% since inception' },
        { label: 'Construction quality', impact: 12, detail: 'Fire resistive, ESFR sprinklers throughout' },
        { label: 'Broker relationship', impact: 8, detail: 'Atlantic Specialty — Platinum' },
        { label: 'SLA breached', impact: -4, detail: 'Renewal quote was due 4 hours ago' },
      ],
    },
    appetite: {
      fit: 'in', score: 92, summary: 'In appetite — renewal meets all guidelines.',
      rules: [
        { rule: 'Occupancy class is eligible', result: 'pass', detail: 'Pharma wholesale — Preferred', guidelineRef: 'PROP-UG §2.1' },
        { rule: 'TIV within authority ($75M)', result: 'pass', detail: '$58.4M TIV', guidelineRef: 'Authority Matrix' },
        { rule: 'Sprinklered ≥ 75% TIV', result: 'pass', detail: '100% ESFR', guidelineRef: 'PROP-UG §3.6' },
        { rule: 'Rate adequacy vs. technical', result: 'pass', detail: 'Target premium at 97% of technical', guidelineRef: 'Pricing Guide' },
      ],
    },
    risk: {
      headline: 'Profitable renewal — fire-resistive pharma DCs with strong protection',
      narrative:
        'Three fire-resistive distribution centers in central New Jersey storing temperature-controlled pharmaceuticals. ESFR sprinklers, 24/7 security and FM-approved roofs. Exposure largely unchanged vs. expiring (+3.1% TIV). Account has been with us four years with an 11% loss ratio.',
      strengths: ['100% ESFR sprinklered', 'Exposure stable vs. expiring', '4-year account LR 11%'],
      concerns: ['High-value stock concentration (theft)', 'Temperature-control BI dependency'],
      catExposure: [
        { peril: 'Named Windstorm', level: 'Moderate' }, { peril: 'Flood', level: 'Low' },
        { peril: 'Earthquake', level: 'Low' }, { peril: 'Severe Convective', level: 'Moderate' },
      ],
    },
    missing: [],
  },
  {
    id: 'sub_bayou', reference: 'SUB-2026-10479', insuredName: 'Bayou Petrochem Services Inc.',
    lob: 'Commercial Property', status: 'in_review', priority: 'medium', brokerIdx: 5, uwIdx: 0,
    receivedHoursAgo: 9, effectiveInDays: 30, slaInHours: 15, industry: 'Petrochemical Processing', naics: '325110',
    state: 'LA', city: 'Lake Charles', revenue: 210_000_000, employees: 640, years: 9, tiv: 112_000_000, locations: 4,
    limit: '$112M blanket', targetPremium: 1_150_000, construction: 'Non-Combustible', occupancy: 'Petrochemical plant',
    coastal: true, lossProfile: 'adverse', sourceEmailId: 'msg_bayou', tags: ['Out of appetite', 'Exceeds authority'],
    triage: {
      score: 24,
      recommendation: 'Recommend decline — prohibited class with Tier 1 wind and adverse loss history.',
      factors: [
        { label: 'Prohibited class', impact: -30, detail: 'Petrochemical processing is excluded under PROP-UG §2.4' },
        { label: 'Tier 1 wind', impact: -18, detail: 'All locations within 15 mi of Gulf coast' },
        { label: 'Loss history', impact: -14, detail: '5-yr LR 112% incl. 2023 named-storm loss' },
        { label: 'TIV exceeds authority', impact: -8, detail: '$112M vs. $75M authority' },
        { label: 'New broker', impact: -2, detail: 'Gulf South Risk — first submission' },
      ],
    },
    appetite: {
      fit: 'out', score: 14, summary: 'Out of appetite — prohibited occupancy and Tier 1 wind accumulation.',
      rules: [
        { rule: 'Occupancy class is eligible', result: 'fail', detail: 'Petrochemical processing — Prohibited', guidelineRef: 'PROP-UG §2.4' },
        { rule: 'TIV within authority ($75M)', result: 'fail', detail: '$112M TIV', guidelineRef: 'Authority Matrix' },
        { rule: 'Coastal TIV concentration < 40%', result: 'fail', detail: '100% of TIV in Tier 1 wind', guidelineRef: 'CAT-UG §1.2' },
        { rule: '5-yr loss ratio < 45%', result: 'fail', detail: '112% loss ratio', guidelineRef: 'PROP-UG §5.1' },
        { rule: 'Sprinklered ≥ 75% TIV', result: 'warn', detail: 'Deluge systems at 2 of 4 units', guidelineRef: 'PROP-UG §3.6' },
      ],
    },
    risk: {
      headline: 'Heavy-hazard petrochemical risk in Tier 1 wind — outside appetite',
      narrative:
        'Four processing units in Lake Charles, LA handling ethylene derivatives. Facility suffered a $9.8M named-storm loss in 2023 (Hurricane BI + roof). Process-safety documentation provided but recent OSHA citations noted in web intel. Exposure profile and class are outside our property guidelines.',
      strengths: ['Process safety management program in place', 'On-site fire brigade'],
      concerns: ['Prohibited class', '100% TIV in Tier 1 wind zone', '2023 named-storm loss $9.8M', 'OSHA citations (2025) found in web intel'],
      catExposure: [
        { peril: 'Named Windstorm', level: 'Severe' }, { peril: 'Storm Surge', level: 'High' },
        { peril: 'Flood', level: 'High' }, { peril: 'Earthquake', level: 'Low' },
      ],
    },
    missing: [{ field: 'Process hazard analysis (PHA)', importance: 'recommended', reason: 'Only needed if referred to E&S partner' }],
  },
  {
    id: 'sub_coastal', reference: 'SUB-2026-10471', insuredName: 'Coastal Breeze Hospitality Group',
    lob: 'Commercial Property', status: 'referred', priority: 'high', brokerIdx: 2, uwIdx: 0,
    receivedHoursAgo: 30, effectiveInDays: 18, slaInHours: 10, industry: 'Hotels & Resorts', naics: '721110',
    state: 'SC', city: 'Myrtle Beach', revenue: 88_000_000, employees: 900, years: 22, tiv: 94_000_000, locations: 5,
    limit: '$94M blanket', targetPremium: 690_000, indicatedPremium: 742_000, construction: 'Masonry Non-Combustible',
    occupancy: 'Beachfront hotel', coastal: true, lossProfile: 'moderate', sourceEmailId: 'msg_coastal',
    tags: ['Referral pending', 'Exceeds authority'],
    triage: {
      score: 61,
      recommendation: 'Attractive premium but exceeds authority and wind accumulation — referral to UW Manager required.',
      factors: [
        { label: 'Premium size', impact: 12, detail: '$690K target — top-decile account' },
        { label: 'Broker relationship', impact: 6, detail: 'Crestline — Gold tier' },
        { label: 'TIV exceeds authority', impact: -10, detail: '$94M vs. $75M personal authority' },
        { label: 'Coastal wind', impact: -12, detail: '3 beachfront locations (Tier 1)' },
      ],
    },
    appetite: {
      fit: 'borderline', score: 58, summary: 'Borderline — eligible class but exceeds authority and coastal concentration.',
      rules: [
        { rule: 'Occupancy class is eligible', result: 'pass', detail: 'Hospitality — Acceptable', guidelineRef: 'PROP-UG §2.1' },
        { rule: 'TIV within authority ($75M)', result: 'fail', detail: '$94M — referral required', guidelineRef: 'Authority Matrix' },
        { rule: 'Coastal TIV concentration < 40%', result: 'warn', detail: '61% within 1 mi of coast', guidelineRef: 'CAT-UG §1.2' },
        { rule: 'Construction ≥ Joisted Masonry', result: 'pass', detail: 'MNC, post-2002 building code', guidelineRef: 'PROP-UG §3.4' },
      ],
    },
    risk: {
      headline: 'Large beachfront hospitality schedule — premium-attractive, wind-heavy',
      narrative:
        'Five hotels along the Grand Strand, three directly beachfront. Buildings were constructed post-2002 to modern wind codes with impact-rated glazing. Moderate loss history driven by a 2024 wind claim ($1.2M). Requires referral given TIV above personal authority.',
      strengths: ['Post-2002 wind-code construction', 'Impact glazing & roof straps', 'Strong revenue & occupancy'],
      concerns: ['61% TIV within 1 mi of coast', 'Exceeds personal authority', '2024 wind claim $1.2M'],
      catExposure: [
        { peril: 'Named Windstorm', level: 'Severe' }, { peril: 'Storm Surge', level: 'High' },
        { peril: 'Flood', level: 'High' }, { peril: 'Earthquake', level: 'Moderate' },
      ],
    },
    missing: [{ field: 'Wind mitigation inspection reports', importance: 'required', reason: 'Needed to apply wind credits' }],
  },
  {
    id: 'sub_granite', reference: 'SUB-2026-10431', insuredName: 'Granite Peak Manufacturing', isRenewal: true,
    lob: 'Commercial Property', status: 'quoted', priority: 'medium', brokerIdx: 1, uwIdx: 0,
    receivedHoursAgo: 120, effectiveInDays: 26, slaInHours: 40, industry: 'Metal Fabrication', naics: '332710',
    state: 'OH', city: 'Columbus', revenue: 54_000_000, employees: 280, years: 31, tiv: 36_500_000, locations: 4,
    limit: '$36.5M blanket', targetPremium: 142_000, expiringPremium: 131_400, indicatedPremium: 146_800,
    construction: 'Non-Combustible', occupancy: 'Machine shop', lossProfile: 'clean', tags: ['Renewal', 'Quoted'],
    triage: {
      score: 82, recommendation: 'Quoted at +8% — awaiting broker response.',
      factors: [
        { label: 'Renewal – 6 yrs', impact: 14, detail: 'Account LR 18%' },
        { label: 'Inland location', impact: 8, detail: 'No coastal/quake exposure' },
        { label: 'Hot work exposure', impact: -4, detail: 'Welding operations at 3 locations' },
      ],
    },
    appetite: {
      fit: 'in', score: 84, summary: 'In appetite.',
      rules: [
        { rule: 'Occupancy class is eligible', result: 'pass', detail: 'Metalworking — Acceptable', guidelineRef: 'PROP-UG §2.1' },
        { rule: 'Hot-work permit program', result: 'pass', detail: 'Documented', guidelineRef: 'PROP-UG §4.2' },
      ],
    },
    risk: {
      headline: 'Long-standing manufacturing renewal with good housekeeping',
      narrative: 'Four non-combustible fabrication plants in central Ohio. Strong hot-work controls and recent sprinkler upgrades. Exposure up 6% from new CNC equipment.',
      strengths: ['6-year account history', 'Sprinkler upgrades in 2025'], concerns: ['Hot work', 'Severe convective storm (hail)'],
      catExposure: [{ peril: 'Severe Convective', level: 'High' }, { peril: 'Earthquake', level: 'Low' }, { peril: 'Flood', level: 'Low' }],
    },
    missing: [],
  },
  {
    id: 'sub_lakeshore', reference: 'SUB-2026-10474', insuredName: 'Lakeshore Logistics Group',
    lob: 'Commercial Auto', status: 'awaiting_info', priority: 'medium', brokerIdx: 1, uwIdx: 1,
    receivedHoursAgo: 28, effectiveInDays: 15, slaInHours: 30, industry: 'General Freight Trucking', naics: '484121',
    state: 'IL', city: 'Joliet', revenue: 38_000_000, employees: 160, years: 12, tiv: 8_500_000, locations: 2,
    limit: '$1M CSL', targetPremium: 410_000, lossProfile: 'moderate', sourceEmailId: 'msg_lakeshore',
    tags: ['Awaiting broker'],
    triage: {
      score: 63, recommendation: 'Workable fleet once MVRs are received — follow up with broker.',
      factors: [
        { label: 'Fleet size sweet spot', impact: 10, detail: '85 power units' },
        { label: 'Radius of operations', impact: -6, detail: '35% long-haul (>500 mi)' },
        { label: 'Missing MVRs', impact: -8, detail: 'Driver MVRs not provided' },
      ],
    },
    appetite: {
      fit: 'borderline', score: 61, summary: 'Borderline pending driver MVR review.',
      rules: [
        { rule: 'Fleet ≤ 150 power units', result: 'pass', detail: '85 units', guidelineRef: 'AUTO-UG §1.1' },
        { rule: 'Long-haul ≤ 40%', result: 'pass', detail: '35%', guidelineRef: 'AUTO-UG §1.4' },
        { rule: 'Driver MVR review', result: 'warn', detail: 'MVRs missing', guidelineRef: 'AUTO-UG §2.2' },
        { rule: 'CSA BASIC scores', result: 'warn', detail: 'Unsafe Driving percentile 62%', guidelineRef: 'AUTO-UG §2.5' },
      ],
    },
    risk: {
      headline: 'Mid-size regional fleet — telematics in place, driver data outstanding',
      narrative: 'Dry-van carrier with 85 power units out of Joliet, IL. Telematics and dash cams across the fleet. Two at-fault accidents in the last 3 years. MVRs needed before indication.',
      strengths: ['Fleet-wide telematics', 'Dedicated safety director'], concerns: ['CSA Unsafe Driving 62%', 'Missing MVRs', '2 at-fault accidents (3 yrs)'],
      catExposure: [{ peril: 'Severe Convective', level: 'Moderate' }],
    },
    missing: [
      { field: 'Driver MVRs (all drivers)', importance: 'required', reason: 'Required by AUTO-UG §2.2', requestedAt: '' },
      { field: 'Vehicle schedule with VINs', importance: 'required', reason: 'Needed for physical damage rating', requestedAt: '' },
      { field: 'IFTA mileage by state', importance: 'recommended', reason: 'Supports radius verification' },
    ],
  },
  {
    id: 'sub_brightline', reference: 'SUB-2026-10485', insuredName: 'Brightline Dental Partners',
    lob: 'Cyber', status: 'new', priority: 'medium', brokerIdx: 2, uwIdx: 3,
    receivedHoursAgo: 2, effectiveInDays: 25, slaInHours: 46, industry: 'Dental Practice Group', naics: '621210',
    state: 'TX', city: 'Austin', revenue: 42_000_000, employees: 380, years: 8, tiv: 42_000_000, locations: 24,
    limit: '$5M aggregate', targetPremium: 58_000, lossProfile: 'clean', sourceEmailId: 'msg_brightline', tags: ['New'],
    triage: {
      score: 79, recommendation: 'Good cyber hygiene for healthcare — quote with ransomware sub-limit.',
      factors: [
        { label: 'MFA & EDR deployed', impact: 14, detail: 'MFA on email/remote access, CrowdStrike EDR' },
        { label: 'Healthcare PHI', impact: -6, detail: '~410K patient records' },
        { label: 'Immutable backups', impact: 8, detail: 'Offline backups tested quarterly' },
      ],
    },
    appetite: {
      fit: 'in', score: 80, summary: 'In appetite with standard healthcare conditions.',
      rules: [
        { rule: 'MFA on remote access & email', result: 'pass', detail: 'Confirmed in supplemental app', guidelineRef: 'CYB-UG §3.1' },
        { rule: 'EDR deployed', result: 'pass', detail: 'CrowdStrike Falcon', guidelineRef: 'CYB-UG §3.3' },
        { rule: 'Revenue ≤ $250M', result: 'pass', detail: '$42M', guidelineRef: 'CYB-UG §1.1' },
        { rule: 'PHI record count', result: 'warn', detail: '410K records — ransomware co-insurance applies', guidelineRef: 'CYB-UG §4.2' },
      ],
    },
    risk: {
      headline: 'Healthcare cyber risk with strong controls',
      narrative: '24-office dental group managing ~410K patient records. Good control environment: MFA, EDR, immutable backups, annual pen-test. No prior incidents.',
      strengths: ['MFA + EDR', 'Tested immutable backups', 'No prior incidents'], concerns: ['PHI volume', 'Third-party practice-management vendor dependency'],
      catExposure: [{ peril: 'Ransomware', level: 'Moderate' }, { peril: 'Data Breach', level: 'Moderate' }],
    },
    missing: [{ field: 'Incident response plan', importance: 'recommended', reason: 'Credit available if tested IRP provided' }],
  },
  {
    id: 'sub_meridian', reference: 'SUB-2026-10477', insuredName: 'Meridian Tech Campus LP',
    lob: 'Commercial Property', status: 'in_review', priority: 'medium', brokerIdx: 3, uwIdx: 0,
    receivedHoursAgo: 20, effectiveInDays: 40, slaInHours: 28, industry: 'Office / R&D Campus', naics: '531120',
    state: 'CA', city: 'San Jose', revenue: 31_000_000, employees: 45, years: 14, tiv: 68_000_000, locations: 3,
    limit: '$25M xs $25M', targetPremium: 205_000, construction: 'Fire Resistive', occupancy: 'Office / R&D',
    lossProfile: 'clean', sourceEmailId: 'msg_meridian', tags: ['Earthquake'],
    triage: {
      score: 62, recommendation: 'Consider excess layer participation with EQ sub-limit.',
      factors: [
        { label: 'Clean loss history', impact: 10, detail: 'No losses in 5 years' },
        { label: 'Earthquake zone', impact: -14, detail: 'Within 6 mi of Hayward fault' },
        { label: 'Excess layer', impact: 4, detail: 'Attaching at $25M reduces frequency' },
      ],
    },
    appetite: {
      fit: 'borderline', score: 64, summary: 'Borderline — EQ accumulation in Bay Area portfolio near cap.',
      rules: [
        { rule: 'Occupancy class is eligible', result: 'pass', detail: 'Office — Preferred', guidelineRef: 'PROP-UG §2.1' },
        { rule: 'EQ zone PML within budget', result: 'warn', detail: 'Bay Area EQ PML at 92% of budget', guidelineRef: 'CAT-UG §2.1' },
        { rule: 'Construction ≥ Joisted Masonry', result: 'pass', detail: 'Fire resistive, post-1994', guidelineRef: 'PROP-UG §3.4' },
      ],
    },
    risk: {
      headline: 'Modern R&D campus, clean history — earthquake accumulation is the constraint',
      narrative: 'Three post-1994 fire-resistive buildings with seismic bracing. Tenants are mostly tech R&D firms. EQ is the dominant peril; our Bay Area PML is near budget.',
      strengths: ['Post-1994 seismic code', 'Clean 5-yr history'], concerns: ['EQ accumulation', 'High-value lab equipment'],
      catExposure: [{ peril: 'Earthquake', level: 'Severe' }, { peril: 'Wildfire', level: 'Moderate' }, { peril: 'Flood', level: 'Low' }],
    },
    missing: [{ field: 'Seismic PML study', importance: 'required', reason: 'Required for EQ zone 1 risks' }],
  },
  {
    id: 'sub_ironclad', reference: 'SUB-2026-10469', insuredName: 'Ironclad Construction Co.',
    lob: 'General Liability', status: 'awaiting_info', priority: 'low', brokerIdx: 3, uwIdx: 1,
    receivedHoursAgo: 70, effectiveInDays: 33, slaInHours: 20, industry: 'Commercial General Contractor', naics: '236220',
    state: 'AZ', city: 'Phoenix', revenue: 74_000_000, employees: 210, years: 16, tiv: 74_000_000, locations: 1,
    limit: '$1M / $2M', targetPremium: 265_000, lossProfile: 'moderate', tags: ['Broker follow-up due'],
    triage: {
      score: 55, recommendation: 'Need residential % and subcontractor agreements before quoting.',
      factors: [
        { label: 'Commercial GC', impact: 8, detail: 'Mostly commercial projects' },
        { label: 'Residential work', impact: -10, detail: 'Unknown residential %' },
        { label: 'Subcontracted cost', impact: -4, detail: '62% subcontracted' },
      ],
    },
    appetite: {
      fit: 'borderline', score: 57, summary: 'Borderline until residential share confirmed (< 15%).',
      rules: [
        { rule: 'Residential work < 15%', result: 'warn', detail: 'Not disclosed', guidelineRef: 'GL-UG §3.2' },
        { rule: 'Sub agreements with AI/HH', result: 'warn', detail: 'Not provided', guidelineRef: 'GL-UG §3.5' },
        { rule: 'No wrap-up participation', result: 'pass', detail: 'Confirmed', guidelineRef: 'GL-UG §3.7' },
      ],
    },
    risk: {
      headline: 'Commercial GC with high subcontracting — contract terms outstanding',
      narrative: 'Phoenix-based GC building tilt-up warehouses and retail. 62% of costs subcontracted. Need contract templates and residential split.',
      strengths: ['Experienced safety program (EMR 0.82)'], concerns: ['Residential % unknown', 'High subcontracting'],
      catExposure: [{ peril: 'Severe Convective', level: 'Low' }],
    },
    missing: [
      { field: 'Residential work %', importance: 'required', reason: 'GL-UG §3.2 hard limit', requestedAt: '' },
      { field: 'Subcontractor agreement sample', importance: 'required', reason: 'Verify AI / hold-harmless', requestedAt: '' },
    ],
  },
  {
    id: 'sub_evergreen', reference: 'SUB-2026-10402', insuredName: 'Evergreen Organic Foods',
    lob: 'Commercial Property', status: 'bound', priority: 'low', brokerIdx: 3, uwIdx: 0,
    receivedHoursAgo: 260, effectiveInDays: 3, slaInHours: 100, industry: 'Food Processing', naics: '311991',
    state: 'WA', city: 'Tacoma', revenue: 46_000_000, employees: 230, years: 11, tiv: 22_400_000, locations: 2,
    limit: '$22.4M blanket', targetPremium: 96_000, indicatedPremium: 99_500, lossProfile: 'clean', tags: ['Bound'],
    triage: {
      score: 76, recommendation: 'Bound.',
      factors: [{ label: 'Target class', impact: 12, detail: 'Food processing growth target' }, { label: 'Earthquake', impact: -6, detail: 'Cascadia exposure' }],
    },
    appetite: { fit: 'in', score: 78, summary: 'In appetite.', rules: [{ rule: 'Occupancy class is eligible', result: 'pass', detail: 'Food processing', guidelineRef: 'PROP-UG §2.1' }] },
    risk: {
      headline: 'Food processor with good protection', narrative: 'Two plants in Tacoma. Bound at $99.5K.',
      strengths: ['Sprinklered'], concerns: ['EQ'], catExposure: [{ peril: 'Earthquake', level: 'High' }],
    },
    missing: [],
  },
  {
    id: 'sub_pinecrest', reference: 'SUB-2026-10415', insuredName: 'Pinecrest Charter Schools',
    lob: 'Umbrella', status: 'declined', priority: 'low', brokerIdx: 2, uwIdx: 1,
    receivedHoursAgo: 190, effectiveInDays: 12, slaInHours: 60, industry: 'Charter Schools', naics: '611110',
    state: 'FL', city: 'Orlando', revenue: 28_000_000, employees: 520, years: 7, tiv: 28_000_000, locations: 6,
    limit: '$10M xs $1M', targetPremium: 88_000, lossProfile: 'adverse', tags: ['Declined'],
    triage: {
      score: 31, recommendation: 'Declined — abuse & molestation exposure.',
      factors: [{ label: 'A&M exposure', impact: -20, detail: 'Schools with minors' }, { label: 'Loss history', impact: -10, detail: 'Two open liability claims' }],
    },
    appetite: { fit: 'out', score: 22, summary: 'Out of appetite.', rules: [{ rule: 'Education class', result: 'fail', detail: 'K-12 excluded from umbrella', guidelineRef: 'UMB-UG §2.3' }] },
    risk: {
      headline: 'K-12 umbrella — excluded class', narrative: 'Declined per umbrella guidelines.',
      strengths: [], concerns: ['A&M'], catExposure: [],
    },
    missing: [],
  },
  {
    id: 'sub_atlas', reference: 'SUB-2026-10452', insuredName: 'Atlas Fitness Clubs',
    lob: 'General Liability', status: 'quoted', priority: 'medium', brokerIdx: 0, uwIdx: 1,
    receivedHoursAgo: 98, effectiveInDays: 19, slaInHours: 22, industry: 'Fitness Centers', naics: '713940',
    state: 'CO', city: 'Denver', revenue: 26_000_000, employees: 340, years: 10, tiv: 26_000_000, locations: 12,
    limit: '$1M / $3M', targetPremium: 118_000, indicatedPremium: 124_000, lossProfile: 'moderate', tags: ['Quoted', 'Follow-up due'],
    triage: {
      score: 66, recommendation: 'Quoted — broker follow-up due tomorrow.',
      factors: [{ label: 'Platinum broker', impact: 10, detail: 'Marsh & Partners' }, { label: 'Slip & fall frequency', impact: -6, detail: '9 claims / 5 yrs' }],
    },
    appetite: { fit: 'in', score: 70, summary: 'In appetite with waiver program.', rules: [{ rule: 'Signed member waivers', result: 'pass', detail: 'Digital waivers', guidelineRef: 'GL-UG §4.1' }] },
    risk: {
      headline: '12-club fitness chain with waiver program', narrative: 'Quoted at $124K.',
      strengths: ['Waiver program'], concerns: ['Slip & fall frequency'], catExposure: [],
    },
    missing: [],
  },
];

/**
 * Seeds attached to inbox emails that have NOT been processed yet. When the
 * underwriter runs the pipeline on one of these emails in mock mode, the
 * matching seed becomes a live submission.
 */
export const PENDING_EMAIL_SEEDS: Record<string, SubmissionSeed> = {
  msg_silverline: {
    id: 'sub_silverline', reference: 'SUB-2026-10488', insuredName: 'Silverline Marine Terminals',
    lob: 'Commercial Property', status: 'new', priority: 'high', brokerIdx: 4, uwIdx: 0,
    receivedHoursAgo: 0.3, effectiveInDays: 28, slaInHours: 47, industry: 'Marine Cargo Handling', naics: '488320',
    state: 'NJ', city: 'Newark', revenue: 75_000_000, employees: 410, years: 21, tiv: 61_500_000, locations: 4,
    limit: '$61.5M blanket', targetPremium: 248_000, construction: 'Non-Combustible', occupancy: 'Port terminal & warehouse',
    coastal: true, lossProfile: 'clean', sourceEmailId: 'msg_silverline', tags: ['New', 'Platinum broker'],
    triage: {
      score: 77, recommendation: 'Good fit — confirm flood elevation certificates before quoting.',
      factors: [
        { label: 'Platinum broker', impact: 10, detail: 'Atlantic Specialty — 31% hit ratio' },
        { label: 'Clean loss history', impact: 12, detail: 'LR 9% over 5 yrs' },
        { label: 'Flood exposure', impact: -8, detail: '2 locations in Zone AE' },
      ],
    },
    appetite: {
      fit: 'in', score: 74, summary: 'In appetite; flood sub-limit required for AE locations.',
      rules: [
        { rule: 'Occupancy class is eligible', result: 'pass', detail: 'Marine terminal — Acceptable', guidelineRef: 'PROP-UG §2.1' },
        { rule: 'TIV within authority ($75M)', result: 'pass', detail: '$61.5M', guidelineRef: 'Authority Matrix' },
        { rule: 'Flood zone AE exposure', result: 'warn', detail: '2 of 4 locations — elevation certs needed', guidelineRef: 'CAT-UG §3.1' },
      ],
    },
    risk: {
      headline: 'Port terminal with clean history; flood is the key peril',
      narrative: 'Four non-combustible terminal and warehouse buildings at Port Newark. Clean 5-year history. Two locations in FEMA Zone AE — elevation certificates required.',
      strengths: ['Clean loss history', 'Non-combustible construction', '24/7 security'],
      concerns: ['Zone AE flood', 'Storm surge'],
      catExposure: [{ peril: 'Flood', level: 'High' }, { peril: 'Storm Surge', level: 'High' }, { peril: 'Named Windstorm', level: 'Moderate' }],
    },
    missing: [{ field: 'Flood elevation certificates', importance: 'required', reason: 'Zone AE locations' }],
  },
  msg_cascade: {
    id: 'sub_cascade', reference: 'SUB-2026-10489', insuredName: 'Cascade Brewing Co.',
    lob: 'Commercial Property', status: 'new', priority: 'medium', brokerIdx: 3, uwIdx: 0,
    receivedHoursAgo: 0.2, effectiveInDays: 35, slaInHours: 48, industry: 'Breweries', naics: '312120',
    state: 'OR', city: 'Portland', revenue: 19_000_000, employees: 120, years: 13, tiv: 14_800_000, locations: 2,
    limit: '$14.8M blanket', targetPremium: 61_000, construction: 'Joisted Masonry', occupancy: 'Brewery & taproom',
    lossProfile: 'moderate', sourceEmailId: 'msg_cascade', tags: ['New'],
    triage: {
      score: 68, recommendation: 'Workable — verify equipment breakdown & spoilage needs.',
      factors: [
        { label: 'Target class', impact: 8, detail: 'Craft beverage program' },
        { label: 'Earthquake', impact: -6, detail: 'Portland Hills fault' },
      ],
    },
    appetite: {
      fit: 'in', score: 72, summary: 'In appetite.',
      rules: [{ rule: 'Occupancy class is eligible', result: 'pass', detail: 'Brewery — Acceptable', guidelineRef: 'PROP-UG §2.1' }],
    },
    risk: {
      headline: 'Regional craft brewery with taproom', narrative: 'Production brewery and taproom. Moderate EQ.',
      strengths: ['Sprinklered production facility'], concerns: ['Liquor liability (separate)', 'EQ'],
      catExposure: [{ peril: 'Earthquake', level: 'High' }],
    },
    missing: [{ field: 'Equipment schedule', importance: 'recommended', reason: 'Brewing equipment values' }],
  },
};
