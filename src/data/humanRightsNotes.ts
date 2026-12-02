import { SyllabusDotPoint, SyllabusOverview } from '../types/syllabus';

export const HUMAN_RIGHTS_OVERVIEW: SyllabusOverview = {
  coursePart: 'Part II of the Core: Human Rights',
  weighting: '20% of HSC course time',
  principalFocus:
    'Through the use of a range of contemporary examples, students investigate the notion of human rights and assess the extent to which legal systems embody such human rights and promote them in practice.',
  themesAndChallenges: [
    'The changing understanding of the relationship between state sovereignty and human rights',
    'Issues of compliance and non-compliance in relation to human rights',
    'The development of human rights as a reflection of changing values and ethical standards',
    'The role of law reform in protecting human rights',
    'The effectiveness of legal and non-legal measures in protecting human rights',
  ],
};

export const SYLLABUS_GROUPS: { id: SyllabusDotPoint['groupId']; index: string; title: string }[] = [
  { id: 'nature', index: '01', title: 'Nature & Development of Human Rights' },
  { id: 'international', index: '02', title: 'Promoting & Enforcing: International' },
  { id: 'australia', index: '03', title: 'Promoting & Enforcing: Australia' },
  { id: 'contemporary', index: '04', title: 'Contemporary Issue: Human Trafficking & Slavery' },
];

