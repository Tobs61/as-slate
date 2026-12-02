import {
  SyllabusDotPoint,
  SyllabusGroupMeta,
  SyllabusOverview,
} from '../types/syllabus';

export const CRIME_OVERVIEW: SyllabusOverview = {
  coursePart: 'Part I of the Core: Crime',
  weighting: '30% of HSC course time',
  principalFocus:
    'Through the use of a range of contemporary examples, students investigate criminal law, processes and institutions and the tension between community interests and individual rights and freedoms.',
  themesAndChallenges: [
    'The role of discretion in the criminal justice system',
    'Issues of compliance and non-compliance in regard to criminal law',
    'The extent to which law reflects moral and ethical standards',
    'The role of law reform in the criminal justice system',
    'The extent to which the law balances the rights of victims, offenders and society',
    'The effectiveness of legal and non-legal measures in achieving justice',
  ],
};

export const CRIME_GROUPS: SyllabusGroupMeta[] = [
  { id: 'nature', index: '01', title: 'The Nature of Crime' },
  { id: 'investigation', index: '02', title: 'The Criminal Investigation Process' },
  { id: 'trial', index: '03', title: 'Criminal Trial Process' },
  { id: 'sentencing', index: '04', title: 'Sentencing and Punishment' },
  { id: 'young-offenders', index: '05', title: 'Young Offenders' },
  { id: 'international-crime', index: '06', title: 'International Crime' },
];

