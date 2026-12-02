import {
  SyllabusDotPoint,
  SyllabusGroupMeta,
  SyllabusOverview,
} from '../types/syllabus';

export const HR_OVERVIEW: SyllabusOverview = {
  coursePart: 'HSC Topic 4: Human Resources',
  weighting: '25% of indicative course time',
  principalFocus:
    'The focus of this topic is the contribution of human resource management to business performance.',
  themesAndChallenges: [
    'Examine the strategic role of human resources, interdependence, and outsourcing',
    'Evaluate legal, economic, technological, social, stakeholder, and ethical influences',
    'Apply the four HR cycle processes: acquisition, development, maintenance, and separation',
    'Evaluate HR management strategies from leadership and rewards to workplace disputes',
    'Measure HR effectiveness using quantitative indicators and corporate culture',
  ],
};

export const HR_GROUPS: SyllabusGroupMeta[] = [
  { id: 'role', index: '01', title: 'Role of Human Resource Management' },
  { id: 'influences', index: '02', title: 'Key Influences' },
  { id: 'processes', index: '03', title: 'Processes of Human Resource Management' },
  { id: 'strategies', index: '04', title: 'Strategies in Human Resource Management' },
  { id: 'effectiveness', index: '05', title: 'Effectiveness of Human Resource Management' },
];