export const HUMAN_RIGHTS_DOT_POINTS: SyllabusDotPoint[] = [
  {
    id: 'definition-of-human-rights',
    code: '1.1',
    groupId: 'nature',
    groupTitle: '1. The Nature and Development of Human Rights',
    syllabusTitle: 'The definition of human rights',
    learnTo: 'Define human rights.',
    nesaKeywords: ['Define', 'Outline'],
    summary:
      'Human rights are fundamental freedoms and entitlements inherent to every person simply by virtue of being human.',
    keyConcepts: [
      {
        heading: 'Core Legal Characteristics',
        points: [
          'Inherent: Birthright belonging to every human, not a revocable state grant.',
          'Inalienable: Cannot be surrendered, sold, or arbitrarily stripped by governments.',
          'Universal: Apply equally to every person everywhere regardless of status or nationality.',
          'Indivisible & Interdependent: All rights hold equal importance; breaching one undermines others.',
        ],
      },
      {
        heading: 'Generations of Human Rights (Vasak Framework)',
        points: [
          'First Generation (Civil & Political): Protect liberty and trials (life, speech, fair trial, no torture).',
          'Second Generation (Socio-Economic): Ensure material dignity (education, healthcare, fair pay, housing).',
          'Third Generation (Collective): Belong to peoples collectively (self-determination, environment, peace).',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Universal Declaration of Human Rights (1948)',
        jurisdiction: 'International',
        detail: 'Article 1 affirms all humans are born free and equal in dignity; Article 2 bars discrimination.',
      },
      {
        name: 'Charter of the United Nations (1945)',
        jurisdiction: 'International',
        detail: 'Articles 1(3), 55, and 56 commit member states to promoting universal human rights.',
      },
    ],
    cases: [
      {
        citation: 'Mabo v Queensland (No 2) (1992) 175 CLR 1',
        principle: 'International human rights norms (non-discrimination) legitimately inform Australian common law (Brennan J).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Amnesty International',
        type: 'NGO',
        impact: 'Monitors state compliance and campaigns against arbitrary rights abuses worldwide.',
      },
    ],
    nesaFraming: {
      directive: 'Define',
      judgement:
        'Anchor definitions in inherent, inalienable, universal, and indivisible qualities linked to the UN Charter (1945) and UDHR (1948).',
    },
    examPractice: {
      directive: 'Define',
      question: 'Define human rights and distinguish between individual and collective rights with reference to examples. (4 marks)',
      marks: 4,
      scaffold: [
        'State the four core qualities: inherent, inalienable, universal, indivisible.',
        'Illustrate individual rights (fair trial under ICCPR Art 14; education under ICESCR Art 13).',
        'Contrast collective rights belonging to peoples (self-determination under Common Art 1).',
      ],
    },
  },
  {
    id: 'abolition-of-slavery',
    code: '1.2a',
    groupId: 'nature',
    groupTitle: '1. The Nature and Development of Human Rights',
    syllabusTitle: 'Developing recognition: The abolition of slavery',
    learnTo: 'Outline how human rights have changed and developed over time; investigate the evolving recognition and importance of universal human rights.',
    nesaKeywords: ['Outline', 'Investigate'],
    summary:
      'Legal ownership and forced labour shifted from accepted global trade to a non-derogable jus cogens prohibition.',
    keyConcepts: [
      {
        heading: 'Historical Shift & Abolition Milestones',
        points: [
          'Chattel Slavery (16th–19th C): Transatlantic slave trade denied enslaved people legal personhood.',
          'British Statutory Abolition: Wilberforce’s campaign drove the Slave Trade Act 1807 (UK) and Slavery Abolition Act 1833 (UK).',
          'US Thirteenth Amendment (1865): Permanently abolished chattel slavery across the United States.',
          'Slavery Convention (1926): First League of Nations treaty outlawing slavery and the slave trade globally.',
          'Jus Cogens Norm: Freedom from slavery is absolute, though modern forced labour and debt bondage persist.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Slavery Abolition Act 1833 (UK)',
        jurisdiction: 'Comparative',
        detail: 'Emancipated enslaved people throughout the British Empire, including Australian colonies.',
      },
      {
        name: 'Slavery Convention (1926) & Supplementary Convention (1956)',
        jurisdiction: 'International',
        detail: 'Outlawed chattel slavery and extended prohibitions to debt bondage and serfdom.',
      },
      {
        name: 'UDHR (1948) Art 4 & ICCPR (1966) Art 8',
        jurisdiction: 'International',
        detail: 'Absolute prohibition on slavery, servitude, and forced or compulsory labour.',
      },
      {
        name: 'Criminal Code Act 1995 (Cth) Division 270',
        jurisdiction: 'Commonwealth',
        detail: 'Criminalises slavery, sexual servitude, deceptive recruiting, and forced labour in Australia.',
      },
    ],
    cases: [
      {
        citation: 'Somerset v Stewart (1772) 98 ER 499',
        principle: 'English common law does not support chattel slavery, catalysing abolitionism.',
      },
      {
        citation: 'R v Tang (2008) 237 CLR 1',
        principle: 'Upheld Div 270 Criminal Code; de facto control over liberty constitutes slavery.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Anti-Slavery International & Walk Free Foundation',
        type: 'NGO',
        impact: 'Publishes the Global Slavery Index (~50M affected) to drive legislative reform.',
      },
    ],
    nesaFraming: {
      directive: 'Outline',
      judgement:
        'Shifting ethics turned slavery into a jus cogens crime, yet modern forced labour shows incomplete enforcement.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline the development of the abolition of slavery as a recognised human right. (4 marks)',
      marks: 4,
      scaffold: [
        'Note lawful chattel slavery and Wilberforce’s abolition movement.',
        'Cite UK milestones (1807 Slave Trade Act, 1833 Slavery Abolition Act).',
        'Cite international treaties (1926 Slavery Convention, UDHR Art 4, ICCPR Art 8).',
        'Link to Australian law (Criminal Code Div 270; R v Tang (2008)).',
      ],
    },
  },
  {
    id: 'trade-unionism-labour-rights',
    code: '1.2b',
    groupId: 'nature',
    groupTitle: '1. The Nature and Development of Human Rights',
    syllabusTitle: 'Developing recognition: Trade unionism and labour rights',
    learnTo: 'Outline how human rights have changed and developed over time; investigate the evolving recognition and importance of universal human rights.',
    nesaKeywords: ['Outline', 'Investigate'],
    summary:
      'Industrial Revolution exploitation drove collective bargaining and safe work from criminalised strikes into statutory labour rights.',
    keyConcepts: [
      {
        heading: 'From Criminalisation to International Protection',
        points: [
          'Industrial Exploitation: 18th–19th century factories imposed child labour, 16-hour shifts, and low pay.',
          'Early Suppression: Combination Acts banned unions; Tolpuddle Martyrs (1834) were transported to Australia.',
          'Legal Recognition: Trade Union Act 1871 (UK) legalised unions; Australia’s 1890s strikes led to the 1904 Arbitration Act.',
          'ILO Formation (1919): Created under the Treaty of Versailles to set global labour conventions.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UDHR (1948) Articles 23 & 24',
        jurisdiction: 'International',
        detail: 'Protects right to work, fair pay, rest, and forming or joining trade unions.',
      },
      {
        name: 'ICESCR (1966) Articles 6–8',
        jurisdiction: 'International',
        detail: 'Codifies safe conditions, fair wages, union membership, and the right to strike.',
      },
      {
        name: 'Fair Work Act 2009 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Sets National Employment Standards, unfair dismissal rules, and collective bargaining.',
      },
    ],
    cases: [
      {
        citation: 'Ex parte H.V. McKay (Harvester Case) (1907) 2 CAR 1',
        principle: 'Established the legal benchmark of a "fair and reasonable" Australian living wage.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ACTU & International Trade Union Confederation',
        type: 'NGO',
        impact: 'Campaigns for minimum wage rises, safety enforcement, and gig-worker protections.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Union advocacy won statutory protections (Harvester Case, Fair Work Act 2009), though gig work and global supply chains challenge enforcement.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline how trade unionism contributed to the recognition of labour rights. (3 marks)',
      marks: 3,
      scaffold: [
        'Explain Industrial Revolution exploitation and early union bans.',
        'Trace legal milestones (Trade Union Act 1871, Harvester Case 1907, ILO 1919).',
        'Cite modern codification (UDHR Arts 23–24, ICESCR Arts 6–8, Fair Work Act 2009).',
      ],
    },
  },
  {
    id: 'universal-suffrage',
    code: '1.2c',
    groupId: 'nature',
    groupTitle: '1. The Nature and Development of Human Rights',
    syllabusTitle: 'Developing recognition: Universal suffrage',
    learnTo: 'Outline how human rights have changed and developed over time; investigate the evolving recognition and importance of universal human rights.',
    nesaKeywords: ['Outline', 'Investigate'],
    summary:
      'Universal suffrage guarantees all adult citizens the right to vote regardless of gender, property, race, or background.',
    keyConcepts: [
      {
        heading: 'Progressive Expansion of the Franchise',
        points: [
          'Property Restrictions: Early voting was limited to wealthy land-owning men until Chartist reforms.',
          'Women’s Suffrage: NZ led voting (1893); South Australia granted vote and parliament rights (1894); federal vote via 1902 Act.',
          'Indigenous Australians: Excluded federally until Commonwealth Electoral Act 1962 (Cth); compulsory from 1984.',
          'Youth Franchise: Australian federal voting age lowered from 21 to 18 in 1973.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UDHR (1948) Art 21 & ICCPR (1966) Art 25',
        jurisdiction: 'International',
        detail: 'Guarantees genuine periodic elections by universal and equal adult suffrage.',
      },
      {
        name: 'Commonwealth Franchise Act 1902 & Electoral Act 1918 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Extended federal voting to women (1902) and First Nations peoples (1962 amendment).',
      },
      {
        name: 'Australian Constitution ss 7 & 24',
        jurisdiction: 'Commonwealth',
        detail: 'Mandates Parliament be "directly chosen by the people", protecting adult suffrage.',
      },
    ],
    cases: [
      {
        citation: 'Roach v Electoral Commissioner (2007) 233 CLR 162',
        principle: 'Struck down blanket prisoner voting ban under ss 7 & 24 implied voting protection.',
      },
      {
        citation: 'Rowe v Electoral Commissioner (2010) 243 CLR 1',
        principle: 'Invalidated premature electoral roll closure restricting democratic participation.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Suffragettes (WSPU) & First Nations Voting Advocates',
        type: 'NGO',
        impact: 'Grassroots petitions and protests forced parliamentary franchise expansion.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Even in democracies, universal suffrage relies on High Court vigilance (Roach, Rowe) to block legislative disenfranchisement.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline the evolution of universal suffrage in Australia and internationally. (4 marks)',
      marks: 4,
      scaffold: [
        'Define universal suffrage and early property-owning male restrictions.',
        'Trace women’s suffrage (SA 1894, Cth 1902) and Indigenous suffrage (1962).',
        'Cite international treaties (UDHR Art 21, ICCPR Art 25).',
        'Note High Court protection under ss 7 & 24 (Roach (2007)).',
      ],
    },
  },
  {
    id: 'universal-education',
    code: '1.2d',
    groupId: 'nature',
    groupTitle: '1. The Nature and Development of Human Rights',
    syllabusTitle: 'Developing recognition: Universal education',
    learnTo: 'Outline how human rights have changed and developed over time; investigate the evolving recognition and importance of universal human rights.',
    nesaKeywords: ['Outline', 'Investigate'],
    summary:
      'Universal education entitles all children to free, compulsory primary schooling and equal access to secondary and higher education.',
    keyConcepts: [
      {
        heading: 'Evolution from Elite Privilege to Global Entitlement',
        points: [
          'Pre-19th Century Access: Formal schooling was largely confined to church elites and wealthy males.',
          'Industrial Demand: Expanding democracy and industry required a literate, skilled public.',
          'Public Instruction Act 1880 (NSW): Made NSW primary schooling free, secular, and compulsory (ages 6–14).',
          'Modern NSW Requirement: Education Act 1990 (NSW) mandates schooling or approved training to age 17.',
          'Global Equity Gap: UNESCO reports >240M youth remain out of school due to conflict and poverty.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Public Instruction Act 1880 & Education Act 1990 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Established free, secular, compulsory NSW schooling; modern Act mandates learning to 17.',
      },
      {
        name: 'UDHR (1948) Art 26 & ICESCR (1966) Arts 13–14',
        jurisdiction: 'International',
        detail: 'Mandates free compulsory primary schooling and accessible secondary/tertiary education.',
      },
      {
        name: 'Convention on the Rights of the Child (CROC, 1989) Art 28',
        jurisdiction: 'International',
        detail: 'Requires state parties to guarantee equal educational access and curb drop-outs.',
      },
    ],
    cases: [
      {
        citation: 'Brown v Board of Education of Topeka 347 US 483 (1954)',
        principle: 'Comparative ruling holding racially segregated public schooling violates equal rights.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Malala Fund & UNICEF',
        type: 'NGO',
        impact: 'Advances girls’ secondary education globally and tracks UN SDG 4 progress.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Education is a multiplier right (ICESCR Art 13) essential for civic equality, yet conflict and poverty still limit global access.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Explain why universal education is recognised as a fundamental human right and identify key legal protections. (4 marks)',
      marks: 4,
      scaffold: [
        'Explain shift from church/elite privilege to state-funded compulsory schooling.',
        'Cite NSW milestones (Public Instruction Act 1880; Education Act 1990).',
        'Cite international protections (UDHR Art 26, ICESCR Art 13, CROC Art 28).',
        'Note ongoing global barriers (poverty, conflict, gender exclusion).',
      ],
    },
  },
  {
    id: 'self-determination',
    code: '1.2e',
    groupId: 'nature',
    groupTitle: '1. The Nature and Development of Human Rights',
    syllabusTitle: 'Developing recognition: Self-determination',
    learnTo: 'Outline how human rights have changed and developed over time; investigate the evolving recognition and importance of universal human rights.',
    nesaKeywords: ['Outline', 'Investigate'],
    summary:
      'Self-determination is the collective right of peoples to freely choose their political status and pursue economic and cultural development.',
    keyConcepts: [
      {
        heading: 'Decolonisation & Indigenous Self-Determination',
        points: [
          'Collective Right: Belongs to "peoples" as a third-generation right rather than isolated individuals.',
          'Post-1945 Decolonisation: UN Charter drove independence movements across Asia, Africa, and the Pacific.',
          'External vs Internal Forms: External ends colonial rule; internal grants Indigenous autonomy within an existing state.',
          'Native Title & Voice Limits: Reflected in native title and state treaty talks despite UNDRIP soft law and the 2023 Voice defeat.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UN Charter (1945) Art 1(2)',
        jurisdiction: 'International',
        detail: 'Establishes equal rights and self-determination of peoples as a core UN purpose.',
      },
      {
        name: 'ICCPR (1966) Art 1 & ICESCR (1966) Art 1',
        jurisdiction: 'International',
        detail: 'Common Article 1 obliges states to promote and respect self-determination.',
      },
      {
        name: 'UN Declaration on the Rights of Indigenous Peoples (UNDRIP, 2007)',
        jurisdiction: 'International',
        detail: 'Article 3 affirms Indigenous self-determination; endorsed by Australia in 2009 (soft law).',
      },
      {
        name: 'Native Title Act 1993 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Recognises traditional Indigenous land and water rights following Mabo (No 2).',
      },
    ],
    cases: [
      {
        citation: 'Mabo v Queensland (No 2) (1992) 175 CLR 1',
        principle: 'Rejected terra nullius and recognised native title under Australian common law.',
      },
      {
        citation: 'Love v Commonwealth; Thoms v Commonwealth (2020) 270 CLR 152',
        principle: 'Aboriginal Australians with tripartite cultural connection cannot be constitutional "aliens".',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Uluru Dialogue & First Nations Advocacy',
        type: 'NGO',
        impact: 'Championed Voice, Treaty, and Truth under the Uluru Statement from the Heart.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'External decolonisation largely succeeded, while internal Indigenous self-determination remains limited by non-binding soft law like UNDRIP.',
    },
    examPractice: {
      directive: 'Investigate',
      question: 'Explain how the right to self-determination differs from individual rights and evaluate its recognition in Australia. (6 marks)',
      marks: 6,
      scaffold: [
        'Define collective nature under UN Charter Art 1(2) and Common Art 1 of ICCPR/ICESCR.',
        'Distinguish external (independence) vs internal self-determination (autonomy).',
        'Evaluate Australian recognition (Mabo, Native Title Act 1993, UNDRIP 2009, Love (2020)).',
        'Note limits (UNDRIP non-binding; 2023 Voice referendum defeat).',
      ],
    },
  },
  {
    id: 'environmental-rights',
    code: '1.2f',
    groupId: 'nature',
    groupTitle: '1. The Nature and Development of Human Rights',
    syllabusTitle: 'Developing recognition: Environmental rights',
    learnTo: 'Outline how human rights have changed and developed over time; investigate the evolving recognition and importance of universal human rights.',
    nesaKeywords: ['Outline', 'Investigate'],
    summary:
      'Environmental rights link a clean, sustainable ecosystem directly to human life, health, and intergenerational equity.',
    keyConcepts: [
      {
        heading: 'Emergence & Enforceability Challenges',
        points: [
          'Third-Generation Evolution: Omitted from 1948 UDHR; grew from transboundary pollution and climate crises.',
          'Intergenerational Equity: Duty of present generations to preserve environmental health for future people.',
          'UNGA Resolution 76/300 (2022): Formally recognised a clean, healthy, sustainable environment as a human right.',
          'Regional vs Global Law: Regional treaties (African Charter Art 24) outpace voluntary global climate pledges.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Stockholm Declaration (1972) & Rio Declaration (1992)',
        jurisdiction: 'International',
        detail: 'Early soft-law texts tying environmental protection to human dignity and sustainability.',
      },
      {
        name: 'Paris Agreement (2015) under UNFCCC',
        jurisdiction: 'International',
        detail: 'Binding climate treaty (<2°C / 1.5°C goal), though national targets lack punitive sanctions.',
      },
      {
        name: 'UNGA Resolution 76/300 (2022)',
        jurisdiction: 'International',
        detail: 'Recognised the human right to a clean, healthy, and sustainable environment (soft law).',
      },
      {
        name: 'Climate Change Act 2022 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Enshrines Australia’s 43% emissions cut by 2030 and net zero target by 2050.',
      },
    ],
    cases: [
      {
        citation: 'Daniel Billy et al v Australia (Torres Strait Islanders Case) (UNHRC, 2022)',
        principle: 'Inadequate climate adaptation violated Torres Strait Islanders’ ICCPR Arts 17 & 27 rights.',
      },
      {
        citation: 'Gloucester Resources Ltd v Minister for Planning [2019] NSWLEC 7',
        principle: 'Refused Rocky Hill coal mine citing Scope 3 climate harms and intergenerational equity.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Environmental Defenders Office (EDO) & Greenpeace',
        type: 'NGO',
        impact: 'Pursues strategic climate litigation to force government and corporate accountability.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Without a standalone global covenant, strategic litigation tying climate harm to ICCPR rights (Daniel Billy) drives accountability.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline the development of environmental rights and explain one barrier to their enforcement. (4 marks)',
      marks: 4,
      scaffold: [
        'Define environmental rights and intergenerational equity.',
        'Trace milestones: Stockholm 1972, Rio 1992, Paris 2015, UNGA Res 76/300 (2022).',
        'Cite Daniel Billy v Australia (2022) or Gloucester Resources [2019].',
        'Explain sovereignty/voluntary target barriers to enforcement.',
      ],
    },
  },
  {
    id: 'peace-rights',
    code: '1.2g',
    groupId: 'nature',
    groupTitle: '1. The Nature and Development of Human Rights',
    syllabusTitle: 'Developing recognition: Peace rights',
    learnTo: 'Outline how human rights have changed and developed over time; investigate the evolving recognition and importance of universal human rights.',
    nesaKeywords: ['Outline', 'Investigate'],
    summary:
      'Peace rights affirm every person’s entitlement to live free from war and aggression under post-1945 bans on armed force.',
    keyConcepts: [
      {
        heading: 'Development Since 1945',
        points: [
          'League of Nations (1919): First multilateral body formed to prevent war, though fatally weak.',
          'UN Charter Art 2(4): Bans threat or use of force except for self-defence (Art 51) or UNSC mandate.',
          'UN Peace Declarations (1984 & 2016): Affirm peace as an entitlement, though non-binding soft law.',
          'Crime of Aggression (2018): Kampala Amendments allow ICC prosecution of illegal wars (limited reach).',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UN Charter (1945) Arts 1(1), 2(3), 2(4), 51',
        jurisdiction: 'International',
        detail: 'Mandates peaceful dispute resolution and prohibits aggressive armed force.',
      },
      {
        name: 'UN Declarations on the Right to Peace (1984 & 2016)',
        jurisdiction: 'International',
        detail: 'Proclaims that peoples have a sacred right to peace (non-binding soft law).',
      },
      {
        name: 'Treaty on the Prohibition of Nuclear Weapons (TPNW, 2017)',
        jurisdiction: 'International',
        detail: 'Bans nuclear weapons (in force 2021); nuclear powers and Australia have not ratified.',
      },
    ],
    cases: [
      {
        citation: 'Nicaragua v United States of America [1986] ICJ Rep 14',
        principle: 'Confirmed prohibition on use of force is binding customary international law.',
      },
      {
        citation: 'Ukraine v Russian Federation (ICJ Provisional Measures, 2022)',
        principle: 'ICJ ordered Russia to halt military action, showing enforcement limits against P5 powers.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'International Campaign to Abolish Nuclear Weapons (ICAN)',
        type: 'NGO',
        impact: 'Australian-founded coalition awarded the 2017 Nobel Peace Prize for achieving the TPNW.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Strict UN Charter rules against aggression are repeatedly undermined by P5 veto paralysis and major-power defiance.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline the legal foundations of peace rights and assess one challenge to their enforcement. (4 marks)',
      marks: 4,
      scaffold: [
        'Cite UN Charter Arts 1(1) & 2(4), plus 1984/2016 UN Peace Declarations.',
        'Reference Nicaragua v USA [1986] and Rome Statute Crime of Aggression.',
        'Assess P5 Security Council veto deadlock and defiance (Ukraine v Russia 2022).',
      ],
    },
  },
  {
    id: 'formal-statements-udhr',
    code: '1.3a',
    groupId: 'nature',
    groupTitle: '1. The Nature and Development of Human Rights',
    syllabusTitle: 'Formal statements: Universal Declaration of Human Rights (UDHR)',
    learnTo: 'Examine major human rights documents and explain their contribution to the development of human rights.',
    nesaKeywords: ['Examine', 'Explain'],
    summary:
      'Adopted in 1948, the UDHR sets out 30 foundational human rights and inspired over 200 treaties and constitutions.',
    keyConcepts: [
      {
        heading: 'Contribution & Legal Status',
        points: [
          'Post-WWII Creation: Drafted under Eleanor Roosevelt and adopted on 10 December 1948 (48–0, 8 abstentions).',
          'Comprehensive 30 Articles: Spans civil/political rights (Arts 3–21) and socio-economic rights (Arts 22–27).',
          'Soft Law Paradox: Non-binding status secured broad 1948 adoption before inspiring binding treaties.',
          'Customary Crystallisation: Core bans (torture, slavery) have matured into binding customary international law.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Universal Declaration of Human Rights (1948)',
        jurisdiction: 'International',
        detail: '30 Articles establishing universal baseline standards (Art 3 life, Art 5 no torture, Art 14 asylum).',
      },
    ],
    cases: [
      {
        citation: 'Filártiga v Peña-Irala 630 F 2d 876 (2d Cir 1980)',
        principle: 'Recognised UDHR’s prohibition of torture as binding customary international law.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Human Rights Watch & UN Information Centres',
        type: 'NGO',
        impact: 'Uses the 30 UDHR articles as a global moral benchmark to expose state abuses.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'The UDHR’s non-binding status enabled global consensus in 1948 and anchored the International Bill of Rights, though binding covenants were needed for enforcement.',
    },
    examPractice: {
      directive: 'Examine',
      question: 'Examine the contribution of the Universal Declaration of Human Rights (1948) to the development of human rights. (5 marks)',
      marks: 5,
      scaffold: [
        'Explain post-WWII context and 1948 adoption of 30 Articles.',
        'Explain soft-law status and why it enabled broad initial agreement.',
        'Detail legacy: International Bill of Rights (ICCPR/ICESCR), domestic constitutions, and customary norms.',
      ],
    },
  },
  {
    id: 'formal-statements-iccpr',
    code: '1.3b',
    groupId: 'nature',
    groupTitle: '1. The Nature and Development of Human Rights',
    syllabusTitle: 'Formal statements: International Covenant on Civil and Political Rights (ICCPR)',
    learnTo: 'Examine major human rights documents and explain their contribution to the development of human rights.',
    nesaKeywords: ['Examine', 'Explain'],
    summary:
      'In force since 1976, the ICCPR legally binds ratifying states to immediately uphold first-generation civil and political freedoms.',
    keyConcepts: [
      {
        heading: 'Key Rights, Obligations & Oversight',
        points: [
          'First-Generation Protections: Life (Art 6), no torture (Art 7), fair trial (Art 14), expression (Art 19), voting (Art 25).',
          'International Bill of Rights: Forms the binding civil/political pillar alongside UDHR (1948) and ICESCR (1966) (ratified 1980).',
          'UN Human Rights Committee (HRC): Audits state reports and hears First Optional Protocol complaints (Australia ratified 1991).',
          'Second Optional Protocol (1989): Commits ratifying parties (Australia 1990) to abolishing the death penalty.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'International Covenant on Civil and Political Rights (1966)',
        jurisdiction: 'International',
        detail: 'Immediate binding duty on states to protect civil/political rights; non-derogable core (Art 4).',
      },
      {
        name: 'First & Second Optional Protocols to the ICCPR',
        jurisdiction: 'International',
        detail: 'First allows individual UN complaints; Second abolishes capital punishment.',
      },
    ],
    cases: [
      {
        citation: 'Toonen v Australia (UNHRC Communication No. 488/1992, 1994)',
        principle: 'Tasmanian anti-gay laws breached ICCPR Arts 17 & 26, prompting the Human Rights (Sexual Conduct) Act 1994 (Cth).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Human Rights Law Centre (HRLC)',
        type: 'NGO',
        impact: 'Assists Australians in bringing individual complaints before the UN Human Rights Committee.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'The ICCPR turned civil/political ideals into binding treaty law and individual petitions, though Committee "views" remain non-coercive.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how the ICCPR promotes and enforces human rights, using an Australian example. (5 marks)',
      marks: 5,
      scaffold: [
        'Identify ICCPR (1966/1976) protecting 1st-generation rights (Arts 6, 7, 14, 17, 25).',
        'Explain UN Human Rights Committee (HRC) monitoring and First Optional Protocol individual petitions.',
        'Apply Toonen v Australia (1994) leading to Human Rights (Sexual Conduct) Act 1994 (Cth).',
        'Note non-enforceable limitation of Committee views.',
      ],
    },
  },
  {
    id: 'formal-statements-icescr',
    code: '1.3c',
    groupId: 'nature',
    groupTitle: '1. The Nature and Development of Human Rights',
    syllabusTitle: 'Formal statements: International Covenant on Economic, Social and Cultural Rights (ICESCR)',
    learnTo: 'Examine major human rights documents and explain their contribution to the development of human rights.',
    nesaKeywords: ['Examine', 'Explain'],
    summary:
      'In force since 1976, the ICESCR binds states to progressively realise second-generation socio-economic rights using maximum available resources.',
    keyConcepts: [
      {
        heading: 'Progressive Realisation & Significance',
        points: [
          'Second-Generation Rights: Fair work (Arts 6–8), social security (Art 9), housing/food (Art 11), health (Art 12), education (Art 13).',
          'Progressive Realisation (Art 2): Requires steps "to the maximum of available resources" rather than instant results.',
          'Optional Protocol (2008): Enables individual CESCR complaints, though Australia has NOT ratified it.',
          'International Bill of Rights: Formed collectively by the UDHR (1948), ICCPR (1966), and ICESCR (1966).',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'International Covenant on Economic, Social and Cultural Rights (1966)',
        jurisdiction: 'International',
        detail: 'Ratified by Australia in 1975; mandates progressive realisation of socio-economic rights.',
      },
      {
        name: 'Optional Protocol to the ICESCR (2008)',
        jurisdiction: 'International',
        detail: 'Creates individual CESCR complaints; Australia has neither signed nor ratified.',
      },
    ],
    cases: [
      {
        citation: 'Government of the Republic of South Africa v Grootboom [2000] ZACC 19',
        principle: 'Socio-economic housing rights require reasonable, progressive state programs for the vulnerable.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ACOSS & Oxfam Australia',
        type: 'NGO',
        impact: 'Files UN CESCR shadow reports exposing housing, poverty, and welfare gaps in Australia.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'ICESCR completed the International Bill of Rights, yet "progressive realisation" wording and unratified complaints weaken Australian accountability.',
    },
    examPractice: {
      directive: 'Examine',
      question: 'Compare the contribution of the ICCPR and ICESCR as parts of the International Bill of Rights. (6 marks)',
      marks: 6,
      scaffold: [
        'Define the International Bill of Rights (UDHR + ICCPR + ICESCR).',
        'Contrast protected rights (1st-generation civil/political vs 2nd-generation socio-economic).',
        'Contrast compliance duty (immediate respect vs Art 2 progressive realisation).',
        'Contrast Australian complaint access (ICCPR First Optional Protocol ratified vs ICESCR unratified).',
      ],
    },
  },
  {
    id: 'international-state-sovereignty',
    code: '2.1a',
    groupId: 'international',
    groupTitle: '2. Promoting and Enforcing Human Rights — International',
    syllabusTitle: 'State sovereignty',
    learnTo: 'Assess the role of state sovereignty in promoting and enforcing human rights.',
    nesaKeywords: ['Assess', 'Evaluate'],
    summary:
      'State sovereignty gives each nation supreme authority over its territory—acting as both the engine for domestic enforcement and the biggest shield against intervention.',
    keyConcepts: [
      {
        heading: 'Dual Role: Shield vs Sword',
        points: [
          'Montevideo Criteria (1933): Permanent population, defined territory, effective government, capacity for relations.',
          'Positive Role (Promoter): Only sovereign states ratify treaties, enact statutes, and fund domestic courts.',
          'Negative Role (Barrier): States invoke UN Charter Art 2(7) non-interference to ignore treaties, ICJ orders, or UN inquiries.',
          'Responsibility to Protect (R2P, 2005): Reframed sovereignty as conditional; Libya (UNSC Res 1973) succeeded while P5 vetoes paralysed Syria.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UN Charter (1945) Article 2(1) & Article 2(7)',
        jurisdiction: 'International',
        detail: 'Affirms sovereign equality and bars UN interference in domestic matters outside Chapter VII.',
      },
      {
        name: '2005 World Summit Outcome (R2P Paragraphs 138–139)',
        jurisdiction: 'International',
        detail: 'Defines the three pillars of the Responsibility to Protect against mass atrocities.',
      },
    ],
    cases: [
      {
        citation: 'The Gambia v Myanmar (ICJ Provisional Measures, 2020)',
        principle: 'Ordered Myanmar to prevent Rohingya genocide under erga omnes treaty duties despite sovereignty objections.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'International Crisis Group & Human Rights Watch',
        type: 'NGO',
        impact: 'Documents atrocities to counter governments hiding abuses behind state sovereignty.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'State sovereignty is a double-edged sword: essential for enforceable domestic statutes, yet the primary obstacle when states reject accountability.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the role of state sovereignty in promoting and enforcing human rights. (8 marks)',
      marks: 8,
      scaffold: [
        'Define sovereignty (UN Charter Art 2(1), Montevideo Convention 1933).',
        'Assess positive role (ratification, domestic statutes like Australia’s RDA 1975).',
        'Assess negative role (non-ratification, reservations, defiance of UN/ICJ orders).',
        'Evaluate R2P (2005) balancing sovereignty with intervention (Libya 2011 vs Syria veto deadlock).',
      ],
    },
  },
  {
    id: 'international-un-igos',
    code: '2.1b',
    groupId: 'international',
    groupTitle: '2. Promoting and Enforcing Human Rights — International',
    syllabusTitle: 'Roles of the United Nations and Intergovernmental Organisations (IGOs)',
    learnTo: 'Evaluate the effectiveness of international responses in promoting and enforcing human rights.',
    nesaKeywords: ['Evaluate', 'Examine'],
    summary:
      'The UN and regional IGOs set universal norms and audit compliance, though enforcement remains uneven due to Security Council vetoes.',
    keyConcepts: [
      {
        heading: 'The United Nations (UN) Organs',
        points: [
          'UN General Assembly (UNGA): Passes norm-setting declarations (UDHR, UNDRIP), though resolutions lack binding force.',
          'UN Security Council (UNSC): Issues binding Chapter VII sanctions and ICC referrals, often blocked by P5 vetoes.',
          'UN Human Rights Council (UNHRC): Runs Universal Periodic Review (UPR) every 4.5 years (2021 review urged Australia to raise criminal age to 14).',
          'OHCHR Secretariat: Coordinates treaty bodies and dispatches global human rights field monitors.',
        ],
      },
      {
        heading: 'Intergovernmental Organisations (IGOs)',
        points: [
          'Council of Europe (ECtHR): Enforces the binding European Convention (1950)—strongest regional model.',
          'European Union (EU): Ties membership (Copenhagen Criteria) and funding to Charter of Fundamental Rights compliance.',
          'African Union (AU): Operates the African Charter and African Court to adjudicate regional violations.',
          'Commonwealth of Nations: Suspends members for severe democracy/rights breaches (e.g. Zimbabwe, Fiji).',
          'ASEAN (AICHR): Weak enforcement due to strict "non-interference" consensus rules (e.g. Myanmar).',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UN Charter (1945) Chapter VII',
        jurisdiction: 'International',
        detail: 'Authorises binding UNSC sanctions, peacekeeping, or military force for security threats.',
      },
      {
        name: 'European Convention on Human Rights (1950)',
        jurisdiction: 'Comparative',
        detail: 'Binding regional treaty allowing individual petitions directly to the ECtHR.',
      },
    ],
    cases: [
      {
        citation: 'Opuz v Turkey (ECtHR, 2009)',
        principle: 'Regional European Court held state failure to protect domestic violence victims breached Arts 2, 3 & 14.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'UN Special Rapporteurs & Election Monitors',
        type: 'IGO / Body',
        impact: 'Independent thematic reporting creates diplomatic pressure and shapes international norms.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'UN and regional bodies excel at standard-setting (ECtHR, UPR), yet enforce poorly against major powers due to P5 vetoes and non-interference rules.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of the United Nations and intergovernmental organisations in promoting and enforcing human rights. (8 marks)',
      marks: 8,
      scaffold: [
        'Evaluate UN organs: UNGA (soft law), UNHRC/UPR (peer review vs politicisation), UNSC (Chapter VII vs P5 veto).',
        'Compare regional IGOs: Council of Europe/ECtHR (strong) vs ASEAN/AICHR (non-interference) & Commonwealth suspensions.',
        'Deliver explicit balanced evaluation separating promotion from enforcement.',
      ],
    },
  },
  {
    id: 'international-courts-ngos-media',
    code: '2.1c',
    groupId: 'international',
    groupTitle: '2. Promoting and Enforcing Human Rights — International',
    syllabusTitle: 'Roles of courts, tribunals, statutory authorities, NGOs, and the media',
    learnTo: 'Evaluate the effectiveness of international responses in promoting and enforcing human rights.',
    nesaKeywords: ['Evaluate', 'Assess'],
    summary:
      'International courts prosecute atrocity crimes and state disputes while treaty bodies, NGOs, and media expose abuses and build compliance pressure.',
    keyConcepts: [
      {
        heading: 'Courts, Tribunals & Independent Statutory Authorities',
        points: [
          'International Court of Justice (ICJ): Hears state-vs-state disputes only; relies on state consent and UNSC enforcement.',
          'International Criminal Court (ICC): Rome Statute (1998) prosecutes individuals via complementarity; US, China, Russia, India absent.',
          'Ad Hoc Tribunals (ICTY & ICTR): Pioneered genocide and sexual-violence convictions in Yugoslavia and Rwanda.',
          'UN Treaty Bodies (HRC, CESCR, CROC): Audit state reports and complaints, issuing non-binding "views".',
        ],
      },
      {
        heading: 'Non-Government Organisations (NGOs) & The Media',
        points: [
          'NGOs (Amnesty, HRW, ICRC): Conduct investigations, file shadow reports, and oversee Geneva Conventions without coercive power.',
          'The Media: Names and shames violators via investigative journalism, though limited by censorship and compassion fatigue.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Rome Statute of the International Criminal Court (1998)',
        jurisdiction: 'International',
        detail: 'Grants ICC jurisdiction over genocide, crimes against humanity, war crimes, and aggression.',
      },
      {
        name: 'Statute of the International Court of Justice (1945)',
        jurisdiction: 'International',
        detail: 'Restricts contentious ICJ rulings to states that consent to jurisdiction.',
      },
    ],
    cases: [
      {
        citation: 'Prosecutor v Thomas Lubanga Dyilo (ICC, 2012)',
        principle: 'First ICC conviction—found militia leader guilty of war crimes using child soldiers.',
      },
      {
        citation: 'South Africa v Israel (ICJ Provisional Measures, 2024)',
        principle: 'Illustrated ICJ Genocide Convention orders alongside practical state compliance limits.',
      },
      {
        citation: 'Prosecutor v Jean-Paul Akayesu (ICTR, 1998)',
        principle: 'Landmark ICTR judgment defining systemic rape and sexual violence as genocide.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ICRC & Amnesty International',
        type: 'NGO',
        impact: 'ICRC inspects POW camps under Geneva Conventions; Amnesty campaigns for political prisoners.',
      },
      {
        actor: 'Investigative Journalism (Reuters, BBC, Bellingcat)',
        type: 'Media',
        impact: 'Uses open-source intelligence to document atrocity crimes for ICC prosecutors.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Courts ended total impunity (Lubanga, Akayesu), yet non-party powers and zero global policing mean enforcement relies heavily on NGO/media pressure.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of international courts, tribunals, NGOs, and the media in enforcing human rights. (10 marks)',
      marks: 10,
      scaffold: [
        'Evaluate ICJ (state consent, advisory role) and ICC (complementarity, Lubanga vs non-party superpowers & cost).',
        'Evaluate UN Treaty Bodies (Toonen, non-binding views).',
        'Evaluate NGOs (ICRC, HRW) and Media (naming/shaming vs censorship/safety risks).',
      ],
    },
  },
  {
    id: 'australia-incorporation',
    code: '2.2a',
    groupId: 'australia',
    groupTitle: '2. Promoting and Enforcing Human Rights — Australia',
    syllabusTitle: 'The incorporation of human rights into domestic law',
    learnTo: 'Outline how human rights are incorporated into Australian domestic law.',
    nesaKeywords: ['Outline', 'Explain'],
    summary:
      'Australia is a dualist system: ratified human rights treaties only become enforceable domestic law once Parliament passes legislation.',
    keyConcepts: [
      {
        heading: 'Three-Stage Treaty Incorporation Process',
        points: [
          'Signing (Stage 1): Executive signs treaty signalling intent, without creating enforceable domestic rights.',
          'Ratification (Stage 2): Executive binds Australia internationally after Joint Standing Committee on Treaties (JSCOT) review.',
          'Domestic Enactment (Stage 3): Parliament passes statute under s 51(xxix) external affairs power for domestic force.',
          'Dualist vs Monist Systems: Monist nations (France, Netherlands) give ratified treaties automatic domestic effect.',
          'Unincorporated Treaties: Treaties like CROC guide statutory ambiguity, but cannot override clear domestic statutes.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Australian Constitution s 61 & s 51(xxix)',
        jurisdiction: 'Commonwealth',
        detail: 'Executive ratifies treaties (s 61); Parliament incorporates them under external affairs (s 51(xxix)).',
      },
      {
        name: 'Racial Discrimination Act 1975 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Domestically incorporates the International Convention on Racial Discrimination (ICERD).',
      },
    ],
    cases: [
      {
        citation: 'Minister for Immigration and Ethnic Affairs v Teoh (1995) 183 CLR 273',
        principle: 'Ratifying an unincorporated treaty (CROC) creates a "legitimate expectation" in decisions.',
      },
      {
        citation: 'Commonwealth v Tasmania (Tasmanian Dam Case) (1983) 158 CLR 1',
        principle: 'Confirmed Parliament can use s 51(xxix) external affairs to implement bona fide treaties.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ALRC & Law Council of Australia',
        type: 'NGO',
        impact: 'Audits federal laws against ratified treaties and recommends domestic incorporation.',
      },
    ],
    nesaFraming: {
      directive: 'Outline',
      judgement:
        'Dualism explains why Australia can ratify treaties like ICESCR and CROC while leaving major gaps in enforceable domestic remedies.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline how international human rights are incorporated into Australian domestic law. (4 marks)',
      marks: 4,
      scaffold: [
        'Define Australia as a dualist system (contrasted with monism).',
        'Outline signing (Executive), ratification (JSCOT), and statutory enactment (s 51(xxix)).',
        'Contrast incorporated law (RDA 1975) with unincorporated treaties (CROC, Teoh).',
      ],
    },
  },
  {
    id: 'australia-constitution-statute-common-law',
    code: '2.2b',
    groupId: 'australia',
    groupTitle: '2. Promoting and Enforcing Human Rights — Australia',
    syllabusTitle: 'Roles of the Constitution, statute law, and common law',
    learnTo: 'Evaluate the effectiveness of Australian responses in promoting and enforcing human rights.',
    nesaKeywords: ['Evaluate', 'Examine'],
    summary:
      'Without a federal Bill of Rights, Australia protects rights via narrow constitutional guarantees, structural powers, statutes, and common law.',
    keyConcepts: [
      {
        heading: 'The Australian Constitution',
        points: [
          'Five Express Rights: Vote (s 41—narrowed in Sipka), property on just terms (s 51(xxxi)), jury trial (s 80), religion (s 116), interstate equality (s 117).',
          'Implied Rights: Inferred political communication (Lange—not a personal right) and voting protection (Roach, Rowe) from ss 7 & 24.',
          'Separation of Powers: Chapters I–III keep an independent High Court checking legislative and executive overreach.',
          'Division of Powers (s 51(xxix)): Lets Commonwealth implement treaties overriding inconsistent state laws (s 109).',
        ],
      },
      {
        heading: 'Statute Law & Common Law',
        points: [
          'Statute Law: Main protection engine (RDA 1975, Fair Work Act 2009), though Parliament can amend or repeal rights anytime.',
          'Common Law: Principle of Legality protects core rights (Mabo, Dietrich) unless overridden by clear statute.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Australian Constitution (1901) ss 7, 24, 51(xxix), 80, 116, 117',
        jurisdiction: 'Commonwealth',
        detail: 'Provides entrenched separation of powers and five narrow express rights.',
      },
      {
        name: 'Federal Anti-Discrimination Acts (RDA 1975, SDA 1984, DDA 1992, ADA 2004)',
        jurisdiction: 'Commonwealth',
        detail: 'Core federal statutory protections against race, sex, disability, and age discrimination.',
      },
      {
        name: 'Anti-Discrimination Act 1977 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Outlaws discrimination across NSW employment, education, accommodation, and services.',
      },
    ],
    cases: [
      {
        citation: 'Lange v Australian Broadcasting Corporation (1997) 189 CLR 520',
        principle: 'Confirmed implied freedom of political communication (not a personal right) under ss 7 & 24 using a two-limb test.',
      },
      {
        citation: 'Dietrich v The Queen (1992) 177 CLR 292',
        principle: 'Common law fair-trial stay applies if indigent accused lacks counsel in serious trials.',
      },
      {
        citation: 'Maloney v The Queen (2013) 252 CLR 168',
        principle: 'Upheld Palm Island alcohol restrictions as a valid "special measure" under the RDA.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Gilbert + Tobin Centre of Public Law',
        type: 'NGO',
        impact: 'Publishes constitutional research advocating stronger statutory and entrenched protections.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Australia’s "patchwork" framework works well for most citizens, yet leaves vulnerable minorities exposed to parliamentary override.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of the Australian Constitution, statute law, and common law in protecting human rights. (10 marks)',
      marks: 10,
      scaffold: [
        'Evaluate Constitution: 5 narrow express rights, implied rights (Lange, Roach), separation & division of powers.',
        'Evaluate statutes (RDA 1975, SDA 1984) vs vulnerability to parliamentary repeal/suspension.',
        'Evaluate common law (Principle of Legality, Mabo, Dietrich) vs statutory override.',
      ],
    },
  },
  {
    id: 'australia-courts-ahrc-ngos-media',
    code: '2.2c',
    groupId: 'australia',
    groupTitle: '2. Promoting and Enforcing Human Rights — Australia',
    syllabusTitle: 'Roles of courts and tribunals, the AHRC, NGOs, and the media',
    learnTo: 'Evaluate the effectiveness of Australian responses in promoting and enforcing human rights.',
    nesaKeywords: ['Evaluate', 'Assess'],
    summary:
      'Australian courts deliver binding orders, the AHRC investigates and conciliates complaints, and NGOs plus investigative media spur reform.',
    keyConcepts: [
      {
        heading: 'Courts, Tribunals & the AHRC',
        points: [
          'Courts & Tribunals: High Court reviews constitutional validity; Federal Court and NCAT enforce statutory claims.',
          'AHRC Establishment: Independent statutory commission created under Australian Human Rights Commission Act 1986 (Cth).',
          'AHRC Functions: Conciliates complaints and runs landmark inquiries (Bringing Them Home 1997; Respect@Work 2020).',
          'AHRC Limitation: Cannot issue binding orders; unresolved claims must go to court and reports can be ignored.',
        ],
      },
      {
        heading: 'Domestic NGOs & The Media',
        points: [
          'Domestic NGOs (HRLC, ASRC, Liberty Victoria): Run High Court test cases, support victims, and file UN shadow reports.',
          'Investigative Media (Four Corners): Exposes systemic abuses (Don Dale 2016, Robodebt) forcing public inquiries.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Australian Human Rights Commission Act 1986 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Establishes the AHRC to investigate, conciliate complaints, and report to Parliament.',
      },
      {
        name: 'Sex Discrimination Act 1984 (Cth) — Positive Duty (2022)',
        jurisdiction: 'Commonwealth',
        detail: 'Enacted via the Anti-Discrimination and Human Rights Legislation Amendment (Respect at Work) Act 2022 (Cth), creating a positive duty on employers.',
      },
    ],
    cases: [
      {
        citation: 'Plaintiff M70/2011 v Minister for Immigration (Malaysian Solution) (2011) 244 CLR 144',
        principle: 'High Court blocked offshore Malaysia transfer lacking binding refugee safeguards under s 198A.',
      },
      {
        citation: 'Eatock v Bolt (2011) 197 FCR 261',
        principle: 'Federal Court enforced s 18C Racial Discrimination Act after failed AHRC conciliation.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ABC Four Corners ("Australia’s Shame", 2016)',
        type: 'Media',
        impact: 'Exposed Don Dale youth detention abuse, triggering a Royal Commission within 24 hours.',
      },
      {
        actor: 'Human Rights Law Centre (HRLC)',
        type: 'NGO',
        impact: 'Litigates High Court test cases protecting asylum seeker, First Nations, and protest rights.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Courts provide binding remedies within high cost barriers, while the AHRC, NGOs, and media drive major law reforms despite lacking coercive power.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the role of the Australian Human Rights Commission, courts, NGOs, and the media in promoting and enforcing human rights in Australia. (8 marks)',
      marks: 8,
      scaffold: [
        'Evaluate AHRC: conciliation & inquiries (Respect@Work) vs non-binding findings.',
        'Evaluate Courts (Plaintiff M70/2011, Eatock v Bolt, NCAT) vs cost/accessibility limits.',
        'Evaluate NGOs (HRLC) and Media (ABC Four Corners Don Dale) driving reform.',
      ],
    },
  },
  {
    id: 'australia-charter-of-rights',
    code: '2.2d',
    groupId: 'australia',
    groupTitle: '2. Promoting and Enforcing Human Rights — Australia',
    syllabusTitle: 'A Charter of Rights (arguments for and against)',
    learnTo: 'Discuss the arguments for and against a Charter of Rights for Australia.',
    nesaKeywords: ['Discuss', 'Evaluate'],
    summary:
      'Australia is the only Western democracy without a national Charter of Rights, dividing opinion between minority protection and parliamentary sovereignty.',
    keyConcepts: [
      {
        heading: 'Arguments For a Federal Charter of Rights',
        points: [
          'Closing Constitutional Gaps: Protects omitted rights (fair trial, privacy, freedom from torture).',
          'Minority Protection: Shields vulnerable minorities, detainees, and First Nations peoples from majoritarian politics.',
          'Legislative Scrutiny: Forces Statements of Compatibility on bills and embeds rights-aware administration.',
          'Dialogue Model Precedent: ACT (2004), Victoria (2006), and Queensland (2019) prove statutory models work smoothly.',
        ],
      },
      {
        heading: 'Arguments Against a Federal Charter of Rights',
        points: [
          'Adequacy of Existing Safeguards: Independent courts, free press, and statutes already protect rights effectively.',
          'Democratic Deficit: Shifts policy power from elected MPs to unelected judges under entrenched models.',
          'Excessive Litigation Risk: Critics warn of US-style rights lawsuits delaying government administration.',
          'Constitutional Rigidity: Entrenched rights resist social change, while fixed lists risk excluding emerging rights.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Human Rights Act 2004 (ACT)',
        jurisdiction: 'Comparative',
        detail: 'Australia’s first statutory "dialogue model" human rights Charter.',
      },
      {
        name: 'Charter of Human Rights and Responsibilities Act 2006 (Vic)',
        jurisdiction: 'Comparative',
        detail: 'Allows compatibility declarations while preserving Parliament’s final legislative say.',
      },
      {
        name: 'Human Rights Act 2019 (Qld)',
        jurisdiction: 'Comparative',
        detail: 'Protects 23 rights including First Nations cultural rights, education, and health.',
      },
      {
        name: 'Human Rights (Parliamentary Scrutiny) Act 2011 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Requires Statements of Compatibility on federal bills without creating court remedies.',
      },
    ],
    cases: [
      {
        citation: 'Momcilovic v The Queen (2011) 245 CLR 1',
        principle: 'High Court upheld Victoria’s statutory dialogue Charter as constitutionally valid.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'AHRC (Free + Equal 2023) & Law Council',
        type: 'NGO',
        impact: 'Campaigns for a federal statutory Human Rights Act modelled on Vic and Qld.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'A statutory "dialogue model" Charter offers the strongest balance—closing gaps for minorities while keeping parliamentary sovereignty intact.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Assess whether Australia should adopt a federal Charter of Rights to improve human rights protection. (10 marks)',
      marks: 10,
      scaffold: [
        'Contrast statutory dialogue models (ACT/Vic/Qld) with entrenched constitutional models.',
        'Evaluate arguments FOR (gaps, minority protection, scrutiny, Momcilovic).',
        'Evaluate arguments AGAINST (adequacy, democratic deficit, cost, rigidity).',
        'Deliver a clear reasoned recommendation.',
      ],
    },
  },
  {
    id: 'contemporary-human-trafficking-slavery',
    code: '3.1',
    groupId: 'contemporary',
    groupTitle: '3. Contemporary Human Rights Issue',
    syllabusTitle: 'Case Study: Human Trafficking and Slavery (Modern Slavery)',
    learnTo: 'Investigate a contemporary human rights issue and evaluate the effectiveness of legal and non-legal responses to the issue.',
    nesaKeywords: ['Investigate', 'Evaluate'],
    summary:
      'Human trafficking and modern slavery exploit people via coercion or deception for forced labour, sexual servitude, debt bondage, or forced marriage.',
    keyConcepts: [
      {
        heading: 'Nature & Scope of the Contemporary Issue',
        points: [
          'Trafficking vs Smuggling: Trafficking involves coercive exploitation; smuggling is consensual illegal border entry.',
          'Global Modern Slavery Scale: Walk Free and ILO estimate ~50M people in modern slavery (27.6M forced labour; 22M forced marriage).',
          'Australian Modern Slavery Scope: ~41,000 estimated victims in Australia; 340+ annual AFP reports across forced marriage and labour.',
        ],
      },
      {
        heading: 'International Legal Responses',
        points: [
          'Palermo Protocol (2000): Supplementing UNTOC; defines global trafficking and mandates criminalisation and victim care.',
          'ILO Conventions & Rome Statute: 1930 Forced Labour Convention (+2014 Protocol) and ICC Art 7(1)(c) enslavement.',
          'Sovereignty & Corruption Limits: Strong norm consensus, yet weak enforcement where corruption and sovereignty shield traffickers.',
        ],
      },
      {
        heading: 'Australian Domestic Legal Responses',
        points: [
          'Criminal Code Divs 270–271: Criminalises slavery, forced labour, debt bondage, and forced marriage (up to 25 years).',
          'Modern Slavery Act 2018 (Cth): Mandates annual supply-chain statements (>$100M revenue), lacking strict non-reporting fines.',
          'NSW & Federal Commissioners: Modern Slavery Act 2018 (NSW, commenced 2022) joined by Australia’s federal Commissioner (Nov 2024).',
          'AFP & Victim Visas: Support for Trafficked People Program and Bridging Visas assist victims, yet convictions stay low.',
        ],
      },
      {
        heading: 'Non-Legal Responses (NGOs & Media)',
        points: [
          'Anti-Slavery Australia (UTS): Delivers free victim legal representation and runs the My Blue Sky forced-marriage service.',
          'ACRATH & Salvation Army: Provide front-line safe housing, trauma support, and supply-chain advocacy.',
          'Walk Free Foundation: Publishes Global Slavery Index ranking corporate and government modern-slavery responses.',
          'Investigative Media: ABC Four Corners and SMH farm/brothel exposés spurred the Modern Slavery Act 2018 (Cth).',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UN Palermo Protocol (2000)',
        jurisdiction: 'International',
        detail: 'First global legal definition of trafficking in persons; ratified by Australia in 2005.',
      },
      {
        name: 'Criminal Code Act 1995 (Cth) Divisions 270 & 271',
        jurisdiction: 'Commonwealth',
        detail: 'Criminalises slavery, forced labour, sexual servitude, debt bondage, and forced marriage.',
      },
      {
        name: 'Modern Slavery Act 2018 (Cth & NSW)',
        jurisdiction: 'Commonwealth',
        detail: 'Mandates corporate supply-chain reporting (>$100M) and establishes Anti-Slavery Commissioners (NSW 2022; Cth 2024).',
      },
    ],
    cases: [
      {
        citation: 'R v Tang (2008) 237 CLR 1',
        principle: 'First High Court slavery conviction; de facto control via debt and passports is slavery.',
      },
      {
        citation: 'R v Kovacs [2008] QCA 417',
        principle: 'Isolated domestic servitude and sham marriage constitute slavery even without physical locks.',
      },
      {
        citation: 'R v Pulini [2019] QCA 258',
        principle: 'Convicted Brisbane couple for forcing a woman into 8 years of domestic servitude after confiscating her passport.',
      },
      {
        citation: 'DPP (Cth) v Kannan & Anor [2021] VSC 439',
        principle: 'Supreme Court of Victoria jury conviction and prison terms for exercising ownership over a domestic slave.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Anti-Slavery Australia & ACRATH',
        type: 'NGO',
        impact: 'Provides victim legal aid and drove forced-marriage and Commissioner reforms.',
      },
      {
        actor: 'Walk Free Foundation & Media (ABC / SMH)',
        type: 'Media',
        impact: 'Global Slavery Index data and migrant-worker exposés built pressure for 2018 laws.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Australian statutes criminalise slavery well (Divs 270–271, R v Tang) and mandate transparency, yet low conviction rates and weak reporting penalties limit impact alongside vital NGO victim care.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of legal and non-legal responses to human trafficking and slavery. (15 marks)',
      marks: 15,
      scaffold: [
        'Define trafficking vs modern slavery with Walk Free/AFP scale data.',
        'Evaluate international law (Palermo Protocol 2000, ILO, Rome Statute vs sovereignty/corruption).',
        'Evaluate Australian law (Criminal Code Divs 270–271, R v Tang, Modern Slavery Act 2018 vs low convictions/no fines).',
        'Evaluate NGOs (Anti-Slavery Australia, ACRATH, Walk Free) & media driving reform without coercive power.',
      ],
    },
  },
];