export const CRIME_DOT_POINTS: SyllabusDotPoint[] = [
  // =========================================================================
  // 1. THE NATURE OF CRIME
  // =========================================================================
  {
    id: 'crime-meaning-of-crime',
    code: '1.1',
    groupId: 'nature',
    groupTitle: '1. The Nature of Crime',
    syllabusTitle: 'The meaning of crime',
    learnTo: 'Describe the nature of crime.',
    nesaKeywords: ['Describe'],
    summary:
      'A crime is any act or omission against the community at large that is prosecuted and punished by the state.',
    keyConcepts: [
      {
        heading: 'Public Nature & Dynamic Scope',
        points: [
          'State Prosecution: Prosecuted by the Crown (R v or DPP v) because society as a whole is harmed.',
          'Changing Moral Standards: Offences evolve over time (1984 decriminalisation; 2022 Coercive Control Act (NSW)).',
          'Statutory Codification: Primarily governed by NSW statutes alongside Commonwealth national/border offences.',
        ],
      },
    ],
    tensionAnalysis:
      'Criminalising conduct limits individual liberty in order to safeguard community safety, order, and property.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Primary NSW statute codifying serious indictable criminal offences and maximum penalties.',
      },
      {
        name: 'Criminal Code Act 1995 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Codifies federal offences including terrorism, border drug importation, cybercrime, and slavery.',
      },
    ],
    cases: [
      {
        citation: 'Proprietary Articles Trade Association v AG (Canada) [1931] AC 310',
        principle: 'Confirmed a crime is defined by state prohibition backed by penal consequences.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSWLRC & Australian Law Reform Commission',
        type: 'Research / Reform',
        impact: 'Reviews emerging harms like coercive control and image-based abuse for criminalisation.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Anchor your definition in public Crown prosecution and illustrate how criminal law evolves with moral standards.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Describe the nature of crime and explain why criminal conduct is prosecuted by the state. (4 marks)',
      marks: 4,
      scaffold: [
        'Define crime as an act or omission against the community punishable by the state.',
        'Contrast public Crown prosecution (R v Accused) with private civil disputes.',
        'Cite a contemporary reform showing evolving morals (Coercive Control Act 2022 (NSW)).',
      ],
    },
  },
  {
    id: 'crime-elements-of-crime',
    code: '1.2',
    groupId: 'nature',
    groupTitle: '1. The Nature of Crime',
    syllabusTitle: 'The elements of crime: actus reus, mens rea',
    learnTo: 'Describe the nature of crime.',
    nesaKeywords: ['Describe'],
    summary:
      'Criminal guilt usually requires the Crown to prove both a voluntary guilty act (actus reus) and a guilty mind (mens rea).',
    keyConcepts: [
      {
        heading: 'Actus Reus (Guilty Act)',
        points: [
          'Voluntary Act or Omission: Conscious physical act, or failing a legal duty of care (R v Taktak).',
          'Involuntary Movements Excluded: Reflexes, spasms, and sleepwalking do not establish actus reus.',
          'Temporal Coincidence: Physical act and guilty mental state must overlap in time (Fagan).',
        ],
      },
      {
        heading: 'Mens Rea (Guilty Mind) — Three Tiers',
        points: [
          'Intention (Tier 1): Wilful desire to bring about the prohibited harm (e.g. murder, Crimes Act s 18).',
          'Recklessness (Tier 2): Foreseeing probable or possible harm and proceeding anyway (reckless GBH, s 35).',
          'Criminal Negligence (Tier 3): Gross objective departure from reasonable care (manslaughter, R v Lavender).',
        ],
      },
    ],
    tensionAnalysis:
      'Requiring mens rea shields innocent accidents from conviction, while recklessness and negligence curb dangerous indifference.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW) ss 18, 35',
        jurisdiction: 'NSW',
        detail: 'Section 18 defines murder intent/reckless indifference; s 35 covers reckless GBH and wounding.',
      },
    ],
    cases: [
      {
        citation: 'Fagan v Metropolitan Police Commissioner [1969] 1 QB 439',
        principle: 'Actus reus and mens rea must coincide; a continuing act satisfies coincidence once intent forms.',
      },
      {
        citation: 'R v Taktak (1988) 14 NSWLR 226',
        principle: 'Liability for an omission requires an established legal duty of care to the victim.',
      },
      {
        citation: 'R v Lavender (2005) 222 CLR 67',
        principle: 'Criminal negligence manslaughter applies an objective gross-departure standard of care.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Judicial Commission of NSW',
        type: 'Research / Reform',
        impact: 'Publishes Criminal Trial Courts Bench Book directions on intention and recklessness.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Separate actus reus from all three mens rea tiers using Fagan, Taktak, Lavender, and Crimes Act s 18.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Distinguish between actus reus and mens rea, and outline the three levels of mens rea with examples. (5 marks)',
      marks: 5,
      scaffold: [
        'Define actus reus (voluntary act/omission) and coincidence (Fagan).',
        'Define mens rea as the culpable state of mind.',
        'Outline intention (s 18 murder), recklessness (s 35 GBH), and negligence (Lavender).',
      ],
    },
  },
  {
    id: 'crime-strict-liability',
    code: '1.3',
    groupId: 'nature',
    groupTitle: '1. The Nature of Crime',
    syllabusTitle: 'Strict liability offences',
    learnTo: 'Describe the nature of crime.',
    nesaKeywords: ['Describe', 'Assess'],
    summary:
      'Strict liability offences require proving only actus reus without mens rea, prioritising fast enforcement for minor breaches.',
    keyConcepts: [
      {
        heading: 'Scope & Legal Safeguard',
        points: [
          'Regulatory Scope: Applies to speeding, drink driving, fare evasion, and underage alcohol supply.',
          'Resource Efficiency: Frees police and courts from proving mental fault in high-volume traffic cases.',
          'Mistake Safeguard: Honest and reasonable mistake of fact remains a valid defence (He Kaw Teh).',
        ],
      },
    ],
    tensionAnalysis:
      'Dropping mens rea speeds up enforcement and safety compliance, yet weakens the link between moral fault and punishment.',
    legislationAndInstruments: [
      {
        name: 'Road Transport Act 2013 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Sets strict liability traffic offences including speeding and prescribed alcohol limits (PCA).',
      },
      {
        name: 'Liquor Act 2007 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Imposes strict liability on licensees who supply alcohol to minors.',
      },
    ],
    cases: [
      {
        citation: 'He Kaw Teh v The Queen (1985) 157 CLR 523',
        principle: 'Presumes mens rea applies to serious crimes; allows mistake of fact for strict liability.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Law Society & Civil Liberties Groups',
        type: 'NGO',
        impact: 'Monitors expansion of strict-liability fines impacting disadvantaged groups.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Strict liability is justified for minor regulatory safety if kept strictly clear of serious imprisonment (He Kaw Teh).',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Explain why strict liability offences exist and assess one tension they create in the criminal justice system. (4 marks)',
      marks: 4,
      scaffold: [
        'Define strict liability (actus reus only) with Road Transport Act 2013 examples.',
        'Cite He Kaw Teh (1985) and the honest and reasonable mistake of fact defence.',
        'Assess efficiency/public safety vs eroding fault-based fairness.',
      ],
    },
  },
  {
    id: 'crime-causation',
    code: '1.4',
    groupId: 'nature',
    groupTitle: '1. The Nature of Crime',
    syllabusTitle: 'Causation',
    learnTo: 'Describe the nature of crime.',
    nesaKeywords: ['Describe'],
    summary:
      'Causation requires the prosecution to prove an unbroken factual and legal link between the accused’s act and the resulting harm.',
    keyConcepts: [
      {
        heading: 'Factual & Legal Tests',
        points: [
          'Factual Causation (But-For): Harm would not have happened but for the accused’s unlawful conduct.',
          'Operating & Substantial Cause: Conduct must remain a substantial cause unbroken by a novus actus interveniens.',
          'Eggshell Skull Rule: Offenders take victims as found; victim frailty or faith does not break causation.',
        ],
      },
    ],
    tensionAnalysis:
      'Strict causation ensures people are punished only for harm they genuinely caused, blocking remote or coincidental liability.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW) s 18',
        jurisdiction: 'NSW',
        detail: 'Requires the accused’s act or omission to have caused the death in murder or manslaughter.',
      },
    ],
    cases: [
      {
        citation: 'Royall v The Queen (1991) 172 CLR 378',
        principle: 'A victim’s reasonable escape from grave violence (jumping from a window) does not break causation.',
      },
      {
        citation: 'R v Blaue [1975] 1 WLR 1411',
        principle: 'Refusing a blood transfusion on religious grounds does not break causation from a stab wound.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Forensic Pathology & Coronial Medicine',
        type: 'Research / Reform',
        impact: 'Supplies medical proof establishing exact causal links in contested homicide trials.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Use Royall (1991) and Blaue (1975) to explain how courts apply common-sense "operating and substantial cause" reasoning.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Explain the role of causation in proving criminal liability, referring to one case. (3 marks)',
      marks: 3,
      scaffold: [
        'Define causation as proving an unbroken link between actus reus and harm.',
        'Explain operating/substantial cause and novus actus interveniens.',
        'Apply Royall v R (1991) or R v Blaue (1975).',
      ],
    },
  },
  {
    id: 'crime-categories-of-crime',
    code: '1.5',
    groupId: 'nature',
    groupTitle: '1. The Nature of Crime',
    syllabusTitle: 'Categories of crime',
    learnTo: 'Recognise the different categories of crime.',
    nesaKeywords: ['Recognise', 'Describe'],
    summary:
      'Australian law organises offences into seven main categories defined by the harmed interest and statutory statute.',
    keyConcepts: [
      {
        heading: '1. Offences Against the Person',
        points: [
          'Homicide: Murder (s 18), manslaughter, infanticide (s 22A), and dangerous driving causing death (s 52A).',
          'Assault & Coercive Control: Common assault (s 61), ABH (s 59), GBH (ss 33, 35), and Coercive Control Act 2022.',
          'Sexual Offences: Sexual assault (s 61I) and 2021 affirmative consent reforms (ss 61HF–61HK) post-Lazarus.',
        ],
      },
      {
        heading: '2. Offences Against the Sovereign',
        points: [
          'Treason, Sedition & Terrorism: Criminal Code Act 1995 (Cth) ss 80.1–80.2 and Part 5.3 terrorism laws.',
        ],
      },
      {
        heading: '3. Economic Offences (Property, White Collar, Computer)',
        points: [
          'Property Offences: Larceny (s 117 — Ilich), robbery (s 94), break and enter (ss 109–113), fraud (s 192E).',
          'White-Collar Crime: Embezzlement, tax evasion, and insider trading (Corporations Act 2001 s 1043A).',
          'Computer Offences: Unauthorised data access or hacking (Crimes Act Part 6 ss 308C–308I; Cth Part 10.7).',
        ],
      },
      {
        heading: '4. Drug, Driving, Public Order & Preliminary Crimes',
        points: [
          'Drug Offences: Possession, cultivation, and deemed supply under Drug Misuse and Trafficking Act 1985 (NSW) s 29.',
          'Driving Offences: Speeding, PCA drink/drug driving, and negligent driving (Road Transport Act 2013 (NSW)).',
          'Public Order Offences: Offensive conduct (Summary Offences Act ss 4–4A), affray (s 93C), riot (s 93B).',
          'Preliminary Crimes: Attempts (s 344A Crimes Act — same max penalty) and criminal conspiracy.',
        ],
      },
    ],
    tensionAnalysis:
      'Expanding coercive control, terrorism, and protest crimes protects safety, yet civil libertarians warn of over-criminalisation.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW) & Summary Offences Act 1988 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Codifies offences against the person, property, computer, public order, and preliminary crimes.',
      },
      {
        name: 'Drug Misuse and Trafficking Act 1985 & Road Transport Act 2013 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Regulates state illicit drug supply/possession and road traffic offending.',
      },
      {
        name: 'Sexual Consent Reforms Act 2021 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Enacted affirmative, communicative consent standards under Crimes Act ss 61HF–61HK.',
      },
    ],
    cases: [
      {
        citation: 'R v Lazarus [2017] NSWCCA 279',
        principle: 'Acquittal exposed consent gaps, driving NSW’s 2021 affirmative sexual consent reforms.',
      },
      {
        citation: 'R v Wilson (1992) 174 CLR 313',
        principle: 'Unlawful and dangerous act manslaughter requires an appreciable risk of serious injury.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Saxon Mullins Advocacy & ABC Four Corners (2018)',
        type: 'Media',
        impact: 'Survivor advocacy and media scrutiny spurred the 2021 affirmative consent laws.',
      },
    ],
    nesaFraming: {
      directive: 'Recognise',
      judgement:
        'Classify scenarios accurately into statutory categories alongside matching NSW/Cth Acts and modern law reforms.',
    },
    examPractice: {
      directive: 'Recognise',
      question: 'Outline three categories of crime and explain how recent law reform has updated one of them. (5 marks)',
      marks: 5,
      scaffold: [
        'Define and give statutory examples for three categories.',
        'Explain one reform (2021 Sexual Consent Reforms post-Lazarus or 2022 Coercive Control Act).',
        'Link reform to evolving community moral standards.',
      ],
    },
  },
  {
    id: 'crime-summary-indictable',
    code: '1.6',
    groupId: 'nature',
    groupTitle: '1. The Nature of Crime',
    syllabusTitle: 'Summary and indictable offences',
    learnTo: 'Define summary and indictable offences.',
    nesaKeywords: ['Define'],
    summary:
      'Offences divide into minor summary matters (Magistrate alone) and serious indictable crimes (higher courts with Judge and Jury).',
    keyConcepts: [
      {
        heading: 'Procedural Distinction & Hybrid Offences',
        points: [
          'Summary Offences: Minor crimes (offensive conduct, PCA driving) heard in Local Court without a jury.',
          'Indictable Offences: Serious crimes (murder, armed robbery, sexual assault) tried in District or Supreme Court.',
          'Hybrid Indictable Offences: Criminal Procedure Act Tables 1 & 2 allow mid-range indictable cases in Local Court.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Summary vs Indictable Offences (NSW)',
      columns: ['Feature', 'Summary Offences', 'Indictable Offences'],
      rows: [
        ['Severity', 'Less serious regulatory or minor offences.', 'Serious crimes against person, state, or property.'],
        ['Court & Fact-Finder', 'Local Court before a Magistrate alone.', 'District or Supreme Court before Judge and Jury.'],
        ['Key Legislation', 'Summary Offences Act 1988; CPA 1986 Tables 1–2.', 'Crimes Act 1900; Criminal Procedure Act 1986.'],
        ['Penalty Cap', 'Max 2 years per offence (5 years cumulative).', 'Up to life imprisonment; full statutory range.'],
      ],
    },
    tensionAnalysis:
      'Summary trials of hybrid offences slash court delays and costs, yet remove the accused’s right to a jury of peers.',
    legislationAndInstruments: [
      {
        name: 'Criminal Procedure Act 1986 (NSW) Tables 1 & 2',
        jurisdiction: 'NSW',
        detail: 'Lists indictable offences triable summarily in the Local Court to improve efficiency.',
      },
      {
        name: 'Summary Offences Act 1988 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Governs minor public order and summary offences.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'NSW BOCSAR',
        type: 'Research / Reform',
        impact: 'Reports over 95% of NSW criminal cases are finalised summarily in the Local Court.',
      },
    ],
    nesaFraming: {
      directive: 'Define',
      judgement:
        'Define both categories and explain how CPA Tables 1 & 2 trade jury trials for Local Court speed.',
    },
    examPractice: {
      directive: 'Define',
      question: 'Define summary and indictable offences and explain why many indictable offences are tried summarily. (4 marks)',
      marks: 4,
      scaffold: [
        'Define summary offences (Local Court, Magistrate, 2-year cap).',
        'Define indictable offences (District/Supreme Court, Judge and Jury).',
        'Explain CPA Tables 1 & 2 efficiency vs loss of jury trial.',
      ],
    },
  },
  {
    id: 'crime-parties-to-a-crime',
    code: '1.7',
    groupId: 'nature',
    groupTitle: '1. The Nature of Crime',
    syllabusTitle: 'Parties to a crime',
    learnTo: 'Describe the nature of crime.',
    nesaKeywords: ['Describe'],
    summary:
      'Criminal liability extends beyond the main offender to accomplices helping before or during the crime and helpers afterwards.',
    keyConcepts: [
      {
        heading: 'Four Statutory Categories (Crimes Act 1900 (NSW) Part 9)',
        points: [
          'Principal in First Degree: Physically performs the actus reus of the criminal offence.',
          'Principal in Second Degree: Present at the scene aiding or abetting (s 345; equal max penalty).',
          'Accessory Before the Fact: Plans, funds, or encourages beforehand while absent (s 346; equal max penalty).',
          'Accessory After the Fact: Helps offender evade justice afterwards (ss 347–350; lower max penalty).',
          'Joint Criminal Enterprise (JCE): Co-offenders share liability for agreed crimes and foreseeable acts (Miller).',
        ],
      },
    ],
    tensionAnalysis:
      'Equal accomplice liability deters group offending, yet Extended JCE can punish secondary participants despite lacking direct intent.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW) ss 345–351',
        jurisdiction: 'NSW',
        detail: 'Sets liability and maximum penalties for principals in the second degree and accessories.',
      },
    ],
    cases: [
      {
        citation: 'R v Phan (2001) 53 NSWLR 480',
        principle: 'Mere presence at a crime scene does not prove aiding without intentional encouragement.',
      },
      {
        citation: 'Miller v The Queen (2016) 259 CLR 380',
        principle: 'High Court retained Extended Joint Criminal Enterprise for foreseeable incidental crimes.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSWLRC & Criminal Law Scholars',
        type: 'Research / Reform',
        impact: 'Critiques Extended JCE for lowering effective mens rea thresholds in group murder trials.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Separate before/during participants (equal max penalty) from accessories after the fact (lower statutory penalty).',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Distinguish between the four parties to a crime and explain how liability differs for an accessory after the fact. (4 marks)',
      marks: 4,
      scaffold: [
        'Define principal in 1st degree, principal in 2nd degree (s 345), and accessory before the fact (s 346).',
        'Define accessory after the fact (ss 347–350) with an example.',
        'Contrast maximum penalties (equal for first three; lower for accessory after).',
      ],
    },
  },
  {
    id: 'crime-factors-affecting-behaviour',
    code: '1.8',
    groupId: 'nature',
    groupTitle: '1. The Nature of Crime',
    syllabusTitle: 'Factors affecting criminal behaviour',
    learnTo: 'Examine a range of factors that may lead to criminal behaviour.',
    nesaKeywords: ['Examine'],
    summary:
      'Criminal behaviour grows out of overlapping psychological, social, economic, political, and self-interested drivers.',
    keyConcepts: [
      {
        heading: 'Key Criminogenic Factors',
        points: [
          'Psychological Factors: Mental illness or cognitive impairment weakening judgment (2020 Forensic Provisions Act).',
          'Social Factors: Family violence, peer pressure, and trauma mitigating sentences (Bugmy v The Queen).',
          'Economic Factors: Poverty and long-term unemployment driving property offences like larceny and fraud.',
          'Genetic Theories (Discredited): Deterministic biology claims are rejected; genes interact mildly with environment.',
          'Political Factors: Civil disobedience, protest blockades, or ideologically motivated violence.',
          'Self-Interest & Greed: Drives affluent white-collar crimes like insider trading (R v Rivkin (2004)).',
        ],
      },
    ],
    tensionAnalysis:
      'Recognising structural trauma supports rehabilitation, while community demand for accountability resists excusing harm.',
    legislationAndInstruments: [
      {
        name: 'Mental Health and Cognitive Impairment Forensic Provisions Act 2020 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Allows Local Court diversion (ss 12–14) into treatment plans for mental or cognitive impairment.',
      },
    ],
    cases: [
      {
        citation: 'Bugmy v The Queen (2013) 249 CLR 571',
        principle: 'Profound childhood social deprivation remains a mitigating sentencing factor even for repeat offenders.',
      },
      {
        citation: 'R v Rivkin (2004) 59 NSWLR 284',
        principle: 'Illustrates greed and self-interest driving affluent white-collar insider trading.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'BOCSAR & Australian Institute of Criminology',
        type: 'Research / Reform',
        impact: 'Links socio-economic disadvantage and substance abuse directly to repeat offending.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'Connect criminogenic drivers directly to diversionary statutes (2020 Act), sentencing mitigation (Bugmy), and social prevention.',
    },
    examPractice: {
      directive: 'Examine',
      question: 'Examine how social, economic, and psychological factors influence criminal behaviour and the legal system’s response. (6 marks)',
      marks: 6,
      scaffold: [
        'Examine social drivers (trauma, family violence — Bugmy (2013)).',
        'Examine economic drivers (poverty vs self-interest/greed in Rivkin).',
        'Examine psychological drivers and diversion (Forensic Provisions Act 2020 (NSW)).',
      ],
    },
  },
  {
    id: 'crime-prevention-situational-social',
    code: '1.9',
    groupId: 'nature',
    groupTitle: '1. The Nature of Crime',
    syllabusTitle: 'Crime prevention: situational and social',
    learnTo: 'Investigate a range of situational and social crime prevention techniques.',
    nesaKeywords: ['Investigate', 'Evaluate'],
    summary:
      'Crime prevention stops offending upfront through physical opportunity reduction (situational) and long-term community support (social).',
    keyConcepts: [
      {
        heading: 'Situational Crime Prevention',
        points: [
          'Target Hardening & Design: Uses CCTV, street lighting, immobilisers, and security screening to raise risk.',
          'Situational Limits: Triggers crime displacement to unmonitored areas and threatens public privacy.',
        ],
      },
      {
        heading: 'Social Crime Prevention',
        points: [
          'Root-Cause Intervention: Targets poor parenting, school disengagement, unemployment, and substance addiction.',
          'Maranguka Justice Reinvestment: Bourke community program cutting youth charges, bail breaches, and DV.',
        ],
      },
    ],
    tensionAnalysis:
      'Situational CCTV reassures communities rapidly at the cost of privacy, while social reinvestment yields deeper recidivism cuts over time.',
    legislationAndInstruments: [
      {
        name: 'Liquor Amendment Act 2014 (NSW) (Repealed 2020–21)',
        jurisdiction: 'NSW',
        detail: 'Former situational measure restricting Sydney CBD late-night entry to curb alcohol violence.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'Just Reinvest NSW & Bourke Tribal Council (Maranguka)',
        type: 'NGO',
        impact: 'KPMG audits proved community-led social reinvestment slashes youth crime and custody costs.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Situational tools reduce hotspots short term yet risk displacement; social prevention (Maranguka) cuts reoffending sustainably.',
    },
    examPractice: {
      directive: 'Investigate',
      question: 'Compare situational and social crime prevention techniques and evaluate their effectiveness in reducing crime. (6 marks)',
      marks: 6,
      scaffold: [
        'Define situational prevention (CCTV, target hardening) and note displacement/privacy limits.',
        'Define social prevention (education, drug rehab, Maranguka Justice Reinvestment).',
        'Compare long-term effectiveness favouring social investment.',
      ],
    },
  },

  // =========================================================================
  // 2. THE CRIMINAL INVESTIGATION PROCESS
  // =========================================================================
  {
    id: 'investigation-police-powers',
    code: '2.1',
    groupId: 'investigation',
    groupTitle: '2. The Criminal Investigation Process',
    syllabusTitle: 'Police powers',
    learnTo: 'Discuss the powers of police in the criminal investigation process; assess the effectiveness of the criminal investigation process as a means of achieving justice.',
    nesaKeywords: ['Discuss', 'Assess'],
    summary:
      'NSW Police hold broad statutory powers under LEPRA 2002 to search, arrest, and detain, checked by safeguards and LECC oversight.',
    keyConcepts: [
      {
        heading: 'Core Statutory Powers & Safeguards',
        points: [
          'LEPRA Powers: Stop/search (ss 21, 36), arrest (s 99), move-on (s 197), detention (Part 9), reasonable force (s 230).',
          'Part 15 Safeguards (s 202): Officers must give evidence of identity, name, station, and reason for power.',
          'LECC Oversight: Independent Law Enforcement Conduct Commission (2016 Act) investigates police misconduct.',
          'Strip-Search Controversy: LECC inquiries exposed widespread unlawful youth/festival strip searches (s 31 LEPRA).',
        ],
      },
    ],
    tensionAnalysis:
      'Broad police powers enable fast crime disruption, yet unchecked discretion risks arbitrary searches and unequal treatment.',
    legislationAndInstruments: [
      {
        name: 'Law Enforcement (Powers and Responsibilities) Act 2002 (NSW) (LEPRA)',
        jurisdiction: 'NSW',
        detail: 'Consolidates NSW Police investigative powers alongside Part 15 accountability safeguards.',
      },
      {
        name: 'Law Enforcement Conduct Commission Act 2016 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Establishes LECC to detect and investigate serious police misconduct and maladministration.',
      },
    ],
    cases: [
      {
        citation: 'Darby v DPP (2004) 61 NSWLR 558',
        principle: 'Drug sniffer dogs sniffing around someone in public do not constitute an unlawful search.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Redfern Legal Centre ("Safe and Sound") & Media',
        type: 'NGO',
        impact: 'Exposed unlawful youth strip searches, prompting LECC inquiries and NSW Police policy reform.',
      },
    ],
    nesaFraming: {
      directive: 'Discuss',
      judgement:
        'LEPRA codifies clear safeguards on paper, yet justice relies on LECC audits and s 138 Evidence Act exclusions in practice.',
    },
    examPractice: {
      directive: 'Discuss',
      question: 'Discuss how NSW law attempts to balance police powers with individual rights during criminal investigations. (6 marks)',
      marks: 6,
      scaffold: [
        'Outline key LEPRA powers (search s 21, arrest s 99, detention Part 9).',
        'Outline safeguards (LEPRA s 202, s 138 Evidence Act exclusion, LECC).',
        'Assess practical gaps using LECC unlawful strip-search findings.',
      ],
    },
  },
  {
    id: 'investigation-reporting-crime',
    code: '2.2',
    groupId: 'investigation',
    groupTitle: '2. The Criminal Investigation Process',
    syllabusTitle: 'Reporting crime',
    learnTo: 'Examine the reporting and investigating of crime.',
    nesaKeywords: ['Examine'],
    summary:
      'Investigations rely primarily on public reporting via 000 or Crime Stoppers, though trauma and distrust drive chronic under-reporting.',
    keyConcepts: [
      {
        heading: 'Reporting Channels & Under-Reporting Barriers',
        points: [
          'Reporting Channels: Emergency 000, police stations, and anonymous Crime Stoppers community tip-offs.',
          'Under-Reporting Drivers: Fear of reprisal, shame, distrust, and trial trauma keep DV and sexual assault low.',
          'Trauma-Informed Reforms: DVEC body-worn video statements and Sexual Assault Reporting Option (SARO) aid victims.',
        ],
      },
    ],
    tensionAnalysis:
      'Protecting victim privacy avoids trauma yet leaves repeat offenders undetected, while mandatory reporting limits victim autonomy.',
    legislationAndInstruments: [
      {
        name: 'Criminal Procedure Act 1986 (NSW) Chapter 6 Part 4B',
        jurisdiction: 'NSW',
        detail: 'Authorises Domestic Violence Evidence-in-Chief (DVEC) recorded body-worn video statements.',
      },
      {
        name: 'Crimes Act 1900 (NSW) s 316A',
        jurisdiction: 'NSW',
        detail: 'Makes concealing a serious child abuse offence without reasonable excuse a criminal offence.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'Crime Stoppers NSW & Domestic Violence NSW',
        type: 'NGO',
        impact: 'Anonymous hotlines generate thousands of arrests, while advocates expand SARO reporting.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'Crime Stoppers and DVEC video statements improve reporting rates, though sexual assault under-reporting remains high.',
    },
    examPractice: {
      directive: 'Examine',
      question: 'Examine the factors that affect the reporting of crime and how legal and non-legal measures encourage reporting. (4 marks)',
      marks: 4,
      scaffold: [
        'Explain reliance on citizen reporting (000, Crime Stoppers).',
        'Identify under-reporting barriers in DV and sexual assault.',
        'Discuss DVEC recorded statements, SARO, and Crime Stoppers impact.',
      ],
    },
  },
  {
    id: 'investigation-evidence-tech-search-warrants',
    code: '2.3',
    groupId: 'investigation',
    groupTitle: '2. The Criminal Investigation Process',
    syllabusTitle: 'Investigating crime: gathering evidence, use of technology, search and seizure, use of warrants',
    learnTo: 'Examine the reporting and investigating of crime; assess the effectiveness of the criminal investigation process as a means of achieving justice.',
    nesaKeywords: ['Examine', 'Assess'],
    summary:
      'Police collect physical, forensic, and digital evidence under strict search, warrant, and s 138 exclusion rules.',
    keyConcepts: [
      {
        heading: 'Gathering Evidence & Admissibility',
        points: [
          'Crime Scene & Chain of Custody: Police preserve physical exhibits and witness accounts without contamination.',
          'Illegal Evidence Rule (s 138): Evidence Act excludes illegally obtained evidence unless public interest outweighs misconduct.',
        ],
      },
      {
        heading: 'Use of Technology',
        points: [
          'DNA & Forensics (2000 Act): Solves cold cases and clears innocents, though contamination risks error (Farah Jama).',
          'Digital & Surveillance Powers: CCTV, phone taps, and Identify and Disrupt Act 2021 dark-web warrants boost detection.',
        ],
      },
      {
        heading: 'Search, Seizure & Use of Warrants',
        points: [
          'Warrantless & Strip Search (LEPRA ss 21, 31–33): Needs reasonable suspicion; strip searches demand urgency, privacy, same-sex officer, and no body cavity search.',
          'Judicial Warrants (Part 5 LEPRA): Magistrate approval checks arbitrary entry; covert warrants allow delayed notice.',
        ],
      },
    ],
    tensionAnalysis:
      'Digital surveillance and warrantless searches sharpen crime detection, yet erode personal privacy against state intrusion.',
    legislationAndInstruments: [
      {
        name: 'Evidence Act 1995 (NSW) s 138',
        jurisdiction: 'NSW',
        detail: 'Grants judges discretion to exclude illegally or improperly obtained police evidence.',
      },
      {
        name: 'Crimes (Forensic Procedures) Act 2000 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Regulates taking, storing, and destroying DNA samples and fingerprints.',
      },
      {
        name: 'LEPRA 2002 (NSW) ss 21, 31–34, Part 5',
        jurisdiction: 'NSW',
        detail: 'Governs personal searches, urgent strip-search thresholds, and search warrants.',
      },
    ],
    cases: [
      {
        citation: 'R v Cornwell (2007) 231 CLR 260',
        principle: 'Clarified admissibility rules for listening-device recordings and warrant compliance.',
      },
      {
        citation: 'R v Farah Jama (2009) (Vic — Vincent Inquiry)',
        principle: 'Wrongful rape conviction from contaminated DNA proved forensic evidence is fallible.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Law Council & Digital Rights Watch',
        type: 'NGO',
        impact: 'Critiques 2021 federal hacking and surveillance warrants for weak independent oversight.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'Warrants and s 138 exclusion guard civil liberties well, though expanding digital surveillance and DNA reliance need tight checks.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the effectiveness of search warrants, technology, and evidentiary rules in balancing police investigation with individual rights. (6 marks)',
      marks: 6,
      scaffold: [
        'Contrast Part 5 judicial warrants with warrantless searches (ss 21, 31).',
        'Assess forensic/digital tech (2000 Act, Farah Jama error, 2021 dark-web warrants).',
        'Assess s 138 Evidence Act exclusion as a deterrent to misconduct.',
      ],
    },
  },
  {
    id: 'investigation-arrest-summons-warrants',
    code: '2.4',
    groupId: 'investigation',
    groupTitle: '2. The Criminal Investigation Process',
    syllabusTitle: 'Arrest and charge, summons, warrants',
    learnTo: 'Discuss the powers of police in the criminal investigation process; assess the effectiveness of the criminal investigation process as a means of achieving justice.',
    nesaKeywords: ['Discuss', 'Assess'],
    summary:
      'Arrest is a measure of last resort under s 99 LEPRA; minor or cooperative matters should use Court Attendance Notices.',
    keyConcepts: [
      {
        heading: 'Arrest, Charge & Non-Custodial Alternatives',
        points: [
          'Arrest Without Warrant (s 99): Requires reasonable suspicion PLUS reasonable necessity (prevent reoffending, flight, harm).',
          'Formal Charge: Accusation specifying exact statutory offences laid after arrest or inquiry.',
          'Court Attendance Notice (CAN): Summons ordering court attendance without custody—faster and non-traumatic.',
          'Arrest Warrant: Court-authorised arrest order for defendants who abscond or pose safety threats.',
        ],
      },
    ],
    tensionAnalysis:
      'Unnecessary arrests infringe liberty and escalate minor street stops, while arrest power stops ongoing violence or flight.',
    legislationAndInstruments: [
      {
        name: 'LEPRA 2002 (NSW) s 99',
        jurisdiction: 'NSW',
        detail: 'Sets the two-limb test (reasonable suspicion + reasonable necessity) for warrantless arrest.',
      },
      {
        name: 'Criminal Procedure Act 1986 (NSW) ss 47–50',
        jurisdiction: 'NSW',
        detail: 'Establishes Court Attendance Notices (CANs) replacing traditional paper summonses.',
      },
    ],
    cases: [
      {
        citation: 'DPP v Carr (2002) 127 A Crim R 151',
        principle: 'Arresting instead of issuing a summons/CAN for offensive language led to s 138 charge exclusion.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Aboriginal Legal Service (ALS)',
        type: 'NGO',
        impact: 'Monitors s 99 last-resort arrest compliance to curb over-policing of minor street offences.',
      },
    ],
    nesaFraming: {
      directive: 'Discuss',
      judgement:
        'DPP v Carr and s 99 affirm arrest as a last resort, though 2013 amendments widened police arrest discretion.',
    },
    examPractice: {
      directive: 'Discuss',
      question: 'With reference to legislation and case law, discuss why arrest should be used as a last resort. (4 marks)',
      marks: 4,
      scaffold: [
        'Cite s 99 LEPRA two-limb test (suspicion + necessity).',
        'Contrast physical arrest with Court Attendance Notices (CANs).',
        'Apply DPP v Carr (2002) and s 138 Evidence Act exclusion.',
      ],
    },
  },
  {
    id: 'investigation-bail-remand',
    code: '2.5',
    groupId: 'investigation',
    groupTitle: '2. The Criminal Investigation Process',
    syllabusTitle: 'Bail or remand',
    learnTo: 'Assess the effectiveness of the criminal investigation process as a means of achieving justice.',
    nesaKeywords: ['Assess', 'Evaluate'],
    summary:
      'Bail grants conditional liberty pending trial while remand detains accused in custody, testing the presumption of innocence.',
    keyConcepts: [
      {
        heading: 'Evolution of NSW Bail Law',
        points: [
          'Unacceptable Risk Test (Bail Act 2013): Assesses risk of flight, reoffending, safety danger, or witness interference.',
          'Show Cause Hurdle (2014 Reforms): Post-Hawi amendments (ss 16A–16B) force serious accused to justify release first.',
          '2024 DV & Youth Reforms: Added serious DV electronic monitoring and tighter s 22C youth bail rules.',
          'Remand Overcrowding: Over one-third of NSW adult inmates are unconvicted remandees, eroding presumption of innocence.',
        ],
      },
    ],
    tensionAnalysis:
      'Show-cause bail rules shield victims and communities, yet detain unconvicted people who are often later acquitted.',
    legislationAndInstruments: [
      {
        name: 'Bail Act 2013 (NSW) ss 16A–19',
        jurisdiction: 'NSW',
        detail: 'Sets the two-stage "show cause" (ss 16A–16B) and "unacceptable risk" (ss 17–19) bail test.',
      },
      {
        name: 'Bail Amendment (Domestic Violence) Act 2024 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Expands show-cause categories for serious DV offences and mandates electronic monitoring.',
      },
    ],
    cases: [
      {
        citation: 'R v Hawi [2014] NSWCCA 83',
        principle: 'High-profile bail grant triggered public outcry and the 2014 "show cause" tightening.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Tabloid Media vs NSW Law Society / ALS',
        type: 'Media',
        impact: 'Media campaigns drove punitive bail laws, while lawyers warn of rising Indigenous remand.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Media-driven show-cause reforms favour risk aversion at heavy cost to the presumption of innocence and remand rates.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the effectiveness of NSW bail laws in balancing community safety with the rights of the accused. (8 marks)',
      marks: 8,
      scaffold: [
        'Contrast bail vs remand and presumption of innocence.',
        'Trace 2013 Unacceptable Risk Act -> 2014 Show Cause (post-Hawi) -> 2024 DV/youth reforms.',
        'Evaluate using BOCSAR remand rates and media/Law Society debates.',
      ],
    },
  },
  {
    id: 'investigation-detention-interrogation',
    code: '2.6',
    groupId: 'investigation',
    groupTitle: '2. The Criminal Investigation Process',
    syllabusTitle: 'Detention and interrogation, rights of suspects',
    learnTo: 'Discuss the powers of police in the criminal investigation process; assess the effectiveness of the criminal investigation process as a means of achieving justice.',
    nesaKeywords: ['Discuss', 'Assess'],
    summary:
      'LEPRA Part 9 caps post-arrest questioning time and protects suspects via custody managers and ERISP, though s 89A narrows silence.',
    keyConcepts: [
      {
        heading: 'Investigation Period & Custody Safeguards',
        points: [
          'Lawful Arrest Required: Police cannot detain citizens solely for questioning without lawful arrest (Williams).',
          'Six-Hour Cap (s 115 LEPRA): Detention capped at 6 hours (+6h via warrant), excluding medical/lawyer time-outs.',
          'Custody Manager Protections: Must caution suspects (s 122), arrange lawyers (s 123), and provide interpreters (s 128).',
          'Mandatory ERISP (s 281 CPA): Indictable admissions are inadmissible unless electronically recorded, stopping verballing.',
          'Right to Silence Erosion (s 89A): Courts can draw adverse inferences if suspects stay silent with a lawyer present.',
        ],
      },
    ],
    tensionAnalysis:
      'Longer 6-hour detention and s 89A silence exceptions aid crime probes, yet weaken protection against self-incrimination.',
    legislationAndInstruments: [
      {
        name: 'LEPRA 2002 (NSW) Part 9 (ss 114–131)',
        jurisdiction: 'NSW',
        detail: 'Enforces the 6-hour questioning limit, time-outs, cautions, and custody manager safeguards.',
      },
      {
        name: 'Criminal Procedure Act 1986 (NSW) s 281',
        jurisdiction: 'NSW',
        detail: 'Mandates electronic recording (ERISP) for indictable admissions to prevent coercion.',
      },
      {
        name: 'Evidence Act 1995 (NSW) ss 89, 89A',
        jurisdiction: 'NSW',
        detail: 'Preserves right to silence (s 89) except serious indictable inference rules (s 89A).',
      },
    ],
    cases: [
      {
        citation: 'Williams v The Queen (1986) 161 CLR 278',
        principle: 'Prohibited police holding suspects solely to investigate without prompt judicial appearance.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Bar Association & Law Society',
        type: 'NGO',
        impact: 'Opposed s 89A Evidence Act reforms as damaging lawyer-client trust without boosting convictions.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'ERISP (s 281) and custody managers effectively prevent coerced confessions, though s 89A and 6-hour detention tip power toward police.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the effectiveness of legal protections for suspects during police detention and interrogation. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain LEPRA Part 9 6-hour cap, caution (s 122), and lawyer access (s 123).',
        'Highlight ERISP (s 281 CPA) eliminating police verballing.',
        'Critique right-to-silence erosion under s 89A Evidence Act.',
      ],
    },
  },

  // =========================================================================
  // 3. CRIMINAL TRIAL PROCESS
  // =========================================================================
  {
    id: 'trial-court-jurisdiction',
    code: '3.1',
    groupId: 'trial',
    groupTitle: '3. Criminal Trial Process',
    syllabusTitle: 'Court jurisdiction',
    learnTo: 'Describe the role of courts in the criminal justice process.',
    nesaKeywords: ['Describe'],
    summary:
      'NSW’s tiered court hierarchy matches offence severity, specialist needs, and appeals from Local Court up to the High Court.',
    keyConcepts: [
      {
        heading: 'Hierarchy & Specialist Courts',
        points: [
          'Original vs Appellate Jurisdiction: Original hears trials first; appellate reviews lower-court legal/sentence errors.',
          'Specialist NSW Courts: Children’s Court (youth rehab), Coroner’s Court (deaths), and Drug Court (addiction diversion).',
        ],
      },
    ],
    comparisonTable: {
      title: 'NSW & Federal Criminal Court Hierarchy',
      columns: ['Court', 'Original Jurisdiction', 'Appellate Jurisdiction'],
      rows: [
        ['Local Court', 'Summary & hybrid indictable matters; bail & committals.', 'None.'],
        ['Coroner’s Court', 'Inquisitorial inquests into suspicious/custody deaths.', 'None.'],
        ['Children’s Court', 'Offences by under-18s (excluding murder/grave crimes).', 'None.'],
        ['Drug Court of NSW', 'Supervised addiction diversion for eligible adults.', 'None.'],
        ['District Court', 'Most indictable trials (robbery, assault, drugs) with jury.', 'Appeals from Local & Children’s Courts.'],
        ['Supreme Court', 'Murder, manslaughter, treason, major terrorism.', 'Single-judge law appeals from Local Court.'],
        ['Court of Criminal Appeal (CCA)', 'None.', 'Highest NSW criminal appellate court (3 judges hearing law/sentence appeals from District & Supreme Courts).'],
        ['High Court of Australia', 'Rare federal constitutional criminal cases.', 'Final Australian appeal by special leave (s 35).'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'Local Court Act 2007, District Court Act 1973, Supreme Court Act 1970 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Establish NSW court tiers and criminal jurisdictional boundaries.',
      },
      {
        name: 'Judiciary Act 1903 (Cth) s 35',
        jurisdiction: 'Commonwealth',
        detail: 'Governs special leave criminal appeals to the High Court of Australia.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'BOCSAR & Productivity Commission (ROGS)',
        type: 'Research / Reform',
        impact: 'Tracks NSW District and Supreme Court trial backlogs and clearance rates.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'The hierarchy routes minor matters swiftly through Local Court while reserving jury trials and appeals for grave offences.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Describe the criminal jurisdiction of NSW courts and explain the role of specialist courts. (5 marks)',
      marks: 5,
      scaffold: [
        'Trace original and appellate jurisdiction across Local, District, Supreme, CCA, and High Court.',
        'Explain specialist courts: Children’s Court, Coroner’s Court, and Drug Court.',
      ],
    },
  },
  {
    id: 'trial-adversary-system',
    code: '3.2',
    groupId: 'trial',
    groupTitle: '3. Criminal Trial Process',
    syllabusTitle: 'The adversary system',
    learnTo: 'Discuss the use of the adversary system as a means of achieving justice.',
    nesaKeywords: ['Discuss', 'Assess'],
    summary:
      'In the adversary system, opposing Crown and defence counsel present and test evidence before an impartial judge and jury.',
    keyConcepts: [
      {
        heading: 'Adversarial vs Inquisitorial Models',
        points: [
          'Adversarial Features: Party-controlled evidence, strict Evidence Act rules, oral cross-examination, passive judge.',
          'Inquisitorial Contrast: Judge actively investigates and questions witnesses (Europe; NSW Coroner’s Court).',
          'System Strengths: Protects judicial neutrality, presumption of innocence, and rigorous witness testing.',
          'System Weaknesses: High legal costs, delays, unequal advocacy quality, and traumatising victim cross-examination.',
        ],
      },
    ],
    tensionAnalysis:
      'Strict adversarial exclusions shield accused rights, yet can hide truth or traumatise complainants during cross-examination.',
    legislationAndInstruments: [
      {
        name: 'Evidence Act 1995 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Enforces strict adversarial filters on relevance, hearsay, opinion, and unfair prejudice.',
      },
      {
        name: 'Coroners Act 2009 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Applies an inquisitorial fact-finding model inside NSW coronial death inquiries.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'Victim Advocacy Groups & ALRC',
        type: 'Research / Reform',
        impact: 'Secured CCTV and cross-examination curbs to soften adversarial trauma for victims.',
      },
    ],
    nesaFraming: {
      directive: 'Discuss',
      judgement:
        'The adversary system guards impartiality and individual rights well, though cost and victim trauma required targeted reforms.',
    },
    examPractice: {
      directive: 'Discuss',
      question: 'Discuss the effectiveness of the adversary system as a means of achieving justice in criminal trials. (6 marks)',
      marks: 6,
      scaffold: [
        'Define adversary system vs inquisitorial model.',
        'Discuss strengths (impartiality, presumption of innocence, evidence testing).',
        'Discuss weaknesses (cost, inequality of representation, victim trauma, reforms).',
      ],
    },
  },
  {
    id: 'trial-legal-personnel',
    code: '3.3',
    groupId: 'trial',
    groupTitle: '3. Criminal Trial Process',
    syllabusTitle: 'Legal personnel: magistrate, judge, police prosecutor, Director of Public Prosecutions (DPP), Public Defenders',
    learnTo: 'Describe the role of courts in the criminal justice process; examine the role of legal representation in the criminal trial.',
    nesaKeywords: ['Describe', 'Examine'],
    summary:
      'Distinct judicial, prosecutorial, and defence offices protect courtroom impartiality, independence, and competent advocacy.',
    keyConcepts: [
      {
        heading: 'Roles of Key Courtroom Actors',
        points: [
          'Magistrate: Decides guilt and sentences (max 2 years) summarily in Local Court without a jury.',
          'Judge: Rules on law/admissibility, directs juries, and sentences in District and Supreme Courts.',
          'Police Prosecutor: Trained police prosecuting summary matters—cheap, though tied closely to investigators.',
          'DPP (1986 Act): Independent Crown prosecutor for indictable trials applying public-interest guidelines.',
          'Public Defenders (1995 Act): Salaried specialist barristers defending legally aided indictable accused.',
          'Solicitors & Barristers: Prepare cases and advocate in court under paramount ethical duties.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Director of Public Prosecutions Act 1986 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Guarantees Crown prosecutorial independence from politicians and NSW Police.',
      },
      {
        name: 'Public Defenders Act 1995 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Funds independent senior defence barristers for legally aided indictable trials.',
      },
    ],
    cases: [
      {
        citation: 'Barbaro v The Queen (2014) 253 CLR 58',
        principle: 'Prosecutors cannot nominate specific sentencing ranges, preserving judicial independence.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Bar Association & Law Society of NSW',
        type: 'NGO',
        impact: 'Enforces strict ethical rules barring prosecutors and defence counsel from misleading courts.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Independent DPP and Public Defender offices protect trial integrity, though summary Police Prosecutors raise minor independence concerns.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Outline the roles of the magistrate, judge, DPP, and Public Defenders in the NSW criminal trial process. (4 marks)',
      marks: 4,
      scaffold: [
        'Contrast Magistrate (Local Court) with Judge (District/Supreme Court).',
        'Explain DPP (independent indictable Crown prosecutor, 1986 Act).',
        'Explain Public Defenders (legally aided indictable defence barristers).',
      ],
    },
  },
  {
    id: 'trial-pleas-charge-negotiation',
    code: '3.4',
    groupId: 'trial',
    groupTitle: '3. Criminal Trial Process',
    syllabusTitle: 'Pleas, charge negotiation',
    learnTo: 'Assess the effectiveness of the criminal trial process as a means of achieving justice.',
    nesaKeywords: ['Assess', 'Discuss'],
    summary:
      'Guilty pleas and charge negotiation resolve most criminal cases without contested trials via statutory EAGP sentence discounts.',
    keyConcepts: [
      {
        heading: 'Pleas & EAGP Statutory Discounts',
        points: [
          'Three Plea Options: Guilty (goes to sentence), Not Guilty (trial), or No Plea (entered as Not Guilty).',
          'EAGP Discounts (s 25D CSPA): Fixed indictable plea cuts—25% pre-committal, 10% up to 14 days pre-trial, 5% later.',
        ],
      },
      {
        heading: 'Charge Negotiation (Plea Bargaining)',
        points: [
          'Negotiated Lesser Charges: Crown drops counts or accepts lesser plea (e.g. manslaughter) for a guaranteed guilty plea.',
          'Negotiation Strengths: Slashes court delays/costs, secures convictions, and spares victims trial trauma.',
          'Negotiation Risks: May pressure innocent accused to plead guilty or appear secretive to victims (mandatory consultation).',
        ],
      },
    ],
    tensionAnalysis:
      'Charge negotiation boosts court efficiency and spares victims cross-examination, yet risks coerced pleas and perceived leniency.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) s 25D',
        jurisdiction: 'NSW',
        detail: 'Sets mandatory 25% / 10% / 5% utilitarian sentence discounts for early guilty pleas.',
      },
      {
        name: 'Victims Rights and Support Act 2013 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Requires prosecutors to consult victims before agreeing to charge negotiations.',
      },
    ],
    cases: [
      {
        citation: 'GAS v The Queen (2004) 217 CLR 198',
        principle: 'Sentencing judges retain full discretion and are not bound by plea-bargain penalty deals.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'BOCSAR Evaluation of EAGP Reforms (2022)',
        type: 'Research / Reform',
        impact: 'Confirmed EAGP reforms moved guilty pleas earlier, easing District Court trial backlogs.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'EAGP discounts and charge negotiation are vital for court efficiency, provided victim consultation safeguards public trust.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the use of charge negotiation and guilty plea discounts in achieving justice for victims, offenders, and society. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain EAGP discounts (s 25D CSPA: 25%, 10%, 5%) and charge negotiation.',
        'Assess benefits: speed, cost savings, conviction certainty, sparing victims trauma.',
        'Assess drawbacks: plea pressure, perceived secrecy, and victim consultation duties.',
      ],
    },
  },
  {
    id: 'trial-legal-representation-legal-aid',
    code: '3.5',
    groupId: 'trial',
    groupTitle: '3. Criminal Trial Process',
    syllabusTitle: 'Legal representation, including legal aid',
    learnTo: 'Examine the role of legal representation in the criminal trial.',
    nesaKeywords: ['Examine', 'Assess'],
    summary:
      'Skilled defence counsel underpins fair adversarial trials, yet strict Legal Aid eligibility leaves funding gaps in minor matters.',
    keyConcepts: [
      {
        heading: 'Right to a Fair Trial vs Legal Aid Reality',
        points: [
          'No Absolute Right: Australia has no constitutional right to publicly funded lawyers for every charge.',
          'Dietrich Stay Principle: Courts stay serious indictable trials if indigent accused lack counsel through no fault.',
          'Legal Aid Tests (1979 Act): Applies strict Means (income/assets), Merits (appeals), and Jurisdiction (jail risk) tests.',
          'Aboriginal Legal Service: Delivers specialist culturally informed representation for First Nations defendants.',
        ],
      },
    ],
    tensionAnalysis:
      'Tight budgets limit Legal Aid to the poorest accused, forcing "missing middle" earners to self-represent.',
    legislationAndInstruments: [
      {
        name: 'Legal Aid Commission Act 1979 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Establishes Legal Aid NSW and statutory means, merits, and jurisdiction tests.',
      },
    ],
    cases: [
      {
        citation: 'Dietrich v The Queen (1992) 177 CLR 292',
        principle: 'Common law fair-trial right warrants staying serious trials for unrepresented indigent accused.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Law Council ("Justice Project") & Community Legal Centres',
        type: 'NGO',
        impact: 'Documents Legal Aid underfunding leaving low-income accused unrepresented in Local Court.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'Dietrich secures counsel in serious trials, yet tight Legal Aid means-testing leaves acute fairness gaps in Local Court.',
    },
    examPractice: {
      directive: 'Examine',
      question: 'Examine the role of legal representation and Legal Aid in achieving a fair criminal trial. (5 marks)',
      marks: 5,
      scaffold: [
        'Explain importance of skilled representation in the adversary system.',
        'Apply Dietrich v R (1992) fair-trial stay principle.',
        'Examine Legal Aid tests (means, merits, jurisdiction) and funding gaps.',
      ],
    },
  },
  {
    id: 'trial-burden-standard-of-proof',
    code: '3.6',
    groupId: 'trial',
    groupTitle: '3. Criminal Trial Process',
    syllabusTitle: 'Burden and standard of proof',
    learnTo: 'Assess the effectiveness of the criminal trial process as a means of achieving justice.',
    nesaKeywords: ['Describe', 'Assess'],
    summary:
      'Rooted in the presumption of innocence, the Crown bears the burden of proving guilt beyond reasonable doubt.',
    keyConcepts: [
      {
        heading: 'The "Golden Thread" & Evidentiary Threshold',
        points: [
          'Crown Burden of Proof: Prosecution must prove guilt (Woolmington), except defence-raised mental illness/impairment.',
          'Criminal Standard (s 141): Beyond reasonable doubt—far stricter than the civil balance of probabilities (s 140).',
        ],
      },
    ],
    tensionAnalysis:
      'Proof beyond reasonable doubt shields innocent citizens from wrongful jail even if some guilty offenders walk free.',
    legislationAndInstruments: [
      {
        name: 'Evidence Act 1995 (NSW) s 141',
        jurisdiction: 'NSW',
        detail: 'Codifies the criminal standard of proof beyond reasonable doubt for the Crown.',
      },
      {
        name: 'ICCPR (1966) Article 14(2)',
        jurisdiction: 'International',
        detail: 'Guarantees the universal presumption of innocence until proved guilty by law.',
      },
    ],
    cases: [
      {
        citation: 'Woolmington v DPP [1935] AC 462',
        principle: 'Named the Crown burden and presumption of innocence the "golden thread" of criminal law.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Judicial Commission & UTS Innocence Initiatives',
        type: 'Research / Reform',
        impact: 'Guards against diluting beyond reasonable doubt and investigates wrongful convictions.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Section 141 Evidence Act and Woolmington remain the strongest structural guard against state overreach and wrongful imprisonment.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Explain the burden and standard of proof in criminal trials and why they differ from civil law. (4 marks)',
      marks: 4,
      scaffold: [
        'Explain Crown burden (Woolmington v DPP) and affirmative defence exceptions.',
        'Contrast criminal beyond reasonable doubt (s 141) with civil balance of probabilities.',
        'Explain why higher stakes (liberty/stigma) justify the stricter criminal threshold.',
      ],
    },
  },
  {
    id: 'trial-use-of-evidence-witnesses',
    code: '3.7',
    groupId: 'trial',
    groupTitle: '3. Criminal Trial Process',
    syllabusTitle: 'Use of evidence, including witnesses',
    learnTo: 'Assess the effectiveness of the criminal trial process as a means of achieving justice.',
    nesaKeywords: ['Examine', 'Assess'],
    summary:
      'Evidence rules filter out unreliable or prejudicial proof while statutory safeguards shield children and sexual assault witnesses.',
    keyConcepts: [
      {
        heading: 'Admissibility Rules & Witness Protections',
        points: [
          'Evidence Filters (1995 Act): Must be relevant (s 55), barring hearsay (s 59), lay opinion (s 76), and prejudice (s 137).',
          'Witness Examination: Parties run examination-in-chief and cross-examination; experts (s 79) need valid science.',
          'Vulnerable Witness Shields: CCTV, pre-recorded evidence, banned self-represented questioning (s 294A), s 41 protections.',
        ],
      },
    ],
    tensionAnalysis:
      'Evidence exclusions and witness shields prevent trauma and unfairness, yet may block relevant tendency or testing.',
    legislationAndInstruments: [
      {
        name: 'Evidence Act 1995 (NSW) ss 41, 55, 59, 79, 97, 137',
        jurisdiction: 'NSW',
        detail: 'Regulates relevance, hearsay, expert reliability, improper questioning, and prejudice.',
      },
      {
        name: 'Criminal Procedure Act 1986 (NSW) ss 294A, 294CB',
        jurisdiction: 'NSW',
        detail: 'Bars personal cross-examination by unrepresented accused and irrelevant sexual history questions.',
      },
    ],
    cases: [
      {
        citation: 'Honeysett v The Queen (2014) 253 CLR 122',
        principle: 'Excluded "body-mapping" expert evidence under s 79 for lacking specialised scientific basis.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Witness Assistance Service & RDVSA',
        type: 'NGO',
        impact: 'Supports vulnerable complainants through pre-trial preparation and remote CCTV testimony.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'CCTV, s 294A, and s 41 reforms markedly reduced secondary victim trauma while preserving defence testing via counsel.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess how rules of evidence and witness protections seek to achieve justice for both the accused and victims. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain Evidence Act filters (relevance, hearsay, s 79 Honeysett, s 137 prejudice).',
        'Explain vulnerable witness shields (CCTV, s 294A, s 294CB, s 41).',
        'Assess balance between defence testing and protecting victims from trauma.',
      ],
    },
  },
  {
    id: 'trial-defences',
    code: '3.8',
    groupId: 'trial',
    groupTitle: '3. Criminal Trial Process',
    syllabusTitle: 'Defences to criminal charges: complete defences and partial defences to murder',
    learnTo: 'Assess the use of defences to criminal charges in achieving justice.',
    nesaKeywords: ['Assess'],
    summary:
      'Defences align verdicts with moral culpability—securing full acquittal (complete defences) or reducing murder to manslaughter (partial).',
    keyConcepts: [
      {
        heading: 'Complete Defences (Result in Acquittal)',
        points: [
          'Mental Health Impairment: Forensic Provisions Act 2020 (ss 28–30; Porter) yields "act proven, not criminally responsible".',
          'Automatism (R v Falconer): Involuntary acts (sleepwalking, seizure, severe shock) negate actus reus for acquittal.',
          'Mistake of Fact: Honest and reasonable belief negating mens rea or strict liability (Proudman v Dayman).',
          'Self-Defence (ss 418–423): Necessary response proportionate in perceived circumstances (Zecevic; s 421 manslaughter).',
          'Necessity & Duress: Compelled action to avert imminent peril/threats (cannot excuse killing innocents — Dudley).',
        ],
      },
      {
        heading: 'Partial Defences to Murder (Reduce Murder to Manslaughter)',
        points: [
          'Extreme Provocation (s 23): 2014 post-Singh reform requires deceased’s act to be a serious indictable offence (5+ yrs).',
          'Substantial Impairment (s 23A): Mental/cognitive impairment substantially impaired self-control or judgment (not intoxication).',
        ],
      },
    ],
    tensionAnalysis:
      'Defences protect blameless accused from unfair convictions, yet lenient provocation verdicts (R v Singh) sparked 2014 law reform.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW) ss 23, 23A, 418–423',
        jurisdiction: 'NSW',
        detail: 'Codifies extreme provocation, substantial impairment, and statutory self-defence.',
      },
      {
        name: 'Mental Health and Cognitive Impairment Forensic Provisions Act 2020 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Modernises mental health/cognitive impairment defences and forensic supervision.',
      },
      {
        name: 'Crimes Amendment (Provocation) Act 2014 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Replaced provocation with "extreme provocation" excluding infidelity or break-ups.',
      },
    ],
    cases: [
      {
        citation: 'R v Porter (1933) 55 CLR 182',
        principle: 'Set Australian common law mental-illness criteria based on knowing wrongfulness.',
      },
      {
        citation: 'R v Falconer (1990) 171 CLR 30',
        principle: 'Separated sane automatism (full acquittal) from insane automatism (mental illness verdict).',
      },
      {
        citation: 'Zecevic v DPP (1987) / R v Katarzynski [2002] NSWSC 613',
        principle: 'Established two-limb subjective necessity and objective reasonableness self-defence test.',
      },
      {
        citation: 'R v Singh [2012] NSWSC 637',
        principle: 'Provocation manslaughter sentence triggered 2014 abolition of relationship-ending provocation.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Domestic Violence NSW & Media (post-R v Singh)',
        type: 'NGO',
        impact: 'Drove 2014 extreme provocation reforms ending excuses for intimate-partner killings.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Defences fairly match criminal guilt to blameworthiness, and the 2014 provocation reform shows responsive alignment with community values.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the use of complete and partial defences in achieving justice for offenders, victims, and society. (8 marks)',
      marks: 8,
      scaffold: [
        'Distinguish complete defences (acquittal) from partial defences to murder (manslaughter).',
        'Assess complete defences (self-defence s 418, mental illness 2020 Act, automatism Falconer).',
        'Assess partial defences (Extreme Provocation s 23 post-Singh; substantial impairment s 23A).',
      ],
    },
  },
  {
    id: 'trial-role-of-juries-verdicts',
    code: '3.9',
    groupId: 'trial',
    groupTitle: '3. Criminal Trial Process',
    syllabusTitle: 'The role of juries, including verdicts',
    learnTo: 'Assess the effectiveness of the criminal trial process as a means of achieving justice.',
    nesaKeywords: ['Assess', 'Evaluate'],
    summary:
      'Juries bring peer community judgment to serious trials, balanced by majority-verdict, juror-misconduct, and judge-alone reforms.',
    keyConcepts: [
      {
        heading: 'Composition, Verdicts & Contemporary Reforms',
        points: [
          'Role & Selection (Jury Act 1977): 12 random citizens decide guilt solely on courtroom facts without giving reasons.',
          'Majority Verdicts (s 55F): Allows 11–1 verdicts after 8 hours for NSW crimes; federal s 80 requires unanimity (Cheatle).',
          'Juror Misconduct (s 68C): Post-Skaf reform criminalises independent juror crime-scene visits or online research.',
          'Judge-Alone Trials (s 132 CPA): Permitted in interests of justice for extreme media prejudice or complex fraud.',
        ],
      },
    ],
    tensionAnalysis:
      '11–1 majority verdicts cut hung-jury retrial waste, yet weaken the unanimity safeguard ensuring no citizen holds reasonable doubt.',
    legislationAndInstruments: [
      {
        name: 'Jury Act 1977 (NSW) ss 55F, 68C',
        jurisdiction: 'NSW',
        detail: 'Permits 11–1 majority verdicts after 8 hours (s 55F) and bans independent juror research (s 68C).',
      },
      {
        name: 'Criminal Procedure Act 1986 (NSW) s 132',
        jurisdiction: 'NSW',
        detail: 'Authorises judge-alone trials in District and Supreme Courts.',
      },
      {
        name: 'Australian Constitution s 80',
        jurisdiction: 'Commonwealth',
        detail: 'Mandates unanimous jury verdicts for federal indictable offences.',
      },
    ],
    cases: [
      {
        citation: 'Cheatle v The Queen (1993) 177 CLR 541',
        principle: 'High Court held Constitution s 80 requires unanimous verdicts in Commonwealth trials.',
      },
      {
        citation: 'R v Skaf [2004] NSWCCA 37',
        principle: 'Quashed convictions over a juror site inspection, triggering s 68C misconduct laws.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSWLRC Report 117 & Media Scrutiny',
        type: 'Research / Reform',
        impact: 'Reviewed jury comprehension and led to clearer judicial Bench Book directions.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Juries anchor democratic legitimacy, while s 55F majority verdicts, s 68C, and s 132 curb retrial waste and social-media bias.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the role of juries and majority verdicts in achieving justice in criminal trials. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain jury composition and democratic fact-finding role (Jury Act 1977).',
        'Assess 11–1 majority verdicts (s 55F vs Cheatle s 80 unanimity).',
        'Discuss challenges (R v Skaf -> s 68C, media prejudice -> s 132 judge-alone).',
      ],
    },
  },

  // =========================================================================
  // 4. SENTENCING AND PUNISHMENT
  // =========================================================================
  {
    id: 'sentencing-statutory-judicial-guidelines',
    code: '4.1',
    groupId: 'sentencing',
    groupTitle: '4. Sentencing and Punishment',
    syllabusTitle: 'Statutory and judicial guidelines',
    learnTo: 'Evaluate the effectiveness of different types of penalties in achieving justice.',
    nesaKeywords: ['Evaluate', 'Assess'],
    summary:
      'Sentencing pairs structured consistency (statutory maximums, SNPPs, guideline judgments) with judicial discretion ("instinctive synthesis").',
    keyConcepts: [
      {
        heading: 'Discretion vs Legislative Direction',
        points: [
          'Statutory Maximums: Parliament sets ceiling penalties reserved strictly for worst-category offences.',
          'Instinctive Synthesis (Markarian): Judges weigh every factor holistically rather than using rigid sentencing grids.',
          'CCA Guideline Judgments: Benchmark ranges for common crimes (Jurisic dangerous driving; Henry armed robbery).',
          'Standard Non-Parole Periods (SNPPs): Non-mandatory mid-range guideposts confirmed in Muldrock v The Queen (2011).',
          'Mandatory Minimums: Rare 8-year floor for fatal intoxicated one-punch assaults (s 25B Crimes Act, 2014).',
        ],
      },
    ],
    tensionAnalysis:
      'Mandatory minimum laws answer community anger, yet remove judicial discretion to weigh extreme youth or impairment.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) (CSPA)',
        jurisdiction: 'NSW',
        detail: 'Primary NSW sentencing Act governing maximums, guideline judgments, and SNPPs.',
      },
      {
        name: 'Crimes Act 1900 (NSW) s 25B (2014 One-Punch Reform)',
        jurisdiction: 'NSW',
        detail: 'Imposes mandatory 8-year minimum non-parole period for fatal intoxicated assault.',
      },
    ],
    cases: [
      {
        citation: 'Markarian v The Queen (2005) 228 CLR 357',
        principle: 'Affirmed holistic judicial "instinctive synthesis" over rigid mathematical sentencing.',
      },
      {
        citation: 'Muldrock v The Queen (2011) 244 CLR 120',
        principle: 'Held SNPPs operate as a non-mandatory guidepost alongside all sentencing factors.',
      },
      {
        citation: 'R v Loveridge [2014] NSWCCA 120',
        principle: 'Crown appeal doubled one-punch sentence and sparked 2014 s 25B mandatory minimums.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSWLRC Report 139 & Law Society of NSW',
        type: 'Research / Reform',
        impact: 'Opposes mandatory sentencing as arbitrary and far less effective than judicial discretion.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Guideline judgments and SNPPs (Muldrock) balance consistency with individual fairness far better than rigid mandatory minimums (s 25B).',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the tension between judicial discretion and mandatory sentencing in achieving just outcomes. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain instinctive synthesis (Markarian), guideline judgments (Jurisic), and SNPPs (Muldrock).',
        'Examine mandatory minimum sentencing (s 25B Crimes Act post-R v Loveridge).',
        'Evaluate consistency/retribution vs disproportionate individual injustice.',
      ],
    },
  },
  {
    id: 'sentencing-purposes-of-punishment',
    code: '4.2',
    groupId: 'sentencing',
    groupTitle: '4. Sentencing and Punishment',
    syllabusTitle: 'The purposes of punishment: deterrence, retribution, rehabilitation, incapacitation',
    learnTo: 'Investigate the purposes of punishment and the factors that affect sentencing.',
    nesaKeywords: ['Investigate', 'Evaluate'],
    summary:
      'Section 3A CSPA codifies competing sentencing aims—deterrence, retribution, rehabilitation, and incapacitation—judges must balance.',
    keyConcepts: [
      {
        heading: 'Core Statutory Purposes (s 3A CSPA)',
        points: [
          'Deterrence (Specific & General): Discourages offender and public; BOCSAR finds harsh jail terms weakly deter reoffending.',
          'Retribution: Imposes proportionate "just deserts" and denunciation, preventing private community vengeance.',
          'Rehabilitation: Reforms offenders via education and treatment—most effective at cutting long-term recidivism.',
          'Incapacitation: Physically restrains dangerous offenders via custody or post-sentence detention.',
          'Accountability & Harm Recognition: Additional s 3A aims ensuring denunciation and acknowledging victim harm.',
        ],
      },
    ],
    tensionAnalysis:
      'Long custodial incapacitation undermines rehabilitation upon release, while community rehabilitation can look lenient to victims.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) s 3A',
        jurisdiction: 'NSW',
        detail: 'Codifies the seven statutory purposes of criminal sentencing in NSW.',
      },
    ],
    cases: [
      {
        citation: 'Veen v The Queen (No 2) (1988) 164 CLR 465',
        principle: 'Purposes overlap and conflict; sentences cannot exceed proportionality purely for prevention.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'BOCSAR & Justice Reform Initiative',
        type: 'Research / Reform',
        impact: 'Empirical recidivism data proves rehabilitation and ICOs outperform short prison terms.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Effective sentencing calibrates s 3A aims to context—rehabilitation for youth/addiction and incapacitation for grave violence (Veen).',
    },
    examPractice: {
      directive: 'Investigate',
      question: 'Investigate the four main purposes of punishment under s 3A of the Crimes (Sentencing Procedure) Act 1999 (NSW) and explain how they can conflict. (6 marks)',
      marks: 6,
      scaffold: [
        'Define specific/general deterrence, retribution, rehabilitation, and incapacitation (s 3A).',
        'Cite Veen v R (No 2) (1988) on conflicting goals and proportionality.',
        'Evaluate with BOCSAR prison vs rehabilitation recidivism data.',
      ],
    },
  },
  {
    id: 'sentencing-aggravating-mitigating-factors',
    code: '4.3',
    groupId: 'sentencing',
    groupTitle: '4. Sentencing and Punishment',
    syllabusTitle: 'Factors affecting a sentencing decision: aggravating and mitigating circumstances',
    learnTo: 'Investigate the purposes of punishment and the factors that affect sentencing.',
    nesaKeywords: ['Investigate'],
    summary:
      'Section 21A CSPA directs judges to weigh objective offence severity alongside subjective offender circumstances.',
    keyConcepts: [
      {
        heading: 'Section 21A Factors & Judicial Principles',
        points: [
          'Aggravating Factors (s 21A(2)): Weapons, prior record, offending in company/on bail, vulnerable victim, abuse of trust.',
          'Mitigating Factors (s 21A(3)): Good character, remorse, early plea (s 25D), police aid (s 23), Bugmy trauma.',
          'Anti-Double Counting Rule: Inherent crime elements (e.g. gun in armed robbery) cannot aggravate sentence twice.',
        ],
      },
    ],
    tensionAnalysis:
      'Weighing s 21A factors delivers individual justice (Bugmy trauma), though victims may view subjective mitigation as leniency.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) ss 21A, 23, 25D',
        jurisdiction: 'NSW',
        detail: 'Lists statutory aggravating/mitigating factors plus police-aid and guilty-plea discounts.',
      },
    ],
    cases: [
      {
        citation: 'Bugmy v The Queen (2013) 249 CLR 571',
        principle: 'Profound childhood deprivation retains full mitigating weight even after repeat offences.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Judicial Commission Sentencing System (JIRS)',
        type: 'Research / Reform',
        impact: 'Gives judges statistical sentencing benchmarks to keep s 21A decisions consistent.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Section 21A and Bugmy show how statutory checklists and common law flexibility deliver individualised fairness.',
    },
    examPractice: {
      directive: 'Investigate',
      question: 'Distinguish between aggravating and mitigating factors in sentencing, referring to legislation and one case. (4 marks)',
      marks: 4,
      scaffold: [
        'Define aggravating factors (s 21A(2)) with examples and anti-double-counting rule.',
        'Define mitigating factors (s 21A(3)) with examples (remorse, s 25D early plea).',
        'Apply Bugmy v R (2013) on childhood deprivation.',
      ],
    },
  },
  {
    id: 'sentencing-role-of-victim',
    code: '4.4',
    groupId: 'sentencing',
    groupTitle: '4. Sentencing and Punishment',
    syllabusTitle: 'The role of the victim in sentencing',
    learnTo: 'Investigate the purposes of punishment and the factors that affect sentencing.',
    nesaKeywords: ['Investigate', 'Assess'],
    summary:
      'NSW law recognises victims during sentencing through the Charter of Victims Rights and Victim Impact Statements (VIS).',
    keyConcepts: [
      {
        heading: 'Victim Participation & Statutory Boundaries',
        points: [
          'Charter of Victims Rights (2013 Act): Guarantees respect, case updates, plea consultation, and financial support.',
          'Victim Impact Statements (VIS): Post-conviction oral or written statement detailing physical, emotional, and financial harm.',
          'Family VIS Reform (s 28(4)): 2014 amendment lets homicide courts weigh family VIS as harm to community.',
          'VIS Evaluation: Gives victims therapeutic voice without letting grief or eloquence dictate disparate sentences.',
        ],
      },
    ],
    tensionAnalysis:
      'Elevating victim voice restores dignity, yet judicial objectivity bars personal vengeance from causing unequal sentences.',
    legislationAndInstruments: [
      {
        name: 'Victims Rights and Support Act 2013 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Enshrines the statutory Charter of Victims Rights and Victims Support Scheme.',
      },
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) ss 26–30A',
        jurisdiction: 'NSW',
        detail: 'Regulates preparation, delivery, and consideration of Victim Impact Statements.',
      },
    ],
    cases: [
      {
        citation: 'R v Previtera (1997) 94 A Crim R 76',
        principle: 'Historically barred family VIS from altering murder sentences—superseded by 2014 s 28(4) reform.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Enough Is Enough & Homicide Victims’ Support Group',
        type: 'NGO',
        impact: 'Successfully lobbied for 2014 family VIS amendments and stronger plea consultation.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'VIS and the 2013 Charter meaningfully include victims while protecting consistent, objective public sentencing.',
    },
    examPractice: {
      directive: 'Investigate',
      question: 'Examine the role of the victim in sentencing and evaluate the use of Victim Impact Statements. (5 marks)',
      marks: 5,
      scaffold: [
        'Outline Charter of Victims Rights (2013 Act).',
        'Explain VIS (CSPA Part 3 Div 2) and 2014 family VIS reform (s 28(4)).',
        'Evaluate voice/therapeutic benefit vs risk of subjective sentencing disparity.',
      ],
    },
  },
  {
    id: 'sentencing-appeals',
    code: '4.5',
    groupId: 'sentencing',
    groupTitle: '4. Sentencing and Punishment',
    syllabusTitle: 'Appeals',
    learnTo: 'Assess the avenues for appeal and post-sentencing considerations in achieving justice.',
    nesaKeywords: ['Assess'],
    summary:
      'Criminal appeals correct legal errors, unsafe verdicts, and manifestly wrong sentences, balanced against double-jeopardy limits.',
    keyConcepts: [
      {
        heading: 'Conviction & Sentence Appeals',
        points: [
          'Conviction Appeals: Offenders appeal from Local to District (rehearing) or higher courts to CCA for error.',
          'Double Jeopardy Exceptions: Crown cannot appeal acquittals except tainted trials or fresh life-crime proof (ss 100–101).',
          'Sentence Appeals: Defence appeals excessive penalties; DPP appeals "manifestly inadequate" terms (s 5D — Loveridge).',
          'High Court Special Leave: Final federal appeal avenue restricted to major legal errors (Judiciary Act s 35).',
        ],
      },
    ],
    tensionAnalysis:
      'Crown adequacy appeals and double-jeopardy exceptions fix grievous errors, yet undermine finality and prolong uncertainty.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Appeal and Review) Act 2001 (NSW) ss 100–101',
        jurisdiction: 'NSW',
        detail: 'Governs Local-to-District appeals and narrow double-jeopardy retrial exceptions.',
      },
      {
        name: 'Criminal Appeal Act 1912 (NSW) s 5D',
        jurisdiction: 'NSW',
        detail: 'Authorises Crown adequacy appeals against lenient sentences to the CCA.',
      },
    ],
    cases: [
      {
        citation: 'R v Loveridge [2014] NSWCCA 120',
        principle: 'CCA upheld Crown s 5D appeal, lifting non-parole period from 4 years to over 10 years.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Public Campaigns (post-Carroll Case)',
        type: 'Research / Reform',
        impact: 'Media outcry over unpunished murders drove 2006 statutory double-jeopardy exceptions.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Appeals effectively correct trial error and enforce sentencing standards, though cost and special-leave hurdles limit access.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the role of appeals in achieving justice in the criminal process. (5 marks)',
      marks: 5,
      scaffold: [
        'Outline defence conviction and severity appeals (Local -> District -> CCA -> High Court).',
        'Outline Crown adequacy appeals (s 5D Loveridge) and double-jeopardy exceptions (ss 100–101).',
        'Assess error correction vs finality, delay, and cost.',
      ],
    },
  },
  {
    id: 'sentencing-types-of-penalties',
    code: '4.6',
    groupId: 'sentencing',
    groupTitle: '4. Sentencing and Punishment',
    syllabusTitle: 'Types of penalties',
    learnTo: 'Evaluate the effectiveness of different types of penalties in achieving justice.',
    nesaKeywords: ['Evaluate'],
    summary:
      'NSW’s 2018 reforms streamlined non-custodial penalties into CROs, CCOs, and ICOs, keeping prison strictly as a last resort.',
    keyConcepts: [
      {
        heading: '2018 NSW Sentencing Reforms Context',
        points: [
          '2018 Penalty Streamlining: Abolished suspended sentences, bonds, CSOs, and standalone home detention for CRO, CCO, ICO.',
          'Periodic Detention Abolished (2010): Replaced earlier by supervised Intensive Correction Orders (ICOs).',
          'Last Resort Prison Rule (s 5): Courts cannot impose jail unless no alternative penalty fits the offence.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Syllabus Penalties Mapped to Current NSW Law (CSPA 1999)',
      columns: ['Syllabus Term', 'Current NSW Law', 'Evaluation (Justice & Recidivism)'],
      rows: [
        ['No conviction / Bond', 's 10 dismissal or Conditional Release Order (CRO, s 9).', 'Protects jobs/travel for low-risk first offenders.'],
        ['Caution & CIN', 'Police caution or Criminal Infringement Notice (CPA).', 'Resource-efficient; regressive burden on poor/Indigenous people.'],
        ['Fine & Penalty Units', 'Monetary fine (s 17 CSPA: 1 unit = $110 in NSW).', 'Fast regulatory deterrent; hits low earners harder.'],
        ['Forfeiture of Assets', 'Criminal Assets Recovery Act 1990 (NSW).', 'Strips profit motive from organised and white-collar crime.'],
        ['CSO / Probation / Suspended', 'Community Correction Order (CCO, s 8) up to 3 years.', 'Strong rehabilitation; depends on Corrective Services resourcing.'],
        ['Home / Periodic / ICO', 'Intensive Correction Order (ICO, s 7) ≤2 years (≤3 agg).', 'BOCSAR proves ICOs cut reoffending vs short prison terms.'],
        ['Imprisonment', 'Full-time custody (s 5 last resort).', 'Incapacitates and retributes; ~$130k+/yr with high recidivism.'],
        ['Diversionary Programs', 'Drug Court of NSW; MERIT program.', 'Targets addiction root causes; reduces crime and saves funds.'],
      ],
    },
    tensionAnalysis:
      'Community orders (ICO/CCO) cut recidivism and taxpayer cost, yet victims and media often view them as too lenient.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) ss 5, 7, 8, 9, 10, 17',
        jurisdiction: 'NSW',
        detail: 'Codifies last-resort custody (s 5) and CRO, CCO, ICO, s 10, and penalty units ($110).',
      },
      {
        name: 'Criminal Assets Recovery Act 1990 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Confiscates unexplained wealth and criminal proceeds.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'BOCSAR (ICO vs Short Prison Studies)',
        type: 'Research / Reform',
        impact: 'Demonstrated ICO offenders reoffend significantly less than inmates on <12-month jail terms.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'ICOs, CCOs, and Drug Court diversion outperform short prison terms on recidivism, reserving custody for grave violent risk.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of custodial and non-custodial penalties in achieving justice. (8 marks)',
      marks: 8,
      scaffold: [
        'Explain s 5 CSPA prison last resort and 2018 CRO/CCO/ICO reforms.',
        'Evaluate non-custodial orders (fines, CINs, CCO, ICO, Drug Court) via BOCSAR data.',
        'Evaluate full-time imprisonment (incapacitation/retribution vs cost and recidivism).',
      ],
    },
  },
  {
    id: 'sentencing-alternative-methods',
    code: '4.7',
    groupId: 'sentencing',
    groupTitle: '4. Sentencing and Punishment',
    syllabusTitle: 'Alternative methods of sentencing including circle sentencing, restorative justice',
    learnTo: 'Evaluate the effectiveness of different types of penalties in achieving justice.',
    nesaKeywords: ['Evaluate'],
    summary:
      'Circle Sentencing and restorative justice replace purely punitive hearings with Elder involvement, victim dialogue, and accountability.',
    keyConcepts: [
      {
        heading: 'Circle Sentencing & Restorative Justice',
        points: [
          'Circle Sentencing (2017 Reg): Magistrate, Aboriginal Elders, victim, and offender design tailored sentences after guilty plea.',
          'Circle Effectiveness: BOCSAR (2020) proved participants receive less custody and lower recidivism than mainstream courts.',
          'Restorative Justice: Youth Justice Conferences and Forum Sentencing unite victims and offenders on restitution plans.',
          'Program Limits: Unsuitable for serious sexual or DV crimes, needs guilty plea, and faces funding gaps.',
        ],
      },
    ],
    tensionAnalysis:
      'Indigenous-led and restorative models prioritise healing and lower reoffending, though narrow eligibility restricts reach.',
    legislationAndInstruments: [
      {
        name: 'Criminal Procedure Regulation 2017 (NSW) Part 4 (Circle Sentencing)',
        jurisdiction: 'NSW',
        detail: 'Sets eligibility criteria, Elder roles, and Circle Sentencing procedures in NSW Local Courts.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'BOCSAR (2020) & Aboriginal Justice Committees',
        type: 'Research / Reform',
        impact: 'Documented lower imprisonment and reoffending rates among Circle Sentencing participants.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Circle Sentencing and restorative conferences win strong victim satisfaction and cut reoffending where narrow eligibility is met.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of alternative methods of sentencing in achieving justice for Indigenous offenders and victims. (6 marks)',
      marks: 6,
      scaffold: [
        'Describe Circle Sentencing and Restorative Justice (Forum Sentencing / YJCs).',
        'Cite BOCSAR (2020) findings on lower prison and reoffending rates.',
        'Evaluate limits (guilty plea required, DV/sexual exclusions, regional access).',
      ],
    },
  },
  {
    id: 'sentencing-post-sentencing-considerations',
    code: '4.8',
    groupId: 'sentencing',
    groupTitle: '4. Sentencing and Punishment',
    syllabusTitle: 'Post-sentencing considerations',
    learnTo: 'Assess the avenues for appeal and post-sentencing considerations in achieving justice.',
    nesaKeywords: ['Assess', 'Evaluate'],
    summary:
      'Correctional control persists during and beyond prison via security classification, parole, registries, CDOs, and deportation.',
    keyConcepts: [
      {
        heading: 'Seven Syllabus Post-Sentencing Considerations',
        points: [
          'Security Classification: Ranks inmates (AA/A1 max to C3 minimum), governing custody conditions and programs.',
          'Protective Custody (s 94): Isolates threatened inmates (informants, sex offenders), saving lives but limiting rehab.',
          'Parole Supervision: State Parole Authority oversees conditional release; "No Body, No Parole" applies to murder.',
          'Preventative Detention: Terrorism powers allow up to 14 days pre-offence detention without charge.',
          'Continued Detention (CDOs/ESOs): Extends high-risk custody post-sentence (Fardon; criticised by UNHRC in Tillman).',
          'Sex Offenders Register (2000 Act): Mandates 8-year-to-life police tracking of residence, cars, and online accounts.',
          'Visa Deportation (s 501): Migration Act cancels visas for non-citizens jailed 12+ months, even long-term residents.',
        ],
      },
    ],
    tensionAnalysis:
      'Continued detention, preventative detention, and s 501 deportation sacrifice finality and non-arbitrary liberty for risk avoidance.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Administration of Penalties) Act 1999 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Governs inmate security classification, protective custody, and State Parole Authority decisions.',
      },
      {
        name: 'Crimes (High Risk Offenders) Act 2006 & Child Protection Registration Act 2000 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Authorises post-sentence CDOs/ESOs and mandatory child-sex offender registration.',
      },
      {
        name: 'Migration Act 1958 (Cth) s 501',
        jurisdiction: 'Commonwealth',
        detail: 'Mandates character-test visa cancellation for non-citizens sentenced to 12+ months custody.',
      },
    ],
    cases: [
      {
        citation: 'Fardon v Attorney-General (Qld) (2004) 223 CLR 575',
        principle: 'High Court upheld constitutional validity of state post-sentence continued detention regimes.',
      },
      {
        citation: 'Tillman v Australia (UNHRC, 2010)',
        principle: 'Found NSW continued detention under the 2006 Act breached ICCPR Art 9 against arbitrary detention.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Human Rights Law Centre & UNHRC',
        type: 'NGO',
        impact: 'Critiques CDOs and s 501 deportation as retroactive double punishment violating human rights.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Classification and parole support staged reintegration, whereas CDOs (Tillman) and s 501 deportation erode finality and rights.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess how post-sentencing considerations balance community protection against individual human rights. (6 marks)',
      marks: 6,
      scaffold: [
        'Cover prison operations (classification, protective custody, parole).',
        'Assess rights-intrusive tools (CDOs Fardon/Tillman, sex register, s 501 deportation).',
        'Deliver balanced assessment on community safety vs double punishment.',
      ],
    },
  },

  // =========================================================================
  // 5. YOUNG OFFENDERS
  // =========================================================================
  {
    id: 'young-offenders-age-responsibility',
    code: '5.1',
    groupId: 'young-offenders',
    groupTitle: '5. Young Offenders',
    syllabusTitle: 'Age of criminal responsibility',
    learnTo: 'Explain the operation of the criminal justice system in relation to young offenders; evaluate the effectiveness of the law regarding young offenders.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'NSW sets criminal responsibility at age 10 with doli incapax protecting 10–13-year-olds, amid ongoing calls to raise it to 14.',
    keyConcepts: [
      {
        heading: 'Statutory Thresholds & Doli Incapax',
        points: [
          'Under 10 Years (s 5 CCPA): Conclusive statutory presumption that a child cannot commit a crime.',
          'Ages 10–13 (Doli Incapax): Rebuttable presumption; Crown must prove child knew act was seriously morally wrong (RP).',
          'Ages 14–17 (Youth Jurisdiction): Criminally responsible, tried in Children’s Court under CROC youth protections.',
          'Raise the Age Campaign: UN CROC (urging 14), AMA, and ALS slam NSW keeping age 10 as harming First Nations kids.',
        ],
      },
    ],
    tensionAnalysis:
      'Doli incapax shields young children, yet keeping age 10 puts traumatised 10–13-year-olds (over 50% Indigenous) into custody.',
    legislationAndInstruments: [
      {
        name: 'Children (Criminal Proceedings) Act 1987 (NSW) s 5',
        jurisdiction: 'NSW',
        detail: 'Sets the minimum age of criminal responsibility at 10 years in NSW.',
      },
      {
        name: 'UN Convention on the Rights of the Child (CROC, 1989) Art 40',
        jurisdiction: 'International',
        detail: 'Requires maturity-based responsibility age (General Comment 24 urges minimum age 14).',
      },
    ],
    cases: [
      {
        citation: 'RP v The Queen (2016) 259 CLR 641',
        principle: 'Act seriousness alone cannot rebut doli incapax; affirmative proof of moral awareness is required.',
      },
      {
        citation: 'R v LMW [1999] NSWSC 1343',
        principle: '10-year-old acquitted of manslaughter because Crown failed to rebut doli incapax.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Raise the Age Coalition, AMA & ALS',
        type: 'NGO',
        impact: 'Cites brain science and CROC standards urging NSW to follow ACT in raising age to 14.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'RP v R fortified doli incapax protections, yet retaining age 10 breaches CROC benchmarks and harms Indigenous children.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of the criminal justice system’s treatment of the age of criminal responsibility. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain s 5 CCPA (age 10) and doli incapax (10–13) via RP v R and R v LMW.',
        'Assess protection offered by doli incapax.',
        'Critique retention of age 10 against CROC General Comment 24 and First Nations remand.',
      ],
    },
  },
  {
    id: 'young-offenders-rights-questioned-arrested',
    code: '5.2',
    groupId: 'young-offenders',
    groupTitle: '5. Young Offenders',
    syllabusTitle: 'The rights of children when questioned or arrested',
    learnTo: 'Explain the operation of the criminal justice system in relation to young offenders; evaluate the effectiveness of the law regarding young offenders.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'NSW mandates support persons, Legal Aid Youth Hotline contact, and strip-search limits to shield minors from police intimidation.',
    keyConcepts: [
      {
        heading: 'Special Youth Custody Protections',
        points: [
          'Mandatory Support Person (s 13): Under-18 admissions are inadmissible unless parent, lawyer, or chosen adult attended.',
          'Legal Aid Youth Hotline: Custody managers must contact the free 24-hour youth hotline immediately upon detention.',
          'Identification Limits (s 136): Under-14s cannot be fingerprinted, photographed, or DNA-sampled without court order.',
          'Strip-Search Rules (s 33(3)): Banned under 10; 10–17 requires support person (breached repeatedly per LECC audits).',
        ],
      },
    ],
    tensionAnalysis:
      'Section 13 CCPA and the Youth Hotline shield minors well on paper, though LECC strip-search breaches expose frontline gaps.',
    legislationAndInstruments: [
      {
        name: 'Children (Criminal Proceedings) Act 1987 (NSW) s 13',
        jurisdiction: 'NSW',
        detail: 'Excludes police admissions by under-18s given without an independent responsible adult.',
      },
      {
        name: 'LEPRA 2002 (NSW) ss 33(3), 136',
        jurisdiction: 'NSW',
        detail: 'Requires support person in youth strip searches and court orders to fingerprint under-14s.',
      },
    ],
    cases: [
      {
        citation: 'R v Phung and Huynh [2001] NSWSC 115',
        principle: 'Excluded youth interview because police failed to secure a capable, independent support person.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Shopfront Youth & Redfern Legal Centres',
        type: 'NGO',
        impact: 'Exposed unlawful youth strip searches and helps young people enforce s 13 rights.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Section 13 CCPA and the Youth Hotline curb coerced confessions effectively, undermined only by LEPRA strip-search breaches.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain the special rights of young people when questioned or arrested by police in NSW. (4 marks)',
      marks: 4,
      scaffold: [
        'Cite s 13 CCPA support person rule (R v Phung and Huynh).',
        'Cite mandatory Legal Aid Youth Hotline contact.',
        'Cite fingerprinting limits (s 136 LEPRA) and strip-search rules (s 33(3)).',
      ],
    },
  },
  {
    id: 'young-offenders-childrens-court',
    code: '5.3',
    groupId: 'young-offenders',
    groupTitle: '5. Young Offenders',
    syllabusTitle: 'Children’s Court — procedures and operation',
    learnTo: 'Explain the operation of the criminal justice system in relation to young offenders.',
    nesaKeywords: ['Explain'],
    summary:
      'The Children’s Court prioritises youth rehabilitation via closed hearings, name suppression, and specialist Magistrates.',
    keyConcepts: [
      {
        heading: 'Jurisdiction & Guiding Principles',
        points: [
          'Jurisdiction (1987 Act): Hears under-18 offences EXCEPT grave indictable crimes (murder, aggravated sexual assault).',
          'Rehabilitation First (s 6 CCPA): Prioritises reintegration, family/school ties, and age-proportionate responsibility.',
          'Closed Privacy (ss 10, 15A): Excludes public/media, bans publishing child identity, uses informal tone, no jury.',
        ],
      },
    ],
    tensionAnalysis:
      'Closed courts and identity suppression protect youth futures from stigma, though critics complain of low public transparency.',
    legislationAndInstruments: [
      {
        name: 'Children (Criminal Proceedings) Act 1987 (NSW) ss 6, 10, 15A',
        jurisdiction: 'NSW',
        detail: 'Mandates rehabilitation priority (s 6), closed courts (s 10), and non-publication (s 15A).',
      },
      {
        name: 'Children’s Court Act 1987 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Establishes the specialist Children’s Court and trained Magistrates.',
      },
    ],
    cases: [
      {
        citation: 'R v GDP (1991) 53 A Crim R 112',
        principle: 'Confirmed rehabilitation outweighs general deterrence when sentencing young offenders.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Youth Justice NSW & Save the Children',
        type: 'NGO',
        impact: 'Supports youth court diversion and continuous schooling during proceedings.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Closed courts (s 10), anonymity (s 15A), and s 6 principles uphold CROC well, though grave charges move to adult courts.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how the procedures and operation of the Children’s Court reflect the principles of s 6 of the Children (Criminal Proceedings) Act 1987 (NSW). (5 marks)',
      marks: 5,
      scaffold: [
        'Outline s 6 principles (rehabilitation over punishment, family/education links).',
        'Explain procedures: closed court (s 10), identity ban (s 15A), specialist Magistrates, no jury.',
        'Note exclusion of serious children’s indictable offences.',
      ],
    },
  },
  {
    id: 'young-offenders-penalties',
    code: '5.4',
    groupId: 'young-offenders',
    groupTitle: '5. Young Offenders',
    syllabusTitle: 'Penalties for young offenders',
    learnTo: 'Evaluate the effectiveness of the law regarding young offenders.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'Section 33 CCPA penalties reserve youth detention strictly as a last resort, though 2024 s 22C bail reforms eroded this focus.',
    keyConcepts: [
      {
        heading: 'Section 33 Penalties & Recent Bail Tension',
        points: [
          'Graduated Options (s 33): Dismissal, bond (≤2y), fine (≤$1,100), YJC referral, probation, community work, Control Order.',
          'Last Resort Detention (s 6 CCPA): Rehabilitation and education take priority; Control Orders cap at 2 years (3 aggregate) under CROC Art 37(b).',
          '2024 Youth Bail Tightening (s 22C): Restricts bail for 14–17s charged with repeat car theft or "post and boast" crimes.',
        ],
      },
    ],
    tensionAnalysis:
      'Rehab penalties protect futures, whereas s 22C bail limits trade CROC obligations for short-term community reassurance.',
    legislationAndInstruments: [
      {
        name: 'Children (Criminal Proceedings) Act 1987 (NSW) s 33',
        jurisdiction: 'NSW',
        detail: 'Sets out graduated youth sentencing penalties culminating in Youth Justice Control Orders.',
      },
      {
        name: 'Bail Act 2013 (NSW) s 22C (2024 Youth Bail Amendment)',
        jurisdiction: 'NSW',
        detail: 'Tightens bail for 14–17-year-olds charged with repeat serious break-and-enter or car theft.',
      },
      {
        name: 'CROC (1989) Article 37(b)',
        jurisdiction: 'International',
        detail: 'Requires child detention strictly as a last resort for the shortest appropriate time.',
      },
    ],
    cases: [
      {
        citation: 'R v SLD (2003) 58 NSWLR 589',
        principle: 'Adult deterrence/incapacitation still applies to exceptionally heinous juvenile Supreme Court crimes.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Aboriginal Legal Service & Youth Action NSW',
        type: 'NGO',
        impact: 'Opposed s 22C bail laws, noting youth custody has >70% recidivism and harms First Nations kids.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Section 33 penalties align well with rehab, yet >70% detention recidivism and punitive 2024 s 22C bail laws undermine outcomes.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of penalties and detention provisions for young offenders in NSW. (6 marks)',
      marks: 6,
      scaffold: [
        'Outline s 33 CCPA graduated penalties culminating in Control Orders.',
        'Cite CROC Art 37(b) last-resort rule vs high youth custody recidivism.',
        'Evaluate 2024 s 22C Bail Act tightening vs ALS/CROC critique.',
      ],
    },
  },
  {
    id: 'young-offenders-alternatives-to-court',
    code: '5.5',
    groupId: 'young-offenders',
    groupTitle: '5. Young Offenders',
    syllabusTitle: 'Alternatives to court',
    learnTo: 'Evaluate the effectiveness of the law regarding young offenders.',
    nesaKeywords: ['Evaluate'],
    summary:
      'The Young Offenders Act 1997 diverts minor youth crime away from court via warnings, cautions, and Youth Justice Conferences.',
    keyConcepts: [
      {
        heading: 'Three-Tier YOA 1997 Diversion Hierarchy',
        points: [
          'Warnings (Tier 1): On-the-spot police notice for minor summary offences; needs no admission and leaves no record.',
          'Cautions (Tier 2): Formal recorded notice requiring guilt admission and support adult (typically capped at 3).',
          'Youth Justice Conferences (Tier 3): Restorative meeting with victim and family crafting apology, restitution, or rehab.',
          'Statutory Exclusions (s 8): Excludes sexual offences, serious drug supply, traffic offences, and domestic violence.',
          'Effectiveness Gap: Diverts thousands cheaply, yet BOCSAR reveals police send First Nations youth to court more often.',
        ],
      },
    ],
    tensionAnalysis:
      'Discretionary diversion saves youth from criminalisation, yet unconscious police bias leaves Indigenous youth behind.',
    legislationAndInstruments: [
      {
        name: 'Young Offenders Act 1997 (NSW) (YOA)',
        jurisdiction: 'NSW',
        detail: 'Codifies three-tier youth diversion: warnings, cautions, and Youth Justice Conferences.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'BOCSAR & Just Reinvest NSW',
        type: 'Research / Reform',
        impact: 'Exposed racial disparities in police cautioning, driving calls for mandatory youth diversion.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'The YOA 1997 is NSW’s strongest rehabilitative youth statute, though discretionary bias against Indigenous youth weakens equity.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of alternatives to court under the Young Offenders Act 1997 (NSW). (6 marks)',
      marks: 6,
      scaffold: [
        'Explain warnings, cautions, and Youth Justice Conferences (and s 8 exclusions).',
        'Assess strengths (restorative closure, no record, low court cost).',
        'Critique BOCSAR disparities disadvantaging Indigenous youth.',
      ],
    },
  },

  // =========================================================================
  // 6. INTERNATIONAL CRIME
  // =========================================================================
  {
    id: 'international-crime-categories',
    code: '6.1',
    groupId: 'international-crime',
    groupTitle: '6. International Crime',
    syllabusTitle: 'Categories of international crime: crimes against the international community and transnational crimes',
    learnTo: 'Define international crime; describe the various measures used to deal with international crime.',
    nesaKeywords: ['Define', 'Describe'],
    summary:
      'International crime divides into mass atrocities against the international community and profit-driven cross-border transnational offences.',
    keyConcepts: [
      {
        heading: 'A. Crimes Against the International Community',
        points: [
          'Genocide (Art 6): Acts intended to destroy a national, ethnic, racial, or religious group in whole or part.',
          'Crimes Against Humanity (Art 7): Widespread or systematic attacks on civilians (murder, enslavement, torture, rape).',
          'War Crimes (Art 8): Grave Geneva Convention breaches during armed conflict (targeting civilians, child soldiers).',
          'Crime of Aggression (Art 8bis): Illegal cross-border armed invasion violating the UN Charter (activated 2018).',
        ],
      },
      {
        heading: 'B. Transnational Crimes',
        points: [
          'Human Trafficking & Smuggling: Coercive exploitation across borders (Palermo Protocol 2000; R v Tang).',
          'Drug Trafficking: Cross-border illicit narcotics trade (1988 UN Narcotic Drugs Convention).',
          'Transnational Cybercrime: Global ransomware and online abuse tackled via Budapest Convention (2001).',
          'Terrorism & Money Laundering: Cross-border extremist networks and illicit financial flows.',
        ],
      },
    ],
    tensionAnalysis:
      'Prosecuting universal atrocity crimes clashes directly with state sovereignty when sitting leaders claim immunity.',
    legislationAndInstruments: [
      {
        name: 'Rome Statute of the International Criminal Court (1998) Arts 5–8bis',
        jurisdiction: 'International',
        detail: 'Defines genocide, crimes against humanity, war crimes, and the crime of aggression.',
      },
      {
        name: 'UN Convention against Transnational Organized Crime (UNTOC, 2000)',
        jurisdiction: 'International',
        detail: 'Sets global frameworks and Palermo Protocol definitions for cross-border organised crime.',
      },
    ],
    cases: [
      {
        citation: 'Prosecutor v Thomas Lubanga Dyilo (ICC, 2012)',
        principle: 'First ICC conviction—war crimes for conscripting child soldiers under 15 in the DRC.',
      },
      {
        citation: 'R v Tang (2008) 237 CLR 1',
        principle: 'First High Court slavery conviction under Div 270 Criminal Code for cross-border exploitation.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Human Rights Watch & ICRC',
        type: 'NGO',
        impact: 'Documents war crimes and monitors Geneva Convention compliance in active conflicts.',
      },
    ],
    nesaFraming: {
      directive: 'Define',
      judgement:
        'Separate crimes against the international community (universal moral outrage, Rome Statute) from cross-border transnational crimes (UNTOC).',
    },
    examPractice: {
      directive: 'Define',
      question: 'Distinguish between crimes against the international community and transnational crimes, giving examples of each. (4 marks)',
      marks: 4,
      scaffold: [
        'Define crimes against international community (Rome Statute Arts 6–8bis: genocide, war crimes, humanity).',
        'Define transnational crimes (cross-border trafficking, cybercrime, drug smuggling under UNTOC).',
        'Cite cases (Lubanga; R v Tang).',
      ],
    },
  },
  {
    id: 'international-crime-measures-limitations',
    code: '6.2',
    groupId: 'international-crime',
    groupTitle: '6. International Crime',
    syllabusTitle: 'Dealing with international crime: domestic and international measures (including limitations)',
    learnTo: 'Describe the various measures used to deal with international crime; evaluate the effectiveness of the domestic and international legal systems in dealing with international crime.',
    nesaKeywords: ['Describe', 'Evaluate'],
    summary:
      'Domestic policing, extradition, and statutes curb transnational crime fairly well, while the ICC is hampered by sovereignty.',
    keyConcepts: [
      {
        heading: 'Domestic Measures (Australia)',
        points: [
          'Statutory Incorporation: Criminal Code Div 268 (Rome Statute complementarity), Divs 270–271 (trafficking), Part 10.7 (cyber).',
          'Federal Agencies: AFP liaison network, Border Force (ABF), ASIO, and AUSTRAC target syndicates globally.',
          'Extradition & Mutual Assistance: Surrenders fugitives (1988 Act) subject to double criminality and death-penalty bans.',
        ],
      },
      {
        heading: 'International Measures',
        points: [
          'International Criminal Court: Complementarity court at The Hague; US, Russia, China, and India remain non-parties.',
          'Ad Hoc Tribunals (ICTY & ICTR): Convicted Bosnian and Rwandan genocide leaders (Karadžić, Akayesu).',
          'INTERPOL & Regional Hubs: Coordinates 196 police forces and Pacific Transnational Crime Network (PTCN).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Evaluation of Domestic & International Measures',
      columns: ['Criterion', 'Strengths', 'Limitations'],
      rows: [
        ['State Sovereignty', 'Complementarity respects domestic courts; UNTOC aligns laws.', 'US, China, Russia reject ICC; non-extradition havens persist.'],
        ['Enforceability', 'ICTY/ICTR/ICC ended total impunity for warlords (Lubanga).', 'ICC lacks police—warrants for Putin and Al-Bashir unexecuted.'],
        ['Speed & Resources', 'AFP, AUSTRAC, and INTERPOL disrupt syndicates rapidly.', 'ICC trials cost billions over years; dark web aids evasion.'],
        ['Non-Legal Action', 'Bellingcat and HRW gather open-source war crime proof.', 'Zero coercive arrest, extradition, or sanction power.'],
      ],
    },
    tensionAnalysis:
      'Extradition and global cyber powers aid justice, yet clash with sovereignty and fair-trial protections against foreign death penalties.',
    legislationAndInstruments: [
      {
        name: 'International Criminal Court Act 2002 & Criminal Code Div 268 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Enables domestic Australian trials for Rome Statute atrocities and ICC cooperation.',
      },
      {
        name: 'Extradition Act 1988 & Mutual Assistance Act 1987 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Governs cross-border suspect surrender (barring death penalty s 22(3)(c)) and evidence sharing.',
      },
      {
        name: 'Budapest Convention on Cybercrime (2001)',
        jurisdiction: 'International',
        detail: 'Coordinates cross-border cybercrime investigations (acceded by Australia in 2012).',
      },
    ],
    cases: [
      {
        citation: 'Prosecutor v Radovan Karadžić (ICTY, 2016 / 2019)',
        principle: 'Convicted Bosnian Serb leader of Srebrenica genocide, proving ad hoc tribunal accountability.',
      },
      {
        citation: 'Prosecutor v Jean-Paul Akayesu (ICTR, 1998)',
        principle: 'Landmark ICTR verdict classifying systemic sexual violence as an act of genocide.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Bellingcat, HRW & Investigative Media',
        type: 'Media',
        impact: 'Uses open-source satellite/digital evidence to document war crimes for ICC prosecutors.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Domestic AFP/INTERPOL cooperation works well against transnational crime, while state sovereignty and zero policing hobble the ICC.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of domestic and international legal measures in dealing with international crime. (10 marks)',
      marks: 10,
      scaffold: [
        'Distinguish crimes against the international community vs transnational crime.',
        'Evaluate domestic tools (Criminal Code Divs 268/270, Extradition Act 1988, AFP/AUSTRAC).',
        'Evaluate international measures (ICC complementarity & Lubanga vs no police, high cost, superpower absence).',
        'Conclude contrasting higher transnational effectiveness against weaker atrocity enforcement.',
      ],
    },
  },
];
