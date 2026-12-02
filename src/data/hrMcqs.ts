import { McqQuestion } from '../types/syllabus';

export const HR_MCQS: McqQuestion[] = [
  // 1.1 Strategic role of human resources
  {
    id: 'hr-mcq-1',
    dotPointId: 'hr-strategic-role',
    question: 'Why does strategic human resource management view employees as strategic assets rather than merely payroll expenses?',
    options: [
      'Because payroll taxes do not apply to skilled workers',
      'Because skilled, motivated, and retained teams create a durable competitive advantage rivals struggle to imitate',
      'Because Fair Work awards prohibit cost-control budgeting',
      'Because machines automatically replace all customer service interactions',
    ],
    correctIndex: 1,
    explanation: 'Rivals can copy machinery and prices, whereas a skilled, engaged workforce drives sustainable productivity and service differentiation.',
  },
  {
    id: 'hr-mcq-2',
    dotPointId: 'hr-strategic-role',
    question: 'Atlassian’s "Team Anywhere" flexible remote-work policy primarily supports which strategic HR goal?',
    options: [
      'Minimising short-term casual shift rates',
      'Attracting and retaining scarce global software engineering talent in competitive markets',
      'Avoiding workplace health and safety responsibilities',
      'Eliminating performance appraisals completely',
    ],
    correctIndex: 1,
    explanation: 'Strategic workforce positioning uses flexible work models to attract and retain scarce high-skill engineers globally.',
  },
  {
    id: 'hr-mcq-3',
    dotPointId: 'hr-strategic-role',
    question: 'What is the main long-term risk of treating labour strictly as a cost to be cut during every quiet quarter?',
    options: [
      'Voluntary staff turnover climbs, morale collapses, and customer service quality deteriorates',
      'Superannuation contributions automatically fall to zero',
      'Corporate tax rates drop automatically',
      'Employee productivity improves permanently without training',
    ],
    correctIndex: 0,
    explanation: 'Short-term payroll slashing erodes engagement, drives up costly turnover, and weakens customer loyalty.',
  },

  // 1.2 Interdependence with other key business functions
  {
    id: 'hr-mcq-4',
    dotPointId: 'hr-interdependence',
    question: 'Which scenario illustrates bidirectional interdependence between Human Resources and Operations?',
    options: [
      'Marketing launches a TV commercial while Finance pays electricity invoices',
      'Operations specifies technical equipment skill needs while HR recruits and trains operators to lift productivity and cut safety errors',
      'HR sets retail selling prices while Operations drafts employment contracts',
      'Neither function communicates once a factory opens',
    ],
    correctIndex: 1,
    explanation: 'Operations defines shift schedules and skill requirements; HR supplies trained, safe, and productive staff.',
  },
  {
    id: 'hr-mcq-5',
    dotPointId: 'hr-interdependence',
    question: 'How do Human Resources and Finance mutually depend on each other?',
    options: [
      'Finance allocates payroll, training, and bonus budgets while HR boosts labour productivity and reduces expensive turnover',
      'HR approves bank mortgages while Finance conducts job interviews',
      'Finance writes WHS safety manuals while HR sets product pricing',
      'HR avoids financial KPIs completely',
    ],
    correctIndex: 0,
    explanation: 'HR needs Finance funding for pay and training; Finance relies on HR to curb absenteeism, turnover costs, and wage blowouts.',
  },
  {
    id: 'hr-mcq-6',
    dotPointId: 'hr-interdependence',
    question: 'Qantas experiencing widespread flight delays and baggage complaints due to post-pandemic ground-staff shortages demonstrates:',
    options: [
      'How HR staffing failures directly disrupt Operations schedules and Marketing brand reputation',
      'Pure Finance price skimming',
      'Successful vertical job enrichment',
      'Normalised earnings distortion',
    ],
    correctIndex: 0,
    explanation: 'Under-staffing and skills shortages in HR immediately cascade into Operations bottlenecks and Marketing damage.',
  },

  // 1.3 Outsourcing
  {
    id: 'hr-mcq-7',
    dotPointId: 'hr-outsourcing',
    question: 'What is "sham contracting" under s 357 of the Fair Work Act 2009 (Cth)?',
    options: [
      'Hiring an external IT agency for a 3-month software migration',
      'Illegally disguising a genuine employee relationship as an independent contractor arrangement to avoid leave and award entitlements',
      'Using an offshore call centre in Manila for after-hours support',
      'Advertising graduate roles on SEEK and LinkedIn',
    ],
    correctIndex: 1,
    explanation: 'Section 357 prohibits misrepresenting an employment relationship as independent contracting to dodge employee entitlements.',
  },
  {
    id: 'hr-mcq-8',
    dotPointId: 'hr-outsourcing',
    question: 'In Qantas Airways Ltd v Transport Workers Union [2023] HCA 27, why did the High Court rule against Qantas’s outsourcing of 1,700 ground workers?',
    options: [
      'Because outsourcing is always illegal under Australian law',
      'Because Qantas outsourced the workforce partly to prevent employees from exercising protected enterprise-bargaining rights (adverse action)',
      'Because Qantas paid above the Modern Award rate',
      'Because the TWU failed to hold a shareholder vote',
    ],
    correctIndex: 1,
    explanation: 'Section 340 bars adverse action taken to prevent future workplace rights such as protected enterprise bargaining.',
  },
  {
    id: 'hr-mcq-9',
    dotPointId: 'hr-outsourcing',
    question: 'What is a key strategic disadvantage of engaging global contractors (offshoring) for customer support?',
    options: [
      'Higher domestic Australian award wages apply automatically',
      'Potential language/cultural barriers, data security risks, and negative domestic public reaction',
      'Zero 24/7 timezone coverage',
      'Mandatory domestic workers compensation premiums for overseas firms',
    ],
    correctIndex: 1,
    explanation: 'Offshoring cuts wage costs and offers 24/7 coverage, but risks service quality drops, privacy leaks, and customer backlash.',
  },

  // 2.1 Stakeholders
  {
    id: 'hr-mcq-10',
    dotPointId: 'hr-stakeholders',
    question: 'Which bodies represent EMPLOYERS in Fair Work Commission Minimum Wage cases and lobby governments to cut red tape?',
    options: [
      'Trade unions such as the ACTU and TWU',
      'Employer associations such as the Australian Industry Group (Ai Group) and ACCI',
      'SafeWork NSW inspectors',
      'Superannuation funds',
    ],
    correctIndex: 1,
    explanation: 'Employer associations advise member businesses and advocate for employer interests in national wage and industrial policy.',
  },
  {
    id: 'hr-mcq-11',
    dotPointId: 'hr-stakeholders',
    question: 'What is the key institutional distinction between the Fair Work Commission (FWC) and the Fair Work Ombudsman (FWO)?',
    options: [
      'The FWC is the independent tribunal setting awards/minimum wages and resolving disputes, whereas the FWO investigates wage theft and enforces compliance',
      'The FWC represents employers while the FWO represents unions',
      'The FWO sets annual company tax rates while the FWC collects GST',
      'Both organisations are private consulting firms',
    ],
    correctIndex: 0,
    explanation: 'The FWC acts as Australia’s national workplace tribunal; the FWO acts as the investigator/regulator prosecuting breaches like underpayments.',
  },
  {
    id: 'hr-mcq-12',
    dotPointId: 'hr-stakeholders',
    question: 'How does society act as a stakeholder influencing human resource management?',
    options: [
      'By issuing binding Modern Awards directly',
      'Through changing community expectations around fair pay, diversity, and ethical treatment backed by consumer boycotts',
      'By setting individual employee bonus KPIs',
      'By negotiating private enterprise agreements on behalf of CEOs',
    ],
    correctIndex: 1,
    explanation: 'Public expectations punish wage-theft or unsafe brands via reputation loss and shopper boycotts.',
  },

  // 2.2 Legal framework — employment contracts
  {
    id: 'hr-mcq-13',
    dotPointId: 'hr-legal-contracts',
    question: 'Which pair correctly lists common law OBLIGATIONS of an EMPLOYEE?',
    options: [
      'Provide work and pay superannuation',
      'Obey lawful and reasonable commands, exercise reasonable skill/care, and act faithfully in good faith',
      'Guarantee company profit and pay corporate tax',
      'Draft Modern Awards and approve Enterprise Agreements',
    ],
    correctIndex: 1,
    explanation: 'Common law requires employees to follow lawful orders, work carefully, and not misuse confidential employer property/IP.',
  },
  {
    id: 'hr-mcq-14',
    dotPointId: 'hr-legal-contracts',
    question: 'What are the National Employment Standards (NES) under the Fair Work Act 2009 (Cth)?',
    options: [
      'Optional guidelines that big companies can remove in Enterprise Agreements',
      'Eleven statutory minimum entitlements (including a 38-hour week and 4 weeks paid annual leave) covering all national system workers',
      'Annual bonus rules for ASX executives only',
      'Minimum product safety warranties under the ACL',
    ],
    correctIndex: 1,
    explanation: 'The 11 NES form an unbreakable statutory floor that neither Modern Awards nor Enterprise Agreements can undercut.',
  },
  {
    id: 'hr-mcq-15',
    dotPointId: 'hr-legal-contracts',
    question: 'What test must an Enterprise Agreement pass before the Fair Work Commission approves it?',
    options: [
      'Cost-Plus Markup Test',
      'Better Off Overall Test (BOOT) compared with the relevant Modern Award',
      'Normalised Earnings Test',
      'Small Business Fair Dismissal Code only',
    ],
    correctIndex: 1,
    explanation: 'Under the BOOT, every covered employee must be better off overall under the Enterprise Agreement than under the underlying Modern Award.',
  },
  {
    id: 'hr-mcq-16',
    dotPointId: 'hr-legal-contracts',
    question: 'Which statement accurately contrasts Modern Awards with Enterprise Agreements?',
    options: [
      'Modern Awards are industry-wide safety nets set by the FWC, whereas Enterprise Agreements are tailored collective deals negotiated at a specific workplace',
      'Modern Awards apply only to CEOs, whereas Enterprise Agreements apply only to casuals',
      'Enterprise Agreements can pay below the National Minimum Wage freely',
      'Modern Awards are illegal in NSW retail',
    ],
    correctIndex: 0,
    explanation: 'Awards establish baseline industry wages/conditions; Enterprise Agreements tailor conditions for a single business subject to employee vote and BOOT.',
  },

  // 2.3 Legal framework — WHS, workers compensation, antidiscrimination & EEO
  {
    id: 'hr-mcq-17',
    dotPointId: 'hr-legal-whs-eeo',
    question: 'Under the Work Health and Safety Act 2011 (NSW), who holds a legal duty of care to ensure a safe workplace?',
    options: [
      'Only frontline machinery operators',
      'Businesses (PCBUs) and company officers to provide safe systems, training, and hazard control, alongside workers taking reasonable care',
      'Only external insurance companies',
      'Only trade unions during strikes',
    ],
    correctIndex: 1,
    explanation: 'PCBUs and officers owe active due-diligence duties to eliminate or minimise physical and psychosocial risks.',
  },
  {
    id: 'hr-mcq-18',
    dotPointId: 'hr-legal-whs-eeo',
    question: 'What is the primary purpose of compulsory workers compensation under NSW legislation?',
    options: [
      'To pay bonuses to managers when sales double',
      'To provide no-fault financial support, medical care, and rehabilitation for workers injured at or travelling to work',
      'To exempt employers from WHS hazard training',
      'To punish employees who request annual leave',
    ],
    correctIndex: 1,
    explanation: 'Compulsory employer insurance funds medical costs, lost income, and return-to-work rehab after workplace injuries.',
  },
  {
    id: 'hr-mcq-19',
    dotPointId: 'hr-legal-whs-eeo',
    question: 'How does Equal Employment Opportunity (EEO) go beyond basic antidiscrimination compliance?',
    options: [
      'EEO hires solely based on age regardless of merit',
      'EEO proactively removes structural barriers via merit-based recruitment, flexible pathways, and public WGEA gender pay-gap reporting',
      'EEO bans training programs for senior staff',
      'EEO eliminates enterprise bargaining completely',
    ],
    correctIndex: 1,
    explanation: 'Antidiscrimination prohibits unfair bias, whereas EEO actively builds merit-based fairness and transparent diversity reporting.',
  },

  // 2.4 Economic
  {
    id: 'hr-mcq-20',
    dotPointId: 'hr-economic',
    question: 'During an economic boom with historically low unemployment (~3.5%), how does bargaining power shift?',
    options: [
      'Employers easily cut wages because jobseekers outnumber vacancies',
      'Employees gain stronger bargaining power, forcing firms to lift wages, bonuses, and retention perks to curb poaching',
      'Staff turnover drops to zero without effort',
      'Unions are barred from wage negotiations',
    ],
    correctIndex: 1,
    explanation: 'Tight labour markets with scarce workers increase wage inflation pressure and strengthen worker bargaining power.',
  },
  {
    id: 'hr-mcq-21',
    dotPointId: 'hr-economic',
    question: 'How do high inflation and rising cost-of-living pressures influence HR negotiations?',
    options: [
      'Unions and workers push for larger real wage increases in Enterprise Agreements and Annual Wage Reviews',
      'Workers voluntarily request pay cuts',
      'Modern Awards are suspended during inflation',
      'Businesses eliminate all superannuation payments',
    ],
    correctIndex: 0,
    explanation: 'High CPI erodes real wages, intensifying employee and union pressure for matching pay increases.',
  },

  // 2.5 Technological
  {
    id: 'hr-mcq-22',
    dotPointId: 'hr-technological',
    question: 'What problem prompted the 2024 "Right to Disconnect" amendment under the Fair Work Act 2009 (Cth)?',
    options: [
      'Factory machines running too slowly during day shifts',
      'Smartphones and remote work tech blurring boundaries so workers faced unpaid out-of-hours contact and burnout',
      'Workers refusing to use payroll software',
      'Insufficient internet speeds in regional NSW',
    ],
    correctIndex: 1,
    explanation: 'Always-on mobile technology eroded personal downtime, prompting statutory protection against unreasonable after-hours contact.',
  },
  {
    id: 'hr-mcq-23',
    dotPointId: 'hr-technological',
    question: 'How does an HR Information System (HRIS) improve HR efficiency?',
    options: [
      'By replacing all human managers with robots',
      'By automating payroll awards, leave tracking, rostering, and applicant screening to cut admin errors and free HR for strategy',
      'By eliminating WHS compliance laws',
      'By banning remote flexible work',
    ],
    correctIndex: 1,
    explanation: 'HRIS software automates payroll calculations, compliance alerts, and recruitment workflows cleanly.',
  },

  // 2.6 Social
  {
    id: 'hr-mcq-24',
    dotPointId: 'hr-social',
    question: 'Which two social trends directly forced Australian employers to expand paid parental leave and flexible hybrid rosters?',
    options: [
      'Falling female participation and declining literacy',
      'Rising female workforce participation and higher living-standard expectations around work–life balance',
      'Banning part-time work and lowering retirement ages to 45',
      'Eliminating annual leave under the NES',
    ],
    correctIndex: 1,
    explanation: 'Increased female participation and modern expectations for work–life balance require flexible hours and parental support.',
  },
  {
    id: 'hr-mcq-25',
    dotPointId: 'hr-social',
    question: 'What HR challenge arises from an ageing Australian workforce?',
    options: [
      'Loss of experienced institutional skills upon retirement, prompting phased part-time transition and succession mentoring',
      'Complete disappearance of part-time employment',
      'Mandatory dismissal of anyone aged over 50',
      'Elimination of WHS ergonomics',
    ],
    correctIndex: 0,
    explanation: 'An ageing workforce creates looming skill exits, leading firms to retain older mentors on flexible shifts and plan succession.',
  },

  // 2.7 Ethics and corporate social responsibility
  {
    id: 'hr-mcq-26',
    dotPointId: 'hr-ethics-csr',
    question: 'What does the Modern Slavery Act 2018 (Cth) require large Australian businesses (>$100M revenue) to do?',
    options: [
      'Publish annual statements detailing risks and actions taken to eliminate forced or child labour in global supply chains',
      'Pay every overseas supplier strictly in AUD cash',
      'Outsource all domestic HR functions offshore',
      'Stop auditing overseas factory safety',
    ],
    correctIndex: 0,
    explanation: 'The Modern Slavery Act mandates public annual transparency reporting on supply-chain labour exploitation risks.',
  },
  {
    id: 'hr-mcq-27',
    dotPointId: 'hr-ethics-csr',
    question: 'Why did the 7-Eleven franchise wage underpayment scandal damage the brand even though individual franchisees committed the breaches?',
    options: [
      'Society and regulators hold head franchisors ethically accountable for systemic labour exploitation across their network',
      'Franchisees are exempt from Australian minimum wages',
      'Consumers prefer brands that underpay staff',
      'It improved worker satisfaction surveys',
    ],
    correctIndex: 0,
    explanation: 'Ethical CSR expectations and supply-chain accountability extend beyond minimal legal walls to brand-wide fair pay.',
  },

  // 3.1 Acquisition
  {
    id: 'hr-mcq-28',
    dotPointId: 'hr-acquisition',
    question: 'What is the correct sequence of steps in the HR acquisition process?',
    options: [
      'Separation → Induction → Performance Appraisal',
      'Identifying staffing needs (job analysis) → Recruitment → Selection',
      'Maintenance → Retrenchment → Training',
      'Arbitration → Conciliation → Job Design',
    ],
    correctIndex: 1,
    explanation: 'Acquisition flows from workforce planning/job analysis to attracting applicants (recruitment) and picking the best fit (selection).',
  },
  {
    id: 'hr-mcq-29',
    dotPointId: 'hr-acquisition',
    question: 'How does a "job description" differ from a "job specification"?',
    options: [
      'A job description outlines duties, responsibilities, and reporting lines, whereas a job specification lists required qualifications, skills, and experience',
      'A job description lists salary only, while a job specification lists holiday dates',
      'Both documents are identical',
      'A job specification is written after firing an employee',
    ],
    correctIndex: 0,
    explanation: 'Job analysis produces the job description (what the role does) and job specification (who can do it).',
  },

  // 3.2 Development
  {
    id: 'hr-mcq-30',
    dotPointId: 'hr-development',
    question: 'Why is a structured "induction" program critical during a new employee’s first weeks?',
    options: [
      'It replaces all legal employment contracts',
      'It familiarises new hires with culture, systems, and WHS procedures so they feel supported and reach full productivity faster',
      'It cuts out the need for job interviews',
      'It guarantees zero future training is needed',
    ],
    correctIndex: 1,
    explanation: 'Effective induction lowers early-stage anxiety, enforces WHS compliance, and cuts early-tenure turnover.',
  },
  {
    id: 'hr-mcq-31',
    dotPointId: 'hr-development',
    question: 'How does "mentoring" differ from "coaching" in HR development?',
    options: [
      'Mentoring focuses on broad, long-term career guidance by an experienced role model, whereas coaching targets specific short-term job skills',
      'Coaching is only for CEOs, while mentoring is unpaid community work',
      'Mentoring occurs solely after resignation',
      'Coaching is prohibited under Modern Awards',
    ],
    correctIndex: 0,
    explanation: 'Mentors support long-term career growth and culture; coaches sharpen immediate task performance.',
  },

  // 3.3 Maintenance
  {
    id: 'hr-mcq-32',
    dotPointId: 'hr-maintenance',
    question: 'Why is the "maintenance" process often more cost-effective than relying on constant recruitment?',
    options: [
      'Retaining skilled staff via communication, benefits, and supportive culture avoids massive recruitment, induction, and lost-productivity costs',
      'Maintained staff legally waive annual leave entitlements',
      'Maintenance freezes all wages permanently',
      'Maintenance eliminates superannuation',
    ],
    correctIndex: 0,
    explanation: 'Keeping experienced employees motivated slashes costly hiring cycles and preserves institutional knowledge.',
  },
  {
    id: 'hr-mcq-33',
    dotPointId: 'hr-maintenance',
    question: 'Allowing warehouse workers to sit on WHS committees and suggest safety workflow improvements exemplifies which maintenance tool?',
    options: ['Employee participation', 'Summary dismissal', 'Ethnocentric staffing', 'Sham contracting'],
    correctIndex: 0,
    explanation: 'Involving employees in workplace decisions lifts commitment, safety ownership, and retention.',
  },

  // 3.4 Separation
  {
    id: 'hr-mcq-34',
    dotPointId: 'hr-separation',
    question: 'Which trio contains ONLY forms of VOLUNTARY separation?',
    options: [
      'Summary dismissal, retrenchment, and unfair dismissal',
      'Retirement, resignation, and voluntary redundancy',
      'Retrenchment, retirement, and dismissal with notice',
      'Resignation, summary dismissal, and involuntary layoff',
    ],
    correctIndex: 1,
    explanation: 'Voluntary separation occurs when the employee chooses to leave via retirement, resignation, or taking a voluntary redundancy.',
  },
  {
    id: 'hr-mcq-35',
    dotPointId: 'hr-separation',
    question: 'When is "summary dismissal" legally justified without notice pay?',
    options: [
      'When a worker misses a monthly sales quota once',
      'When an employee commits serious misconduct such as theft, fraud, assault, or severe safety breach—still following fair investigation',
      'When the employer wants to save money during a slow season',
      'When a casual refuses an unscheduled midnight shift',
    ],
    correctIndex: 1,
    explanation: 'Instant summary dismissal applies strictly to serious misconduct; minor performance issues require warnings and notice.',
  },
  {
    id: 'hr-mcq-36',
    dotPointId: 'hr-separation',
    question: 'Under s 385 of the Fair Work Act 2009 (Cth), on what basis does the Fair Work Commission rule a dismissal "unfair"?',
    options: [
      'Whenever an employee dislikes working weekends',
      'When the termination was harsh, unjust, or unreasonable, and lacked procedural fairness (such as prior warnings or opportunity to respond)',
      'Only when the business has more than 5,000 staff',
      'Whenever a worker resigns voluntarily',
    ],
    correctIndex: 1,
    explanation: 'The FWC assesses whether there was a valid reason and procedural fairness, ordering compensation or reinstatement if unfair.',
  },

  // 4.1 Leadership style
  {
    id: 'hr-mcq-37',
    dotPointId: 'hr-leadership-style',
    question: 'In which situation is an AUTHORITARIAN (autocratic) leadership style most justified?',
    options: [
      'Brainstorming long-term software innovation with senior engineers',
      'Directing an urgent WHS chemical-spill evacuation or guiding inexperienced rush-hour crews needing fast instruction',
      'Running an anonymous worker satisfaction survey',
      'Conducting a developmental career mentoring session',
    ],
    correctIndex: 1,
    explanation: 'Autocratic leadership excels during emergencies and time-critical tasks requiring instant unified compliance.',
  },
  {
    id: 'hr-mcq-38',
    dotPointId: 'hr-leadership-style',
    question: 'How does a PARTICIPATIVE (democratic) leadership style affect employee motivation and retention?',
    options: [
      'It increases turnover because workers dislike consultation',
      'Consulting staff in decisions builds empowerment, trust, higher morale, and lower absenteeism',
      'It prevents any workplace communication',
      'It removes manager accountability completely',
    ],
    correctIndex: 1,
    explanation: 'Participative leaders share decision input with employees, boosting ownership and retention despite slower decision speed.',
  },

  // 4.2 Job design
  {
    id: 'hr-mcq-39',
    dotPointId: 'hr-job-design',
    question: 'How does "job enrichment" differ from "job enlargement"?',
    options: [
      'Job enrichment adds vertical responsibility, autonomy, and decision-making control, whereas job enlargement adds more horizontal tasks at the same level',
      'Job enrichment reduces pay while job enlargement increases hours',
      'Job enlargement promotes workers to CEO',
      'Both mean narrowing a job to one single repetitive motion',
    ],
    correctIndex: 0,
    explanation: 'Enlargement widens horizontal task count; enrichment deepens vertical autonomy and ownership, producing stronger motivation.',
  },
  {
    id: 'hr-mcq-40',
    dotPointId: 'hr-job-design',
    question: 'What is the main drawback of designing jobs around overly narrow "specific tasks" (high division of labour)?',
    options: [
      'Workers take years to learn one single task',
      'High boredom, low morale, repetitive strain injuries, and surging absenteeism or staff turnover',
      'Zero ability to produce standardised output',
      'It eliminates all management supervision',
    ],
    correctIndex: 1,
    explanation: 'Specific tasks speed up initial training and output, but monotony triggers alienation, errors, and churn.',
  },

  // 4.3 Recruitment
  {
    id: 'hr-mcq-41',
    dotPointId: 'hr-recruitment',
    question: 'What is a key risk of relying almost exclusively on INTERNAL recruitment for management roles?',
    options: [
      'Extremely high external recruitment agency commissions',
      '"Inbreeding" of stale ideas, resistance to change, and workplace jealousy among passed-over colleagues',
      'Zero knowledge of company culture',
      'Longer external background screening delays',
    ],
    correctIndex: 1,
    explanation: 'Internal promotion boosts morale cheaply, yet limits fresh external perspectives and innovation.',
  },
  {
    id: 'hr-mcq-42',
    dotPointId: 'hr-recruitment',
    question: 'When should a business prioritise recruiting for GENERAL skills (communication, teamwork, adaptability) rather than SPECIFIC technical skills?',
    options: [
      'When hiring a licensed brain surgeon or senior cybersecurity architect',
      'When hiring entry-level retail or hospitality crew where role tasks can be trained quickly in-house if attitude fits',
      'When strict statutory engineering licences are mandatory on day one',
      'Never—attitude is irrelevant in customer service',
    ],
    correctIndex: 1,
    explanation: 'General soft skills and cultural fit matter most where technical workflows are easily taught during induction.',
  },

  // 4.4 Training and development
  {
    id: 'hr-mcq-43',
    dotPointId: 'hr-training-development',
    question: 'How does training for CURRENT skills differ from development for FUTURE skills?',
    options: [
      'Current-skill training boosts today’s job performance (e.g. POS/WHS), whereas future-skill development builds adaptability for upcoming AI, tech shifts, and leadership',
      'Current training is only for managers while future training is only for casuals',
      'Future development lowers worker readiness for promotion',
      'Both terms are banned under Fair Work guidelines',
    ],
    correctIndex: 0,
    explanation: 'Training targets immediate role competence; development prepares workers for tomorrow’s industry shifts and succession roles.',
  },
  {
    id: 'hr-mcq-44',
    dotPointId: 'hr-training-development',
    question: 'Why did Commonwealth Bank and Telstra invest heavily in reskilling existing branch/call staff into cyber and cloud roles?',
    options: [
      'To avoid massive retrenchment payouts while filling scarce future tech skill shortages internally',
      'Because Fair Work forbade external hiring permanently',
      'To reduce workforce digital literacy',
      'To increase absenteeism rates',
    ],
    correctIndex: 0,
    explanation: 'Future-skill development retains loyal institutional staff while solving emerging technical shortages.',
  },

  // 4.5 Performance management
  {
    id: 'hr-mcq-45',
    dotPointId: 'hr-performance-management',
    question: 'What is the primary focus of a DEVELOPMENTAL performance management model?',
    options: [
      'Calculating annual redundancy payouts',
      'Identifying individual training gaps, coaching feedback, and future career growth plans',
      'Issuing final written dismissal warnings',
      'Cutting base hourly award wages',
    ],
    correctIndex: 1,
    explanation: 'Developmental appraisal looks forward—using feedback to upskill employees and align career pathways.',
  },
  {
    id: 'hr-mcq-46',
    dotPointId: 'hr-performance-management',
    question: 'Why do firms like Atlassian and Deloitte separate developmental check-ins from administrative pay reviews?',
    options: [
      'So employees feel safe openly discussing skill gaps for coaching without fearing their honesty will cut their annual bonus',
      'Because administrative reviews ignore past KPI achievement',
      'To eliminate all manager feedback',
      'Because administrative reviews are illegal in Australia',
    ],
    correctIndex: 0,
    explanation: 'Combining coaching and pay in one meeting makes staff defensive; separating them builds both honest growth and fair reward.',
  },

  // 4.6 Rewards
  {
    id: 'hr-mcq-47',
    dotPointId: 'hr-rewards',
    question: 'Why did major Australian banks dismantle aggressive individual sales-commission bonuses following the Hayne Royal Commission?',
    options: [
      'Individual performance commissions encouraged unethical misselling of unsuitable products at the expense of customer care',
      'Employees refused to accept higher cash bonuses',
      'Superannuation laws banned all monetary rewards',
      'Individual commissions reduced short-term sales volume too quickly',
    ],
    correctIndex: 0,
    explanation: 'Pure individual sales incentives drive aggressive output yet can trigger unethical shortcuts and reputational collapse.',
  },
  {
    id: 'hr-mcq-48',
    dotPointId: 'hr-rewards',
    question: 'What is a common drawback of relying solely on GROUP profit-sharing rewards?',
    options: [
      'Zero teamwork among colleagues',
      '"Free-rider" low performers receive the exact same group bonus as top contributors, breeding resentment',
      'It violates the National Employment Standards',
      'It increases individual competition aggressively',
    ],
    correctIndex: 1,
    explanation: 'Group rewards boost collaboration, but unaddressed free-riding demotivates high-performing team members.',
  },

  // 4.7 Global HR
  {
    id: 'hr-mcq-49',
    dotPointId: 'hr-global-hr',
    question: 'A multinational retail chain hires experienced local Japanese managers to run its Tokyo stores because they understand local labour laws and culture. Which staffing approach is this?',
    options: ['Ethnocentric', 'Polycentric', 'Geocentric', 'Autocratic domestic'],
    correctIndex: 1,
    explanation: 'Polycentric staffing appoints host-country nationals to manage local overseas subsidiaries.',
  },
  {
    id: 'hr-mcq-50',
    dotPointId: 'hr-global-hr',
    question: 'How does "geocentric" global staffing differ from "ethnocentric" staffing?',
    options: [
      'Geocentric recruits the best leadership talent worldwide regardless of nationality, whereas ethnocentric places home-country expats into foreign posts',
      'Geocentric hires only Australian citizens for every country',
      'Ethnocentric eliminates expatriate relocation costs completely',
      'Both prohibit hiring host-country staff',
    ],
    correctIndex: 0,
    explanation: 'Ethnocentric relies on home-country expats (strong HQ control, costly); geocentric picks the top global candidate anywhere.',
  },
  {
    id: 'hr-mcq-51',
    dotPointId: 'hr-global-hr',
    question: 'Which three global factors are explicitly specified under Global HR Strategies in the NSW syllabus?',
    options: [
      'Costs, skills, and supply',
      'Price, promotion, and place',
      'Debt, equity, and liquidity',
      'Skimming, penetration, and loss leaders',
    ],
    correctIndex: 0,
    explanation: 'Global HR requires balancing international wage costs, scarce global skills, and shifting demographic labour supply.',
  },

  // 4.8 Workplace disputes
  {
    id: 'hr-mcq-52',
    dotPointId: 'hr-workplace-disputes',
    question: 'What is the main difference between MEDIATION and ARBITRATION in workplace dispute resolution?',
    options: [
      'In mediation a neutral third party helps parties reach their own voluntary deal, whereas in arbitration a commissioner/judge imposes a legally binding decision',
      'Mediation involves Federal Court juries, whereas arbitration is informal coffee chats',
      'Arbitration is always non-binding',
      'Mediation is illegal before enterprise bargaining',
    ],
    correctIndex: 0,
    explanation: 'Mediation preserves party control and goodwill; arbitration imposes a binding order when voluntary talks fail.',
  },
  {
    id: 'hr-mcq-53',
    dotPointId: 'hr-workplace-disputes',
    question: 'Under the Fair Work Act 2009 (Cth), when is industrial action (such as a strike) "protected" and lawful?',
    options: [
      'At any time during the life of a current Enterprise Agreement',
      'Only during formal Enterprise Agreement bargaining after passing an FWC secret ballot and giving at least 3 working days notice',
      'Whenever a single worker feels dissatisfied on Monday morning',
      'Only when approved by the Australian Taxation Office',
    ],
    correctIndex: 1,
    explanation: 'Protected industrial action is restricted strictly to bargaining periods following a valid secret ballot and notice.',
  },
  {
    id: 'hr-mcq-54',
    dotPointId: 'hr-workplace-disputes',
    question: 'Why do HR managers prefer resolving complaints via internal grievance procedures and negotiation rather than escalating to the Fair Work Commission?',
    options: [
      'Faster, far cheaper, confidential, and preserves long-term workplace trust instead of adversarial litigation',
      'Internal grievance procedures carry jail sentences',
      'The Fair Work Commission charges $1 million per filing',
      'Negotiation guarantees employees never ask for pay rises',
    ],
    correctIndex: 0,
    explanation: 'Early internal resolution solves problems quickly while maintaining collaborative relationships.',
  },

  // 5.1 Indicators — culture, benchmarking, turnover, absenteeism
  {
    id: 'hr-mcq-55',
    dotPointId: 'hr-indicators-culture-turnover',
    question: 'A retail business averages 400 employees over the year and records 72 staff separations. What is its annual staff turnover rate?',
    options: ['12.0%', '15.0%', '18.0%', '22.0%'],
    correctIndex: 2,
    explanation: 'Staff Turnover Rate = (72 ÷ 400) × 100 = 18.0%.',
  },
  {
    id: 'hr-mcq-56',
    dotPointId: 'hr-indicators-culture-turnover',
    question: 'A warehouse schedules 50,000 employee workdays in a year and loses 1,500 workdays to unscheduled sick/personal leave. What is its absenteeism rate?',
    options: ['1.5%', '3.0%', '5.0%', '33.3%'],
    correctIndex: 1,
    explanation: 'Absenteeism Rate = (1,500 ÷ 50,000) × 100 = 3.0%.',
  },
  {
    id: 'hr-mcq-57',
    dotPointId: 'hr-indicators-culture-turnover',
    question: 'How do exit interviews add crucial context when interpreting rising staff turnover statistics?',
    options: [
      'They replace the need to calculate turnover percentage',
      'They uncover qualitative root causes—such as toxic supervisors, burnout, or uncompetitive pay—guiding targeted HR fixes',
      'They stop employees from joining competitors legally',
      'They calculate workers compensation premiums',
    ],
    correctIndex: 1,
    explanation: 'Numbers show how many staff leave; exit interviews explain why they left so HR can fix root causes.',
  },
  {
    id: 'hr-mcq-58',
    dotPointId: 'hr-indicators-culture-turnover',
    question: 'What does "benchmarking key variables" involve when assessing HR effectiveness?',
    options: [
      'Comparing internal HR metrics (turnover, wage share, injuries) against industry averages or leading peer businesses',
      'Setting identical pay for every job in the economy',
      'Eliminating annual performance appraisals',
      'Hiding accident rates from SafeWork NSW',
    ],
    correctIndex: 0,
    explanation: 'Benchmarking contextualises raw HR numbers against historical performance and best-practice competitors.',
  },

  // 5.2 Indicators — accidents, disputation, worker satisfaction
  {
    id: 'hr-mcq-59',
    dotPointId: 'hr-indicators-safety-disputes-satisfaction',
    question: 'A logistics company records 8 lost-time injuries across 2,000,000 total hours worked. What is its Lost Time Injury Frequency Rate (LTIFR)?',
    options: ['2.0', '4.0', '8.0', '16.0'],
    correctIndex: 1,
    explanation: 'LTIFR = (8 × 1,000,000) ÷ 2,000,000 = 4.0 injuries per million hours worked.',
  },
  {
    id: 'hr-mcq-60',
    dotPointId: 'hr-indicators-safety-disputes-satisfaction',
    question: 'Why is "worker satisfaction" (via engagement surveys and eNPS) regarded as a critical early-warning indicator?',
    options: [
      'Slumps in survey satisfaction reliably precede spikes in absenteeism, workplace accidents, disputes, and voluntary turnover',
      'Engagement surveys automatically raise company sales without Operations',
      'High satisfaction eliminates WHS laws',
      'Surveys measure only customer complaints',
    ],
    correctIndex: 0,
    explanation: 'Satisfaction acts as a leading indicator allowing HR to intervene before morale drops trigger strikes or resignations.',
  },
  {
    id: 'hr-mcq-61',
    dotPointId: 'hr-indicators-safety-disputes-satisfaction',
    question: 'Which warning signs indicate deteriorating "levels of disputation" inside an organisation?',
    options: [
      'Zero sick days and rising eNPS scores',
      'Rising formal grievance logs, work-to-rule bans, strike days lost, and Fair Work Commission filings',
      'Successful quarterly safety audits',
      'High internal promotion rates',
    ],
    correctIndex: 1,
    explanation: 'Both overt stoppages/strikes and covert grievances, sabotage, or FWC filings signal serious industrial disputation.',
  },
  {
    id: 'hr-mcq-62',
    dotPointId: 'hr-indicators-safety-disputes-satisfaction',
    question: 'What is a key limitation when relying solely on anonymous employee satisfaction surveys to assess HR effectiveness?',
    options: [
      'Staff may fear identification and give artificially positive answers, or low response rates may skew results',
      'Surveys are illegal under the Privacy Act',
      'Satisfaction surveys cost millions of dollars per question',
      'They only apply to offshore contractors',
    ],
    correctIndex: 0,
    explanation: 'Surveys work best alongside hard quantitative indicators (turnover, absenteeism, LTIFR, disputes) to confirm true workplace health.',
  },
];
