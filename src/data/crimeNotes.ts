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
      'A crime is any act or omission committed against the community at large that is punishable by the state (the Crown). Unlike civil disputes between private parties, criminal conduct breaches public order and collective moral standards.',
    keyConcepts: [
      {
        heading: 'Public Nature & Dynamic Scope',
        points: [
          'Prosecuted by the state (cited as R v [Accused] or DPP v [Accused]) because society as a whole is considered harmed.',
          'Dynamic reflection of moral and ethical standards: acts criminalised or decriminalised shift over time (e.g. decriminalisation of homosexuality in NSW in 1984; criminalisation of coercive control via the Crimes Legislation Amendment (Coercive Control) Act 2022 (NSW)).',
          'Codified primarily in NSW statute law, supplemented by federal criminal law for national or cross-border matters.',
        ],
      },
    ],
    tensionAnalysis:
      'Criminalising conduct restricts individual freedom of action in order to safeguard community safety, property, and social cohesion.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Primary NSW statute codifying serious indictable criminal offences and maximum penalties.',
      },
      {
        name: 'Criminal Code Act 1995 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Codifies federal criminal offences including terrorism, importation of illicit drugs, cybercrime, and slavery.',
      },
    ],
    cases: [
      {
        citation: 'Proprietary Articles Trade Association v Attorney-General (Canada) [1931] AC 310',
        principle: 'Confirmed that the hallmark of a crime is an act prohibited with penal consequences by the state.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Law Reform Commission (NSWLRC) & Australian Law Reform Commission (ALRC)',
        type: 'Research / Reform',
        impact: 'Reviews whether emerging harms (such as coercive control or image-based abuse) warrant criminalisation.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Anchor your definition in public prosecution by the state against the community at large, illustrating how criminal law evolves alongside changing moral standards.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Describe the nature of crime and explain why criminal conduct is prosecuted by the state. (4 marks)',
      marks: 4,
      scaffold: [
        'Define crime as an act or omission against the community punishable by the state.',
        'Contrast public criminal prosecution (R v Accused) with private civil litigation.',
        'Give one contemporary example showing criminal law reflects changing moral/ethical standards (e.g. Coercive Control Act 2022 (NSW)).',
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
      'For most criminal offences, the prosecution must prove beyond reasonable doubt that both the physical guilty act (actus reus) and the culpable mental state (mens rea) coincided at the time of the offence.',
    keyConcepts: [
      {
        heading: 'Actus Reus (Guilty Act)',
        points: [
          'The voluntary, conscious physical commission of an unlawful act, or a culpable omission where a legal duty of care exists (e.g. failing to care for a dependent child or incapacitated person).',
          'Involuntary physical movements (reflexes, spasms, sleepwalking) do not constitute actus reus.',
          'Must coincide temporally with mens rea (coincidence of act and intent).',
        ],
      },
      {
        heading: 'Mens Rea (Guilty Mind) — Three Tiers',
        points: [
          '1. Intention: Clear, malicious, or wilful desire to bring about the prohibited consequence (highest threshold, e.g. murder under s 18 Crimes Act 1900 (NSW)).',
          '2. Recklessness: Foreseeing that a harmful outcome is possible or probable and proceeding regardless (e.g. reckless grievous bodily harm under s 35 Crimes Act 1900 (NSW)).',
          '3. Criminal Negligence: Failing to exercise the standard of care a reasonable person would exercise, showing a gross departure from ordinary care (e.g. manslaughter by criminal negligence).',
        ],
      },
    ],
    tensionAnalysis:
      'Requiring mens rea protects individuals from severe criminal liability for genuine accidents, while recklessness and criminal negligence protect the community from dangerous indifference.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW) ss 18, 35',
        jurisdiction: 'NSW',
        detail: 'Section 18 defines murder (intent to kill, intent to inflict GBH, or reckless indifference to human life); s 35 covers reckless GBH/wounding.',
      },
    ],
    cases: [
      {
        citation: 'Fagan v Metropolitan Police Commissioner [1969] 1 QB 439',
        principle: 'Established that actus reus and mens rea must coincide, and a continuing act (leaving a car wheel on a police officer’s foot) satisfies coincidence once intent forms.',
      },
      {
        citation: 'R v Taktak (1988) 14 NSWLR 226',
        principle: 'Confirmed criminal liability for an omission requires an established legal duty of care (such as voluntarily assuming care of a helpless person).',
      },
      {
        citation: 'R v Lavender (2005) 222 CLR 67',
        principle: 'Clarified manslaughter by criminal negligence involves an objective test of gross departure from the standard of a reasonable person.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Judicial Commission of NSW',
        type: 'Research / Reform',
        impact: 'Publishes the Criminal Trial Courts Bench Book guiding juries on intention, recklessness, and negligence directions.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Clearly distinguish the physical element (actus reus) from all three tiers of mens rea (intention, recklessness, criminal negligence), supported by Fagan and Crimes Act s 18.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Distinguish between actus reus and mens rea, and outline the three levels of mens rea with examples. (5 marks)',
      marks: 5,
      scaffold: [
        'Define actus reus (voluntary act or culpable omission) and coincidence (Fagan).',
        'Define mens rea as the culpable state of mind.',
        'Outline intention (murder s 18), recklessness (reckless GBH s 35), and criminal negligence (R v Lavender).',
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
      'Strict liability offences require the prosecution to prove only the physical act (actus reus); no mens rea (fault or intention) is required, promoting administrative efficiency for minor regulatory breaches.',
    keyConcepts: [
      {
        heading: 'Scope & Legal Safeguard',
        points: [
          'Commonly applied to high-volume regulatory offences: speeding, drink driving, selling alcohol/tobacco to minors, public transport fare evasion, and minor environmental breaches.',
          'Resource Efficiency: Frees police and courts from proving subjective mental state in thousands of routine traffic and regulatory matters.',
          'Honest and Reasonable Mistake of Fact: Remains an available defence to strict liability offences (unlike rarer "absolute liability" offences where no mistake defence applies).',
        ],
      },
    ],
    tensionAnalysis:
      'Removing the mens rea requirement accelerates enforcement and promotes community compliance, but diminishes the individual safeguard that moral blameworthiness should precede punishment.',
    legislationAndInstruments: [
      {
        name: 'Road Transport Act 2013 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Establishes strict liability traffic offences including speeding and prescribed concentration of alcohol (PCA).',
      },
      {
        name: 'Liquor Act 2007 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Imposes strict liability for supplying alcohol to minors on licensed premises.',
      },
    ],
    cases: [
      {
        citation: 'He Kaw Teh v The Queen (1985) 157 CLR 523',
        principle: 'High Court established a strong presumption that mens rea applies to serious statutory offences unless Parliament clearly displaces it; confirmed honest and reasonable mistake of fact applies to strict liability.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Law Society & Civil Liberties Advocates',
        type: 'NGO',
        impact: 'Monitors expansion of strict liability penalty notices to prevent unjust outcomes for vulnerable individuals.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Strict liability is justified for minor regulatory offences on resource-efficiency grounds, provided Parliament preserves it strictly for low-penalty matters (He Kaw Teh).',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Explain why strict liability offences exist and assess one tension they create in the criminal justice system. (4 marks)',
      marks: 4,
      scaffold: [
        'Define strict liability (actus reus only; no mens rea) with examples (Road Transport Act 2013).',
        'Cite He Kaw Teh (1985) and the defence of honest and reasonable mistake of fact.',
        'Assess tension: administrative/resource efficiency and public safety vs erosion of fault-based individual fairness.',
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
      'Causation requires the prosecution to establish an unbroken factual and legal link between the accused’s actus reus and the prohibited harm (especially in homicide and assault offences).',
    keyConcepts: [
      {
        heading: 'Factual & Legal Tests',
        points: [
          'Factual Causation ("But-For" Test): Would the death or injury have occurred but for the accused’s conduct?',
          'Legal Causation (Substantial and Operating Cause): Was the accused’s act an operating and substantial cause of the result, uninterrupted by a novus actus interveniens (new intervening act)?',
          'Eggshell Skull Rule: The accused takes the victim as they find them—pre-existing physical frailty or personal/religious beliefs do not break causation.',
        ],
      },
    ],
    tensionAnalysis:
      'Strict causation standards ensure individuals are held liable only for harm they genuinely caused, protecting defendants from remote or coincidental outcomes.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW) s 18',
        jurisdiction: 'NSW',
        detail: 'Requires the act or omission of the accused to have caused the death charged in murder or manslaughter.',
      },
    ],
    cases: [
      {
        citation: 'Royall v The Queen (1991) 172 CLR 378',
        principle: 'High Court held a victim’s reasonable attempt to escape life-threatening violence (jumping from a window) does not break the chain of causation.',
      },
      {
        citation: 'R v Blaue [1975] 1 WLR 1411',
        principle: 'Victim’s religious refusal of a blood transfusion after a stab wound did not break causation; the stab wound remained an operating and substantial cause of death.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Forensic Pathology & Medical Coronial Reporting',
        type: 'Research / Reform',
        impact: 'Provides scientific causal evidence determining exact mechanisms of injury and death in contested homicide trials.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Use Royall (1991) and Blaue (1975) to demonstrate how Australian courts apply common-sense "operating and substantial cause" reasoning rather than rigid technicalities.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Explain the role of causation in proving criminal liability, referring to one case. (3 marks)',
      marks: 3,
      scaffold: [
        'Define causation as proving an unbroken link between actus reus and harm.',
        'State the "operating and substantial cause" test and novus actus interveniens.',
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
      'NSW and Commonwealth criminal law classify offences into seven core categories based on the nature of the harm and protected legal interest.',
    keyConcepts: [
      {
        heading: '1. Offences Against the Person',
        points: [
          'Homicide: Murder (s 18 Crimes Act 1900 (NSW)), manslaughter (voluntary/involuntary), infanticide (s 22A), dangerous driving occasioning death (s 52A).',
          'Assault: Common assault (s 61), assault occasioning actual bodily harm (s 59), wounding or grievous bodily harm (ss 33, 35), domestic violence & coercive control (Crimes (Domestic and Personal Violence) Act 2007 (NSW); Coercive Control Act 2022 (NSW)).',
          'Sexual Offences: Sexual assault (s 61I), aggravated sexual assault (s 61J). Reformed by Crimes Legislation Amendment (Sexual Consent Reforms) Act 2021 (NSW) establishing affirmative consent (ss 61HF–61HK) following R v Lazarus [2017] NSWCCA 279.',
        ],
      },
      {
        heading: '2. Offences Against the Sovereign',
        points: [
          'Treason (s 80.1 Criminal Code Act 1995 (Cth)), sedition/urging violence (s 80.2), and terrorism offences (Part 5.3 Criminal Code — R v Thomas (2006); Lodhi v R [2007] NSWCCA 360).',
        ],
      },
      {
        heading: '3. Economic Offences (Property, White Collar, Computer)',
        points: [
          'Crimes Against Property: Larceny (s 117 Crimes Act 1900 (NSW) — Ilich v R (1987)), robbery (s 94), break and enter (ss 109–113), fraud (s 192E).',
          'White-Collar Crime: Embezzlement, insider trading (Corporations Act 2001 (Cth) s 1043A — R v Curtis (No 3) [2016]), tax evasion.',
          'Computer Offences: Unauthorised access, modification, or impairment of data/systems (Part 6 Crimes Act 1900 (NSW) ss 308C–308I; Part 10.7 Criminal Code Act 1995 (Cth)).',
        ],
      },
      {
        heading: '4. Drug, Driving, Public Order & Preliminary Crimes',
        points: [
          'Drug Offences: Possession, cultivation, supply, and trafficking under the Drug Misuse and Trafficking Act 1985 (NSW) (deemed supply under s 29) and Criminal Code Act 1995 (Cth) Part 9.1.',
          'Driving Offences: Speeding, PCA drink/drug driving, negligent driving under the Road Transport Act 2013 (NSW) and Crimes Act s 52A.',
          'Public Order Offences: Offensive conduct/language (ss 4–4A Summary Offences Act 1988 (NSW)), affray (s 93C), riot (s 93B), major road/bridge protest obstruction (s 144G Roads Act 1993 (NSW)).',
          'Preliminary Crimes: Attempts (s 344A Crimes Act 1900 (NSW) — steps more than merely preparatory; same maximum penalty as completed offence) and Conspiracy (agreement by 2+ persons to commit an unlawful act).',
        ],
      },
    ],
    tensionAnalysis:
      'Expanding categories like terrorism, coercive control, and protest obstruction reflects changing community safety priorities, yet civil liberties groups warn against over-criminalisation infringing free speech and privacy.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW) & Summary Offences Act 1988 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Codifies offences against the person, property, computer, public order, and preliminary attempt offences.',
      },
      {
        name: 'Drug Misuse and Trafficking Act 1985 (NSW) & Road Transport Act 2013 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Governs state drug supply/possession and road traffic offences.',
      },
      {
        name: 'Crimes Legislation Amendment (Sexual Consent Reforms) Act 2021 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Mandates affirmative, communicative sexual consent (ss 61HF–61HK Crimes Act).',
      },
    ],
    cases: [
      {
        citation: 'R v Lazarus [2017] NSWCCA 279',
        principle: 'Catalysed NSW affirmative consent law reform after acquittal highlighted gaps in subjective "reasonable grounds" belief in consent.',
      },
      {
        citation: 'R v Wilson (1992) 174 CLR 313',
        principle: 'Defined manslaughter by unlawful and dangerous act (act must carry an appreciable risk of serious injury).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Saxon Mullins Advocacy & ABC Four Corners ("I Am That Girl", 2018)',
        type: 'Media',
        impact: 'Media investigation and survivor advocacy prompted the NSWLRC review leading to 2021 affirmative consent legislation.',
      },
    ],
    nesaFraming: {
      directive: 'Recognise',
      judgement:
        'Be ready to classify any scenario accurately into its statutory category and cite the matching NSW/Cth statute and recent law reform.',
    },
    examPractice: {
      directive: 'Recognise',
      question: 'Outline three categories of crime and explain how recent law reform has updated one of them. (5 marks)',
      marks: 5,
      scaffold: [
        'Define and give statutory examples for three categories (e.g. offences against the person, economic/computer offences, preliminary crimes).',
        'Detail a recent reform (e.g. Sexual Consent Reforms Act 2021 (NSW) following R v Lazarus, or Coercive Control Act 2022 (NSW)).',
        'Explain how the reform reflects changing community moral and ethical standards.',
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
      'Criminal offences are divided procedurally into minor summary offences (heard quickly by a magistrate alone) and serious indictable offences (heard in higher courts before a judge and jury).',
    keyConcepts: [
      {
        heading: 'Procedural Distinction & Hybrid Offences',
        points: [
          'Summary Offences: Less severe crimes (e.g. offensive conduct, minor shoplifting, PCA drink driving) determined summarily in the Local Court without a jury.',
          'Indictable Offences: Serious crimes (e.g. murder, sexual assault, armed robbery, commercial drug supply) tried on indictment in the District or Supreme Court.',
          'Indictable Offences Triable Summarily: Under Tables 1 & 2 of the Criminal Procedure Act 1986 (NSW), many mid-range indictable offences (e.g. assault occasioning ABH, mid-value larceny) are heard in the Local Court unless the prosecution or accused elects otherwise.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Summary vs Indictable Offences (NSW)',
      columns: ['Feature', 'Summary Offences', 'Indictable Offences'],
      rows: [
        ['Severity', 'Less serious regulatory or minor offences.', 'Serious crimes against person, state, or property.'],
        ['Court & Fact-Finder', 'Local Court before a Magistrate alone (no jury).', 'District or Supreme Court before Judge and Jury.'],
        ['Key Legislation', 'Summary Offences Act 1988 (NSW); Criminal Procedure Act 1986 (NSW) Tables 1 & 2.', 'Crimes Act 1900 (NSW); Criminal Procedure Act 1986 (NSW).'],
        ['Penalty Cap', 'Max 2 years imprisonment per offence (5 years cumulative in Local Court).', 'Up to life imprisonment; full statutory range.'],
      ],
    },
    tensionAnalysis:
      'Hearing hybrid indictable offences summarily in the Local Court speeds up justice and reduces backlog for society, but removes the accused’s traditional right to trial by a jury of peers.',
    legislationAndInstruments: [
      {
        name: 'Criminal Procedure Act 1986 (NSW) Tables 1 & 2',
        jurisdiction: 'NSW',
        detail: 'Lists indictable offences triable summarily in the Local Court to improve court efficiency.',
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
        actor: 'NSW Bureau of Crime Statistics and Research (BOCSAR)',
        type: 'Research / Reform',
        impact: 'Demonstrates over 95% of criminal matters in NSW are finalised in the Local Court, highlighting reliance on summary jurisdiction.',
      },
    ],
    nesaFraming: {
      directive: 'Define',
      judgement:
        'Define both categories clearly and note how Tables 1 & 2 of the Criminal Procedure Act 1986 (NSW) balance resource efficiency against jury trial rights.',
    },
    examPractice: {
      directive: 'Define',
      question: 'Define summary and indictable offences and explain why many indictable offences are tried summarily. (4 marks)',
      marks: 4,
      scaffold: [
        'Define summary offences (Local Court, Magistrate, lower penalty cap).',
        'Define indictable offences (District/Supreme Court, Judge and Jury, severe penalties).',
        'Explain Tables 1 & 2 of the Criminal Procedure Act 1986 (NSW) and the trade-off between cost/speed and jury rights.',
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
      'Criminal responsibility extends beyond the primary perpetrator to accomplices who aid before or during the offence, as well as accessories who assist offenders afterwards.',
    keyConcepts: [
      {
        heading: 'Four Statutory Categories (Crimes Act 1900 (NSW) Part 9)',
        points: [
          'Principal in the First Degree: The person who physically performs the actus reus of the offence.',
          'Principal in the Second Degree: Present at the scene and aids, abets, counsels, or procures the offence (e.g. lookout or getaway driver — s 345; liable to the same maximum penalty as principal in the first degree).',
          'Accessory Before the Fact: Assists in planning, financing, or encouraging the crime beforehand, though absent during execution (s 346; same maximum penalty).',
          'Accessory After the Fact: Assists the offender after the crime has occurred (knowing a serious indictable offence was committed) to help them evade capture or justice (ss 347–350; generally lower penalty, up to 5 years, or 25 years for murder).',
          'Joint Criminal Enterprise (JCE) & Extended JCE: Group participants acting in concert share liability for agreed crimes and foreseeable incidental offences (Miller v The Queen (2016)).',
        ],
      },
    ],
    tensionAnalysis:
      'Extending equal maximum liability to accomplices and JCE participants deters group crime and protects victims, though critics argue Extended JCE can punish secondary offenders disproportionately to their actual intent.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW) ss 345–351',
        jurisdiction: 'NSW',
        detail: 'Codifies liability and penalties for principals in the second degree and accessories before and after the fact.',
      },
    ],
    cases: [
      {
        citation: 'R v Phan (2001) 53 NSWLR 480',
        principle: 'Clarified that mere presence at a crime scene does not make someone a principal in the second degree without proof of intentional encouragement or assistance.',
      },
      {
        citation: 'Miller v The Queen (2016) 259 CLR 380',
        principle: 'High Court declined to abolish Extended Joint Criminal Enterprise in Australia, affirming liability where a co-accused foresees the possibility of an incidental crime.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Law Reform Commission & Academic Commentary',
        type: 'Research / Reform',
        impact: 'Debates whether Extended JCE lowers the effective mens rea threshold for murder below intention.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Distinguish clearly between participants before/during the crime (equal maximum culpability) and accessories after the fact (lower maximum penalty).',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Distinguish between the four parties to a crime and explain how liability differs for an accessory after the fact. (4 marks)',
      marks: 4,
      scaffold: [
        'Identify and define principal in the first degree, principal in the second degree (s 345), and accessory before the fact (s 346).',
        'Define accessory after the fact (ss 347–350) with an example (e.g. hiding a weapon or driving someone away afterwards).',
        'Contrast maximum penalties (equal for first three; lower for accessory after the fact).',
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
      'Criminal offending stems from complex interactions between psychological, social, economic, political, and self-interested drivers rather than any single isolated cause.',
    keyConcepts: [
      {
        heading: 'Key Criminogenic Factors',
        points: [
          'Psychological Factors: Mental illness, personality disorders, or substance-induced impairment undermining judgment and impulse control (addressed via Mental Health and Cognitive Impairment Forensic Provisions Act 2020 (NSW)).',
          'Social Factors: Family violence, neglect, peer pressure, unstable housing, and intergenerational trauma (recognised as mitigating in Bugmy v The Queen (2013)).',
          'Economic Factors: Poverty, long-term unemployment, and financial desperation driving acquisitive offences such as larceny and fraud.',
          'Genetic / Biological Theories: Historical deterministic claims (e.g. Lombroso’s physical traits, XYY chromosome studies) are scientifically discredited; genetics at most interacts lightly with environment.',
          'Political Factors: Civil disobedience, ideological protests, or politically motivated violence (e.g. public order offences during climate blockades; terrorism offences).',
          'Self-Interest & Greed: Drives white-collar offences (insider trading, corporate fraud — R v Rivkin (2004)) and organised drug supply by affluent offenders.',
        ],
      },
    ],
    tensionAnalysis:
      'Recognising structural socio-economic and psychological causes supports rehabilitative diversion, whereas community demands for personal accountability resist excusing harmful conduct.',
    legislationAndInstruments: [
      {
        name: 'Mental Health and Cognitive Impairment Forensic Provisions Act 2020 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Enables Local Court diversion (ss 12–14) into treatment plans for defendants with mental health or cognitive impairments.',
      },
    ],
    cases: [
      {
        citation: 'Bugmy v The Queen (2013) 249 CLR 571',
        principle: 'High Court held that profound childhood social deprivation remains a relevant mitigating factor in sentencing even for repeat offenders.',
      },
      {
        citation: 'R v Rivkin (2004) 59 NSWLR 284',
        principle: 'Illustrates self-interest and greed as primary drivers in white-collar insider trading.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'BOCSAR & Australian Institute of Criminology (AIC)',
        type: 'Research / Reform',
        impact: 'Empirically links socio-economic disadvantage, youth disengagement, and substance abuse to repeat offending.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'Connect criminogenic factors directly to both sentencing mitigation (Bugmy) and evidence-based social crime prevention.',
    },
    examPractice: {
      directive: 'Examine',
      question: 'Examine how social, economic, and psychological factors influence criminal behaviour and the legal system’s response. (6 marks)',
      marks: 6,
      scaffold: [
        'Examine social factors (family trauma, peer influence — Bugmy v R (2013)).',
        'Examine economic factors (poverty, unemployment driving property crime vs greed in white-collar crime like Rivkin).',
        'Examine psychological factors and statutory diversion (Mental Health and Cognitive Impairment Forensic Provisions Act 2020 (NSW)).',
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
      'Crime prevention seeks to stop offending before it occurs via short-term physical opportunity reduction (situational) and long-term root-cause social intervention (social).',
    keyConcepts: [
      {
        heading: 'Situational Crime Prevention',
        points: [
          'Focuses on "planning and architectural design" and "focused (situational) approaches" to increase perceived risk and reduce reward.',
          'Examples: CCTV surveillance, street lighting, security screening, electronic immobilisers, alcohol lockout laws (Liquor Amendment Act 2014 (NSW) — repealed 2020–21), blue-light/security patrols.',
          'Limitations: Often causes crime displacement (offenders move to unmonitored areas) and raises public privacy concerns.',
        ],
      },
      {
        heading: 'Social Crime Prevention',
        points: [
          'Addresses underlying socio-economic drivers: poor parenting, school disengagement, unemployment, and substance addiction.',
          'Examples: Youth mentoring (PCYC), early childhood support, drug rehabilitation, and community-led justice reinvestment.',
          'Flagship Example: Maranguka Justice Reinvestment Project (Bourke, NSW) redirected justice spending into local Indigenous-led family/youth support, reducing youth charges, bail breaches, and domestic violence.',
        ],
      },
    ],
    tensionAnalysis:
      'Situational CCTV and surveillance deliver rapid reassurance to the community at the cost of individual privacy, while social prevention preserves liberty and yields deeper recidivism cuts over longer political cycles.',
    legislationAndInstruments: [
      {
        name: 'Liquor Amendment Act 2014 (NSW) (Repealed 2020–21)',
        jurisdiction: 'NSW',
        detail: 'Historical situational prevention restricting late-night entry in Sydney CBD to curb alcohol-fuelled violence.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'Just Reinvest NSW & Bourke Tribal Council (Maranguka Project)',
        type: 'NGO',
        impact: 'Demonstrated through KPMG impact audits that community-led social prevention cuts youth offending and saves millions in incarceration costs.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Situational strategies achieve immediate hotspot reduction but risk displacement, whereas social crime prevention (e.g. Maranguka) is far more effective at sustainably reducing offending.',
    },
    examPractice: {
      directive: 'Investigate',
      question: 'Compare situational and social crime prevention techniques and evaluate their effectiveness in reducing crime. (6 marks)',
      marks: 6,
      scaffold: [
        'Define and exemplify situational prevention (CCTV, target hardening, lockouts) and assess displacement/privacy limits.',
        'Define and exemplify social prevention (education, drug rehab, Maranguka Justice Reinvestment).',
        'Deliver explicit comparative evaluation favouring combined long-term social investment.',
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
      'NSW Police hold broad statutory powers under the Law Enforcement (Powers and Responsibilities) Act 2002 (NSW) (LEPRA) to investigate crime, balanced against statutory safeguards and independent oversight.',
    keyConcepts: [
      {
        heading: 'Core Statutory Powers & Safeguards',
        points: [
          'Codified in LEPRA 2002 (NSW): stop, search, and detain (ss 21, 36); arrest without warrant (s 99); move-on directions (s 197); enter premises under warrant/emergency; investigative detention (Part 9); use reasonable force (ss 230–231).',
          'Part 15 Safeguards (s 202): Police must provide evidence they are a police officer (if not in uniform), their name and place of duty, and the reason for exercising the power.',
          'Discretion & Oversight: Police exercise wide frontline discretion. Misconduct is investigated by the Law Enforcement Conduct Commission (LECC) (Law Enforcement Conduct Commission Act 2016 (NSW)).',
          'Controversies: LECC inquiries (2019–2023) uncovered widespread unlawful strip searches (s 31 LEPRA) at music festivals and disproportionately targeting youth and First Nations people.',
        ],
      },
    ],
    tensionAnalysis:
      'Broad police powers enable rapid crime disruption and community safety, yet unchecked discretion risks arbitrary interference with privacy, bodily integrity, and equality before the law.',
    legislationAndInstruments: [
      {
        name: 'Law Enforcement (Powers and Responsibilities) Act 2002 (NSW) (LEPRA)',
        jurisdiction: 'NSW',
        detail: 'Consolidates police investigative powers alongside Part 15 accountability safeguards.',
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
        principle: 'Confirmed drug sniffer dogs sniffing around a person in public do not constitute an unlawful search, establishing boundaries of police detection.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Redfern Legal Centre ("Safe and Sound" Strip Search Campaign) & Media',
        type: 'NGO',
        impact: 'Partnered with media investigations to expose unlawful youth strip searches, prompting LECC systemic inquiries and NSW Police policy reforms.',
      },
    ],
    nesaFraming: {
      directive: 'Discuss',
      judgement:
        'LEPRA successfully codifies clear boundaries on paper, yet effectiveness in practice depends on strict judicial exclusion of unlawful evidence (s 138 Evidence Act) and robust LECC enforcement.',
    },
    examPractice: {
      directive: 'Discuss',
      question: 'Discuss how NSW law attempts to balance police powers with individual rights during criminal investigations. (6 marks)',
      marks: 6,
      scaffold: [
        'Outline key LEPRA powers (stop/search s 21, arrest s 99, detention Part 9).',
        'Outline statutory safeguards (LEPRA s 202, s 138 Evidence Act exclusion, LECC oversight).',
        'Evaluate practical tensions (e.g. unlawful strip search findings by LECC).',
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
      'Criminal investigations usually begin with public reporting rather than direct police detection, though systemic under-reporting persists for sensitive interpersonal crimes.',
    keyConcepts: [
      {
        heading: 'Reporting Channels & Under-Reporting Barriers',
        points: [
          'Primary channels: Emergency 000, local police stations, and Crime Stoppers (independent non-profit community program facilitating anonymous tip-offs).',
          'Under-Reporting: Sexual assault, domestic violence, and cyber-fraud remain heavily under-reported (ABS/BOCSAR data) due to fear of retaliation, distrust of police, shame, or fear of cross-examination.',
          'Institutional Reforms: Domestic Violence Evidence-in-Chief (DVEC) recorded video statements and specialist Sexual Offences teams aim to reduce trauma and boost reporting confidence.',
        ],
      },
    ],
    tensionAnalysis:
      'Respecting victim privacy and reluctance to report can leave dangerous repeat offenders undetected in the community, whereas mandatory reporting policies risk overriding adult victim autonomy.',
    legislationAndInstruments: [
      {
        name: 'Criminal Procedure Act 1986 (NSW) Chapter 6 Part 4B',
        jurisdiction: 'NSW',
        detail: 'Authorises Domestic Violence Evidence-in-Chief (DVEC) recorded police body-worn video statements.',
      },
      {
        name: 'Crimes Act 1900 (NSW) s 316A',
        jurisdiction: 'NSW',
        detail: 'Makes concealing a serious child abuse offence without reasonable excuse a crime.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'Crime Stoppers NSW & Domestic Violence NSW',
        type: 'NGO',
        impact: 'Anonymous hotlines generate thousands of arrests annually, while advocacy groups push trauma-informed reporting options (SARO — Sexual Assault Reporting Option).',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'Non-legal anonymous reporting (Crime Stoppers) and trauma-informed police reforms (DVEC, SARO) have improved reporting accessibility, though sexual assault reporting rates remain low.',
    },
    examPractice: {
      directive: 'Examine',
      question: 'Examine the factors that affect the reporting of crime and how legal and non-legal measures encourage reporting. (4 marks)',
      marks: 4,
      scaffold: [
        'Explain reliance on citizen reporting (000, Crime Stoppers).',
        'Identify barriers to reporting (fear, trauma, distrust in DV/sexual assault).',
        'Discuss reforms (DVEC recorded statements, SARO) and Crime Stoppers impact.',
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
      'Once a crime is reported, police gather physical, testimonial, and technological evidence under strict admissibility, warrant, and search-and-seizure rules designed to prevent abuse of power.',
    keyConcepts: [
      {
        heading: 'Gathering Evidence & Admissibility',
        points: [
          'Includes crime scene preservation, physical exhibits, witness statements, and unbroken chain of custody.',
          'Improperly or illegally obtained evidence is inadmissible under s 138 Evidence Act 1995 (NSW) unless the desirability of admitting it outweighs the undesirability of police misconduct.',
        ],
      },
      {
        heading: 'Use of Technology',
        points: [
          'DNA & Forensics (Crimes (Forensic Procedures) Act 2000 (NSW)): Vital for solving cold cases and exonerating the innocent, though contamination errors (e.g. R v Farah Jama (2009)) highlight fallibility.',
          'Surveillance & Digital Powers: CCTV, phone taps (Telecommunications (Interception and Access) Act 1979 (Cth)), Surveillance Devices Act 2007 (NSW), and Commonwealth Identify and Disrupt Act 2021 (Cth) dark-web warrants.',
        ],
      },
      {
        heading: 'Search, Seizure & Use of Warrants',
        points: [
          'Warrantless Search (s 21 LEPRA): Permitted if police hold "reasonable suspicion" of stolen goods, drugs, or weapons. Strip searches (ss 31–34) require "serious and urgent" necessity.',
          'Warrants (Part 5 LEPRA): Judicial authorisation from a Magistrate/authorised officer to enter and search premises, preventing arbitrary state intrusion. Covert search warrants (2009 reforms) permit delayed notice in serious/organised crime.',
        ],
      },
    ],
    tensionAnalysis:
      'Surveillance technology and warrantless searches vastly boost police detection capability, yet threaten citizens’ privacy and presumption against arbitrary state intrusion.',
    legislationAndInstruments: [
      {
        name: 'Evidence Act 1995 (NSW) s 138',
        jurisdiction: 'NSW',
        detail: 'Discretionary exclusion of illegally or improperly obtained evidence.',
      },
      {
        name: 'Crimes (Forensic Procedures) Act 2000 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Regulates collection, storage, and destruction of DNA samples and fingerprints.',
      },
      {
        name: 'LEPRA 2002 (NSW) ss 21, 31–34, Part 5',
        jurisdiction: 'NSW',
        detail: 'Governs personal searches, strip searches, and search warrants.',
      },
    ],
    cases: [
      {
        citation: 'R v Cornwell (2007) 231 CLR 260',
        principle: 'High Court addressed admissibility of listening-device evidence and statutory compliance.',
      },
      {
        citation: 'R v Farah Jama (2009) (Vic — Vincent Inquiry)',
        principle: 'Wrongful rape conviction based solely on contaminated DNA evidence proved over-reliance on forensic technology risks miscarriages of justice.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Law Council of Australia & Digital Rights Watch',
        type: 'NGO',
        impact: 'Critiques expanded federal metadata and hacking warrants (2021) for inadequate independent oversight.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'Warrants and s 138 exclusion provide crucial checks on police evidence-gathering, though expanding digital surveillance and DNA reliance demand vigilant technical and judicial safeguards.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the effectiveness of search warrants, technology, and evidentiary rules in balancing police investigation with individual rights. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain judicial warrants (LEPRA Part 5) vs warrantless searches (s 21, s 31).',
        'Assess technology (DNA Crimes (Forensic Procedures) Act 2000; Farah Jama error; surveillance warrants).',
        'Assess s 138 Evidence Act 1995 (NSW) as an essential judicial deterrent against unlawful gathering.',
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
      'Depriving an individual of liberty via arrest must be a last resort under s 99 LEPRA; minor or cooperative matters should proceed by Court Attendance Notice (summons) rather than physical custody.',
    keyConcepts: [
      {
        heading: 'Arrest, Charge & Non-Custodial Alternatives',
        points: [
          'Arrest Without Warrant (s 99 LEPRA): Police may arrest only if they suspect on reasonable grounds an offence occurred AND arrest is reasonably necessary (e.g. stop reoffending, preserve evidence, ensure appearance, protect safety).',
          'Charge: Formal accusation specifying the offence(s) laid following arrest or investigation.',
          'Summons / Court Attendance Notice (CAN): Written notice requiring court attendance at a set date without physical arrest—faster, less traumatic, and resource-efficient.',
          'Arrest Warrant: Court-issued authorisation to arrest a person who failed to appear or poses a flight/safety risk.',
        ],
      },
    ],
    tensionAnalysis:
      'Unnecessary arrests infringe individual liberty and escalate minor street encounters, whereas arrest power remains indispensable to stop immediate violence or flight.',
    legislationAndInstruments: [
      {
        name: 'LEPRA 2002 (NSW) s 99',
        jurisdiction: 'NSW',
        detail: 'Sets the two-limb test (reasonable suspicion + reasonable necessity) governing arrest without warrant.',
      },
      {
        name: 'Criminal Procedure Act 1986 (NSW) ss 47–50',
        jurisdiction: 'NSW',
        detail: 'Provides for Court Attendance Notices (CANs) replacing traditional summonses.',
      },
    ],
    cases: [
      {
        citation: 'DPP v Carr (2002) 127 A Crim R 151',
        principle: 'NSW Supreme Court held police unlawfully arrested an Indigenous man for offensive language instead of issuing a summons/CAN; resulting charges were excluded under s 138 Evidence Act.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Aboriginal Legal Service (ALS)',
        type: 'NGO',
        impact: 'Monitors frontline compliance with s 99 last-resort arrest rules to reduce over-policing of minor public order offences.',
      },
    ],
    nesaFraming: {
      directive: 'Discuss',
      judgement:
        'DPP v Carr and s 99 LEPRA reinforce arrest as a measure of last resort, yet expanded s 99 grounds (2013 amendments) widened police discretion.',
    },
    examPractice: {
      directive: 'Discuss',
      question: 'With reference to legislation and case law, discuss why arrest should be used as a last resort. (4 marks)',
      marks: 4,
      scaffold: [
        'Cite s 99 LEPRA two-limb test (reasonable suspicion + reasonable necessity).',
        'Contrast arrest with Court Attendance Notices (CANs) / summonses.',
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
      'Bail allows an accused person conditional liberty pending trial, whereas remand holds them in custody—creating one of the sharpest conflicts between the presumption of innocence and community protection.',
    keyConcepts: [
      {
        heading: 'Evolution of NSW Bail Law',
        points: [
          'Bail Act 1978 (NSW) became unworkably complex after 80+ piecemeal amendments.',
          'Bail Act 2013 (NSW) introduced a streamlined risk-based "unacceptable risk" test (ss 17–19: fail to appear, commit serious offence, endanger safety, interfere with witnesses).',
          'Show Cause Reform (Bail Amendment Act 2014 (NSW)): Following media outcry over bail granted in R v Hawi [2014] and the Lindt Café siege (Man Haron Monis), ss 16A–16B introduced a "Show Cause" hurdle—requiring accused persons charged with serious offences (murder, firearms, serious DV/drugs) to justify why detention is unwarranted before unacceptable risk is even assessed.',
          '2024 Reforms: Bail and Other Legislation Amendment (Domestic Violence) Act 2024 (NSW) added electronic monitoring and restricted bail for serious DV charges; s 22C tightened youth bail for repeat car theft/break-ins.',
        ],
      },
    ],
    tensionAnalysis:
      'Tightened show-cause bail laws protect community safety and domestic violence victims, but severely undermine the presumption of innocence—over one-third of NSW adult prisoners are unconvicted remandees, many later acquitted or given non-custodial sentences (BOCSAR).',
    legislationAndInstruments: [
      {
        name: 'Bail Act 2013 (NSW) ss 16A–19',
        jurisdiction: 'NSW',
        detail: 'Establishes the two-step "show cause" (ss 16A–16B) and "unacceptable risk" (ss 17–19) framework.',
      },
      {
        name: 'Bail and Other Legislation Amendment (Domestic Violence) Act 2024 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Expands show-cause categories for serious DV offences and introduces electronic monitoring.',
      },
    ],
    cases: [
      {
        citation: 'R v Hawi [2014] NSWCCA 83',
        principle: 'High-profile bail grant under the initial 2013 Act that sparked media backlash and led directly to the 2014 "show cause" amendments.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Tabloid Media (Daily Telegraph, 2GB) vs NSW Law Society / ALS',
        type: 'Media',
        impact: 'Media campaigns drove rapid punitive bail tightening, while Law Society and ALS warn show-cause expansions inflate remand rates and disproportionately harm First Nations accused.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Reactive media-driven bail reforms have shifted the balance sharply toward community risk aversion at significant cost to the presumption of innocence and remand overcrowding.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the effectiveness of NSW bail laws in balancing community safety with the rights of the accused. (8 marks)',
      marks: 8,
      scaffold: [
        'Explain bail vs remand and the presumption of innocence.',
        'Trace reform from Bail Act 2013 (unacceptable risk) to 2014 Show Cause (ss 16A–16B) after R v Hawi and 2024 DV/youth amendments.',
        'Evaluate using BOCSAR remand statistics and media/Law Society perspectives.',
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
      'Part 9 of LEPRA limits how long police may detain a suspect for questioning after arrest and embeds procedural protections—though recent reforms have narrowed the traditional right to silence.',
    keyConcepts: [
      {
        heading: 'Investigation Period & Custody Safeguards',
        points: [
          'Police cannot detain anyone merely for questioning without lawful arrest.',
          'Investigation Period (s 115 LEPRA): Up to 6 hours (increased from 4 hours in 2014), extendable by up to a further 6 hours via detention warrant (excluding "time-out" periods for medical aid, rest, lawyer contact, and transport).',
          'Custody Manager (Part 9 LEPRA): Independent officer responsible for cautioning the suspect (s 122), facilitating contact with a friend/relative and lawyer (s 123), and providing interpreters (s 128).',
          'Mandatory Recording (ERISP): Under s 281 Criminal Procedure Act 1986 (NSW), admissions in indictable offences are inadmissible unless electronically recorded, preventing police "verballing".',
          'Right to Silence Erosion: Under s 89 Evidence Act 1995 (NSW), silence generally carries no adverse inference. However, s 89A (inserted in 2013) permits unfavourable inferences at trial in serious indictable offences if a suspect stays silent during questioning *in the presence of a lawyer* about facts later relied on at trial.',
        ],
      },
    ],
    tensionAnalysis:
      'Extended detention (6 hours) and s 89A silence exceptions assist police in breaking organised "wall of silence" crime, but erode fundamental rights against self-incrimination and access to uninhibited legal advice.',
    legislationAndInstruments: [
      {
        name: 'LEPRA 2002 (NSW) Part 9 (ss 114–131)',
        jurisdiction: 'NSW',
        detail: 'Sets the 6-hour investigation cap, time-outs, caution rules, and custody manager duties.',
      },
      {
        name: 'Criminal Procedure Act 1986 (NSW) s 281',
        jurisdiction: 'NSW',
        detail: 'Mandates electronic recording (ERISP) of admissions in indictable matters.',
      },
      {
        name: 'Evidence Act 1995 (NSW) ss 89, 89A',
        jurisdiction: 'NSW',
        detail: 'Protects general right to silence (s 89) subject to serious indictable inference exception (s 89A).',
      },
    ],
    cases: [
      {
        citation: 'Williams v The Queen (1986) 161 CLR 278',
        principle: 'Confirmed common law prohibits police from detaining a person without bringing them promptly before a justice solely to investigate—leading to Part 9 statutory rules.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Bar Association & Law Society of NSW',
        type: 'NGO',
        impact: 'Strongly opposed s 89A Evidence Act reforms as compromising lawyer-client advice and rarely aiding convictions in practice.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'ERISP recording (s 281) and custody managers provide strong practical protection against coerced confessions, though s 89A and extended detention tips the balance toward state power.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the effectiveness of legal protections for suspects during police detention and interrogation. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain Part 9 LEPRA 6-hour cap, caution (s 122), and lawyer/support access (s 123).',
        'Highlight ERISP mandatory recording (s 281 Criminal Procedure Act) eliminating verballing.',
        'Critique erosion of the right to silence under s 89A Evidence Act 1995 (NSW) and terrorism preventative detention.',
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
      'NSW’s tiered court hierarchy allocates criminal matters according to offence severity, age, specialist treatment needs, and appellate review.',
    keyConcepts: [
      {
        heading: 'Hierarchy & Specialist Courts',
        points: [
          'Original jurisdiction determines which court hears a matter for the first time; appellate jurisdiction hears appeals from lower courts.',
          'Specialist courts—Children’s Court, Coroner’s Court, and Drug Court of NSW—apply tailored procedures focused on youth rehabilitation, cause of death, or drug treatment.',
        ],
      },
    ],
    comparisonTable: {
      title: 'NSW & Federal Criminal Court Hierarchy',
      columns: ['Court', 'Original Jurisdiction', 'Appellate Jurisdiction'],
      rows: [
        ['Local Court', 'Summary offences; hybrid indictable offences (Tables 1 & 2); bail & EAGP committals.', 'None.'],
        ['Coroner’s Court', 'Inquisitorial inquests into suspicious deaths, fires, and deaths in custody (Coroners Act 2009).', 'None.'],
        ['Children’s Court', 'Offences by under-18s (excluding serious children’s indictable offences like murder).', 'None.'],
        ['Drug Court of NSW', 'Supervised drug rehabilitation diversion for eligible adult offenders (Drug Court Act 1998).', 'None.'],
        ['District Court', 'Most indictable offences (robbery, sexual assault, fraud, drug supply) with judge & jury.', 'Appeals from Local and Children’s Courts.'],
        ['Supreme Court', 'Most serious indictable offences (murder, manslaughter, treason, major terrorism).', 'Single judge appeals on questions of law from Local Court.'],
        ['Court of Criminal Appeal (CCA)', 'None.', 'Highest NSW criminal appellate court (3 judges) hearing District/Supreme appeals.'],
        ['High Court of Australia', 'Rare federal constitutional criminal matters.', 'Final Australian appellate court by special leave (Judiciary Act 1903 s 35).'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'Local Court Act 2007 (NSW), District Court Act 1973 (NSW), Supreme Court Act 1970 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Establish NSW court tiers and criminal jurisdictional boundaries.',
      },
      {
        name: 'Judiciary Act 1903 (Cth) s 35',
        jurisdiction: 'Commonwealth',
        detail: 'Governs special leave appeals to the High Court of Australia.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'BOCSAR & Productivity Commission (ROGS)',
        type: 'Research / Reform',
        impact: 'Monitors District and Supreme Court trial backlogs and clearance rates across NSW.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Court hierarchy ensures minor cases are resolved swiftly in the Local Court while preserving jury trials and appellate oversight for serious offences.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Describe the criminal jurisdiction of NSW courts and explain the role of specialist courts. (5 marks)',
      marks: 5,
      scaffold: [
        'Outline original and appellate jurisdiction from Local Court to District, Supreme, CCA, and High Court.',
        'Explain specialist courts: Drug Court (rehabilitation), Children’s Court (under-18s), Coroner’s Court (inquisitorial inquests).',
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
      'In the adversary system, two opposing parties (Crown and defence) control evidence presentation and cross-examination before an impartial, passive judge and jury.',
    keyConcepts: [
      {
        heading: 'Adversarial vs Inquisitorial Models',
        points: [
          'Adversarial Features: Party control of witnesses/evidence, strict exclusionary rules (Evidence Act 1995 (NSW)), passive impartial judge, oral cross-examination.',
          'Inquisitorial Contrast (e.g. civil-law Europe / NSW Coroner’s Court): Judge actively directs investigation, calls and questions witnesses, and pursues material truth with fewer exclusionary rules.',
          'Strengths: Protects accused through impartiality, presumption of innocence, rigorous testing of Crown witnesses, and transparent public scrutiny.',
          'Weaknesses: "Winning vs truth" incentives, unequal quality of legal representation, expensive delays, and traumatic cross-examination of vulnerable complainants.',
        ],
      },
    ],
    tensionAnalysis:
      'Strict adversarial rules guard the individual against state bias, yet can frustrate community expectations of truth-seeking when technical exclusions acquit factually guilty defendants or traumatise victims.',
    legislationAndInstruments: [
      {
        name: 'Evidence Act 1995 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Enforces strict adversarial rules on relevance, hearsay, opinion, and unfair prejudice.',
      },
      {
        name: 'Coroners Act 2009 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Demonstrates an inquisitorial exception within NSW focused on truth-finding rather than adversarial guilt.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'Victim Advocacy Groups & ALRC',
        type: 'Research / Reform',
        impact: 'Pushed statutory limits on cross-examination of sexual assault victims to soften adversarial trauma.',
      },
    ],
    nesaFraming: {
      directive: 'Discuss',
      judgement:
        'The adversary system excels at protecting individual fairness and judicial impartiality, though its cost, delays, and victim trauma have required targeted inquisitorial-style reforms.',
    },
    examPractice: {
      directive: 'Discuss',
      question: 'Discuss the effectiveness of the adversary system as a means of achieving justice in criminal trials. (6 marks)',
      marks: 6,
      scaffold: [
        'Define the adversary system (two opposing parties, impartial judge, strict evidence rules) contrasted with inquisitorial models.',
        'Discuss strengths: fairness, presumption of innocence, rigorous testing of evidence.',
        'Discuss weaknesses: inequality of representation, cost/delay, victim trauma, and targeted reforms.',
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
      'Distinct judicial, prosecutorial, and defence roles maintain separation of powers, prosecutorial independence, and professional advocacy within criminal trials.',
    keyConcepts: [
      {
        heading: 'Roles of Key Courtroom Actors',
        points: [
          'Magistrate: Presides over Local Court; decides guilt summarily, hears bail/EAGP matters, and imposes sentences up to 2 years (5 years cumulative).',
          'Judge: Presides over District/Supreme Courts; rules on law/admissibility, directs the jury, and imposes sentences upon conviction.',
          'Police Prosecutor: Specially trained NSW Police officers prosecuting summary matters in the Local Court (cost-efficient, though criticised for lacking full institutional separation from police investigators).',
          'Director of Public Prosecutions (DPP): Independent statutory prosecutor (Director of Public Prosecutions Act 1986 (NSW)) prosecuting indictable offences in higher courts on behalf of the Crown; applies Prosecution Guidelines (reasonable prospect of conviction + public interest).',
          'Public Defenders: Salaried independent barristers (Public Defenders Act 1995 (NSW)) representing legally aided accused in serious indictable trials and appeals.',
          'Private Solicitors & Barristers: Prepare briefs and advocate for accused persons within paramount ethical duties to the court.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Director of Public Prosecutions Act 1986 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Guarantees prosecutorial independence from political interference and police.',
      },
      {
        name: 'Public Defenders Act 1995 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Provides specialist senior defence barristers for legally aided indictable trials.',
      },
    ],
    cases: [
      {
        citation: 'Barbaro v The Queen (2014) 253 CLR 58',
        principle: 'High Court held prosecutors must not make submissions stating a specific sentencing range, preserving judicial independence.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Bar Association & Law Society of NSW',
        type: 'NGO',
        impact: 'Enforces professional ethical conduct rules prohibiting defence or Crown lawyers from misleading the court.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Independent statutory institutions (DPP, Public Defenders) safeguard trial integrity, though summary reliance on Police Prosecutors raises minor independence concerns.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Outline the roles of the magistrate, judge, DPP, and Public Defenders in the NSW criminal trial process. (4 marks)',
      marks: 4,
      scaffold: [
        'Magistrate (Local Court fact-finder and sentencer) vs Judge (District/Supreme Court law referee and sentencer).',
        'DPP (independent Crown prosecutor for indictable offences under DPP Act 1986).',
        'Public Defenders (salaried defence barristers for legally aided indictable matters).',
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
      'Guilty pleas and charge negotiations resolve most criminal prosecutions without contested trials, trading full public hearings for rapid certainty and victim protection.',
    keyConcepts: [
      {
        heading: 'Pleas & EAGP Statutory Discounts',
        points: [
          'Accused enters Guilty (proceeds to sentence), Not Guilty (proceeds to trial), or No Plea (treated as Not Guilty).',
          'Early Appropriate Guilty Plea (EAGP) Reform (Justice Legislation Amendment (Committals and Guilty Pleas) Act 2017 (NSW) / s 25D CSPA): Fixed utilitarian discounts for indictable offences—25% if pleaded in Local Court pre-committal; 10% up to 14 days before trial; 5% thereafter.',
        ],
      },
      {
        heading: 'Charge Negotiation (Plea Bargaining)',
        points: [
          'Agreement between DPP and defence for accused to plead guilty to fewer or lesser charges (e.g. manslaughter instead of murder) in exchange for dropping other counts.',
          'Arguments For: Saves huge court/taxpayer resources, avoids traumatising victims at trial, guarantees conviction where proof is uncertain.',
          'Arguments Against: Risks pressuring innocent defendants into pleading guilty; victims and public may feel justice is compromised behind closed doors (mitigated partially by mandatory victim consultation under Victims Rights and Support Act 2013 (NSW)).',
        ],
      },
    ],
    tensionAnalysis:
      'Charge negotiation serves community resource efficiency and spares victims cross-examination, but compromises transparency and risks pressuring vulnerable accused into sacrificing their right to trial.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) s 25D',
        jurisdiction: 'NSW',
        detail: 'Mandates strict 25% / 10% / 5% sentencing discounts for early guilty pleas in indictable matters.',
      },
      {
        name: 'Victims Rights and Support Act 2013 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Requires prosecutors to consult victims before finalising major charge negotiations.',
      },
    ],
    cases: [
      {
        citation: 'GAS v The Queen (2004) 217 CLR 198',
        principle: 'High Court held sentencing judges are not bound by prosecution-defence sentencing agreements.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'BOCSAR Evaluation of EAGP Reforms (2022)',
        type: 'Research / Reform',
        impact: 'Found EAGP reforms successfully shifted guilty pleas earlier in proceedings, easing District Court trial backlogs.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'EAGP discounts and charge negotiation are indispensable for resource efficiency, though transparency and victim consultation remain essential to preserve public trust.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the use of charge negotiation and guilty plea discounts in achieving justice for victims, offenders, and society. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain EAGP statutory discounts (s 25D CSPA: 25%, 10%, 5%) and charge negotiation.',
        'Assess benefits: speed, cost savings, certain conviction, sparing victims trial trauma.',
        'Assess drawbacks: risk of coerced pleas, perceived leniency/secrecy, and victim consultation duties.',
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
      'Effective defence representation is critical to equality before the law in an adversarial trial, yet access to publicly funded Legal Aid is tightly rationed.',
    keyConcepts: [
      {
        heading: 'Right to a Fair Trial vs Legal Aid Reality',
        points: [
          'No absolute constitutional right to free legal counsel at public expense in Australia.',
          'However, in Dietrich v The Queen (1992), the High Court established that courts should stay (halt) serious indictable trials if an indigent accused cannot obtain representation through no fault of their own, because an unrepresented serious trial is inherently unfair.',
          'Legal Aid NSW (Legal Aid Commission Act 1979 (NSW)) provides duty lawyers and grants subject to strict Means Test (income/assets), Merits Test (mainly appeals), and Jurisdiction Test (risk of imprisonment).',
          'Aboriginal Legal Service (ALS) provides specialist representation for First Nations defendants.',
        ],
      },
    ],
    tensionAnalysis:
      'Limited taxpayer funding restricts Legal Aid eligibility to the poorest accused, leaving low-income "working poor" forced to self-represent and undermining equal individual fairness.',
    legislationAndInstruments: [
      {
        name: 'Legal Aid Commission Act 1979 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Establishes Legal Aid NSW and means/merits eligibility criteria.',
      },
    ],
    cases: [
      {
        citation: 'Dietrich v The Queen (1992) 177 CLR 292',
        principle: 'Confirmed common law right to a fair trial entitles unrepresented indigent accused facing serious charges to a stay of proceedings.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Law Council of Australia ("Justice Project") & Community Legal Centres',
        type: 'NGO',
        impact: 'Documents chronic Legal Aid underfunding creating a "missing middle" unable to afford lawyers.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'Dietrich provides an essential backstop for serious indictable trials, yet strict Legal Aid means-testing leaves severe accessibility gaps in Local Court summary matters.',
    },
    examPractice: {
      directive: 'Examine',
      question: 'Examine the role of legal representation and Legal Aid in achieving a fair criminal trial. (5 marks)',
      marks: 5,
      scaffold: [
        'Explain why skilled advocacy is crucial in the adversary system.',
        'Apply Dietrich v R (1992) (no absolute right to funded counsel, but right to fair trial/stay).',
        'Examine Legal Aid NSW tests (means, merits, jurisdiction) and funding limitations.',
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
      'Guided by the presumption of innocence, the Crown bears the legal burden of proving guilt to the highest judicial threshold—beyond reasonable doubt.',
    keyConcepts: [
      {
        heading: 'The "Golden Thread" & Evidentiary Threshold',
        points: [
          'Burden (Onus) of Proof: Rests on the prosecution from start to finish (Woolmington v DPP [1935]). Exception: where the defence raises mental illness or substantial impairment, the accused must prove the defence on the balance of probabilities.',
          'Standard of Proof: Beyond reasonable doubt (s 141 Evidence Act 1995 (NSW))—far higher than the civil balance of probabilities (s 140), though not 100% mathematical certainty.',
        ],
      },
    ],
    tensionAnalysis:
      'The "beyond reasonable doubt" threshold deliberately prioritises protecting innocent individuals from wrongful conviction even at the cost of some factually guilty offenders escaping conviction.',
    legislationAndInstruments: [
      {
        name: 'Evidence Act 1995 (NSW) s 141',
        jurisdiction: 'NSW',
        detail: 'Codifies the criminal standard of proof beyond reasonable doubt for the prosecution.',
      },
      {
        name: 'ICCPR (1966) Article 14(2)',
        jurisdiction: 'International',
        detail: 'Recognises the universal presumption of innocence until proved guilty according to law.',
      },
    ],
    cases: [
      {
        citation: 'Woolmington v DPP [1935] AC 462',
        principle: 'Proclaimed the presumption of innocence and prosecution burden of proof as the "golden thread" of criminal justice.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Judicial Commission Bench Book & Innocence Initiatives (UTS)',
        type: 'Research / Reform',
        impact: 'Educates juries against diluting "beyond reasonable doubt" and investigates wrongful convictions.',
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
        'State burden rests on the Crown (Woolmington v DPP), noting affirmative defence exceptions.',
        'Define beyond reasonable doubt (s 141 Evidence Act 1995 (NSW)) vs civil balance of probabilities.',
        'Explain rationale: liberty and stigma at stake in criminal convictions.',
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
      'Strict evidentiary rules govern physical, documentary, and witness testimony to ensure reliability, while protective reforms shield children and sexual assault complainants from courtroom trauma.',
    keyConcepts: [
      {
        heading: 'Admissibility Rules & Witness Protections',
        points: [
          'Core Rules (Evidence Act 1995 (NSW)): Must be relevant (s 55), excluding hearsay (s 59), non-expert opinion (s 76), tendency/coincidence unless probative value substantially outweighs prejudice (ss 97–98), and unfairly prejudicial evidence (s 137).',
          'Witness Examination: Crown and defence conduct examination-in-chief, cross-examination, and re-examination; expert witnesses (s 79) give specialist opinion (DNA, ballistics, psychiatry).',
          'Vulnerable Witness Safeguards (Criminal Procedure Act 1986 (NSW)): Children and sexual assault complainants give evidence via CCTV or pre-recorded video, cannot be personally cross-examined by unrepresented accused (s 294A), are protected from prior sexual history questioning (s 294CB), and judges must disallow improper/intimidating questioning (s 41 Evidence Act).',
        ],
      },
    ],
    tensionAnalysis:
      'Evidentiary exclusions and vulnerable witness shields protect fair trials and trauma recovery, though excluding probative tendency evidence or restricting cross-examination can heighten tension between truth-finding and procedural fairness.',
    legislationAndInstruments: [
      {
        name: 'Evidence Act 1995 (NSW) ss 41, 55, 59, 79, 97, 137',
        jurisdiction: 'NSW',
        detail: 'Regulates relevance, hearsay, expert opinion, improper questioning, and unfair prejudice.',
      },
      {
        name: 'Criminal Procedure Act 1986 (NSW) ss 294A, 294CB',
        jurisdiction: 'NSW',
        detail: 'Protects sexual assault complainants from direct cross-examination by self-represented accused and irrelevant sexual history evidence.',
      },
    ],
    cases: [
      {
        citation: 'Honeysett v The Queen (2014) 253 CLR 122',
        principle: 'High Court excluded unreliable "body-mapping" expert evidence under s 79 Evidence Act because it lacked specialised scientific knowledge.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Witness Assistance Service & Rape & Domestic Violence Services Australia',
        type: 'NGO',
        impact: 'Supports vulnerable witnesses navigating pre-trial preparation and CCTV testimony.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Statutory protections (CCTV, s 294A, s 41) have markedly improved witness dignity without stripping the accused’s right to challenge evidence via counsel.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess how rules of evidence and witness protections seek to achieve justice for both the accused and victims. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain Evidence Act filters (relevance, hearsay, s 79 expert reliability — Honeysett, s 137 prejudice).',
        'Detail vulnerable witness protections (CCTV, s 294A, s 294CB, s 41 improper questioning).',
        'Evaluate balance between accused’s right to test prosecution evidence and preventing secondary victimisation.',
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
      'Criminal defences prevent injustice where an accused lacked moral culpability, acted involuntarily, or responded lawfully—either securing full acquittal (complete defences) or reducing murder to manslaughter (partial defences).',
    keyConcepts: [
      {
        heading: 'Complete Defences (Result in Acquittal)',
        points: [
          'Mental Illness / Cognitive Impairment (Mental Health and Cognitive Impairment Forensic Provisions Act 2020 (NSW) ss 28–30; M’Naghten Rules / R v Porter (1933)): Accused proves on balance of probabilities they did not know the nature/quality of act or that it was wrong -> verdict "act proven but not criminally responsible" (forensic hospital supervision).',
          'Automatism: Involuntary act negating actus reus (sleepwalking, seizure, extreme shock — R v Falconer (1990) sane automatism -> full acquittal).',
          'Mistake: Honest and reasonable mistake of fact negating mens rea or strict liability (Proudman v Dayman (1941)).',
          'Self-Defence (ss 418–423 Crimes Act 1900 (NSW)): Accused believed conduct was necessary to defend self/another/property and response was reasonable in perceived circumstances (Zecevic v DPP (1987); R v Katarzynski [2002]; s 421 excessive self-defence reduces murder to manslaughter).',
          'Necessity: Action taken to avoid imminent, greater peril proportionally (R v Dudley and Stephens (1884) — cannot sacrifice innocent life; R v Rogers (1996)).',
          'Duress: Acting under imminent threat of death/serious harm overcoming ordinary firmness (R v Lawrence [1980]; generally excluded for murder).',
        ],
      },
      {
        heading: 'Partial Defences to Murder (Reduce Murder to Manslaughter)',
        points: [
          'Extreme Provocation (s 23 Crimes Act 1900 (NSW)): Reformed in 2014 after public outrage over R v Singh [2012] NSWSC 637 (6-year manslaughter sentence for killing wife who threatened to leave). Under Crimes Amendment (Provocation) Act 2014 (NSW), deceased’s conduct must itself be a serious indictable offence (5+ years), causing loss of self-control an ordinary person could have experienced. Non-violent sexual advances or relationship endings are excluded.',
          'Substantial Impairment because of Mental Health or Cognitive Impairment (s 23A Crimes Act 1900 (NSW)): Accused proves capacity to understand events, judge right/wrong, or control self was substantially impaired (excluding self-induced intoxication).',
        ],
      },
    ],
    tensionAnalysis:
      'Defences ensure individual justice by excusing blameless or threatened conduct, yet community outrage over lenient manslaughter verdicts (R v Singh) forced statutory tightening of provocation.',
    legislationAndInstruments: [
      {
        name: 'Crimes Act 1900 (NSW) ss 23, 23A, 418–423',
        jurisdiction: 'NSW',
        detail: 'Codifies self-defence, extreme provocation, and substantial impairment.',
      },
      {
        name: 'Mental Health and Cognitive Impairment Forensic Provisions Act 2020 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Modernises the mental health impairment defence and forensic detention oversight.',
      },
      {
        name: 'Crimes Amendment (Provocation) Act 2014 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Replaced provocation with "extreme provocation" requiring a serious indictable offence by the deceased.',
      },
    ],
    cases: [
      {
        citation: 'R v Porter (1933) 55 CLR 182',
        principle: 'Defined Australian application of M’Naghten rules for mental illness defence.',
      },
      {
        citation: 'R v Falconer (1990) 171 CLR 30',
        principle: 'Distinguished sane automatism (acquittal) from insane automatism (mental illness verdict).',
      },
      {
        citation: 'Zecevic v DPP (1987) 162 CLR 645 / R v Katarzynski [2002] NSWSC 613',
        principle: 'Established combined subjective necessity + objective reasonableness test for self-defence.',
      },
      {
        citation: 'R v Singh [2012] NSWSC 637',
        principle: 'Sparked Parliamentary inquiry and 2014 abolition of traditional provocation in favour of extreme provocation.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Domestic Violence NSW & Media Campaigns (post-R v Singh)',
        type: 'NGO',
        impact: 'Successfully lobbied for 2014 provocation reform preventing killers from relying on infidelity or separation.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Complete and partial defences are vital to align criminal convictions with moral blameworthiness, and the 2014 Extreme Provocation reform shows responsive balancing of victim/community values.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the use of complete and partial defences in achieving justice for offenders, victims, and society. (8 marks)',
      marks: 8,
      scaffold: [
        'Distinguish complete defences (acquittal) from partial defences to murder (manslaughter).',
        'Assess complete defences (self-defence s 418 Zecevic/Katarzynski, mental illness 2020 Act, automatism Falconer).',
        'Assess partial defences (Extreme Provocation s 23 following R v Singh & 2014 reform; substantial impairment s 23A).',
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
      'Juries inject democratic community standards into serious criminal trials as independent fact-finders, though juror misconduct, comprehension limits, and hung trials prompted majority-verdict and judge-alone reforms.',
    keyConcepts: [
      {
        heading: 'Composition, Verdicts & Contemporary Reforms',
        points: [
          'Selection & Role (Jury Act 1977 (NSW)): 12 citizens randomly drawn from the electoral roll (15 in long trials) determine guilt/innocence on facts without giving public reasons.',
          'Majority Verdicts (s 55F Jury Act 1977 (NSW), inserted 2006): After at least 8 hours of deliberation where unanimity is impossible, an 11–1 (or 10–1) majority verdict is valid for NSW state offences. Commonwealth offences still require unanimous verdicts under s 80 Constitution (Cheatle v The Queen (1993)).',
          'Juror Misconduct & Social Media: Following R v Skaf [2004] NSWCCA 37 (juror conducted private crime-scene visit), s 68C Jury Act makes independent juror inquiries/online research a criminal offence.',
          'Judge-Alone Trials (s 132 Criminal Procedure Act 1986 (NSW)): Available in interests of justice (e.g. intense media prejudice, complex fraud trials).',
        ],
      },
    ],
    tensionAnalysis:
      'Majority verdicts (11–1) reduce hung-jury retrial costs and rogue holdouts for the community, yet weaken the unanimity safeguard ensuring conviction only when all 12 citizens hold no reasonable doubt.',
    legislationAndInstruments: [
      {
        name: 'Jury Act 1977 (NSW) ss 55F, 68C',
        jurisdiction: 'NSW',
        detail: 'Authorises 11–1 majority verdicts after 8 hours (s 55F) and criminalises juror independent research (s 68C).',
      },
      {
        name: 'Criminal Procedure Act 1986 (NSW) s 132',
        jurisdiction: 'NSW',
        detail: 'Permits judge-alone trials in District and Supreme Courts.',
      },
      {
        name: 'Australian Constitution s 80',
        jurisdiction: 'Commonwealth',
        detail: 'Guarantees unanimous jury trials for federal indictable offences.',
      },
    ],
    cases: [
      {
        citation: 'Cheatle v The Queen (1993) 177 CLR 541',
        principle: 'High Court held s 80 of the Constitution requires unanimous verdicts for Commonwealth indictable trials.',
      },
      {
        citation: 'R v Skaf [2004] NSWCCA 37',
        principle: 'Quashed convictions after juror conducted independent site inspection, leading to s 68C Jury Act offence.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSWLRC Report 117 (2007) & Media Scrutiny',
        type: 'Research / Reform',
        impact: 'Examined jury comprehension in complex trials and led to clearer judicial Bench Book directions.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Juries remain vital for democratic legitimacy, while statutory reforms (s 55F, s 68C, judge-alone s 132) pragmatically mitigate hung trials and internet-era prejudice.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the role of juries and majority verdicts in achieving justice in criminal trials. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain jury role under Jury Act 1977 (NSW) as democratic fact-finders.',
        'Assess majority verdicts (s 55F — 11–1 after 8 hours vs Cheatle s 80 unanimity).',
        'Discuss challenges (R v Skaf misconduct -> s 68C, media prejudice -> s 132 judge-alone trials).',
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
      'Sentencing balances structured consistency (statutory maximums, SNPPs, CCA guideline judgments) with judicial discretion ("instinctive synthesis") to tailor punishment to each offence and offender.',
    keyConcepts: [
      {
        heading: 'Discretion vs Legislative Direction',
        points: [
          'Statutory Maximums (CSPA 1999 & Crimes Act 1900): Parliament sets the ceiling penalty for each offence; judges rarely impose maximums except in worst-category cases.',
          'Instinctive Synthesis (Markarian v The Queen (2005)): Judges weigh all relevant factors holistically rather than using rigid mechanical grids.',
          'CCA Guideline Judgments (CSPA Part 3 Div 4): Benchmarked sentencing ranges for common offences (e.g. R v Jurisic (1998) dangerous driving; R v Henry (1999) armed robbery).',
          'Standard Non-Parole Periods (SNPPs — CSPA Part 4 Div 1A): Reference points for mid-range seriousness (confirmed as a guidepost, not mandatory floor, in Muldrock v The Queen (2011)).',
          'Mandatory Minimum Sentencing: Rare in NSW—e.g. 8-year minimum for fatal intoxicated one-punch assault (s 25B Crimes Act, enacted by Assault and Intoxication Act 2014 following R v Loveridge).',
        ],
      },
    ],
    tensionAnalysis:
      'Mandatory sentences respond to community outrage over perceived leniency, but strip judicial discretion to account for exceptional youth, remorse, or mental impairment—risking unjust individual outcomes.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) (CSPA)',
        jurisdiction: 'NSW',
        detail: 'Primary sentencing statute governing maximums, guideline judgments, and SNPPs.',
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
        principle: 'Affirmed judicial "instinctive synthesis" over rigid mathematical sentencing.',
      },
      {
        citation: 'Muldrock v The Queen (2011) 244 CLR 120',
        principle: 'Held SNPPs are a non-mandatory guidepost alongside all other sentencing factors.',
      },
      {
        citation: 'R v Loveridge [2014] NSWCCA 120',
        principle: 'Crown appeal doubled one-punch manslaughter sentence and triggered the 2014 s 25B mandatory minimum laws.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Law Reform Commission (Report 139) & Law Society of NSW',
        type: 'Research / Reform',
        impact: 'Opposes mandatory sentencing as arbitrary and ineffective as a deterrent compared to judicial discretion.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Guideline judgments and SNPPs (Muldrock) achieve strong consistency while preserving individualised justice, whereas mandatory minimums (s 25B) sacrifice proportionality for political reassurance.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the tension between judicial discretion and mandatory sentencing in achieving just outcomes. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain instinctive synthesis (Markarian) and guideline frameworks (Jurisic, Muldrock SNPPs).',
        'Examine mandatory minimum sentencing (s 25B Crimes Act post-R v Loveridge).',
        'Evaluate trade-off between consistency/retribution and disproportionate individual injustice.',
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
      'Section 3A of the Crimes (Sentencing Procedure) Act 1999 (NSW) codifies the competing goals judges must weigh when imposing punishment.',
    keyConcepts: [
      {
        heading: 'Core Statutory Purposes (s 3A CSPA)',
        points: [
          'Deterrence (Specific & General): Specific discourages the individual offender from reoffending; general warns the wider public. BOCSAR studies show harsh prison terms have weak specific deterrence (high recidivism >40%) compared to certainty of being caught.',
          'Retribution: Ensures proportionate "just deserts" matching moral blameworthiness and community denunciation, preventing private vengeance.',
          'Rehabilitation: Reforms offenders via education, counselling, and drug/mental health treatment—most effective at reducing long-term reoffending, especially for youth and non-violent offenders.',
          'Incapacitation: Physically restrains dangerous offenders from harming society (imprisonment, life sentences, continued detention).',
          'Also listed in s 3A: Accountability, denunciation of conduct, and recognising harm to victim and community.',
        ],
      },
    ],
    tensionAnalysis:
      'Punishment purposes frequently clash—heavy incapacitation in prison undermines rehabilitation and increases reoffending upon release, while community-focused rehabilitation may appear insufficiently retributive to victims.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) s 3A',
        jurisdiction: 'NSW',
        detail: 'Lists the seven statutory purposes of sentencing.',
      },
    ],
    cases: [
      {
        citation: 'Veen v The Queen (No 2) (1988) 164 CLR 465',
        principle: 'Held purposes of punishment overlap and conflict, and a sentence cannot exceed what is proportionate to the crime purely for preventative incapacitation.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'BOCSAR & Justice Reform Initiative',
        type: 'Research / Reform',
        impact: 'Publishes empirical recidivism data demonstrating rehabilitation and community supervision outperform short prison terms.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Effective sentencing calibrates s 3A purposes to context—prioritising rehabilitation for youth/addiction and incapacitation/retribution for grave repeat violence (Veen (No 2)).',
    },
    examPractice: {
      directive: 'Investigate',
      question: 'Investigate the four main purposes of punishment under s 3A of the Crimes (Sentencing Procedure) Act 1999 (NSW) and explain how they can conflict. (6 marks)',
      marks: 6,
      scaffold: [
        'Define specific/general deterrence, retribution, rehabilitation, and incapacitation under s 3A CSPA.',
        'Cite Veen v R (No 2) (1988) on overlapping/conflicting aims and proportionality.',
        'Evaluate with BOCSAR evidence (e.g. imprisonment achieves incapacitation/retribution but weak deterrence/rehabilitation).',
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
      'Section 21A of the CSPA 1999 requires judges to consider objective offence severity and subjective offender circumstances via statutory aggravating and mitigating factors.',
    keyConcepts: [
      {
        heading: 'Section 21A Factors & Judicial Principles',
        points: [
          'Aggravating Factors (s 21A(2) — increase severity): Violence or weapons; prior criminal record; offence committed in company, on bail/parole, or motivated by prejudice; vulnerable victim (child, elderly, disabled) or public official; abuse of trust; substantial emotional/financial harm.',
          'Mitigating Factors (s 21A(3) — reduce severity): No prior record; good character; genuine remorse; low reoffending risk; early guilty plea (s 25D); assistance to police (s 23); provocation/duress; deprived childhood/intergenerational trauma (Bugmy v R).',
          'Anti-Double Counting Rule: Factors forming an inherent element of the offence (e.g. weapon in armed robbery) cannot be counted again as aggravating.',
        ],
      },
    ],
    tensionAnalysis:
      'Balancing s 21A factors allows tailored individual justice (recognising Bugmy trauma), though community observers sometimes perceive subjective mitigation as excusing serious harm.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) ss 21A, 23, 25D',
        jurisdiction: 'NSW',
        detail: 'Lists statutory aggravating/mitigating factors, police assistance discounts, and guilty plea discounts.',
      },
    ],
    cases: [
      {
        citation: 'Bugmy v The Queen (2013) 249 CLR 571',
        principle: 'High Court held profound childhood social deprivation does not diminish in mitigating weight even after prior convictions.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Judicial Commission Sentencing Information System (JIRS)',
        type: 'Research / Reform',
        impact: 'Supplies NSW judges with comparative sentencing statistics to maintain consistency across s 21A assessments.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Section 21A and Bugmy demonstrate how statutory guidance and common law flexibility combine to deliver individualised sentencing fairness.',
    },
    examPractice: {
      directive: 'Investigate',
      question: 'Distinguish between aggravating and mitigating factors in sentencing, referring to legislation and one case. (4 marks)',
      marks: 4,
      scaffold: [
        'Define aggravating factors (s 21A(2) CSPA) with 2–3 examples and anti-double-counting rule.',
        'Define mitigating factors (s 21A(3) CSPA) with 2–3 examples (remorse, s 25D early plea).',
        'Apply Bugmy v R (2013) on social deprivation mitigation.',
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
      'Modern NSW law gives victims formal recognition during sentencing through the Charter of Victims Rights and Victim Impact Statements (VIS), while barring victims from dictating sentence length.',
    keyConcepts: [
      {
        heading: 'Victim Participation & Statutory Boundaries',
        points: [
          'Victims Rights and Support Act 2013 (NSW): Enshrines the Charter of Victims Rights (respect, updates on bail/trial/parole, consultation on charge negotiation, financial compensation/support).',
          'Victim Impact Statements (VIS — CSPA Part 3 Div 2): Written or oral statement delivered after conviction detailing physical, psychological, or economic harm.',
          'Family VIS Reform (2014): Section 28(4) CSPA (Crimes (Sentencing Procedure) Amendment (Family Member Victim Impact Statement) Act 2014) permits courts to consider family VIS in homicide cases as reflecting harm to the community.',
          'Evaluation: Provides therapeutic recognition and voice; risks sentencing disparity if eloquence or forgiveness varies across victims (hence VIS describe impact rather than recommending sentences).',
        ],
      },
    ],
    tensionAnalysis:
      'Enhancing victim voice restores dignity and community recognition, but judicial objectivity requires preventing grief or vengeance from skewing equal treatment of comparable offenders.',
    legislationAndInstruments: [
      {
        name: 'Victims Rights and Support Act 2013 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Establishes the Charter of Victims Rights and Victims Support Scheme.',
      },
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) ss 26–30A',
        jurisdiction: 'NSW',
        detail: 'Governs preparation, presentation, and judicial consideration of Victim Impact Statements.',
      },
    ],
    cases: [
      {
        citation: 'R v Previtera (1997) 94 A Crim R 76',
        principle: 'Historical decision holding family VIS could not alter homicide sentence length—later overtaken by 2014 statutory reform (s 28(4)).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Enough Is Enough & Homicide Victims’ Support Group',
        type: 'NGO',
        impact: 'Campaigned successfully for the 2014 family VIS amendments and stronger victim consultation rights.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Victim Impact Statements and the 2013 Charter meaningfully integrate victims into sentencing without converting criminal trials into private vengeance.',
    },
    examPractice: {
      directive: 'Investigate',
      question: 'Examine the role of the victim in sentencing and evaluate the use of Victim Impact Statements. (5 marks)',
      marks: 5,
      scaffold: [
        'Outline Charter of Victims Rights (Victims Rights and Support Act 2013 (NSW)).',
        'Explain VIS (CSPA Part 3 Div 2) and 2014 family VIS reform (s 28(4)).',
        'Evaluate strengths (voice, therapeutic recognition) vs risks (sentencing disparity if subjective grief varies).',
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
      'Appellate avenues allow higher courts to correct legal errors, unsafe convictions, and manifestly excessive or inadequate sentences, subject to double-jeopardy safeguards.',
    keyConcepts: [
      {
        heading: 'Conviction & Sentence Appeals',
        points: [
          'Appeals Against Conviction: Offender may appeal from Local to District Court (rehearing), or from District/Supreme Court to the CCA (error of law, unsafe verdict, fresh evidence).',
          'Double Jeopardy Limits: Crown generally cannot appeal an acquittal, except narrow statutory exceptions (ss 100–101 Crimes (Appeal and Review) Act 2001 (NSW)) for tainted acquittals or "fresh and compelling" evidence in life-sentence offences.',
          'Appeals Against Sentence: Defence may appeal "manifestly excessive" sentences; DPP may appeal "manifestly inadequate" sentences (s 5D Criminal Appeal Act 1912 (NSW) — e.g. R v Loveridge [2014]).',
          'High Court: Final avenue by special leave (Judiciary Act 1903 s 35).',
        ],
      },
    ],
    tensionAnalysis:
      'Permitting Crown sentence appeals and double-jeopardy exceptions delivers community justice for grievous errors, yet exposes individuals to prolonged uncertainty and second jeopardy.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Appeal and Review) Act 2001 (NSW) ss 100–101',
        jurisdiction: 'NSW',
        detail: 'Governs Local-to-District appeals and narrow double-jeopardy exceptions for retrials.',
      },
      {
        name: 'Criminal Appeal Act 1912 (NSW) s 5D',
        jurisdiction: 'NSW',
        detail: 'Authorises Crown adequacy appeals to the Court of Criminal Appeal.',
      },
    ],
    cases: [
      {
        citation: 'R v Loveridge [2014] NSWCCA 120',
        principle: 'CCA upheld Crown appeal under s 5D, increasing non-parole period from 4 years to 10 years 2 months.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Public Criticism & Legal Commentators (post-2006 Double Jeopardy Reform)',
        type: 'Research / Reform',
        impact: 'Media campaigns around unsolved murders (e.g. Carroll case) prompted 2006 statutory double-jeopardy exceptions.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Appellate review is highly effective at correcting trial error and maintaining sentencing consistency, though high cost and strict special-leave barriers restrict practical access.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the role of appeals in achieving justice in the criminal process. (5 marks)',
      marks: 5,
      scaffold: [
        'Outline defence conviction and severity appeals (Local -> District -> CCA -> High Court special leave).',
        'Outline Crown adequacy appeals (s 5D Criminal Appeal Act — R v Loveridge) and double-jeopardy exceptions (ss 100–101).',
        'Assess tension between error correction and finality/cost.',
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
      'NSW provides a graduated spectrum of penalties—modernised in 2018 into CROs, CCOs, and ICOs—with full-time imprisonment reserved strictly as a penalty of last resort (s 5 CSPA).',
    keyConcepts: [
      {
        heading: '2018 NSW Sentencing Reforms Context',
        points: [
          'The Crimes (Sentencing Procedure) Amendment (Sentencing Options) Act 2017 (NSW) (effective Sept 2018) abolished suspended sentences, good behaviour bonds, community service orders, and standalone home detention, replacing them with three flexible orders: CRO, CCO, and ICO.',
          'Periodic detention was abolished earlier in 2010 and replaced by Intensive Correction Orders (ICOs).',
          'Section 5 CSPA mandates a court must not impose full-time imprisonment unless no other penalty is appropriate ("last resort").',
        ],
      },
    ],
    comparisonTable: {
      title: 'Syllabus Penalties Mapped to Current NSW Law (CSPA 1999)',
      columns: ['Syllabus Term', 'Current NSW Law', 'Evaluation (Justice & Recidivism)'],
      rows: [
        ['No conviction recorded / Bond', 's 10 dismissal or Conditional Release Order (CRO) without/with conviction (s 9).', 'Preserves employment/travel for low-risk first offenders; minimal supervision cost.'],
        ['Caution & CIN', 'Police caution or Criminal Infringement Notice (Part 3 Div 3 Criminal Procedure Act 1986).', 'Highly resource-efficient; critics warn CINs disproportionately burden impoverished/Indigenous people.'],
        ['Fine & Penalty Units', 'Monetary penalty (s 17 CSPA: 1 penalty unit = $110 in NSW).', 'Fast deterrent for regulatory crime; regressive impact unless means-adjusted.'],
        ['Forfeiture of Assets', 'Criminal Assets Recovery Act 1990 (NSW); Proceeds of Crime Act 2002 (Cth).', 'Strips profit incentive from organised and white-collar crime.'],
        ['Community Service Order / Probation / Suspended Sentence', 'Replaced (2018) by Community Correction Order (CCO, s 8) up to 3 years with work/supervision.', 'Strong rehabilitative balance; relies on Corrective Services resourcing.'],
        ['Home Detention / Periodic Detention / Intensive Correction', 'Replaced (2010/2018) by Intensive Correction Order (ICO, s 7) for terms ≤2 years (≤3 aggregate).', 'BOCSAR confirms ICOs reduce reoffending compared to short prison sentences while keeping community ties.'],
        ['Imprisonment', 'Full-time custody (s 5 CSPA last resort).', 'Achieves incapacitation and retribution; poor rehabilitation (~$130k+/yr; high recidivism).'],
        ['Diversionary Programs', 'Drug Court of NSW; MERIT program.', 'Addresses addiction root causes; BOCSAR shows lower reoffending and net cost savings.'],
      ],
    },
    tensionAnalysis:
      'Community-based orders (ICO/CCO) deliver superior rehabilitation and cost efficiency for society, yet victims and media often perceive non-custodial sentences as overly lenient compared to imprisonment.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Sentencing Procedure) Act 1999 (NSW) ss 5, 7, 8, 9, 10, 17',
        jurisdiction: 'NSW',
        detail: 'Sets last-resort imprisonment rule (s 5) and CRO, CCO, ICO, s 10, and penalty unit rules.',
      },
      {
        name: 'Criminal Assets Recovery Act 1990 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Enables confiscation of unexplained wealth and proceeds of serious crime.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'BOCSAR (2019–2023 ICO vs Short Prison Studies)',
        type: 'Research / Reform',
        impact: 'Found offenders on ICOs were significantly less likely to reoffend than comparable offenders serving short prison sentences (<12 months).',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'ICOs, CCOs, and diversionary courts (Drug Court/MERIT) are far more effective than short custodial terms at reducing recidivism, reserving prison strictly for serious violence and incapacitation.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of custodial and non-custodial penalties in achieving justice. (8 marks)',
      marks: 8,
      scaffold: [
        'Explain s 5 CSPA imprisonment as last resort and 2018 CRO/CCO/ICO reforms.',
        'Evaluate non-custodial orders (fines, CINs, CCO, ICO, Drug Court) using BOCSAR recidivism/cost data.',
        'Evaluate full-time imprisonment (incapacitation/retribution vs high cost and recidivism).',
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
      'Alternative sentencing models shift focus from state-imposed punishment toward cultural accountability, victim dialogue, and community-based rehabilitation.',
    keyConcepts: [
      {
        heading: 'Circle Sentencing & Restorative Justice',
        points: [
          'Circle Sentencing (Criminal Procedure Regulation 2017 (NSW)): Available to eligible Aboriginal and Torres Strait Islander adult offenders in participating Local Courts who plead guilty. Magistrate sits in a circle with Aboriginal Elders, victim, offender, and support people to craft a tailored sentence.',
          'Effectiveness of Circle Sentencing: BOCSAR (2020) found participants were significantly less likely to receive prison terms and had lower recidivism rates than comparable offenders in mainstream Local Courts, strengthening cultural legitimacy and community trust.',
          'Restorative Justice (Youth Justice Conferencing & Forum Sentencing): Brings victim, offender, and supporters together to confront harm and agree on restitution, apology, or rehabilitation plans.',
          'Limitations: Requires voluntary guilty plea and genuine remorse; unsuitable for serious sexual assault or power-imbalanced domestic violence; limited geographic funding.',
        ],
      },
    ],
    tensionAnalysis:
      'Restorative and Indigenous-led sentencing prioritises healing and long-term community safety over pure retribution, though restricted eligibility prevents universal access.',
    legislationAndInstruments: [
      {
        name: 'Criminal Procedure Regulation 2017 (NSW) Part 4 (Circle Sentencing)',
        jurisdiction: 'NSW',
        detail: 'Regulates eligibility, Elder participation, and operation of Circle Sentencing in NSW Local Courts.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'BOCSAR Evaluation (2020) & Aboriginal Justice Advisory Committees',
        type: 'Research / Reform',
        impact: 'Demonstrated measurable reductions in incarceration and reoffending among Circle Sentencing participants.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Circle Sentencing and restorative justice achieve high victim satisfaction and reduced reoffending for eligible offenders, though narrow eligibility and funding limit system-wide impact.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of alternative methods of sentencing in achieving justice for Indigenous offenders and victims. (6 marks)',
      marks: 6,
      scaffold: [
        'Describe Circle Sentencing and Restorative Justice (Forum Sentencing / YJCs).',
        'Cite BOCSAR (2020) findings on lower custody and reoffending rates.',
        'Evaluate limitations (guilty plea requirement, exclusion of serious/DV offences, regional availability).',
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
      'State control continues during and even after a prison sentence via classification, parole supervision, sex offender registries, post-sentence continued detention, and character-based deportation.',
    keyConcepts: [
      {
        heading: 'Seven Syllabus Post-Sentencing Considerations',
        points: [
          '1. Security Classification: Corrective Services NSW classifies inmates (AA/A1 maximum to C3 minimum) determining custody conditions and program access.',
          '2. Protective Custody: Segregation for prisoners threatened inside gaol (e.g. former police, sex offenders, informants) under s 94 Crimes (Administration of Penalties) Act 1999 (NSW); protects life but restricts rehabilitation.',
          '3. Parole: Conditional early release after non-parole period overseen by State Parole Authority (SPA); includes "No Body, No Parole" rules for murder unless body location is disclosed.',
          '4. Preventative Detention (Pre-offence): Terrorism (Police Powers) Act 2002 (NSW) / Criminal Code Div 105 permits up to 14 days detention without charge to prevent imminent attack.',
          '5. Continued Detention (Post-sentence): Crimes (High Risk Offenders) Act 2006 (NSW) & Terrorism (High Risk Offenders) Act 2017 (NSW) permit Supreme Court Continuing Detention Orders (CDOs) or Extended Supervision Orders (ESOs) after sentence expiry if offender poses an "unacceptable risk" (Fardon v A-G (Qld) (2004); criticised by UNHRC in Tillman v Australia (2010) under ICCPR Art 9).',
          '6. Sexual Offenders Registration: Child Protection (Offenders Registration) Act 2000 (NSW) mandates ongoing police registration (8 years to life) of residence, vehicles, and online accounts.',
          '7. Deportation: Section 501 Migration Act 1958 (Cth) mandates character-test visa cancellation for non-citizens sentenced to 12+ months imprisonment, even long-term residents raised in Australia.',
        ],
      },
    ],
    tensionAnalysis:
      'Continued detention (CDOs), preventative detention, and s 501 deportation elevate community risk prevention above fundamental individual rights against arbitrary detention and double punishment.',
    legislationAndInstruments: [
      {
        name: 'Crimes (Administration of Penalties) Act 1999 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Governs inmate classification, protective custody, and State Parole Authority.',
      },
      {
        name: 'Crimes (High Risk Offenders) Act 2006 (NSW) & Child Protection (Offenders Registration) Act 2000 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Authorises post-sentence CDOs/ESOs and mandatory child-sex offender registration.',
      },
      {
        name: 'Migration Act 1958 (Cth) s 501',
        jurisdiction: 'Commonwealth',
        detail: 'Requires mandatory visa cancellation for non-citizens sentenced to 12+ months custody.',
      },
    ],
    cases: [
      {
        citation: 'Fardon v Attorney-General (Qld) (2004) 223 CLR 575',
        principle: 'High Court upheld constitutional validity of state post-sentence continued detention regimes.',
      },
      {
        citation: 'Tillman v Australia (UNHRC, 2010)',
        principle: 'UN Human Rights Committee found NSW post-sentence continued detention under the 2006 Act breached ICCPR Art 9 against arbitrary detention.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Human Rights Law Centre & UN Human Rights Committee',
        type: 'NGO',
        impact: 'Critiques CDOs and s 501 deportations as retroactive double punishment violating international human rights.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'While parole and classification aid staged reintegration, continued detention (Tillman) and s 501 deportation represent major departures from finality and individual rights.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess how post-sentencing considerations balance community protection against individual human rights. (6 marks)',
      marks: 6,
      scaffold: [
        'Cover operational measures (security classification, protective custody, parole).',
        'Assess rights-intrusive measures (continued detention under High Risk Offenders Act 2006 -> Fardon / Tillman; sex offenders register; s 501 deportation).',
        'Deliver balanced assessment on double punishment vs community safety.',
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
      'NSW law recognises children’s developmental immaturity via a minimum age of criminal responsibility (10) and the rebuttable presumption of doli incapax (10–13), though pressure to raise the age to 14 continues.',
    keyConcepts: [
      {
        heading: 'Statutory Thresholds & Doli Incapax',
        points: [
          'Under 10 Years: Conclusive presumption under s 5 Children (Criminal Proceedings) Act 1987 (NSW) (CCPA) that a child under 10 cannot commit an offence.',
          'Ages 10–13 (Doli Incapax): Rebuttable common law presumption that the child is "incapable of wrong". To convict, the prosecution must prove beyond reasonable doubt that the child knew their act was seriously wrong in a moral sense—not merely naughty (RP v The Queen (2016)).',
          'Ages 14–17: Presumed criminally responsible, though governed by youth justice safeguards and Children’s Court until age 18 (CROC 1989).',
          'Raise the Age Campaign: UN Committee on the Rights of the Child (urging age 14), AMA, and Aboriginal Legal Service criticise NSW’s retention of age 10 (contrasting with ACT moving to 14), noting Indigenous youth comprise >50% of NSW youth detention.',
        ],
      },
    ],
    tensionAnalysis:
      'Doli incapax shields immature children from adult blameworthiness, yet keeping the minimum age at 10 exposes traumatised 10–13-year-olds (disproportionately First Nations) to arrest and remand.',
    legislationAndInstruments: [
      {
        name: 'Children (Criminal Proceedings) Act 1987 (NSW) s 5',
        jurisdiction: 'NSW',
        detail: 'Sets the minimum age of criminal responsibility at 10 years in NSW.',
      },
      {
        name: 'UN Convention on the Rights of the Child (CROC, 1989) Art 40',
        jurisdiction: 'International',
        detail: 'Requires a minimum age of criminal responsibility reflecting emotional and intellectual maturity (General Comment No. 24 recommends at least 14).',
      },
    ],
    cases: [
      {
        citation: 'RP v The Queen (2016) 259 CLR 641',
        principle: 'High Court confirmed prosecution cannot rebut doli incapax simply from the seriousness of the act itself; affirmative evidence of moral understanding is required.',
      },
      {
        citation: 'R v LMW [1999] NSWSC 1343',
        principle: '10-year-old boy acquitted of manslaughter after throwing 6-year-old into Georges River because prosecution could not rebut doli incapax.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Raise the Age Coalition, AMA & ALS',
        type: 'NGO',
        impact: 'Uses neurodevelopmental science and CROC standards to campaign for raising the minimum age from 10 to 14.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'RP v The Queen strengthened doli incapax protections, yet NSW’s refusal to raise the age from 10 to 14 lags behind international CROC standards and harms Indigenous children.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of the criminal justice system’s treatment of the age of criminal responsibility. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain s 5 CCPA (age 10) and doli incapax (10–13) via RP v R (2016) and R v LMW (1999).',
        'Assess strengths of doli incapax protection.',
        'Critique retention of age 10 against CROC General Comment 24, medical evidence, and Indigenous youth over-representation.',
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
      'Because minors are prone to intimidation and false confessions, NSW law mandates special police custody protections including support persons, Legal Aid hotlines, and strict strip-search limits.',
    keyConcepts: [
      {
        heading: 'Special Youth Custody Protections',
        points: [
          'Mandatory Support Person (s 13 CCPA 1987): Any statement or admission made by a person under 18 to police is inadmissible unless a parent/guardian, lawyer, or chosen independent adult was present (or proper justification exists — R v Phung and Huynh [2001]).',
          'Legal Aid Youth Hotline: Custody managers must inform the free Legal Aid Youth Hotline immediately upon detaining a young person.',
          'Identification & Forensics: Children under 14 cannot be photographed/fingerprinted without a Children’s Court order (s 136 LEPRA); DNA sampling requires a court order.',
          'Strip Search Restrictions (s 33(3) LEPRA): Strip searches of children under 10 are banned; ages 10–17 require a parent/guardian/support person present (though LECC audits found widespread police non-compliance).',
        ],
      },
    ],
    tensionAnalysis:
      'Strong statutory safeguards (s 13 CCPA, Legal Aid Hotline) protect vulnerable minors from self-incrimination, though frontline LECC strip-search breaches show practical enforcement gaps.',
    legislationAndInstruments: [
      {
        name: 'Children (Criminal Proceedings) Act 1987 (NSW) s 13',
        jurisdiction: 'NSW',
        detail: 'Excludes admissions by under-18s made without a responsible adult present.',
      },
      {
        name: 'LEPRA 2002 (NSW) ss 33(3), 136',
        jurisdiction: 'NSW',
        detail: 'Mandates support person during youth strip searches and bans photographing/fingerprinting under-14s without court order.',
      },
    ],
    cases: [
      {
        citation: 'R v Phung and Huynh [2001] NSWSC 115',
        principle: 'Excluded young accused’s police interview because police failed to ensure a genuinely independent, capable support person under s 13.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Shopfront Youth Legal Centre & Redfern Legal Centre',
        type: 'NGO',
        impact: 'Exposed unlawful youth strip searches and supports young people enforcing s 13 rights.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Section 13 CCPA and the Youth Hotline provide vital safeguards against coerced youth confessions, undermined only when police breach LEPRA strip-search rules.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain the special rights of young people when questioned or arrested by police in NSW. (4 marks)',
      marks: 4,
      scaffold: [
        'Cite s 13 CCPA mandatory support person rule (R v Phung and Huynh).',
        'Cite Legal Aid Youth Hotline notification.',
        'Cite forensic/fingerprinting limits under 14 (s 136 LEPRA) and strip search rules (s 33(3)).',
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
      'The Children’s Court prioritises rehabilitation and reintegration over adult deterrence via closed-court privacy, non-identification laws, and specialist Magistrates.',
    keyConcepts: [
      {
        heading: 'Jurisdiction & Guiding Principles',
        points: [
          'Jurisdiction (Children’s Court Act 1987 (NSW)): Hears all summary and most indictable offences by under-18s (under 21 when charged), EXCEPT serious children’s indictable offences (murder, manslaughter, aggravated sexual assault, serious driving death), which proceed to District/Supreme Court.',
          'Rehabilitative Mandate (s 6 CCPA 1987): Young offenders have equal rights, bear responsibility proportionate to age, should remain in their family/education where possible, and rehabilitation takes priority over deterrence/punishment.',
          'Procedural Protections: Closed court (s 10 CCPA — excludes public/media); strict ban on publishing a child’s name or identifying details (s 15A); specialist Children’s Magistrates; informal, accessible language; no jury.',
        ],
      },
    ],
    tensionAnalysis:
      'Closed courts and identity suppression (s 15A) protect a young person’s future rehabilitation from lifelong stigma, though media and community victims sometimes criticise lack of public transparency.',
    legislationAndInstruments: [
      {
        name: 'Children (Criminal Proceedings) Act 1987 (NSW) ss 6, 10, 15A',
        jurisdiction: 'NSW',
        detail: 'Sets rehabilitative principles (s 6), closed-court proceedings (s 10), and non-identification rules (s 15A).',
      },
      {
        name: 'Children’s Court Act 1987 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Establishes the Children’s Court of NSW and specialist magistrate jurisdiction.',
      },
    ],
    cases: [
      {
        citation: 'R v GDP (1991) 53 A Crim R 112',
        principle: 'Confirmed that for young offenders, rehabilitation carries primary weight over general deterrence in sentencing.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Youth Justice NSW & Save the Children',
        type: 'NGO',
        impact: 'Supports youth court diversion and educational continuity programs.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'The Children’s Court successfully operationalises CROC principles through privacy (ss 10, 15A) and rehabilitation-first principles (s 6), though serious offences remain exposed to adult courts.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how the procedures and operation of the Children’s Court reflect the principles of s 6 of the Children (Criminal Proceedings) Act 1987 (NSW). (5 marks)',
      marks: 5,
      scaffold: [
        'Outline s 6 rehabilitative principles (rehabilitation over punishment, maintaining family/education).',
        'Explain procedures: closed court (s 10), non-publication of identity (s 15A), specialist Magistrates, no jury.',
        'Note boundary: serious children’s indictable offences transferred to District/Supreme Court.',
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
      'Penalties under s 33 of the Children (Criminal Proceedings) Act 1987 (NSW) favour non-custodial supervision and community work, reserving youth detention strictly as a last resort—though 2024 bail laws challenged this ethos.',
    keyConcepts: [
      {
        heading: 'Section 33 Penalties & Recent Bail Tension',
        points: [
          'Range under s 33 CCPA: Dismissal (with/without caution), good behaviour bond (up to 2 years), fine (max 10 penalty units / $1,100 considering ability to pay), Youth Justice Conference referral, probation, community service order (capped at 100 hrs under 16 / 250 hrs 16–17), and Control Order (detention in Youth Justice Centre, max 2 years per offence / 3 cumulative in Children’s Court).',
          'Last Resort Standard: CROC Art 37(b) mandates detention only as a measure of last resort and for the shortest appropriate period.',
          '2024 Bail Tightening (s 22C Bail Act 2013 (NSW)): Enacted via Bail and Crimes Amendment Act 2024 (NSW) creating a tougher bail test for youths aged 14–17 charged with repeat motor theft/break-and-enter offences ("post and boast")—heavily criticised by ALS and UN experts as driving youth remand.',
        ],
      },
    ],
    tensionAnalysis:
      'Rehabilitative penalties protect young futures, whereas regional crime surges led Parliament to pass s 22C bail limits prioritising short-term community reassurance at the expense of CROC obligations.',
    legislationAndInstruments: [
      {
        name: 'Children (Criminal Proceedings) Act 1987 (NSW) s 33',
        jurisdiction: 'NSW',
        detail: 'Sets out graduated youth sentencing penalties culminating in Control Orders.',
      },
      {
        name: 'Bail Act 2013 (NSW) s 22C (2024 Youth Bail Amendment)',
        jurisdiction: 'NSW',
        detail: 'Restricts bail for 14–17-year-olds charged with repeat serious break-and-enter/car theft while on bail.',
      },
      {
        name: 'CROC (1989) Article 37(b)',
        jurisdiction: 'International',
        detail: 'Prohibits unlawful/arbitrary detention of children and requires detention as a last resort.',
      },
    ],
    cases: [
      {
        citation: 'R v SLD (2003) 58 NSWLR 589',
        principle: 'Confirmed that for exceptionally heinous offences by juveniles tried in Supreme Court, adult deterrence/incapacitation principles can still apply.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Aboriginal Legal Service (ALS) & Youth Action NSW',
        type: 'NGO',
        impact: 'Opposed s 22C youth bail laws, highlighting that youth detention has >70% recidivism and disproportionately harms First Nations youth.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Section 33 penalties align well with rehabilitation, yet high youth detention recidivism and punitive 2024 s 22C bail reforms undermine long-term effectiveness.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of penalties and detention provisions for young offenders in NSW. (6 marks)',
      marks: 6,
      scaffold: [
        'Outline s 33 CCPA graduated penalties (dismissal, bond, YJC, community service, control order).',
        'Cite CROC Art 37(b) last-resort standard vs high recidivism of youth detention.',
        'Evaluate recent tension (s 22C Bail Act 2024 youth bail tightening vs ALS/CROC critique).',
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
      'The Young Offenders Act 1997 (NSW) (YOA) establishes a three-tier diversionary framework—warnings, cautions, and Youth Justice Conferences—to divert minor youth offending away from formal courts.',
    keyConcepts: [
      {
        heading: 'Three-Tier YOA 1997 Diversion Hierarchy',
        points: [
          'Tier 1 — Warnings: Informal on-the-spot verbal notice by police for minor summary offences; no admission of guilt required and no criminal record.',
          'Tier 2 — Cautions: Formal recorded notice by police/specialist officer where the child admits the offence and consents; support adult present (generally up to 3 cautions).',
          'Tier 3 — Youth Justice Conferences (YJCs): Restorative meeting with offender, victim, families, police, and convenor to agree on an outcome plan (apology, restitution, community work, counselling).',
          'Exclusions (s 8 YOA): Sexual offences, serious drug supply, traffic offences, and domestic violence/homicide are excluded from YOA diversion.',
          'Evaluation: Highly effective at keeping low-level youth out of criminogenic courts and saving funds; however, BOCSAR data consistently reveals Aboriginal youth are less likely to receive police warnings/cautions and more likely to be sent straight to court.',
        ],
      },
    ],
    tensionAnalysis:
      'Police diversion discretion keeps thousands of youth out of court, yet unconscious bias in exercising that discretion creates inequitable outcomes for Indigenous youth.',
    legislationAndInstruments: [
      {
        name: 'Young Offenders Act 1997 (NSW) (YOA)',
        jurisdiction: 'NSW',
        detail: 'Codifies warnings, cautions, and Youth Justice Conferences as alternatives to court.',
      },
    ],
    cases: [],
    nonLegalResponses: [
      {
        actor: 'BOCSAR & Just Reinvest NSW',
        type: 'Research / Reform',
        impact: 'Exposed racial disparities in police YOA cautioning rates, spurring calls for mandatory diversion.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'The YOA 1997 is one of NSW’s most effective rehabilitative statutes for diverting youth from custody, though discretionary disparities disadvantaging Indigenous youth must be addressed.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of alternatives to court under the Young Offenders Act 1997 (NSW). (6 marks)',
      marks: 6,
      scaffold: [
        'Explain the 3 tiers: warnings, cautions, and Youth Justice Conferences (and s 8 exclusions).',
        'Assess strengths: reduced court load, restorative victim closure, avoiding criminal record/stigma.',
        'Critique limitation: BOCSAR evidence showing lower warning/caution rates for First Nations youth.',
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
      'International crime divides into mass-atrocity crimes against the international community (threatening humanity as a whole) and cross-border transnational crimes (driven by profit or ideology across jurisdictions).',
    keyConcepts: [
      {
        heading: 'A. Crimes Against the International Community',
        points: [
          'Jus cogens offences of universal concern codified in the Rome Statute of the ICC (1998) (Arts 5–8bis):',
          '1. Genocide (Art 6; Genocide Convention 1948): Acts intended to destroy, in whole or in part, a national, ethnical, racial, or religious group.',
          '2. Crimes Against Humanity (Art 7): Widespread or systematic attacks directed against any civilian population (murder, enslavement, torture, apartheid, rape).',
          '3. War Crimes (Art 8; Geneva Conventions 1949): Grave breaches of international humanitarian law during armed conflict (targeting civilians, torture, child soldiers).',
          '4. Crime of Aggression (Art 8bis, activated 2018): Illegal armed invasion violating the UN Charter.',
        ],
      },
      {
        heading: 'B. Transnational Crimes',
        points: [
          'Offences planned, executed, or taking effect across national borders:',
          'Human Trafficking & People Smuggling (UN Palermo Protocol 2000; R v Tang (2008)).',
          'International Drug Trafficking (UN Narcotic Drugs Convention 1988).',
          'Transnational Cybercrime (ransomware, online child exploitation — Budapest Convention on Cybercrime 2001).',
          'International Terrorism & Money Laundering.',
        ],
      },
    ],
    tensionAnalysis:
      'Prosecuting universal atrocity crimes clashes directly with state sovereignty when sitting leaders or major military powers claim immunity.',
    legislationAndInstruments: [
      {
        name: 'Rome Statute of the International Criminal Court (1998) Arts 5–8bis',
        jurisdiction: 'International',
        detail: 'Defines genocide, crimes against humanity, war crimes, and the crime of aggression.',
      },
      {
        name: 'UN Convention against Transnational Organized Crime (UNTOC, 2000) & Palermo Protocol',
        jurisdiction: 'International',
        detail: 'Establishes global definitions and cooperation frameworks for transnational crime.',
      },
    ],
    cases: [
      {
        citation: 'Prosecutor v Thomas Lubanga Dyilo (ICC, 2012)',
        principle: 'First ICC conviction—war crimes for conscripting and using child soldiers under age 15 in the DRC.',
      },
      {
        citation: 'R v Tang (2008) 237 CLR 1',
        principle: 'First successful High Court slavery conviction under Div 270 Criminal Code Act 1995 (Cth) addressing transnational trafficking into Australia.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Human Rights Watch & International Committee of the Red Cross (ICRC)',
        type: 'NGO',
        impact: 'Documents war crimes and monitors Geneva Convention compliance in active conflict zones.',
      },
    ],
    nesaFraming: {
      directive: 'Define',
      judgement:
        'Clearly distinguish crimes against the international community (universal moral outrage, Rome Statute) from transnational crimes (cross-border organised offending, UNTOC).',
    },
    examPractice: {
      directive: 'Define',
      question: 'Distinguish between crimes against the international community and transnational crimes, giving examples of each. (4 marks)',
      marks: 4,
      scaffold: [
        'Define crimes against the international community (Rome Statute Arts 6–8bis: genocide, war crimes, crimes against humanity).',
        'Define transnational crimes (cross-border crimes: human trafficking, cybercrime, drug smuggling under UNTOC).',
        'Cite examples/cases (Lubanga; R v Tang).',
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
      'Domestic enforcement via AFP, extradition, and incorporated statutes is comparatively effective against transnational crime, whereas international enforcement via the ICC struggles against state sovereignty and lack of policing power.',
    keyConcepts: [
      {
        heading: 'Domestic Measures (Australia)',
        points: [
          'Statutory Incorporation: International Criminal Court Act 2002 (Cth) & Criminal Code Act 1995 (Cth) Div 268 incorporate Rome Statute crimes domestically (enabling complementarity); Divs 270–271 (trafficking), Part 9.1 (drugs), Part 10.7 (cybercrime), Anti-Money Laundering and Counter-Terrorism Financing Act 2006 (Cth).',
          'Law Enforcement Agencies: Australian Federal Police (AFP — international liaison network, Joint Cybercrime Coordination Centre), Australian Border Force (ABF), ASIO, and AUSTRAC.',
          'Extradition & Mutual Assistance: Extradition Act 1988 (Cth) & Mutual Assistance in Criminal Matters Act 1987 (Cth) govern surrendering fugitives and sharing evidence, subject to double criminality and refusal if facing the death penalty (s 22(3)(c)).',
        ],
      },
      {
        heading: 'International Measures',
        points: [
          'International Criminal Court (ICC): Permanent court (The Hague, operational 2002) prosecuting individuals on complementarity (only when states are unwilling or unable). Major powers (USA, Russia, China, India) are non-parties.',
          'Ad Hoc Tribunals: UNSC-created ICTY (Yugoslavia — convicted Karadžić and Mladić) and ICTR (Rwanda — Prosecutor v Akayesu (1998)).',
          'INTERPOL (196 member states): Facilitates intelligence sharing and Red Notices (relies on local police for arrest).',
          'Regional Hubs: Pacific Transnational Crime Network (PTCN) backed by AFP.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Evaluation of Domestic & International Measures',
      columns: ['Criterion', 'Strengths', 'Limitations'],
      rows: [
        ['State Sovereignty', 'Rome Statute complementarity respects domestic courts first; UNTOC harmonises laws.', 'Non-party superpowers (USA, China, Russia) reject ICC; rogue states refuse extradition.'],
        ['Enforceability', 'ICTY/ICTR/ICC ended total impunity for warlords (Lubanga, Karadžić).', 'ICC lacks a standing police force—unexecuted arrest warrants (Al-Bashir, Putin).'],
        ['Speed & Resources', 'AFP, AUSTRAC, and INTERPOL disrupt cyber/drug syndicates in real time.', 'ICC trials take years and billions for <15 core convictions; encrypted dark web aids transnational evasion.'],
        ['Non-Legal Action', 'NGOs (Amnesty, HRW, Bellingcat) gather open-source war crime evidence.', 'Zero coercive arrest or sanction authority.'],
      ],
    },
    tensionAnalysis:
      'Cross-border cyber surveillance, extradition, and universal jurisdiction advance global justice, yet clash with national sovereignty and individual protections against unfair foreign trials or the death penalty.',
    legislationAndInstruments: [
      {
        name: 'International Criminal Court Act 2002 (Cth) & Criminal Code Act 1995 (Cth) Div 268',
        jurisdiction: 'Commonwealth',
        detail: 'Enables Australia to prosecute Rome Statute crimes domestically and cooperate with ICC.',
      },
      {
        name: 'Extradition Act 1988 (Cth) & Mutual Assistance in Criminal Matters Act 1987 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Governs cross-border surrender of suspects (refusing death-penalty extradition under s 22(3)(c)) and evidence sharing.',
      },
      {
        name: 'Council of Europe Budapest Convention on Cybercrime (2001)',
        jurisdiction: 'International',
        detail: 'First international treaty coordinating cross-border cybercrime investigations (acceded by Australia in 2012).',
      },
    ],
    cases: [
      {
        citation: 'Prosecutor v Radovan Karadžić (ICTY, 2016 / 2019 Appeal)',
        principle: 'Convicted former Bosnian Serb leader of genocide at Srebrenica and crimes against humanity, showing ad hoc tribunal impact.',
      },
      {
        citation: 'Prosecutor v Jean-Paul Akayesu (ICTR, 1998)',
        principle: 'Landmark ruling defining systemic sexual violence as an act of genocide.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Bellingcat, Human Rights Watch & Investigative Journalists',
        type: 'Media',
        impact: 'Uses open-source satellite/digital forensics to document war crimes in Ukraine, Syria, and Myanmar for ICC investigators.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Domestic systems cooperating via INTERPOL and extradition are moderately to highly effective against transnational crime, whereas the ICC remains severely constrained against international atrocity crimes by state sovereignty and lack of enforcement power.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of domestic and international legal measures in dealing with international crime. (10 marks)',
      marks: 10,
      scaffold: [
        'Distinguish crimes against the international community vs transnational crime.',
        'Evaluate domestic measures (Criminal Code Divs 268, 270; Extradition Act 1988; AFP/AUSTRAC/PTCN).',
        'Evaluate international measures (ICC complementarity & Lubanga vs no police force, high cost, USA/Russia/China non-ratification; ICTY/ICTR; INTERPOL).',
        'Synthesise judgement contrasting higher transnational effectiveness against weaker international atrocity enforcement.',
      ],
    },
  },
];