export const HR_DOT_POINTS: SyllabusDotPoint[] = [
  // =========================================================================
  // 1. ROLE OF HUMAN RESOURCE MANAGEMENT
  // =========================================================================
  {
    id: 'hr-strategic-role',
    code: '1.1',
    groupId: 'role',
    groupTitle: '1. Role of Human Resource Management',
    syllabusTitle: 'Strategic role of human resources',
    learnTo: 'Explain how strategic human resource management drives long-term competitive advantage.',
    nesaKeywords: ['Describe', 'Explain', 'Evaluate'],
    summary:
      'Strategic HRM aligns workforce planning, capability, and workplace relations with long-term business goals to create sustainable competitive advantage.',
    keyConcepts: [
      {
        heading: 'HRM as a Strategic Performance Driver',
        points: [
          'Employer–Employee Alignment: Balances employer profit and efficiency goals with fair pay, safety, and growth.',
          'Competitive Advantage: Competitors can copy machines and prices, yet struggle to replicate skilled, motivated teams.',
          'Workforce Planning: Forecasts future skill gaps years ahead so talent arrives before strategic expansion.',
          'Cost vs Value Mindset: Views staff not merely as payroll costs to slash, but as assets driving innovation and loyalty.',
        ],
      },
    ],
    tensionAnalysis:
      'Slashing staff wages and training lowers short-term labour expense, yet destroys morale, service quality, and long-term productivity.',
    legislationAndInstruments: [
      {
        name: 'Strategic HRM Cycle (ADMS)',
        jurisdiction: 'Framework',
        detail: 'Aligns Acquisition, Development, Maintenance, and Separation directly with corporate cost-leadership or differentiation goals.',
      },
    ],
    cases: [
      {
        citation: 'Bunnings Warehouse (Strategic Service Workforce)',
        principle: 'Hires experienced tradespeople and empowers store staff, driving industry-leading service and low turnover.',
      },
      {
        citation: 'Atlassian (Talent Retention Strategy)',
        principle: 'Uses "Team Anywhere" remote flexibility to attract top global software engineers in fierce tech labour markets.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Australian HR Institute (AHRI)',
        type: 'Stakeholder',
        impact: 'Promotes strategic people-analytics and workforce planning over purely administrative payroll compliance.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Strategic HRM turns labour from a controllable expense into an inimitable asset that lifts productivity, retention, and service differentiation.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain the strategic role of human resource management in improving business performance. (4 marks)',
      marks: 4,
      scaffold: [
        'Define human resource management (managing the relationship between employer and employees).',
        'Explain how workforce planning, skill development, and retention build sustainable competitive advantage.',
        'Illustrate with a real business (Bunnings or Atlassian).',
      ],
    },
  },
  {
    id: 'hr-interdependence',
    code: '1.2',
    groupId: 'role',
    groupTitle: '1. Role of Human Resource Management',
    syllabusTitle: 'Interdependence with other key business functions',
    learnTo: 'Analyse the two-way interdependence between Human Resources and Operations, Marketing, and Finance.',
    nesaKeywords: ['Explain', 'Analyse'],
    summary:
      'HR mutually depends on Operations, Marketing, and Finance—supplying trained staff and safe culture while relying on budgets, forecasts, and production needs.',
    keyConcepts: [
      {
        heading: 'Bidirectional Links with Other Functions',
        points: [
          'HR and Operations: Operations defines technical job specs and shift volumes; HR recruits, trains, and keeps lines staffed.',
          'HR and Marketing: Marketing sets customer-experience standards; HR hires/rewards frontline sales and service staff.',
          'HR and Finance: Finance sets payroll, training, and bonus budgets; HR lifts productivity and cuts costly turnover.',
        ],
      },
    ],
    tensionAnalysis:
      'Underfunding HR training budgets saves Finance cash today, yet leads to Operations safety incidents and poor Marketing service reviews.',
    legislationAndInstruments: [
      {
        name: 'Labour Productivity Formula',
        jurisdiction: 'Formula',
        detail: 'Labour Productivity = Total Output (or Revenue) ÷ Total Labour Hours (or Employees).',
      },
    ],
    cases: [
      {
        citation: 'Qantas Group (Functional Interdependence Breakdown)',
        principle: 'Post-pandemic skilled baggage/ground shortages disrupted Operations schedules and damaged Marketing brand trust.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Department Managers & Shop-Floor Teams',
        type: 'Stakeholder',
        impact: 'Coordinate rostering, upskilling, and bonus KPIs across Finance, Operations, and Marketing.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'No strategy succeeds without HR: Operations machines need skilled operators, Marketing promises need empathetic staff, and Finance needs productive teams.',
    },
    examPractice: {
      directive: 'Analyse',
      question: 'Analyse the interdependence between human resources and two other key business functions. (6 marks)',
      marks: 6,
      scaffold: [
        'Define interdependence.',
        'Analyse HR ↔ Operations (skill specs/productivity vs machine safety/output) and HR ↔ Finance (wage/training budgets vs turnover cost savings).',
        'Support with real business evidence (Qantas or Bunnings).',
      ],
    },
  },
  {
    id: 'hr-outsourcing',
    code: '1.3',
    groupId: 'role',
    groupTitle: '1. Role of Human Resource Management',
    syllabusTitle: 'Outsourcing — human resource functions; using contractors — domestic, global',
    learnTo: 'Evaluate outsourcing HR functions and using domestic versus global contractors.',
    nesaKeywords: ['Explain', 'Compare', 'Evaluate'],
    summary:
      'Businesses outsource non-core HR tasks or engage domestic and global contractors to cut costs and tap specialist skills, while balancing quality and legal risks.',
    keyConcepts: [
      {
        heading: 'Outsourcing HR Functions & Contractor Types',
        points: [
          'Outsourcing HR Functions: Contracting third-party specialists for payroll, recruitment, WHS audits, or legal compliance.',
          'Domestic Contractors: Independent local contractors (ABN) hired for peak surges or specialist IT/trades without leave costs.',
          'Global Contractors (Offshoring): Engaging overseas teams (Philippines, India) for 24/7 customer support, coding, or back-office admin.',
          'Strategic Risks: Loss of quality control, cultural/language mismatch, IP security leaks, and Fair Work sham-contracting fines.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Domestic vs Global Contracting & HR Outsourcing',
      columns: ['Option', 'Core Advantages', 'Key Risks & Legal Limits'],
      rows: [
        ['HR Function Outsourcing', 'Accesses payroll/recruitment tech & lowers admin fixed costs.', 'Less tailored cultural fit; vendor lock-in.'],
        ['Domestic Contractors', 'Flexible project skills; no leave/super overheads (unless deemed employee).', 'High hourly rates; Fair Work "sham contracting" penalties.'],
        ['Global Contractors', 'Dramatic wage savings & 24/7 timezone coverage.', 'Language barriers, data security risks, domestic job backlash.'],
      ],
    },
    tensionAnalysis:
      'Outsourcing domestic roles cuts wage costs immediately, yet triggers severe union backlash, morale collapse, and potential Fair Work illegal-termination rulings.',
    legislationAndInstruments: [
      {
        name: 'Fair Work Act 2009 (Cth) ss 340, 357 — Adverse Action & Sham Contracting',
        jurisdiction: 'Commonwealth',
        detail: 'Bans disguising genuine employees as contractors and bars outsourcing aimed at stripping enterprise-bargaining rights.',
      },
    ],
    cases: [
      {
        citation: 'Qantas Airways Ltd v Transport Workers Union [2023] HCA 27',
        principle: 'High Court upheld ruling that Qantas illegally outsourced 1,700 ground staff to prevent protected union bargaining; fined $120M+ compensation.',
      },
      {
        citation: 'Telstra & Major Banks (Offshore Contact Centres)',
        principle: 'Reduced call-centre wages offshore before reshoring select service roles to lift customer satisfaction.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Transport Workers Union (TWU) & Media',
        type: 'Media',
        impact: 'Campaigned heavily against Qantas outsourcing, proving reputational and industrial fallout from aggressive contracting.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Outsource specialist admin or use genuine contractors for non-core peaks, never to dodge Fair Work employee protections or hollow out core customer service.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the use of outsourcing and domestic or global contractors in human resource management. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain HR function outsourcing (payroll, recruitment) vs domestic and global contractors.',
        'Evaluate advantages (cost savings, flexibility, specialist expertise) vs risks (quality, communication, sham contracting).',
        'Cite Qantas v TWU [2023] HCA 27.',
      ],
    },
  },

  // =========================================================================
  // 2. KEY INFLUENCES
  // =========================================================================
  {
    id: 'hr-stakeholders',
    code: '2.1',
    groupId: 'influences',
    groupTitle: '2. Key Influences',
    syllabusTitle: 'Stakeholders — employers, employees, employer associations, unions, government organisations, society',
    learnTo: 'Analyse the roles and competing interests of the six human resource stakeholder groups.',
    nesaKeywords: ['Describe', 'Explain', 'Analyse'],
    summary:
      'Six key stakeholders—employers, employees, employer associations, unions, government bodies, and society—shape Australian workplace negotiations and outcomes.',
    keyConcepts: [
      {
        heading: 'The Six Syllabus HR Stakeholders',
        points: [
          'Employers: Business owners/managers seeking productive labour, flexible rosters, cost control, and legal compliance.',
          'Employees: Workers seeking fair wages, safe conditions, job security, meaningful work, and work–life balance.',
          'Employer Associations: Industry bodies (Ai Group, ACCI) representing employers in Fair Work wage cases and lobbying.',
          'Unions: Employee organisations (ACTU, TWU, SDA) bargaining collectively for pay rises, safety, and member protection.',
          'Government Organisations: Legislators and tribunals (Fair Work Commission, FWO, SafeWork NSW) setting/enforcing workplace rules.',
          'Society: Broader community expecting ethical wages, diversity, and local job stability from businesses.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Roles & Objectives of the Six HR Stakeholders',
      columns: ['Stakeholder', 'Primary Goal', 'Example / Institution'],
      rows: [
        ['Employers', 'High productivity & cost flexibility.', 'Woolworths, BHP, SME owners.'],
        ['Employees', 'Higher real pay, safety & job security.', 'Casual retail crew, engineers.'],
        ['Employer Associations', 'Moderate wage hikes & cut red tape.', 'Australian Industry Group (Ai Group), ACCI.'],
        ['Trade Unions', 'Stronger awards, EAs & penalty rates.', 'ACTU, SDA, TWU, CFMEU.'],
        ['Government Bodies', 'Fair national rules & dispute resolution.', 'Fair Work Commission, Fair Work Ombudsman.'],
        ['Society', 'Ethical, non-discriminatory job practices.', 'Consumers boycotting wage-theft brands.'],
      ],
    },
    tensionAnalysis:
      'Employer associations push to restrain minimum wage rises to protect margins, while unions demand cost-of-living increases.',
    legislationAndInstruments: [
      {
        name: 'Fair Work Commission (FWC) & Fair Work Ombudsman (FWO)',
        jurisdiction: 'Commonwealth',
        detail: 'FWC sets Modern Awards/minimum wages and arbitrates disputes; FWO investigates wage theft and enforces Fair Work compliance.',
      },
    ],
    cases: [
      {
        citation: 'Woolworths & Coles Wage Underpayment Remediation (FWO)',
        principle: 'Unions (SDA) and the Fair Work Ombudsman forced multi-hundred-million-dollar salaried-manager back-pay settlements.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ACTU & Australian Industry Group (Ai Group)',
        type: 'Stakeholder',
        impact: 'Present competing economic submissions every year at the Fair Work Commission’s Annual Wage Review.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'Successful HRM balances employer productivity targets with union, employee, and societal expectations to avoid costly FWO audits and strikes.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain the roles of employer associations, unions, and government organisations in shaping human resource management. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain employer associations (lobbying, FWC submissions, IR advice—Ai Group).',
        'Explain unions (collective bargaining, protecting pay/safety—ACTU/TWU).',
        'Explain government organisations (Fair Work Commission setting awards/arbitration; FWO enforcing compliance).',
      ],
    },
  },
  {
    id: 'hr-legal-contracts',
    code: '2.2',
    groupId: 'influences',
    groupTitle: '2. Key Influences',
    syllabusTitle: 'Legal — employment contracts: common law (rights and obligations), minimum employment standards, minimum wage rates, awards, enterprise agreements, other employment contracts',
    learnTo: 'Compare Australian employment instruments and explain common law rights and obligations.',
    nesaKeywords: ['Describe', 'Compare', 'Explain'],
    summary:
      'Australian employment relations rest on a statutory floor (NES and National Minimum Wage), Modern Awards, Enterprise Agreements, common law duties, and specialised contracts.',
    keyConcepts: [
      {
        heading: 'Common Law Rights & Obligations',
        points: [
          'Employer Obligations: Provide work, pay agreed wages/expenses, ensure safe workplace, and cover WHS duty of care.',
          'Employee Obligations: Obey lawful/reasonable commands, exercise reasonable skill/care, and act faithfully (no IP theft).',
        ],
      },
      {
        heading: 'Statutory Standards & Contract Types',
        points: [
          'Minimum Employment Standards (NES): Eleven compulsory Fair Work entitlements (38-hr week, 4 wks annual leave, 10 days personal leave).',
          'Minimum Wage Rates: Reviewed annually by the FWC Expert Panel to establish a national safety-net hourly/weekly floor.',
          'Modern Awards: Industry- or occupation-based legally binding minimum pay, overtime, and penalty rate safety nets.',
          'Enterprise Agreements (EAs): Negotiated workplace deals passed by employee vote and FWC Better Off Overall Test (BOOT).',
          'Other Employment Contracts: Individual common-law contracts (high-income execs), independent contracts, casuals, and fixed-term.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing Awards, Enterprise Agreements & Individual Contracts',
      columns: ['Instrument', 'Scope & Creation', 'Key Protection / Flexibility'],
      rows: [
        ['National Employment Standards', '11 statutory minimums for all national workers.', 'Cannot be contracted out of (even in EAs).'],
        ['Modern Awards', 'Set by FWC across ~122 industries/occupations.', 'Baseline pay rates, allowances & weekend penalties.'],
        ['Enterprise Agreements', 'Collective workplace deal approved by FWC.', 'Must pass the BOOT test vs underlying Award.'],
        ['Individual / Other Contracts', 'Negotiated directly (common law / casual / fixed).', 'High salary flexibility; still bound by NES & Award floor.'],
      ],
    },
    tensionAnalysis:
      'Enterprise agreements offer flexible rosters tailored to one firm, yet must leave every employee Better Off Overall (BOOT) than the Modern Award.',
    legislationAndInstruments: [
      {
        name: 'Fair Work Act 2009 (Cth) — 11 National Employment Standards & BOOT',
        jurisdiction: 'Commonwealth',
        detail: 'Mandates 38-hour max week, annual/personal/parental leave, notice periods, redundancy pay, and casual conversion.',
      },
    ],
    cases: [
      {
        citation: 'Loaded Rates / Coles EA (BOOT Test Failure, 2016)',
        principle: 'FWC rejected Coles’ 2015 enterprise agreement because lower penalty rates failed the BOOT for night/weekend workers.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'SDA & Fair Work Ombudsman',
        type: 'Regulator',
        impact: 'Scrutinise retail and hospitality enterprise agreements to ensure weekend workers pass the BOOT.',
      },
    ],
    nesaFraming: {
      directive: 'Compare',
      judgement:
        'Australia’s decentralised Fair Work system lets firms tailor Enterprise Agreements for productivity, guarded strictly by the NES floor and BOOT test.',
    },
    examPractice: {
      directive: 'Compare',
      question: 'Compare modern awards and enterprise agreements, and outline the role of the National Employment Standards. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain the 11 NES as the universal non-negotiable legal floor.',
        'Contrast Modern Awards (industry-wide FWC safety net) with Enterprise Agreements (workplace-level collective bargaining).',
        'Explain the Better Off Overall Test (BOOT) requirement.',
      ],
    },
  },
  {
    id: 'hr-legal-whs-eeo',
    code: '2.3',
    groupId: 'influences',
    groupTitle: '2. Key Influences',
    syllabusTitle: 'Legal — work health and safety, workers compensation, antidiscrimination and equal employment opportunity',
    learnTo: 'Explain legal obligations under WHS, workers compensation, antidiscrimination, and EEO laws.',
    nesaKeywords: ['Describe', 'Explain', 'Evaluate'],
    summary:
      'Employers must eliminate workplace hazards (WHS), fund workers compensation insurance, and prevent unlawful discrimination through Equal Employment Opportunity.',
    keyConcepts: [
      {
        heading: 'WHS, Workers Compensation, Antidiscrimination & EEO',
        points: [
          'Work Health and Safety (WHS): Duty of care requiring safe systems, hazard training, PPE, and psychological safety audits.',
          'Workers Compensation: Compulsory employer-funded no-fault insurance covering medical care and lost wages after injury.',
          'Antidiscrimination Laws: Prohibit unfair treatment based on race, sex, age, disability, religion, pregnancy, or sexuality.',
          'Equal Employment Opportunity (EEO): Proactive merit-based hiring, pay-gap reporting, and removing structural barriers.',
        ],
      },
    ],
    tensionAnalysis:
      'Compliance with WHS inspections and affirmative EEO training lifts upfront HR admin spend, yet prevents massive fines, premiums, and talent loss.',
    legislationAndInstruments: [
      {
        name: 'Work Health and Safety Act 2011 (NSW) & Workers Compensation Act 1987 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Imposes heavy corporate and officer penalties (up to Category 1 manslaughter/jail) and mandates compulsory injury insurance.',
      },
      {
        name: 'Anti-Discrimination Act 1977 (NSW) & Workplace Gender Equality Act 2012 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Outlaws workplace discrimination/harassment and compels firms with 100+ staff to report gender pay gaps publicly (WGEA).',
      },
    ],
    cases: [
      {
        citation: 'Rio Tinto & WGEA Gender Pay Gap Disclosures',
        principle: 'Public WGEA reporting forced major ASX miners and banks to overhaul recruitment, parental leave, and sexual-harassment safeguards.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'SafeWork NSW, AHRC & WGEA',
        type: 'Regulator',
        impact: 'Publish employer gender pay gaps publicly and prosecute serious physical or psychosocial WHS breaches.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Proactive WHS and EEO programs outperform mere minimum compliance by slashing workers compensation premiums and widening the talent pool.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how Work Health and Safety, workers compensation, and EEO legislation influence human resource practices. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain WHS Act 2011 (safe systems, training, officer due diligence, psychosocial hazards).',
        'Explain Workers Compensation Act 1987 (compulsory insurance, return-to-work plans).',
        'Explain Antidiscrimination & EEO (merit-based hiring, WGEA gender pay transparency).',
      ],
    },
  },
  {
    id: 'hr-economic',
    code: '2.4',
    groupId: 'influences',
    groupTitle: '2. Key Influences',
    syllabusTitle: 'Economic',
    learnTo: 'Analyse how the economic cycle and globalisation influence labour demand, wages, and bargaining power.',
    nesaKeywords: ['Explain', 'Analyse'],
    summary:
      'Macroeconomic booms, downturns, inflation, and structural shifts alter unemployment, wage pressure, and union bargaining power.',
    keyConcepts: [
      {
        heading: 'Economic Cycle & Structural Impacts on HRM',
        points: [
          'Booms & Tight Labour Markets: Low unemployment (<4%) forces employers to raise wages, offer perks, and upskill internally.',
          'Recessions & Contractions: Falling demand shifts bargaining power back to employers, sparking hiring freezes and redundancies.',
          'Inflation & Cost of Living: High CPI pressures workers and unions to demand bigger award and EA pay rises.',
          'Globalisation Pressure: Import competition pushes domestic firms to lift labour productivity or offshore low-skill roles.',
        ],
      },
    ],
    tensionAnalysis:
      'Granting big inflation-matching wage rises during a boom locks in fixed payroll overheads that become unsustainable when the cycle turns down.',
    legislationAndInstruments: [
      {
        name: 'RBA Labour Market & Wage Price Index (WPI)',
        jurisdiction: 'Framework',
        detail: 'Low unemployment and high job vacancies signal tight labour supply, forcing higher retention bonuses and onboarding spend.',
      },
    ],
    cases: [
      {
        citation: '2022–24 Post-COVID Australian Skills Shortage',
        principle: 'Near-3.5% unemployment forced hospitality, health, and tech employers to offer sign-on bonuses and flexible hours.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ABS Labour Force Survey & RBA',
        type: 'Research / Reform',
        impact: 'Monthly unemployment and WPI data directly shape FWC Minimum Wage Review outcomes and corporate wage budgets.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'Economic cycles flip bargaining power rapidly: tight booms reward retention strategies, while downturns demand flexible labour capacity.',
    },
    examPractice: {
      directive: 'Analyse',
      question: 'Analyse how economic conditions influence human resource management decisions. (4 marks)',
      marks: 4,
      scaffold: [
        'Contrast tight labour-market booms (wage inflation, talent poaching, retention focus) with downturns (redundancies, restrained pay).',
        'Link inflation and global competition to productivity and casual/contractor flexibility.',
      ],
    },
  },
  {
    id: 'hr-technological',
    code: '2.5',
    groupId: 'influences',
    groupTitle: '2. Key Influences',
    syllabusTitle: 'Technological',
    learnTo: 'Assess the positive and negative impacts of technology on jobs, skills, and HR processes.',
    nesaKeywords: ['Explain', 'Assess'],
    summary:
      'Technology automates routine roles and upgrades HR analytics while creating new high-skill jobs, remote collaboration, and retraining demands.',
    keyConcepts: [
      {
        heading: 'Technological Disruption in the Workplace',
        points: [
          'Automation & AI Displacement: Robotics, self-checkouts, and generative AI replace repetitive manual and clerical tasks.',
          'New High-Skill Demand: Shifts workforce needs toward data analytics, cybersecurity, and machine maintenance (retraining focus).',
          'Electronic HRM (HRIS): Cloud payroll, automated rostering, and AI applicant screening cut HR admin errors and time.',
          'Remote & Hybrid Work Tech: Cloud tools enable 24/7 global collaboration, yet blur work–life boundaries ("right to disconnect").',
        ],
      },
    ],
    tensionAnalysis:
      'Automation and AI slash long-term payroll costs and improve accuracy, yet provoke union resistance, redundancy costs, and worker burnout.',
    legislationAndInstruments: [
      {
        name: 'Fair Work Act 2009 — Right to Disconnect (2024 Amendment)',
        jurisdiction: 'Commonwealth',
        detail: 'Protects employees’ right to refuse unreasonable out-of-hours work emails and digital pings from smartphones.',
      },
    ],
    cases: [
      {
        citation: 'Commonwealth Bank & Woolworths (Automation & AI Rollout)',
        principle: 'Deployed AI chatbots and automated warehouses while funding large internal tech-reskilling academies.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'FSU & Tech Worker Unions',
        type: 'Stakeholder',
        impact: 'Negotiate consultation clauses and redeployment retraining whenever automation threatens roles.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Technology boosts labour productivity only when paired with proactive employee reskilling and clear digital-boundary policies.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the impact of technology on human resource management. (5 marks)',
      marks: 5,
      scaffold: [
        'Explain efficiency gains (HRIS payroll, AI recruitment screening, automation productivity, remote flexibility).',
        'Assess challenges (job displacement/redundancies, retraining cost, constant connectivity/right to disconnect).',
      ],
    },
  },
  {
    id: 'hr-social',
    code: '2.6',
    groupId: 'influences',
    groupTitle: '2. Key Influences',
    syllabusTitle: 'Social — changing work patterns, living standards',
    learnTo: 'Analyse how changing work patterns and living-standard expectations reshape HR practices.',
    nesaKeywords: ['Describe', 'Analyse'],
    summary:
      'Rising female participation, casualisation, remote hybrid work, an ageing workforce, and higher living-standard expectations transform how firms recruit and retain staff.',
    keyConcepts: [
      {
        heading: 'Changing Work Patterns & Living Standards',
        points: [
          'Feminisation & Diversity: Higher female workforce participation drives demand for paid parental leave, childcare, and EEO.',
          'Growth of Casual & Part-Time Work: Flexibility suits students and parents, yet creates job-security and casual-conversion debates.',
          'Ageing Workforce & Career Mobility: Older workers delay retirement via phased part-time shifts while Gen Z changes jobs frequently.',
          'Living Standards Expectations: Australians expect high WHS safety, superannuation, 4+ weeks annual leave, and hybrid flexibility.',
        ],
      },
    ],
    tensionAnalysis:
      'Casual rostering lowers employer leave liabilities, yet fuels high staff turnover and triggers Fair Work casual-conversion obligations.',
    legislationAndInstruments: [
      {
        name: 'Fair Work Act 2009 — Flexible Work & Casual Conversion Rights',
        jurisdiction: 'Commonwealth',
        detail: 'Allows parents, carers, and older staff to request flexible hours and gives regular casuals a pathway to permanent roles.',
      },
    ],
    cases: [
      {
        citation: 'Atlassian & Telstra (All-Roles Flexible Hybrid Work)',
        principle: 'Embedded flexible/remote work policies to match modern family expectations and slash voluntary resignations.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Work–Life Advocacy Groups & ABS Social Trends',
        type: 'Research / Reform',
        impact: 'Highlight burnout and rising cost-of-living pressures shaping employee retention priorities.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'Employers offering flexible hours, safe inclusive workplaces, and fair permanent pathways out-compete rigid rivals for top talent.',
    },
    examPractice: {
      directive: 'Analyse',
      question: 'Analyse how changing work patterns and living standards influence human resource management. (5 marks)',
      marks: 5,
      scaffold: [
        'Analyse changing work patterns (casual/part-time growth, female participation, ageing workforce, remote hybrid work).',
        'Analyse living standards (expectations of safe workplaces, regular leave, fair pay, work–life balance).',
        'Link to retention and HR policy adjustments.',
      ],
    },
  },
  {
    id: 'hr-ethics-csr',
    code: '2.7',
    groupId: 'influences',
    groupTitle: '2. Key Influences',
    syllabusTitle: 'Ethics and corporate social responsibility',
    learnTo: 'Evaluate ethical HR practices and corporate social responsibility across domestic and global supply chains.',
    nesaKeywords: ['Discuss', 'Evaluate'],
    summary:
      'Ethical and socially responsible HRM goes beyond legal minimums to ensure fair living wages, safe supply chains, psychological wellbeing, and transparent governance.',
    keyConcepts: [
      {
        heading: 'Ethical HRM & CSR Obligations',
        points: [
          'Beyond Legal Compliance: Doing what is morally fair—proactively auditing pay systems, bullying, and fair redundancies.',
          'Supply-Chain Labour Ethics: Auditing offshore suppliers to eradicate child labour, forced overtime, and modern slavery.',
          'Whistleblower & Safe Culture: Protecting staff who expose harassment or wage theft without fear of career retaliation.',
          'Reputational & Employer-Brand Payoff: Ethical CSR reputations attract ethical graduates, loyal buyers, and ESG investors.',
        ],
      },
    ],
    tensionAnalysis:
      'Paying above-minimum living wages and auditing overseas sweatshops raises labour costs, yet protects against boycotts and criminal penalties.',
    legislationAndInstruments: [
      {
        name: 'Modern Slavery Act 2018 (Cth) & Codes of Conduct',
        jurisdiction: 'Commonwealth',
        detail: 'Requires firms with >$100M revenue to publish annual Modern Slavery Statements auditing labour abuses in global supply chains.',
      },
    ],
    cases: [
      {
        citation: 'Woolworths / 7-Eleven Franchise Wage Scandal vs Patagonia CSR',
        principle: '7-Eleven suffered severe reputational and financial fallout from franchise underpayments; Patagonia thrives on fair-trade labour ethics.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Baptist World Aid Ethical Fashion Guide & ESG Funds',
        type: 'NGO',
        impact: 'Grade major brands publicly on worker living wages and supply-chain transparency, shifting shopper loyalty.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Ethical HR and transparent CSR supply-chain audits protect long-term employer brand and shareholder value far better than minimum-cost cutting.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the importance of ethics and corporate social responsibility in human resource management. (6 marks)',
      marks: 6,
      scaffold: [
        'Distinguish legal compliance from ethical CSR (voluntary fair treatment, living wages, safe supply chains).',
        'Evaluate business costs (audit expenses, higher pay) vs benefits (lower turnover, consumer/ESG trust, avoiding scandals).',
        'Cite Modern Slavery Act 2018 or 7-Eleven/Woolworths examples.',
      ],
    },
  },

  // =========================================================================
  // 3. PROCESSES OF HUMAN RESOURCE MANAGEMENT
  // =========================================================================
  {
    id: 'hr-acquisition',
    code: '3.1',
    groupId: 'processes',
    groupTitle: '3. Processes of Human Resource Management',
    syllabusTitle: 'Acquisition',
    learnTo: 'Explain the three stages of HR acquisition: planning, recruitment, and selection.',
    nesaKeywords: ['Describe', 'Explain'],
    summary:
      'Acquisition identifies future staffing gaps, attracts a qualified pool of applicants (recruitment), and chooses the best person–job fit (selection).',
    keyConcepts: [
      {
        heading: 'Three Stages of Acquisition',
        points: [
          'Identifying Staffing Needs: Forecasts future demand, conducts job analysis, and writes clear job descriptions and specs.',
          'Recruitment: Attracts skilled applicants internally (intranet/promotions) or externally (SEEK, LinkedIn, agencies).',
          'Selection: Screens resumes and runs structured interviews, aptitude/work tests, and background/reference checks.',
          'Cost of Poor Selection: Hiring the wrong candidate wastes onboarding wages, harms team morale, and inflates turnover.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Job Analysis → Description & Specification',
        jurisdiction: 'Framework',
        detail: 'Job Description states duties and reporting lines; Job Specification lists essential qualifications, skills, and experience.',
      },
    ],
    cases: [
      {
        citation: 'Woolworths & Canva (Structured Competency Selection)',
        principle: 'Combine automated SEEK/online screening with structured behavioural interviews and technical work samples.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'SEEK & LinkedIn Talent Solutions',
        type: 'Stakeholder',
        impact: 'Accelerate external candidate reach while requiring anti-discrimination compliance in automated screening algorithms.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Rigorous job analysis and structured behavioural selection dramatically lower first-year turnover and boost productivity.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Outline the stages involved in the acquisition process and explain why effective selection is critical. (4 marks)',
      marks: 4,
      scaffold: [
        'Outline: (1) identifying staffing needs/job analysis, (2) recruitment, (3) selection (testing, interviews, reference checks).',
        'Explain consequences of poor selection (training waste, customer dissatisfaction, early resignation).',
      ],
    },
  },
  {
    id: 'hr-development',
    code: '3.2',
    groupId: 'processes',
    groupTitle: '3. Processes of Human Resource Management',
    syllabusTitle: 'Development',
    learnTo: 'Explain induction, training, organisational development, mentoring/coaching, and performance appraisal.',
    nesaKeywords: ['Describe', 'Explain', 'Evaluate'],
    summary:
      'Development builds new and existing employees’ capabilities through induction, training, organisational development, mentoring, and performance appraisal.',
    keyConcepts: [
      {
        heading: 'Core HR Development Programs',
        points: [
          'Induction: Welcomes new hires, explains WHS rules, culture, and systems so they reach productivity rapidly.',
          'Training (On- vs Off-the-Job): Upgrades current role skills via job shadowing or external TAFE/university courses.',
          'Organisational Development: Flatter teams, job rotation, and empowerment lifting adaptability and career paths.',
          'Mentoring & Coaching: Senior mentors guide long-term careers while coaches sharpen specific day-to-day job skills.',
          'Performance Appraisal: Formal measurement of employee output against goals to identify training gaps and promotions.',
        ],
      },
    ],
    tensionAnalysis:
      'Investing heavily in transferable training makes staff more attractive to competitors—yet failing to train drives stagnation and turnover.',
    legislationAndInstruments: [
      {
        name: 'On-the-Job vs Off-the-Job Training Matrix',
        jurisdiction: 'Framework',
        detail: 'On-the-job (coaching, job rotation) is cheap and practical; off-the-job (seminars, simulations) brings fresh external expertise.',
      },
    ],
    cases: [
      {
        citation: 'McDonald’s Australia (Hamburger University & Nationally Recognised Certs)',
        principle: 'Delivers structured induction and accredited hospitality/management qualifications, turning entry staff into store managers.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'TAFE NSW & Vocational Training Bodies',
        type: 'Stakeholder',
        impact: 'Partner with employers on apprenticeships and nationally accredited upskilling pathways.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Structured induction and ongoing coaching outperform ad-hoc training by speeding up ramp-up times and creating internal leadership pipelines.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how induction, training, and mentoring/coaching contribute to employee development. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain induction (cultural fit, WHS compliance, early confidence).',
        'Explain training (on-the-job vs off-the-job skill upgrading).',
        'Explain mentoring (long-term career guidance) vs coaching (short-term performance skills), with McDonald’s example.',
      ],
    },
  },
  {
    id: 'hr-maintenance',
    code: '3.3',
    groupId: 'processes',
    groupTitle: '3. Processes of Human Resource Management',
    syllabusTitle: 'Maintenance',
    learnTo: 'Explain how communication, workplace culture, benefits, and legal compliance retain productive staff.',
    nesaKeywords: ['Describe', 'Explain', 'Evaluate'],
    summary:
      'Maintenance retains motivated, loyal employees through open communication, supportive workplace culture, employee participation, benefits, and legal compliance.',
    keyConcepts: [
      {
        heading: 'Retaining & Motivating the Workforce',
        points: [
          'Communication & Culture: Regular two-way feedback, recognition, and respectful teamwork prevent isolation and conflict.',
          'Employee Participation: Involving staff on WHS committees and suggestion teams boosts ownership and commitment.',
          'Monetary & Non-Monetary Benefits: Combines fair pay/bonuses with paid parental leave, gym perks, and flexible rosters.',
          'Legal Compliance Maintenance: Ensures accurate payslips, WHS protection, and anti-bullying enforcement at all times.',
        ],
      },
    ],
    tensionAnalysis:
      'Generous maintenance perks lift fixed payroll costs per worker, yet dramatically save far larger recruitment and lost-productivity turnover costs.',
    legislationAndInstruments: [
      {
        name: 'Fair Work Act 2009 — Anti-Bullying & Record-Keeping Rules',
        jurisdiction: 'Commonwealth',
        detail: 'Workers experiencing repeated workplace bullying can seek FWC Stop Bullying Orders; payslips must issue within 1 working day.',
      },
    ],
    cases: [
      {
        citation: 'Atlassian & Google Australia (Retention & Maintenance Culture)',
        principle: 'High-trust communication, mental-health days, and generous parental leave keep voluntary turnover well below industry norms.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Great Place to Work & Employee Engagement Surveys',
        type: 'Research / Reform',
        impact: 'Measure psychological safety, recognition, and leadership trust annually across top Australian employers.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Effective maintenance is far cheaper than constant acquisition—supportive culture and participation cut costly voluntary turnover.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how communication, employee participation, and benefits contribute to the maintenance of human resources. (6 marks)',
      marks: 6,
      scaffold: [
        'Define maintenance (retaining skilled staff and keeping motivation high).',
        'Explain communication/culture, employee participation (committees, empowerment), and flexible monetary/non-monetary benefits.',
        'Link directly to lower absenteeism and staff turnover.',
      ],
    },
  },
  {
    id: 'hr-separation',
    code: '3.4',
    groupId: 'processes',
    groupTitle: '3. Processes of Human Resource Management',
    syllabusTitle: 'Separation',
    learnTo: 'Distinguish voluntary and involuntary separation and explain legal protections against unfair dismissal.',
    nesaKeywords: ['Distinguish', 'Explain', 'Evaluate'],
    summary:
      'Separation ends the employment relationship either voluntarily (retirement, resignation, voluntary redundancy) or involuntarily (retrenchment, dismissal), strictly bound by Fair Work laws.',
    keyConcepts: [
      {
        heading: 'Voluntary vs Involuntary Separation',
        points: [
          'Voluntary Separation: Employee chooses to exit via retirement, resignation (giving notice), or voluntary redundancy payouts.',
          'Retrenchment (Involuntary Redundancy): Job role genuinely ceases to exist due to restructuring, tech change, or downturn.',
          'Summary vs Notice Dismissal: Summary (instant) dismissal applies strictly to serious misconduct (theft, violence); notice requires prior warnings.',
          'Unfair Dismissal Protection: FWC orders reinstatement or compensation if firing was "harsh, unjust, or unreasonable".',
        ],
      },
    ],
    comparisonTable: {
      title: 'Voluntary vs Involuntary Separation Pathways',
      columns: ['Type', 'Specific Forms', 'Legal / Financial Requirement'],
      rows: [
        ['Voluntary Separation', 'Retirement, resignation, voluntary redundancy.', 'Pay accrued annual/long-service leave; exit interviews.'],
        ['Retrenchment', 'Position genuinely made redundant.', 'Compulsory NES redundancy pay (4–16 wks) + redeployment check.'],
        ['Dismissal (With Notice)', 'Poor performance after formal warnings.', 'Must give formal warnings, performance plan, and notice pay.'],
        ['Summary Dismissal', 'Serious misconduct (theft, assault, fraud).', 'Instant termination without notice; still requires procedural fairness.'],
      ],
    },
    tensionAnalysis:
      'Skipping formal performance warnings to fire an underperformer quickly saves management time, yet triggers costly FWC unfair dismissal claims.',
    legislationAndInstruments: [
      {
        name: 'Fair Work Act 2009 ss 119, 385 — Redundancy Pay & Unfair Dismissal',
        jurisdiction: 'Commonwealth',
        detail: 'Sets statutory redundancy payouts (firms ≥15 staff) and allows employees (>6 months service; >12m small business) 21 days to file FWC unfair dismissal claims.',
      },
    ],
    cases: [
      {
        citation: 'FWC Procedural Fairness Rulings & Small Business Fair Dismissal Code',
        principle: 'Dismissals lacking documented warnings or a chance to respond (with a support person) routinely fail at the FWC.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Unions & Outplacement Consultancies',
        type: 'Stakeholder',
        impact: 'Unions represent dismissed workers at FWC conciliations; outplacement firms help retrenched staff find new jobs.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Following documented warnings, redeployment checks, and procedural fairness protects morale and prevents expensive FWC unfair dismissal payouts.',
    },
    examPractice: {
      directive: 'Distinguish',
      question: 'Distinguish between voluntary and involuntary separation, and explain how businesses avoid unfair dismissal claims. (6 marks)',
      marks: 6,
      scaffold: [
        'Distinguish voluntary (resignation, retirement, voluntary redundancy) vs involuntary (retrenchment, notice dismissal, summary dismissal).',
        'Explain Fair Work unfair dismissal test ("harsh, unjust, or unreasonable") and procedural fairness steps (warnings, support person, Small Business Code).',
      ],
    },
  },

  // =========================================================================
  // 4. STRATEGIES IN HUMAN RESOURCE MANAGEMENT
  // =========================================================================
  {
    id: 'hr-leadership-style',
    code: '4.1',
    groupId: 'strategies',
    groupTitle: '4. Strategies in Human Resource Management',
    syllabusTitle: 'Leadership style',
    learnTo: 'Compare autocratic, participative/democratic, and delegative leadership styles across different contexts.',
    nesaKeywords: ['Compare', 'Evaluate'],
    summary:
      'Managers select autocratic, participative (democratic), or delegative (laissez-faire) leadership depending on worker skill, task urgency, and corporate culture.',
    keyConcepts: [
      {
        heading: 'Three Core Leadership Styles',
        points: [
          'Authoritarian (Autocratic): Leader dictates decisions top-down with tight control—fast in crises or low-skill crews.',
          'Participative (Democratic): Leader shares decision-making with staff—lifts empowerment, innovation, and job satisfaction.',
          'Delegative (Laissez-Faire): Grants autonomous experts maximum freedom to solve problems independently (tech/R&D).',
          'Contingency (Situational) Fit: Best leaders adapt style—autocratic in WHS emergencies, participative in strategy planning.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing HR Leadership Styles',
      columns: ['Style', 'Decision Control', 'Best Context & Key Risk'],
      rows: [
        ['Autocratic', 'Centralised 100% with manager.', 'Urgent crises/unskilled seasonal staff; causes high turnover long-term.'],
        ['Participative / Democratic', 'Shared consultation with teams.', 'Skilled service/professional firms; slows urgent choices.'],
        ['Delegative / Laissez-Faire', 'High autonomy given to experts.', 'Software/creative teams (Atlassian); fails if staff lack discipline.'],
      ],
    },
    tensionAnalysis:
      'Pure autocratic command produces instant compliance during safety crises, yet crushes morale and creativity among skilled professionals.',
    legislationAndInstruments: [
      {
        name: 'Situational Leadership Fit Principle',
        jurisdiction: 'Framework',
        detail: 'Match leadership style to task urgency, workplace risk, and employee skill/maturity rather than one rigid approach.',
      },
    ],
    cases: [
      {
        citation: 'Atlassian (Participative / Delegative) vs Fast-Food Peak Shifts (Autocratic)',
        principle: 'Atlassian empowers autonomous engineering squads; fast-food kitchens rely on directive shift commands during rushes.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Employee Engagement Platforms (Culture Amp)',
        type: 'Stakeholder',
        impact: 'Show direct correlation between empowering participative managers and sharp drops in voluntary resignations.',
      },
    ],
    nesaFraming: {
      directive: 'Compare',
      judgement:
        'Participative leadership achieves strongest long-term commitment and innovation, though situational autocratic control remains vital in emergencies.',
    },
    examPractice: {
      directive: 'Compare',
      question: 'Compare autocratic and participative leadership styles for managing a modern retail or service business. (5 marks)',
      marks: 5,
      scaffold: [
        'Describe autocratic (centralised command, rapid crisis control vs low morale/high turnover).',
        'Describe participative/democratic (shared input, higher trust/retention vs slower consensus).',
        'Recommend contingency balance.',
      ],
    },
  },
  {
    id: 'hr-job-design',
    code: '4.2',
    groupId: 'strategies',
    groupTitle: '4. Strategies in Human Resource Management',
    syllabusTitle: 'Job design — general or specific tasks',
    learnTo: 'Evaluate general (enlarged/enriched) versus specific (specialised) job design tasks.',
    nesaKeywords: ['Compare', 'Evaluate'],
    summary:
      'Job design structures duties as narrow specific tasks (maximising speed) or broader general tasks via rotation, enlargement, and enrichment (lifting motivation).',
    keyConcepts: [
      {
        heading: 'Specific vs General Tasks in Job Design',
        points: [
          'Specific Tasks (Specialisation): Breaks jobs into narrow, repetitive steps—cuts training time and lifts assembly speed.',
          'General Tasks (Broad Roles): Expands role variety and autonomy to beat boredom and build multi-skilled flexibility.',
          'Job Rotation & Enlargement: Rotates workers across tasks or adds horizontal duties at the same skill level.',
          'Job Enrichment: Adds vertical decision-making autonomy, ownership, and feedback—highest motivational impact.',
        ],
      },
    ],
    comparisonTable: {
      title: 'General vs Specific Task Job Design',
      columns: ['Approach', 'Mechanism', 'Productivity vs Morale Trade-Off'],
      rows: [
        ['Specific Tasks (Specialisation)', 'Narrow repetitive single duty.', 'Fast speed & cheap training; high boredom & absenteeism.'],
        ['Job Enlargement / Rotation', 'More horizontal tasks or rotating stations.', 'Cuts monotony & covers sick leave; adds no extra autonomy.'],
        ['Job Enrichment', 'Vertical responsibility, planning & control.', 'Boosts pride, quality & retention; requires higher skill/training.'],
      ],
    },
    tensionAnalysis:
      'Hyper-specialised tasks maximise short-term assembly output per hour, yet trigger repetitive strain injuries, apathy, and high absenteeism.',
    legislationAndInstruments: [
      {
        name: 'Hackman & Oldham Job Characteristics Model',
        jurisdiction: 'Framework',
        detail: 'Skill variety, task identity, autonomy, and feedback drive intrinsic motivation and cut staff turnover.',
      },
    ],
    cases: [
      {
        citation: 'Bunnings vs Traditional Fast-Food Lines',
        principle: 'Bunnings rotates staff across aisles and enriches trade advice roles; high-volume kitchens rely on specific station tasks.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Ergonomics & WHS Specialists',
        type: 'Stakeholder',
        impact: 'Recommend job rotation on packing/process lines to prevent repetitive strain musculoskeletal claims.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Pairing job rotation with meaningful job enrichment slashes absenteeism and builds a resilient multi-skilled workforce.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the use of general versus specific tasks in job design. (5 marks)',
      marks: 5,
      scaffold: [
        'Explain specific tasks (division of labour, fast training, high output vs boredom/turnover).',
        'Explain general tasks via job rotation, enlargement, and enrichment (multi-skilling, motivation vs training cost).',
      ],
    },
  },
  {
    id: 'hr-recruitment',
    code: '4.3',
    groupId: 'strategies',
    groupTitle: '4. Strategies in Human Resource Management',
    syllabusTitle: 'Recruitment — internal or external, general or specific skills',
    learnTo: 'Evaluate internal versus external recruitment and hiring for general versus specific skills.',
    nesaKeywords: ['Compare', 'Evaluate'],
    summary:
      'Managers decide whether to recruit internally or externally, and whether to hire for adaptable general skills or niche technical specific skills.',
    keyConcepts: [
      {
        heading: 'Internal vs External & General vs Specific Skills',
        points: [
          'Internal Recruitment: Promotes current staff—cheap, fast, lifts loyalty, yet risks "inbreeding" and stale thinking.',
          'External Recruitment: Hires outside talent via ads/headhunters—brings fresh ideas and diversity, yet costs more.',
          'General Skills Hiring: Targets attitude, teamwork, communication, and adaptability—ideal where technical skills train easily.',
          'Specific Skills Hiring: Recruits certified specialists (surgeons, AI engineers, electricians) ready to perform immediately.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Evaluating Recruitment Choices',
      columns: ['Dimension', 'Advantages', 'Limitations / Risks'],
      rows: [
        ['Internal Recruitment', 'Lower cost, proven cultural fit, rewards loyalty.', 'Limits fresh ideas; leaves another vacancy; jealousy.'],
        ['External Recruitment', 'Wider talent pool, new tech/innovation, EEO diversity.', 'Costly ads/agencies, longer induction, bad-hire risk.'],
        ['General Skills', 'Flexible multi-tasking, strong cultural fit.', 'Requires ongoing internal technical training.'],
        ['Specific Skills', 'Zero technical training lag; niche expertise.', 'Scarce in tight labour markets; costly salaries.'],
      ],
    },
    tensionAnalysis:
      'Always promoting internally rewards loyalty at low cost, yet leaves teams stagnant without fresh external digital or diversity perspectives.',
    legislationAndInstruments: [
      {
        name: 'Merit-Based Selection & EEO Compliance',
        jurisdiction: 'Regulation',
        detail: 'Both internal promotions and external ads must avoid discriminatory wording and judge strictly on job-related merit.',
      },
    ],
    cases: [
      {
        citation: 'Woolworths Internal Store Pathways vs Tech External Hiring',
        principle: 'Woolworths promotes 70%+ of store managers internally while hiring external AI/data-science specialists.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Recruitment Agencies & LinkedIn',
        type: 'Stakeholder',
        impact: 'Headhunt scarce specific-skill talent passively when internal pipelines fall short.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'A hybrid recruitment strategy fills supervisory roles internally to retain loyalty while recruiting externally for scarce technical and digital skills.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate internal versus external recruitment and general versus specific skills for a growing business. (6 marks)',
      marks: 6,
      scaffold: [
        'Compare internal (cost, morale, known fit vs stagnation) and external (fresh talent, diversity vs cost, induction risk).',
        'Compare general skills (adaptability, soft skills, easy to train) vs specific skills (specialist qualifications, immediate output).',
      ],
    },
  },
  {
    id: 'hr-training-development',
    code: '4.4',
    groupId: 'strategies',
    groupTitle: '4. Strategies in Human Resource Management',
    syllabusTitle: 'Training and development — current or future skills',
    learnTo: 'Justify balancing training for current job performance with development for future workforce skills.',
    nesaKeywords: ['Compare', 'Justify'],
    summary:
      'Training sharpens employees’ current role performance immediately, while development builds future leadership and digital capabilities for tomorrow’s business.',
    keyConcepts: [
      {
        heading: 'Current Skills vs Future Skills Focus',
        points: [
          'Current Skills (Training): Focuses on today’s job specs—WHS safety, POS software, compliance, and customer service.',
          'Future Skills (Development): Prepares workers for emerging AI tools, automation shifts, and future leadership roles.',
          'Succession Planning: Identifies high-potential staff early so retiring executives are replaced smoothly from within.',
          'Reskilling vs Redundancy: Upskilling displaced clerical staff into digital roles saves massive retrenchment payouts.',
        ],
      },
    ],
    tensionAnalysis:
      'Focusing solely on current-skill training lifts this month’s efficiency, yet leaves the business stranded when AI or industry tech shifts.',
    legislationAndInstruments: [
      {
        name: 'Australian Apprenticeships & Vocational Training Framework',
        jurisdiction: 'Framework',
        detail: 'Combines paid workplace training with formal TAFE/RTO qualifications to build durable trade and tech pipelines.',
      },
    ],
    cases: [
      {
        citation: 'Telstra & Commonwealth Bank (Future Tech Reskilling)',
        principle: 'Invested tens of millions retraining branch and call staff in cloud engineering, cyber, and data analytics.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Industry Skills Councils & Universities',
        type: 'Stakeholder',
        impact: 'Design micro-credentials closing future digital and green-transition skill shortages.',
      },
    ],
    nesaFraming: {
      directive: 'Justify',
      judgement:
        'Businesses must pair mandatory current-skill training (WHS/service) with future-skill development to future-proof competitiveness and retain ambitious staff.',
    },
    examPractice: {
      directive: 'Compare',
      question: 'Compare training for current skills with development for future skills in human resource management. (4 marks)',
      marks: 4,
      scaffold: [
        'Explain current-skill training (immediate productivity, WHS, existing equipment).',
        'Explain future-skill development (long-term adaptability, succession planning, AI/digital reskilling).',
      ],
    },
  },
  {
    id: 'hr-performance-management',
    code: '4.5',
    groupId: 'strategies',
    groupTitle: '4. Strategies in Human Resource Management',
    syllabusTitle: 'Performance management — developmental or administrative',
    learnTo: 'Compare developmental and administrative models of performance management.',
    nesaKeywords: ['Compare', 'Evaluate'],
    summary:
      'Performance management measures and improves worker output via either forward-looking developmental coaching or past-focused administrative pay/promotion decisions.',
    keyConcepts: [
      {
        heading: 'Developmental vs Administrative Models',
        points: [
          'Developmental Model: Uses continuous feedback and coaching to identify training gaps, career goals, and future growth.',
          'Administrative Model: Assesses past KPIs at annual reviews to decide pay rises, bonuses, promotions, or warnings.',
          '360-Degree & KPI Reviews: Collects structured input from managers, peers, and customers to cut single-boss bias.',
          'Integrated Cycle: Best practice separates developmental coaching check-ins from annual administrative pay reviews.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Developmental vs Administrative Performance Management',
      columns: ['Dimension', 'Developmental Focus', 'Administrative Focus'],
      rows: [
        ['Primary Purpose', 'Upskilling, coaching & career growth.', 'Pay rises, bonuses, promotions & dismissals.'],
        ['Time Orientation', 'Future-looking ongoing feedback.', 'Backward-looking past KPI evaluation.'],
        ['Employee Reaction', 'High openness & trust to admit gaps.', 'Defensive; staff may hide errors to protect pay.'],
      ],
    },
    tensionAnalysis:
      'Merging developmental coaching and pay decisions into one annual meeting makes staff hide weaknesses rather than ask for training.',
    legislationAndInstruments: [
      {
        name: 'Procedural Fairness in Performance Reviews',
        jurisdiction: 'Framework',
        detail: 'Administrative warnings must state clear objective KPIs and reasonable improvement timeframes before any dismissal.',
      },
    ],
    cases: [
      {
        citation: 'Deloitte & Atlassian (Continuous Developmental Check-Ins)',
        principle: 'Replaced rigid annual numeric ratings with frequent coaching conversations separated from annual pay reviews.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'HR Tech & Organisational Psychologists',
        type: 'Research / Reform',
        impact: 'Demonstrate higher engagement when frequent developmental coaching replaces stressful once-a-year rankings.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Using both models—continuous developmental check-ins for growth alongside transparent administrative reviews for rewards—maximises both trust and accountability.',
    },
    examPractice: {
      directive: 'Compare',
      question: 'Compare the developmental and administrative approaches to performance management. (4 marks)',
      marks: 4,
      scaffold: [
        'Explain developmental (future-focused, identifies training needs, coaching, career progression).',
        'Explain administrative (past-focused, sets pay/bonuses, promotions, or performance warnings).',
        'Evaluate combining both thoughtfully.',
      ],
    },
  },
  {
    id: 'hr-rewards',
    code: '4.6',
    groupId: 'strategies',
    groupTitle: '4. Strategies in Human Resource Management',
    syllabusTitle: 'Rewards — monetary and non-monetary, individual or group, performance pay',
    learnTo: 'Evaluate monetary vs non-monetary, individual vs group, and performance-based reward systems.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'Reward strategies combine monetary pay and non-monetary recognition across individual, group, and performance-linked systems to motivate high output and loyalty.',
    keyConcepts: [
      {
        heading: 'Dimensions of Total Reward Systems',
        points: [
          'Monetary Rewards: Direct wages, salaries, commissions, annual bonuses, profit-sharing, and employee share schemes.',
          'Non-Monetary Rewards: Flexible hours, career promotion, recognition awards, extra leave, and supportive work culture.',
          'Individual vs Group Rewards: Individual bonuses reward star performers yet spark rivalry; group rewards lift teamwork.',
          'Performance Pay: Ties pay directly to output/sales KPIs—drives short-term hustle, yet risks quality shortcuts.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing HR Reward Options',
      columns: ['Reward Type', 'Motivating Strength', 'Potential Limitation'],
      rows: [
        ['Monetary (Pay / Bonus)', 'Meets living costs & attracts applicants.', 'Diminshed marginal impact once base needs met.'],
        ['Non-Monetary (Flexibility / Praise)', 'Lifts intrinsic loyalty at low cash outlay.', 'Fails if base wages fall below living standards.'],
        ['Individual Performance Pay', 'Maximises personal sales/output drive.', 'Undermines teamwork; encourages unethical sales push.'],
        ['Group / Profit-Share', 'Builds collaboration & shared culture.', 'Allows "free-riders" to earn same bonus as top workers.'],
      ],
    },
    tensionAnalysis:
      'Aggressive individual sales commissions spike short-term revenue, yet sparked unethical misselling exposed in the Banking Royal Commission.',
    legislationAndInstruments: [
      {
        name: 'Fair Work Act & Superannuation Guarantee (11.5%+)',
        jurisdiction: 'Commonwealth',
        detail: 'Performance pay and bonuses cannot reduce base earnings below Award/NES minimums or skip compulsory super.',
      },
    ],
    cases: [
      {
        citation: 'Hayne Banking Royal Commission & Wesfarmers Employee Share Plans',
        principle: 'Banks scrapped aggressive retail sales commissions after misselling scandals; Wesfarmers shares align staff with profits.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Financial Services Regulators & Unions',
        type: 'Regulator',
        impact: 'Push employers toward balanced scorecards weighting customer service ethics alongside sales metrics.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Effective reward systems combine fair base pay and group profit-sharing with non-monetary flexibility, avoiding reckless individual sales commissions.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the use of monetary, non-monetary, and group performance rewards to improve employee motivation. (6 marks)',
      marks: 6,
      scaffold: [
        'Evaluate monetary + performance pay (output drive vs short-term unethical shortcuts/cost).',
        'Evaluate non-monetary rewards (flexibility, career recognition, retention at lower cost).',
        'Contrast individual vs group rewards (teamwork vs free-rider risk).',
      ],
    },
  },
  {
    id: 'hr-global-hr',
    code: '4.7',
    groupId: 'strategies',
    groupTitle: '4. Strategies in Human Resource Management',
    syllabusTitle: 'Global — costs, skills, supply',
    learnTo: 'Analyse global staffing challenges across costs, skills, and supply, and compare ethnocentric, polycentric, and geocentric staffing.',
    nesaKeywords: ['Explain', 'Analyse', 'Evaluate'],
    summary:
      'Global HR balances international wage-cost differences, scarce global talent pools, and labour supply access using ethnocentric, polycentric, or geocentric staffing.',
    keyConcepts: [
      {
        heading: 'Three Global HR Drivers & Staffing Models',
        points: [
          'Global Costs: High Australian wages encourage multinationals to relocate labour-intensive operations to lower-wage regions.',
          'Global Skills: Skilled-migration visas and remote hiring fill domestic shortages in software, engineering, and healthcare.',
          'Global Labour Supply: Ageing developed workforces contrast with vast young labour pools across India and Southeast Asia.',
          'Ethnocentric Staffing: Places home-country expats in foreign management roles—ensures HQ control, high expat cost.',
          'Polycentric Staffing: Hires host-country locals to manage branches—cuts cost and knows local culture/laws.',
          'Geocentric Staffing: Recruits the best talent worldwide regardless of nationality—builds unified global leadership.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Three Global HR Staffing Approaches',
      columns: ['Approach', 'Who Manages Subsidiaries', 'Key Advantage & Drawback'],
      rows: [
        ['Ethnocentric', 'Home-country expatriates.', 'Strong HQ cultural/tech transfer; very expensive, cultural friction.'],
        ['Polycentric', 'Host-country local managers.', 'Low cost, fluent local laws/culture; limits global career paths.'],
        ['Geocentric', 'Best global talent from anywhere.', 'Top capability & global mindset; costly visas & complex mobility.'],
      ],
    },
    tensionAnalysis:
      'Polycentric local hiring slashes expat allowances and wins local cultural trust, yet risks weak compliance with home-office corporate ethics.',
    legislationAndInstruments: [
      {
        name: 'Australian Skilled Migration Visas (Skills in Demand) & Host Labour Laws',
        jurisdiction: 'International',
        detail: 'Multinationals must satisfy domestic labour-market testing for visas and obey local wage/WHS statutes in each country.',
      },
    ],
    cases: [
      {
        citation: 'Atlassian & Cochlear (Geocentric R&D + Polycentric Sales)',
        principle: 'Cochlear employs local host-country regulatory teams (polycentric) alongside global specialist R&D leaders (geocentric).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ILO (International Labour Organization) & NGOs',
        type: 'IGO / Body',
        impact: 'Set core global labour standards banning forced labour and unsafe offshore factories.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Combining polycentric local managers for host-market fit with geocentric specialist hiring balances cost, compliance, and global innovation.',
    },
    examPractice: {
      directive: 'Analyse',
      question: 'Analyse how costs, skills, and labour supply influence global human resource management strategies. (6 marks)',
      marks: 6,
      scaffold: [
        'Analyse global labour costs, skill shortages, and demographic labour supply shifts.',
        'Evaluate ethnocentric, polycentric, and geocentric staffing responses using real multinational examples.',
      ],
    },
  },
  {
    id: 'hr-workplace-disputes',
    code: '4.8',
    groupId: 'strategies',
    groupTitle: '4. Strategies in Human Resource Management',
    syllabusTitle: 'Workplace disputes — resolution: negotiation, mediation, grievance procedures, involvement of courts and tribunals',
    learnTo: 'Evaluate formal and informal workplace dispute resolution methods from negotiation to tribunal arbitration.',
    nesaKeywords: ['Describe', 'Explain', 'Evaluate'],
    summary:
      'Businesses resolve workplace disputes collaboratively via internal negotiation, mediation, and grievance procedures before escalating to Fair Work Commission conciliation/arbitration and courts.',
    keyConcepts: [
      {
        heading: 'Four Dispute Resolution Stages (Escalation Ladder)',
        points: [
          'Negotiation: Direct discussion between employer and employees/unions to settle disputes informally without third parties.',
          'Mediation: Independent neutral third party facilitates voluntary structured dialogue without imposing a binding ruling.',
          'Grievance Procedures: Formal step-by-step internal complaint pathway escalating from supervisor to HR and FWC.',
          'Courts & Tribunals (FWC): Escalates unresolved cases to FWC Conciliation (assisted deal) or binding Arbitration/Federal Court.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Workplace Dispute Resolution Escalation Ladder',
      columns: ['Method', 'Third-Party Role', 'Cost, Speed & Binding Status'],
      rows: [
        ['Negotiation', 'None (direct parties only).', 'Fastest, cheapest; preserves relationships; non-binding unless agreed.'],
        ['Mediation', 'Neutral facilitator guides talk.', 'Moderate cost; confidential; parties own final agreement.'],
        ['FWC Conciliation', 'FWC Commissioner actively suggests deals.', 'Compulsory step in most EAs/unfair dismissals; mutual consent.'],
        ['FWC Arbitration / Courts', 'Judge/Commissioner imposes binding order.', 'Slow, costly, adversarial; legally enforceable outcome.'],
      ],
    },
    tensionAnalysis:
      'Escalating disputes to Federal Court litigation delivers binding legal finality, yet drains cash and permanently poisons workplace trust.',
    legislationAndInstruments: [
      {
        name: 'Fair Work Act 2009 — Protected Industrial Action Rules',
        jurisdiction: 'Commonwealth',
        detail: 'Strikes/lockouts are lawful only during enterprise-bargaining periods after a secret FWC ballot and 3 days notice.',
      },
    ],
    cases: [
      {
        citation: 'DP World / MUA Waterfront Dispute (2023–24)',
        principle: 'Months of disruptive industrial bans settled only after extended enterprise-bargaining negotiation and FWC involvement.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ACTU, Industry Unions & Business Media',
        type: 'Media',
        impact: 'Amplify public pressure on ports, airlines, and essential services during prolonged industrial action.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Resolving grievances early through negotiation and mediation outperforms expensive tribunal arbitration by protecting workplace relationships.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the methods used to resolve workplace disputes in Australia. (8 marks)',
      marks: 8,
      scaffold: [
        'Explain internal/collaborative methods: negotiation, mediation, and formal grievance procedures.',
        'Explain external legal methods: Fair Work Commission conciliation vs binding arbitration and Federal Court enforcement.',
        'Evaluate cost, speed, relationship preservation, and enforceability across the ladder.',
      ],
    },
  },

  // =========================================================================
  // 5. EFFECTIVENESS OF HUMAN RESOURCE MANAGEMENT
  // =========================================================================
  {
    id: 'hr-indicators-culture-turnover',
    code: '5.1',
    groupId: 'effectiveness',
    groupTitle: '5. Effectiveness of Human Resource Management',
    syllabusTitle: 'Indicators — corporate culture, benchmarking key variables, changes in staff turnover, absenteeism',
    learnTo: 'Calculate turnover and absenteeism rates and evaluate corporate culture and benchmarking as HR indicators.',
    nesaKeywords: ['Calculate', 'Explain', 'Evaluate'],
    summary:
      'HR effectiveness is measured via qualitative corporate culture, benchmarking against peers, changes in staff turnover rates, and employee absenteeism.',
    keyConcepts: [
      {
        heading: 'Culture, Benchmarking, Turnover & Absenteeism',
        points: [
          'Corporate Culture: Shared values, beliefs, and daily behaviours—toxic cultures spike turnover and scandal.',
          'Benchmarking Key Variables: Compares HR KPIs (wages, turnover, injuries) informally or quantitatively against industry leaders.',
          'Changes in Staff Turnover: Percentage of staff leaving annually; high voluntary turnover signals poor pay, culture, or induction.',
          'Absenteeism: Unscheduled sick/personal leave rate; high levels signal burnout, stress, or weak leadership morale.',
        ],
      },
    ],
    tensionAnalysis:
      'Zero staff turnover can hide stagnant complacency, whereas >20–30% turnover drains massive hiring costs and institutional knowledge.',
    legislationAndInstruments: [
      {
        name: 'Staff Turnover & Absenteeism Formulas',
        jurisdiction: 'Formula',
        detail: 'Staff Turnover (%) = (Annual Staff Separations ÷ Average Total Employees) × 100. Absenteeism (%) = (Unscheduled Days Lost ÷ Total Scheduled Workdays) × 100.',
      },
      {
        name: 'Worked Example — Turnover & Absenteeism Audit',
        jurisdiction: 'Worked Example',
        detail: 'If a firm averages 250 staff and loses 45 workers in a year, Turnover = (45 ÷ 250) × 100 = 18.0%. If 1,200 sick days occur across 60,000 scheduled workdays, Absenteeism = (1,200 ÷ 60,000) × 100 = 2.0%.',
      },
    ],
    cases: [
      {
        citation: 'Bunnings Warehouse vs High-Churn Hospitality Benchmarks',
        principle: 'Bunnings benchmarks ~10–12% retail turnover (well below retail averages) via strong supportive store culture.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Exit Interviews & AHRI HR Benchmarks',
        type: 'Research / Reform',
        impact: 'Uncover root causes of voluntary departures (bad managers, low pay, unsafe workloads) to guide HR fixes.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Tracking turnover and absenteeism shifts year-on-year against industry benchmarks turns soft "culture" into actionable cost-saving alerts.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how corporate culture, benchmarking, staff turnover, and absenteeism indicate the effectiveness of HRM. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain corporate culture (values/behaviours) and benchmarking (comparing KPIs to industry best practice).',
        'Explain staff turnover (formula, replacement costs, exit interviews) and absenteeism (stress/disengagement signal).',
      ],
    },
  },
  {
    id: 'hr-indicators-safety-disputes-satisfaction',
    code: '5.2',
    groupId: 'effectiveness',
    groupTitle: '5. Effectiveness of Human Resource Management',
    syllabusTitle: 'Indicators — accidents, levels of disputation, worker satisfaction',
    learnTo: 'Evaluate accidents, levels of disputation, and worker satisfaction as indicators of HR effectiveness.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'Workplace safety (accidents/LTIFR), levels of industrial disputation, and worker satisfaction surveys reveal whether HR strategies protect staff and sustain commitment.',
    keyConcepts: [
      {
        heading: 'Safety, Disputation & Worker Satisfaction Indicators',
        points: [
          'Accidents & Injury Rates: Tracks lost-time injuries (LTIFR) and near-misses; rising accidents expose weak WHS training.',
          'Levels of Disputation: Measures strikes, work bans, FWC complaints, and formal grievances—flags broken workplace trust.',
          'Worker Satisfaction: Measured via anonymous engagement surveys and Net Promoter Scores (eNPS) gauging morale.',
          'Holistic Indicator Link: Low worker satisfaction reliably predicts future spikes in absenteeism, accidents, and turnover.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Interpreting Safety, Disputation & Satisfaction Indicators',
      columns: ['Indicator', 'How Measured', 'Warning Signal & HR Fix'],
      rows: [
        ['Accidents', 'LTIFR & workers comp claim counts.', 'Weak WHS induction/PPE; fix via hazard audits & job rotation.'],
        ['Levels of Disputation', 'Strike days lost, bans & FWC filings.', 'Broken EA trust; fix via participative bargaining & mediation.'],
        ['Worker Satisfaction', 'Engagement surveys, eNPS & exit feedback.', 'Low scores signal burnout/poor bosses; fix via rewards & coaching.'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'Lost Time Injury Frequency Rate (LTIFR) Formula',
        jurisdiction: 'Formula',
        detail: 'LTIFR = (Number of Lost-Time Injuries × 1,000,000) ÷ Total Hours Worked by Workforce.',
      },
      {
        name: 'Worked Example — LTIFR Safety Audit',
        jurisdiction: 'Worked Example',
        detail: 'A warehouse logs 6 lost-time injuries across 1,500,000 hours worked: LTIFR = (6 × 1,000,000) ÷ 1,500,000 = 4.0 injuries per million hours.',
      },
    ],
    cases: [
      {
        citation: 'BHP Safety Transformation & Qantas Industrial Disputes',
        principle: 'BHP slashed LTIFR through proactive hazard reporting; Qantas’s surge in FWC disputes signalled severe employee disengagement.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'SafeWork NSW & Anonymous Engagement Surveys (Culture Amp)',
        type: 'Regulator',
        impact: 'Compare corporate injury frequency and satisfaction scores directly against industry safety and retention standards.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Effective HRM treats all seven indicators as an integrated dashboard—using worker satisfaction as an early-warning lead indicator before accidents, disputes, and turnover hit profit.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of using accidents, levels of disputation, and worker satisfaction to assess human resource management. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain accidents (LTIFR, WHS compliance, compensation cost savings).',
        'Explain levels of disputation (strikes/FWC grievances vs collaborative bargaining health).',
        'Evaluate worker satisfaction (early-warning lead indicator via surveys, though reliant on honest responses).',
      ],
    },
  },
];
