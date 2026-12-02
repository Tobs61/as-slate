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
      'Human rights are basic, fundamental freedoms and entitlements inherent to every human being by virtue of their humanity alone, regardless of nationality, sex, ethnicity, religion, or legal status.',
    keyConcepts: [
      {
        heading: 'Core Legal Characteristics',
        points: [
          'Inherent — they are a birthright belonging to all humans simply because they are human, not granted as a revocable privilege by the state.',
          'Inalienable — they cannot be surrendered, sold, or arbitrarily taken away by governments or individuals (though certain rights may be lawfully limited in narrow, proportionate circumstances).',
          'Universal — they apply equally to every person everywhere, irrespective of jurisdiction, status, or cultural background.',
          'Indivisible and Interdependent — civil and political rights (first generation), economic, social and cultural rights (second generation), and collective/solidarity rights (third generation) are equally vital; depriving one undermines others.',
        ],
      },
      {
        heading: 'Generations of Human Rights (Vasak Framework)',
        points: [
          'First Generation (Civil & Political): Protect liberty and participation in public life (e.g. right to life, fair trial, freedom of speech, freedom from torture).',
          'Second Generation (Economic, Social & Cultural): Ensure material dignity and social security (e.g. right to education, healthcare, fair wages, housing).',
          'Third Generation (Collective / Solidarity): Belong to peoples or humanity as a whole (e.g. self-determination, environmental rights, peace rights).',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Universal Declaration of Human Rights (1948)',
        jurisdiction: 'International',
        detail: 'Article 1 proclaims all human beings are born free and equal in dignity and rights; Article 2 bars discrimination.',
      },
      {
        name: 'Charter of the United Nations (1945)',
        jurisdiction: 'International',
        detail: 'Preamble and Articles 1(3), 55, and 56 commit member states to promoting universal respect for human rights.',
      },
    ],
    cases: [
      {
        citation: 'Mabo v Queensland (No 2) (1992) 175 CLR 1',
        principle: 'Brennan J affirmed that international human rights values (specifically racial non-discrimination) inform the development of Australian common law.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Amnesty International',
        type: 'NGO',
        impact: 'Educates the public and monitors state compliance against the baseline of universal, indivisible human rights.',
      },
    ],
    nesaFraming: {
      directive: 'Define',
      judgement:
        'A Band 6 definition explicitly integrates the four core qualities—inherent, inalienable, universal, and indivisible—and connects them to the UN Charter (1945) and UDHR (1948) rather than offering a vague moral statement.',
    },
    examPractice: {
      directive: 'Define',
      question: 'Define human rights and distinguish between individual and collective rights with reference to examples. (4 marks)',
      marks: 4,
      scaffold: [
        'Define human rights using the four core descriptors: inherent, inalienable, universal, and indivisible.',
        'Explain individual rights (1st/2nd generation: e.g. right to fair trial under ICCPR Art 14; right to education under ICESCR Art 13).',
        'Contrast with collective rights exercised by groups/peoples (3rd generation: e.g. self-determination under Art 1 of ICCPR/ICESCR).',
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
      'Slavery—defined as the legal ownership and forced labour of human beings as chattel—shifted from a globally entrenched economic institution to an absolute jus cogens prohibition under international and domestic law.',
    keyConcepts: [
      {
        heading: 'Historical Shift & Abolition Milestones',
        points: [
          'Transatlantic slave trade (16th–19th centuries) treated enslaved people as property without legal personality.',
          'William Wilberforce and the British abolitionist movement led to the Slave Trade Act 1807 (UK) (banning trading) and Slavery Abolition Act 1833 (UK) (emancipating enslaved persons across the British Empire, including Australian colonies).',
          'US Thirteenth Amendment (1865) abolished chattel slavery after the American Civil War.',
          'League of Nations Slavery Convention (1926) became the first comprehensive international treaty prohibiting slavery and the slave trade.',
          'Freedom from slavery is now a non-derogable jus cogens norm, yet contemporary forced labour, debt bondage, and trafficking persist.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Slavery Abolition Act 1833 (UK)',
        jurisdiction: 'Comparative',
        detail: 'Abolished slavery throughout the British Empire.',
      },
      {
        name: 'Slavery Convention (1926) & Supplementary Convention (1956)',
        jurisdiction: 'International',
        detail: 'Defined slavery as status/condition over which powers of ownership are exercised and extended bans to debt bondage and serfdom.',
      },
      {
        name: 'UDHR (1948) Art 4 & ICCPR (1966) Art 8',
        jurisdiction: 'International',
        detail: 'Prohibits slavery, servitude, and forced or compulsory labour in all forms.',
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
        principle: 'English King’s Bench held chattel slavery was unsupported by common law in England, catalysing abolitionist momentum.',
      },
      {
        citation: 'R v Tang (2008) 237 CLR 1',
        principle: 'High Court upheld constitutional validity of Div 270 of the Criminal Code Act 1995 (Cth) and confirmed slavery includes de facto control over liberty, not merely legal ownership.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Anti-Slavery International & Walk Free Foundation',
        type: 'NGO',
        impact: 'Publishes the Global Slavery Index (estimating ~50 million people in modern slavery worldwide) to pressure legislative reform.',
      },
    ],
    nesaFraming: {
      directive: 'Outline',
      judgement:
        'Demonstrate how changing ethical standards transformed slavery from lawful commerce into a jus cogens crime, while noting the gap between formal abolition and persistent modern slavery.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline the development of the abolition of slavery as a recognised human right. (4 marks)',
      marks: 4,
      scaffold: [
        'Identify historical acceptance of chattel slavery and the abolitionist movement (Wilberforce).',
        'Cite UK statutory milestones: Slave Trade Act 1807 and Slavery Abolition Act 1833.',
        'Trace international codification: Slavery Convention 1926, UDHR Art 4, ICCPR Art 8.',
        'Connect to Australian domestic law (Criminal Code Act 1995 (Cth) Div 270; R v Tang (2008)).',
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
      'Labour rights emerged out of Industrial Revolution exploitation, transforming collective bargaining and safe working conditions from criminal conspiracies into protected international and Australian statutory rights.',
    keyConcepts: [
      {
        heading: 'From Criminalisation to International Protection',
        points: [
          'Industrial Revolution (18th–19th centuries) featured child labour, 14–16 hour shifts, unsafe factories, and suppressed wages.',
          'Early trade unions were outlawed under Combination Acts; the Tolpuddle Martyrs (1834) were transported to Australia for forming a union.',
          'Trade Union Act 1871 (UK) legalised unions; in Australia, the 1890s shearers’ and maritime strikes led to the Conciliation and Arbitration Act 1904 (Cth) and the Harvester Judgment (1907).',
          'International Labour Organization (ILO), founded in 1919 under the Treaty of Versailles and now a UN agency, sets global labour conventions.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UDHR (1948) Articles 23 & 24',
        jurisdiction: 'International',
        detail: 'Recognises right to work, just remuneration, rest/leisure, and freedom to form and join trade unions.',
      },
      {
        name: 'ICESCR (1966) Articles 6–8',
        jurisdiction: 'International',
        detail: 'Protects right to safe conditions, fair wages, union membership, and the right to strike.',
      },
      {
        name: 'Fair Work Act 2009 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Establishes National Employment Standards (NES), unfair dismissal protections, and right to collective bargaining.',
      },
    ],
    cases: [
      {
        citation: 'Ex parte H.V. McKay (Harvester Case) (1907) 2 CAR 1',
        principle: 'Established the concept of a "fair and reasonable" minimum living wage in Australia.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Australian Council of Trade Unions (ACTU) & International Trade Union Confederation',
        type: 'NGO',
        impact: 'Campaigns for minimum wage increases, penalty rates, and protection of gig-economy workers.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Show how industrial collective action drove statutory reform (Harvester Case, Fair Work Act 2009) and remains challenged today by gig-economy precarious work and global supply-chain exploitation.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline how trade unionism contributed to the recognition of labour rights. (3 marks)',
      marks: 3,
      scaffold: [
        'Explain Industrial Revolution exploitation and early bans on collective organisation.',
        'Trace legal recognition (Trade Union Act 1871 (UK), ILO 1919, Harvester Case 1907).',
        'Cite modern codification (UDHR Arts 23–24, ICESCR Arts 6–8, Fair Work Act 2009 (Cth)).',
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
      'Universal suffrage is the right of all adult citizens to vote in free, democratic elections regardless of gender, property ownership, race, or social status.',
    keyConcepts: [
      {
        heading: 'Progressive Expansion of the Franchise',
        points: [
          'Historically restricted to wealthy, land-owning men; expanded incrementally via Chartism (UK) and colonial reforms.',
          'Women’s suffrage: New Zealand (1893) was first nation; South Australia (1894) granted women both voting and parliamentary candidacy; Commonwealth Franchise Act 1902 (Cth) granted most non-Indigenous Australian women federal voting rights.',
          'Indigenous Australians: excluded in practice until the Commonwealth Electoral Act 1962 (Cth) granted federal voting rights (with compulsory enrolment introduced in 1984).',
          'Voting age lowered from 21 to 18 in Australia in 1973.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UDHR (1948) Art 21 & ICCPR (1966) Art 25',
        jurisdiction: 'International',
        detail: 'Guarantees the right to take part in government through periodic, genuine elections by universal and equal suffrage.',
      },
      {
        name: 'Commonwealth Franchise Act 1902 (Cth) & Commonwealth Electoral Act 1918 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Codifies adult federal suffrage; 1962 amendment extended voluntary federal enrolment to all Aboriginal and Torres Strait Islander peoples.',
      },
      {
        name: 'Australian Constitution ss 7 & 24',
        jurisdiction: 'Commonwealth',
        detail: 'Requires members of Parliament to be "directly chosen by the people", creating an implied constitutional protection of voting rights.',
      },
    ],
    cases: [
      {
        citation: 'Roach v Electoral Commissioner (2007) 233 CLR 162',
        principle: 'High Court struck down a 2006 blanket ban on all prisoners voting, holding ss 7 and 24 protect universal adult suffrage unless disenfranchisement serves a substantial, proportionate reason.',
      },
      {
        citation: 'Rowe v Electoral Commissioner (2010) 243 CLR 1',
        principle: 'High Court invalidated legislation that prematurely closed the electoral roll, affirming constitutional protection for participation in elections.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Suffragette movements (WSPU) & First Nations voting campaigns',
        type: 'NGO',
        impact: 'Sustained grassroots advocacy and petitions forced parliamentary extension of the franchise.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Highlight that even in established democracies, universal suffrage requires ongoing High Court vigilance (Roach, Rowe) to prevent legislative erosion.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline the evolution of universal suffrage in Australia and internationally. (4 marks)',
      marks: 4,
      scaffold: [
        'Define universal suffrage and its early restriction to propertied males.',
        'Detail women’s suffrage (SA 1894, Commonwealth Franchise Act 1902) and First Nations suffrage (1962).',
        'Cite international recognition (UDHR Art 21, ICCPR Art 25).',
        'Include High Court protection under ss 7 & 24 (Roach v Electoral Commissioner (2007)).',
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
      'Universal education is the right of all human beings—especially children—to free, compulsory primary schooling and accessible secondary and higher education without discrimination.',
    keyConcepts: [
      {
        heading: 'Evolution from Elite Privilege to Global Entitlement',
        points: [
          'Before the mid-19th century, formal education was largely restricted to wealthy males or church institutions.',
          'Industrialisation and democratic expansion created demand for a literate citizenry and skilled workforce.',
          'NSW Public Instruction Act 1880 (NSW) established free, secular, and compulsory public schooling for children aged 6–14.',
          'Today, NSW Education Act 1990 (NSW) mandates schooling until age 17 (or approved training/employment).',
          'Globally, UNESCO reports over 240 million children and youth remain out of school due to poverty, conflict, and gender barriers.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Public Instruction Act 1880 (NSW) & Education Act 1990 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Introduced free, secular, compulsory schooling in NSW; modern Act requires education to age 17.',
      },
      {
        name: 'UDHR (1948) Art 26 & ICESCR (1966) Arts 13–14',
        jurisdiction: 'International',
        detail: 'Mandates free, compulsory primary education and progressive availability of secondary and tertiary education.',
      },
      {
        name: 'Convention on the Rights of the Child (CROC, 1989) Art 28',
        jurisdiction: 'International',
        detail: 'Requires state parties to ensure equal educational access and reduce drop-out rates.',
      },
    ],
    cases: [
      {
        citation: 'Brown v Board of Education of Topeka 347 US 483 (1954)',
        principle: 'Landmark comparative ruling establishing that racially segregated public education violates equal protection.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Malala Fund & UNICEF',
        type: 'NGO',
        impact: 'Advocates for girls’ secondary education globally and monitors progress toward UN Sustainable Development Goal 4.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'Education is a multiplier right (ICESCR Art 13) enabling economic mobility and civic participation, yet remains unequally realised in conflict zones and disadvantaged communities.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Explain why universal education is recognised as a fundamental human right and identify key legal protections. (4 marks)',
      marks: 4,
      scaffold: [
        'Explain historical shift from church/elite privilege to state-funded compulsory schooling.',
        'Cite NSW statutory milestones (Public Instruction Act 1880 (NSW); Education Act 1990 (NSW)).',
        'Cite international instruments (UDHR Art 26, ICESCR Art 13, CROC Art 28).',
        'Note global implementation gaps (poverty, gender exclusion, conflict).',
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
      'Self-determination is a collective right allowing peoples to freely determine their political status and pursue their economic, social, and cultural development without external domination.',
    keyConcepts: [
      {
        heading: 'Decolonisation & Indigenous Self-Determination',
        points: [
          'Unlike individual rights, self-determination is a collective (third-generation) right belonging to "peoples".',
          'Emerged after WWI (Woodrow Wilson’s Fourteen Points) and became a cornerstone of post-1945 decolonisation across Asia, Africa, and the Pacific.',
          'Two dimensions: external self-determination (freedom from colonial rule/foreign occupation) and internal self-determination (autonomy, cultural governance, and participation within an existing state).',
          'For Aboriginal and Torres Strait Islander peoples, UNDRIP (2007) affirms self-determination, reflected in native title, Closing the Gap partnerships, and state treaty processes (e.g. Victoria, Queensland) despite the 2023 federal Voice referendum defeat.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UN Charter (1945) Art 1(2)',
        jurisdiction: 'International',
        detail: 'Establishes respect for equal rights and self-determination of peoples as a core UN purpose.',
      },
      {
        name: 'ICCPR (1966) Art 1 & ICESCR (1966) Art 1',
        jurisdiction: 'International',
        detail: 'Common Article 1 binds states to promote and respect the right of all peoples to self-determination.',
      },
      {
        name: 'UN Declaration on the Rights of Indigenous Peoples (UNDRIP, 2007)',
        jurisdiction: 'International',
        detail: 'Article 3 affirms Indigenous peoples’ right to self-determination; endorsed by Australia in 2009 (non-binding soft law).',
      },
      {
        name: 'Native Title Act 1993 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Statutory framework recognising traditional Indigenous connection to land and waters following Mabo (No 2).',
      },
    ],
    cases: [
      {
        citation: 'Mabo v Queensland (No 2) (1992) 175 CLR 1',
        principle: 'Overturned terra nullius and recognised native title under Australian common law.',
      },
      {
        citation: 'Love v Commonwealth; Thoms v Commonwealth (2020) 270 CLR 152',
        principle: 'High Court held Aboriginal Australians with tripartite connection to country cannot be classified as "aliens" under s 51(xix) of the Constitution.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'National Indigenous Australians Agency partnerships & Uluru Dialogue',
        type: 'NGO',
        impact: 'Advocated for the Uluru Statement from the Heart (Voice, Treaty, Truth) to advance Indigenous self-determination.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Self-determination directly tests state sovereignty: while external decolonisation largely succeeded, internal self-determination for Indigenous peoples and stateless nations (e.g. West Papua, Tibet) remains constrained by non-binding soft law like UNDRIP.',
    },
    examPractice: {
      directive: 'Investigate',
      question: 'Explain how the right to self-determination differs from individual rights and evaluate its recognition in Australia. (6 marks)',
      marks: 6,
      scaffold: [
        'Define self-determination as a collective (3rd generation) right under UN Charter Art 1(2) and Common Art 1 of ICCPR/ICESCR.',
        'Distinguish external (decolonisation) vs internal self-determination (autonomy/cultural governance).',
        'Assess domestic recognition: Mabo (No 2), Native Title Act 1993 (Cth), UNDRIP endorsement (2009), Love v Commonwealth (2020).',
        'Identify limitations: UNDRIP is non-binding soft law and 2023 Voice referendum failed, leaving constitutional reform incomplete.',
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
      'Environmental rights recognise that a clean, healthy, and sustainable environment is essential to human life, health, and intergenerational equity, linking ecological protection to existing human rights.',
    keyConcepts: [
      {
        heading: 'Emergence & Enforceability Challenges',
        points: [
          'Not included in the 1948 UDHR or 1966 Covenants; emerged as a third-generation collective right in response to transboundary pollution and climate change.',
          'Intergenerational equity: the duty of present generations to preserve environmental quality for future generations.',
          'UN General Assembly Resolution 76/300 (2022) formally recognised the human right to a clean, healthy, and sustainable environment (non-binding, though norm-setting).',
          'Regional treaties (African Charter Art 24; Aarhus Convention 1998) provide clearer procedural and substantive rights than global law.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Stockholm Declaration (1972) & Rio Declaration (1992)',
        jurisdiction: 'International',
        detail: 'First soft-law instruments linking environmental quality to human dignity and sustainable development.',
      },
      {
        name: 'Paris Agreement (2015) under UNFCCC',
        jurisdiction: 'International',
        detail: 'Legally binding treaty on climate mitigation (limiting warming below 2°C / 1.5°C), though targets rely on Nationally Determined Contributions without strict sanctions.',
      },
      {
        name: 'UNGA Resolution 76/300 (2022)',
        jurisdiction: 'International',
        detail: 'Recognised the right to a clean, healthy and sustainable environment as a human right.',
      },
      {
        name: 'Climate Change Act 2022 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Legislates Australia’s 43% emissions reduction target by 2030 and net zero by 2050.',
      },
    ],
    cases: [
      {
        citation: 'Daniel Billy et al v Australia (Torres Strait Islanders Case) (UNHRC, 2022)',
        principle: 'UN Human Rights Committee found Australia violated ICCPR Arts 17 & 27 (culture and family life) by failing to adequately protect Torres Strait Islanders from climate impacts.',
      },
      {
        citation: 'Gloucester Resources Ltd v Minister for Planning [2019] NSWLEC 7',
        principle: 'NSW Land and Environment Court refused Rocky Hill coal mine partly due to Scope 3 climate impacts and intergenerational equity.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Environmental Defenders Office (EDO) & Greenpeace',
        type: 'NGO',
        impact: 'Uses strategic climate litigation and public advocacy to hold governments and corporations accountable.',
      },
    ],
    nesaFraming: {
      directive: 'Investigate',
      judgement:
        'While environmental rights lack a standalone binding global covenant, strategic litigation linking climate inaction to ICCPR rights (Daniel Billy v Australia) demonstrates rapid legal evolution.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline the development of environmental rights and explain one barrier to their enforcement. (4 marks)',
      marks: 4,
      scaffold: [
        'Define environmental rights as third-generation collective rights tied to intergenerational equity.',
        'Trace evolution: Stockholm 1972, Rio 1992, Paris Agreement 2015, UNGA Res 76/300 (2022).',
        'Cite case example linking climate harm to human rights (Daniel Billy v Australia, 2022).',
        'Explain enforcement barrier: state sovereignty and reliance on voluntary national targets without punitive global sanctions.',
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
      'Peace rights affirm the entitlement of all peoples and individuals to live free from war, armed aggression, and nuclear destruction, underpinned by the post-WWII prohibition on the use of force.',
    keyConcepts: [
      {
        heading: 'Development Since 1945',
        points: [
          '1919 Paris Peace Conference created the League of Nations to prevent war, but lacked enforcement power.',
          'UN Charter (1945) Article 2(4) prohibits the threat or use of force against the territorial integrity of any state, with exceptions only for self-defence (Art 51) or UN Security Council authorisation (Chapter VII).',
          'Declaration on the Right of Peoples to Peace (1984) and UNGA Declaration on the Right to Peace (2016) affirm peace as a fundamental human entitlement (non-binding soft law).',
          'ICC Jurisdiction over the Crime of Aggression (activated 2018 under Kampala Amendments) seeks individual criminal accountability for illegal war.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UN Charter (1945) Arts 1(1), 2(3), 2(4), 51',
        jurisdiction: 'International',
        detail: 'Mandates peaceful dispute settlement and prohibits aggressive use of force.',
      },
      {
        name: 'UN Declaration on the Right of Peoples to Peace (1984) & 2016 Declaration',
        jurisdiction: 'International',
        detail: 'Proclaims a sacred right of peoples to peace, though non-binding.',
      },
      {
        name: 'Treaty on the Prohibition of Nuclear Weapons (TPNW, 2017)',
        jurisdiction: 'International',
        detail: 'Entered into force 2021 banning nuclear weapons; nuclear-armed states and Australia have not ratified.',
      },
    ],
    cases: [
      {
        citation: 'Nicaragua v United States of America [1986] ICJ Rep 14',
        principle: 'ICJ affirmed that the prohibition on the use of force is customary international law binding on all states.',
      },
      {
        citation: 'Ukraine v Russian Federation (ICJ Provisional Measures, 2022)',
        principle: 'ICJ ordered Russia to immediately suspend military operations in Ukraine, illustrating both judicial clarity and enforcement limits when a P5 state ignores orders.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'International Campaign to Abolish Nuclear Weapons (ICAN)',
        type: 'NGO',
        impact: 'Australian-founded coalition awarded the 2017 Nobel Peace Prize for driving the adoption of the TPNW.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Despite strict UN Charter rules against aggression, peace rights are severely undermined by UN Security Council P5 veto power and non-compliance by major powers.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline the legal foundations of peace rights and assess one challenge to their enforcement. (4 marks)',
      marks: 4,
      scaffold: [
        'Cite UN Charter Art 1(1) & Art 2(4) banning use of force, plus 1984/2016 UN Peace Declarations.',
        'Reference customary law affirmation (Nicaragua v USA) or Rome Statute crime of aggression.',
        'Assess challenge: P5 veto deadlock in the UNSC and state defiance of ICJ orders (e.g. Ukraine v Russia 2022).',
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
      'Adopted by the UN General Assembly in 1948, the UDHR is the foundational global statement of 30 fundamental human rights, inspiring over 200 international treaties and national constitutions.',
    keyConcepts: [
      {
        heading: 'Contribution & Legal Status',
        points: [
          'Drafted by the UN Commission on Human Rights chaired by Eleanor Roosevelt in response to WWII atrocities.',
          'Adopted 10 December 1948 (48 in favour, 0 against, 8 abstentions) as a UN General Assembly declaration.',
          'Sets out 30 Articles spanning civil/political rights (Arts 3–21) and economic/social/cultural rights (Arts 22–27).',
          'Soft Law Paradox: Formally non-binding upon adoption, giving it broad initial consensus; over time, core provisions (e.g. prohibition of torture, slavery) have crystallised into binding customary international law.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Universal Declaration of Human Rights (1948)',
        jurisdiction: 'International',
        detail: '30 Articles establishing universal baseline standards (Art 3 life/liberty, Art 5 no torture, Art 14 asylum, Art 26 education).',
      },
    ],
    cases: [
      {
        citation: 'Filártiga v Peña-Irala 630 F 2d 876 (2d Cir 1980)',
        principle: 'Recognised UDHR’s prohibition against torture as part of binding customary international law.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Human Rights Watch & UN Information Centres',
        type: 'NGO',
        impact: 'Uses the UDHR as the universal moral and advocacy benchmark to expose state abuses worldwide.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'The UDHR’s non-binding "soft law" status was its greatest strength for achieving consensus in 1948 and catalysing the International Bill of Rights, though its lack of direct enforceability necessitated the binding 1966 Covenants.',
    },
    examPractice: {
      directive: 'Examine',
      question: 'Examine the contribution of the Universal Declaration of Human Rights (1948) to the development of human rights. (5 marks)',
      marks: 5,
      scaffold: [
        'Explain post-WWII context and adoption on 10 Dec 1948 (30 Articles).',
        'Note its status as soft law (non-binding declaration) and why that enabled global consensus.',
        'Explain its legal legacy: foundation of the International Bill of Rights (ICCPR & ICESCR), influence on domestic bills of rights, and crystallisation of key norms into customary international law.',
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
      'Adopted in 1966 (in force 1976), the ICCPR is a legally binding treaty obligating ratifying states to respect and protect first-generation civil and political freedoms.',
    keyConcepts: [
      {
        heading: 'Key Rights, Obligations & Oversight',
        points: [
          'Covers right to life (Art 6), freedom from torture (Art 7), freedom from slavery (Art 8), fair trial and equality before the law (Art 14), privacy (Art 17), freedom of expression (Art 19), voting (Art 25), and minority cultural rights (Art 27).',
          'Binding "hard law" on ratifying states (170+ parties, including Australia, which ratified in 1980).',
          'Monitored by the UN Human Rights Committee (UNHRCtee), which reviews periodic state reports and—under the First Optional Protocol (ratified by Australia in 1991)—hears individual complaints.',
          'Second Optional Protocol (1989) aims at abolition of the death penalty (ratified by Australia in 1990).',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'International Covenant on Civil and Political Rights (1966)',
        jurisdiction: 'International',
        detail: 'Immediate obligation on states to respect civil and political rights; non-derogable core rights under Art 4.',
      },
      {
        name: 'First & Second Optional Protocols to the ICCPR',
        jurisdiction: 'International',
        detail: 'First creates individual complaints mechanism; Second abolishes the death penalty.',
      },
    ],
    cases: [
      {
        citation: 'Toonen v Australia (UNHRC Communication No. 488/1992, 1994)',
        principle: 'UN Human Rights Committee found Tasmanian anti-gay laws breached ICCPR Arts 17 & 26, prompting the Human Rights (Sexual Conduct) Act 1994 (Cth).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Human Rights Law Centre (HRLC)',
        type: 'NGO',
        impact: 'Assists Australians in lodging individual communications to the UN Human Rights Committee under the First Optional Protocol.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'The ICCPR converted UDHR civil and political rights into binding treaty law with an individual complaints mechanism, though Committee "views" remain non-enforceable if a state invokes sovereignty.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how the ICCPR promotes and enforces human rights, using an Australian example. (5 marks)',
      marks: 5,
      scaffold: [
        'Identify ICCPR (1966, in force 1976) as binding treaty law protecting 1st-generation rights (Arts 6, 7, 14, 17, 19, 25).',
        'Explain monitoring via the UN Human Rights Committee and First Optional Protocol individual complaints.',
        'Apply Toonen v Australia (1994) leading to the Human Rights (Sexual Conduct) Act 1994 (Cth).',
        'Evaluate limitation: Committee views are persuasive rather than legally coercive.',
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
      'Adopted alongside the ICCPR in 1966 (in force 1976), the ICESCR binds ratifying states to progressively realise second-generation economic, social, and cultural rights to ensure human dignity.',
    keyConcepts: [
      {
        heading: 'Progressive Realisation & Significance',
        points: [
          'Protects right to self-determination (Art 1), fair work and unions (Arts 6–8), social security (Art 9), adequate standard of living including food/housing (Art 11), health (Art 12), and education (Arts 13–14).',
          'Standard of Compliance (Art 2): Requires states to take steps "to the maximum of its available resources" toward "progressive realisation" (acknowledging differing economic capacities).',
          'Monitored by the Committee on Economic, Social and Cultural Rights (CESCR); Optional Protocol (2008, in force 2013) allows individual complaints—though Australia has NOT ratified the Optional Protocol.',
          'Together, the UDHR + ICCPR + ICESCR form the International Bill of Rights.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'International Covenant on Economic, Social and Cultural Rights (1966)',
        jurisdiction: 'International',
        detail: 'Ratified by Australia in 1975; creates obligations for progressive realisation of socio-economic rights.',
      },
      {
        name: 'Optional Protocol to the ICESCR (2008)',
        jurisdiction: 'International',
        detail: 'Establishes individual complaints mechanism; Australia has not signed or ratified.',
      },
    ],
    cases: [
      {
        citation: 'Government of the Republic of South Africa v Grootboom [2000] ZACC 19',
        principle: 'Comparative constitutional ruling interpreting socio-economic housing rights as requiring reasonable, progressive state programs for the vulnerable.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ACOSS (Australian Council of Social Service) & Oxfam',
        type: 'NGO',
        impact: 'Submits shadow reports to the UN CESCR highlighting poverty, housing affordability, and welfare adequacy in Australia.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'ICESCR completed the International Bill of Rights by elevating socio-economic dignity into treaty law, yet its "progressive realisation" wording and Australia’s non-ratification of its Optional Protocol weaken direct domestic accountability.',
    },
    examPractice: {
      directive: 'Examine',
      question: 'Compare the contribution of the ICCPR and ICESCR as parts of the International Bill of Rights. (6 marks)',
      marks: 6,
      scaffold: [
        'Define the International Bill of Rights (UDHR 1948 + ICCPR 1966 + ICESCR 1966).',
        'Compare rights protected: ICCPR (1st-gen civil/political) vs ICESCR (2nd-gen economic/social/cultural).',
        'Contrast compliance duties: immediate respect (ICCPR) vs progressive realisation to maximum available resources (ICESCR Art 2).',
        'Contrast enforcement in Australia: Australia ratified ICCPR First Optional Protocol (Toonen), but has not ratified ICESCR Optional Protocol.',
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
      'State sovereignty is the foundational principle of international law that each nation-state has supreme legal authority over its territory and population, free from external interference—acting as both the primary vehicle for and greatest barrier to human rights enforcement.',
    keyConcepts: [
      {
        heading: 'Dual Role: Shield vs Sword',
        points: [
          'Criteria for statehood (Montevideo Convention 1933): permanent population, defined territory, effective government, capacity to enter international relations.',
          'Positive Role (Promoter): Only sovereign states can ratify treaties, pass domestic legislation, fund courts, and deploy police to protect rights on the ground.',
          'Negative Role (Barrier): States invoke sovereignty and non-interference (UN Charter Art 2(7)) to refuse treaty ratification, attach reservations, or reject UN/ICJ/ICC intervention.',
          'Evolving Doctrine — Responsibility to Protect (R2P, 2005): Reframed sovereignty as a conditional responsibility; if a state fails to protect its population from genocide, war crimes, ethnic cleansing, or crimes against humanity, the international community has a duty to intervene (last resort via UNSC).',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UN Charter (1945) Article 2(1) & Article 2(7)',
        jurisdiction: 'International',
        detail: 'Affirms sovereign equality and prohibits UN intervention in matters essentially within domestic jurisdiction, except Chapter VII enforcement.',
      },
      {
        name: '2005 World Summit Outcome (R2P Paragraphs 138–139)',
        jurisdiction: 'International',
        detail: 'Articulates the three pillars of Responsibility to Protect.',
      },
    ],
    cases: [
      {
        citation: 'Libya Intervention (UNSC Resolution 1973, 2011) vs Syria Deadlock',
        principle: 'Demonstrates R2P’s selective effectiveness: authorised in Libya to prevent civilian slaughter, but blocked in Syria and Myanmar by P5 veto power.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'International Crisis Group & Human Rights Watch',
        type: 'NGO',
        impact: 'Documents mass atrocities to build diplomatic pressure against governments hiding behind state sovereignty.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'State sovereignty is a double-edged sword: indispensable because domestic law is the most effective enforcement mechanism, yet the foremost obstacle when authoritarian or reluctant states refuse accountability.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the role of state sovereignty in promoting and enforcing human rights. (8 marks)',
      marks: 8,
      scaffold: [
        'Define state sovereignty (UN Charter Art 2(1), Montevideo Convention 1933).',
        'Assess positive role: states ratify treaties and enact enforceable domestic statutes (e.g. Australia’s Racial Discrimination Act 1975).',
        'Assess negative role: treaty non-ratification, reservations, and ignoring UNHRC/ICJ rulings (e.g. Russia, North Korea, Australia’s offshore detention critique).',
        'Analyse R2P (2005) as an attempt to balance sovereignty with humanitarian intervention, evaluating mixed outcomes (Libya 2011 vs Syria/Myanmar).',
        'Deliver explicit balanced judgement.',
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
      'The UN and regional IGOs set universal and regional human rights norms, conduct peer reviews, and coordinate peacekeeping, though their enforcement relies heavily on state cooperation and Security Council consensus.',
    keyConcepts: [
      {
        heading: 'The United Nations (UN) Organs',
        points: [
          'UN General Assembly (UNGA): Passes human rights declarations/resolutions (e.g. UDHR 1948, UNDRIP 2007, Res 76/300) and oversees the UNHRC; resolutions are generally non-binding.',
          'UN Security Council (UNSC): Only UN body able to issue legally binding resolutions, sanctions, peacekeeping mandates, and ICC referrals under Chapter VII—frequently paralysed by the P5 veto (US, UK, France, Russia, China).',
          'UN Human Rights Council (UNHRC): 47-member intergovernmental body running the Universal Periodic Review (UPR) of all 193 UN states every 4.5 years and appointing Special Rapporteurs; criticised for politicisation when rights-abusing states gain seats.',
          'Office of the High Commissioner for Human Rights (OHCHR): Administrative agency coordinating UN human rights treaties and field monitoring.',
        ],
      },
      {
        heading: 'Intergovernmental Organisations (IGOs)',
        points: [
          'Council of Europe (46 states): Operates the European Convention on Human Rights (1950) and the binding European Court of Human Rights—widely considered the most effective regional regime.',
          'European Union (EU): Requires strict human rights compliance (Copenhagen Criteria) for membership and enforces the Charter of Fundamental Rights.',
          'African Union (AU): Enforces the African Charter on Human and Peoples’ Rights via the African Court.',
          'Commonwealth of Nations: Can suspend member states for serious democracy/rights breaches (e.g. Zimbabwe 2002, Fiji 2009).',
          'ASEAN: Established AICHR (2009), though weak due to its strict "non-interference" consensus doctrine (e.g. Rohingya crisis in Myanmar).',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UN Charter (1945) Chapter VII',
        jurisdiction: 'International',
        detail: 'Empowers UNSC to impose sanctions or authorise force for threats to international peace and security.',
      },
      {
        name: 'European Convention on Human Rights (1950)',
        jurisdiction: 'Comparative',
        detail: 'Binding regional human rights treaty enforceable by individuals before the ECtHR.',
      },
    ],
    cases: [
      {
        citation: 'UNHRC Universal Periodic Review of Australia (2021)',
        principle: 'Peer review recommending Australia raise the age of criminal responsibility from 10 to 14 and end mandatory offshore immigration detention.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'UN Special Rapporteurs & IGO Election Monitors',
        type: 'IGO / Body',
        impact: 'Independent thematic reporting creates diplomatic pressure and shapes international norm-setting.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'The UN and IGOs are highly effective at standard-setting, monitoring (UPR), and regional enforcement in Europe, but moderately ineffective at coercing powerful or non-compliant states due to P5 veto deadlocks and non-interference norms.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of the United Nations and intergovernmental organisations in promoting and enforcing human rights. (8 marks)',
      marks: 8,
      scaffold: [
        'Evaluate UN organs: UNGA (norm-setting), UNHRC & UPR (universal monitoring vs politicisation), UNSC (Chapter VII binding powers vs P5 veto paralysis).',
        'Evaluate regional IGOs: compare strong enforcement (Council of Europe / ECtHR) with weaker non-interference models (ASEAN / AICHR) and Commonwealth suspensions.',
        'Reach a clear evaluative conclusion weighing strong promotion against inconsistent enforcement.',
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
      'International courts prosecute atrocity crimes and adjudicate state disputes, treaty bodies audit compliance, while NGOs and the media investigate abuses and mobilise global public pressure.',
    keyConcepts: [
      {
        heading: 'Courts, Tribunals & Independent Statutory Authorities',
        points: [
          'International Court of Justice (ICJ): Judicial arm of the UN; hears disputes between states only (not individuals). Rulings are binding on consenting parties, but unenforceable without UNSC backing.',
          'International Criminal Court (ICC): Permanent court established by the Rome Statute (1998, operational 2002) prosecuting individuals for genocide, crimes against humanity, war crimes, and aggression. Operates on complementarity (acts only when domestic courts are unwilling or unable). Major powers (US, China, Russia, India) are non-parties.',
          'Ad Hoc Tribunals: ICTY (former Yugoslavia) and ICTR (Rwanda) pioneered international criminal accountability for genocide and sexual violence as a war crime.',
          'Independent Statutory Authorities (Treaty Bodies): UNHRCtee (ICCPR), CESCR, Committee on the Rights of the Child (CROC), Committee Against Torture (CAT) — assess state reports and individual complaints, issuing non-binding "views".',
        ],
      },
      {
        heading: 'Non-Government Organisations (NGOs) & The Media',
        points: [
          'NGOs (Amnesty International, Human Rights Watch, ICRC): Independent, non-profit bodies conducting fact-finding, publishing shadow reports, lobbying governments, and providing humanitarian aid (ICRC oversees Geneva Conventions). Lack coercive enforcement power.',
          'The Media: Investigates and broadcasts abuses ("naming and shaming"), shapes public opinion, and pressures politicians to act. Effectiveness is limited by state censorship, disinformation, journalist killings, and "compassion fatigue".',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Rome Statute of the International Criminal Court (1998)',
        jurisdiction: 'International',
        detail: 'Establishes ICC jurisdiction over genocide, crimes against humanity, war crimes, and aggression.',
      },
      {
        name: 'Statute of the International Court of Justice (1945)',
        jurisdiction: 'International',
        detail: 'Limits contentious jurisdiction to states that consent.',
      },
    ],
    cases: [
      {
        citation: 'Prosecutor v Thomas Lubanga Dyilo (ICC, 2012)',
        principle: 'First ICC conviction—found Congolese militia leader guilty of war crimes for conscripting child soldiers.',
      },
      {
        citation: 'South Africa v Israel (ICJ Provisional Measures, 2024)',
        principle: 'Demonstrates ICJ authority to issue provisional orders under the Genocide Convention, alongside challenges of practical compliance.',
      },
      {
        citation: 'Prosecutor v Jean-Paul Akayesu (ICTR, 1998)',
        principle: 'First international judgment defining rape and sexual violence as constitutive acts of genocide.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'International Committee of the Red Cross (ICRC) & Amnesty International',
        type: 'NGO',
        impact: 'ICRC inspects POW camps under the Geneva Conventions; Amnesty campaigns globally for prisoners of conscience.',
      },
      {
        actor: 'Investigative Journalism (Reuters, BBC, Al Jazeera, Bellingcat)',
        type: 'Media',
        impact: 'Open-source intelligence and on-the-ground reporting document war crimes for future ICC prosecutions.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'While the ICC and ICJ represent landmark progress against impunity, limited jurisdiction (non-party states) and lack of a global police force mean they rely heavily on state cooperation, complemented by NGO and media exposure.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of international courts, tribunals, NGOs, and the media in enforcing human rights. (10 marks)',
      marks: 10,
      scaffold: [
        'Evaluate ICJ (state-only jurisdiction, advisory opinions, compliance limits).',
        'Evaluate ICC (Rome Statute, complementarity, Lubanga conviction vs non-ratification by US/Russia/China & high cost/few convictions).',
        'Evaluate UN Treaty Bodies (Toonen, non-binding views).',
        'Evaluate NGOs (ICRC, HRW, Amnesty — fact-finding, shadow reports, no coercive power) & Media (naming and shaming vs censorship/safety risks).',
        'Conclude with nuanced synthesis.',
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
      'Australia operates a dualist legal system: signing and ratifying an international human rights treaty does not automatically make it enforceable in Australian courts until Parliament enacts corresponding domestic legislation.',
    keyConcepts: [
      {
        heading: 'Three-Stage Treaty Incorporation Process',
        points: [
          '1. Signing: The Commonwealth Executive signs the treaty, signalling intent not to defeat its object and purpose (not yet legally binding domestically).',
          '2. Ratification: Executive formally binds Australia at international law after review by the Joint Standing Committee on Treaties (JSCOT).',
          '3. Domestic Enactment (Incorporation): Federal Parliament passes statute law under the external affairs power (Constitution s 51(xxix)) giving the treaty domestic legal force.',
          'Contrast with Monist Systems (e.g. France, Netherlands), where ratified treaties automatically take domestic legal effect.',
          'Consequence: Unincorporated treaties (e.g. CROC 1989, ICESCR 1966 in part) can guide administrative expectations or statutory ambiguity, but cannot override clear Australian statutes.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Australian Constitution s 61 & s 51(xxix)',
        jurisdiction: 'Commonwealth',
        detail: 'Executive enters treaties (s 61); Parliament incorporates them into domestic law via the external affairs power (s 51(xxix)).',
      },
      {
        name: 'Racial Discrimination Act 1975 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Domestic incorporation of the International Convention on the Elimination of All Forms of Racial Discrimination (ICERD).',
      },
    ],
    cases: [
      {
        citation: 'Minister for Immigration and Ethnic Affairs v Teoh (1995) 183 CLR 273',
        principle: 'High Court held ratification of an unincorporated treaty (CROC) creates a "legitimate expectation" that administrative decision-makers will act consistently with it (later narrowed by Lam (2003)).',
      },
      {
        citation: 'Commonwealth v Tasmania (Tasmanian Dam Case) (1983) 158 CLR 1',
        principle: 'Confirmed Parliament can use s 51(xxix) external affairs power to enact domestic laws implementing bona fide international treaties, even on traditionally state matters.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Australian Law Reform Commission (ALRC) & Law Council of Australia',
        type: 'NGO',
        impact: 'Audits federal legislation against ratified treaties and recommends domestic incorporation where gaps exist.',
      },
    ],
    nesaFraming: {
      directive: 'Outline',
      judgement:
        'Understanding Australia’s dualist system explains why Australia can ratify major treaties like ICESCR or CROC while leaving significant gaps in enforceable domestic remedies.',
    },
    examPractice: {
      directive: 'Outline',
      question: 'Outline how international human rights are incorporated into Australian domestic law. (4 marks)',
      marks: 4,
      scaffold: [
        'Define Australia as a dualist system (contrasting briefly with monism).',
        'Outline the 3 steps: signing (Executive), ratification (JSCOT review), and enactment by Parliament under s 51(xxix).',
        'Give an example of full incorporation (Racial Discrimination Act 1975 implementing ICERD) vs partial/unincorporated treaties (CROC, Teoh (1995)).',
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
      'In the absence of a federal Bill of Rights, human rights in Australia are protected through a "patchwork" of limited constitutional guarantees, structural safeguards (division and separation of powers), federal/state statutes, and common law presumptions.',
    keyConcepts: [
      {
        heading: 'The Australian Constitution',
        points: [
          'Express Rights (only 5): right to vote (s 41 — narrowly read), protection against acquisition of property on unjust terms (s 51(xxxi)), trial by jury for federal indictable offences (s 80), freedom of religion (s 116), and prohibition of interstate discrimination (s 117).',
          'Implied Rights: High Court has inferred implied freedom of political communication (Lange v ABC) and right to vote (Roach, Rowe) from representative democracy in ss 7 & 24.',
          'Separation of Powers (Chapters I, II, III): Separates Legislature, Executive, and Judiciary so an independent High Court can invalidate unconstitutional laws and executive overreach (Boilermakers’ Case).',
          'Division of Powers (ss 51, 52, 109): Allocates powers between Commonwealth and States; s 51(xxix) external affairs power allows the Commonwealth to override inconsistent state laws violating treaties (e.g. Toonen).',
        ],
      },
      {
        heading: 'Statute Law & Common Law',
        points: [
          'Statute Law: Primary engine of rights protection in Australia (anti-discrimination Acts, Fair Work Act 2009, Privacy Act 1988). Strengths: democratic legitimacy, detailed remedies. Weakness: Parliament can amend, suspend (e.g. NT Intervention), or repeal statutes at any time.',
          'Common Law: Presumes Parliament does not intend to abrogate fundamental rights unless stated unambiguously (Principle of Legality). Strengths: fills statutory gaps (e.g. Mabo, Dietrich). Weakness: can be overridden at any time by clear statute law.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Australian Constitution (1901) ss 7, 24, 51(xxix), 51(xxxi), 80, 116, 117',
        jurisdiction: 'Commonwealth',
        detail: 'Provides entrenched structural protections and five narrow express rights.',
      },
      {
        name: 'Racial Discrimination Act 1975 (Cth), Sex Discrimination Act 1984 (Cth), Disability Discrimination Act 1992 (Cth), Age Discrimination Act 2004 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Core federal anti-discrimination statutory suite.',
      },
      {
        name: 'Anti-Discrimination Act 1977 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Prohibits unlawful discrimination in NSW employment, housing, education, and services.',
      },
    ],
    cases: [
      {
        citation: 'Lange v Australian Broadcasting Corporation (1997) 189 CLR 520',
        principle: 'Confirmed implied constitutional freedom of political communication necessary for ss 7 & 24.',
      },
      {
        citation: 'Dietrich v The Queen (1992) 177 CLR 292',
        principle: 'Recognised a limited common law right to legal representation (stay of proceedings for indigent accused facing serious charges), though no absolute right to publicly funded counsel.',
      },
      {
        citation: 'Maloney v The Queen (2013) 252 CLR 168',
        principle: 'Demonstrated statutory vulnerability: upheld Queensland alcohol restrictions on Palm Island as a "special measure" under the RDA.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Gilbert + Tobin Centre of Public Law',
        type: 'NGO',
        impact: 'Publishes constitutional research and submissions advocating stronger statutory and constitutional protections.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Australia’s combination of separation of powers, High Court review, and federal statutes delivers strong protection for most citizens, yet remains structurally fragile for vulnerable minorities (asylum seekers, First Nations peoples, prisoners) because statutes and common law can be overridden by parliamentary majorities.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of the Australian Constitution, statute law, and common law in protecting human rights. (10 marks)',
      marks: 10,
      scaffold: [
        'Analyse the Constitution: 5 narrow express rights, implied rights (Lange, Roach), separation of powers, and division of powers (s 51(xxix) external affairs).',
        'Evaluate statute law: extensive anti-discrimination framework (RDA 1975, SDA 1984) vs parliamentary sovereignty allowing repeal/suspension.',
        'Evaluate common law: Principle of Legality, Mabo (No 2), Dietrich v R vs vulnerability to clear statutory override.',
        'Deliver explicit overall judgement on the patchwork system.',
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
      'Domestic enforcement relies on federal and state courts/tribunals for binding remedies, the Australian Human Rights Commission (AHRC) for investigation and conciliation, and NGOs plus investigative media for public accountability.',
    keyConcepts: [
      {
        heading: 'Courts, Tribunals & the AHRC',
        points: [
          'Courts & Tribunals: High Court exercises judicial review over constitutional validity; Federal Court and Federal Circuit & Family Court hear statutory discrimination claims; NSW Civil and Administrative Tribunal (NCAT) resolves Anti-Discrimination Act 1977 (NSW) complaints.',
          'Australian Human Rights Commission (AHRC): Independent statutory body established under the Australian Human Rights Commission Act 1986 (Cth).',
          'AHRC Functions: Receives and conciliates discrimination complaints, conducts national inquiries (e.g. Bringing Them Home 1997; The Forgotten Children 2014; Respect@Work 2020), educates the public, and intervenes in court cases as amicus curiae.',
          'AHRC Limitation: Cannot issue legally binding orders or enforce compensation—unresolved discrimination complaints must be taken to the Federal Court, and reports to Parliament can be ignored by government.',
        ],
      },
      {
        heading: 'Domestic NGOs & The Media',
        points: [
          'NGOs (Human Rights Law Centre, Amnesty Australia, Liberty Victoria, Asylum Seeker Resource Centre): Litigate test cases, submit parliamentary/UN shadow reports, and support victims.',
          'Media (ABC Four Corners, The Guardian Australia, SMH): Exposes systemic abuses (e.g. Don Dale Youth Detention 2016 prompting a Royal Commission; aged care failures; Robodebt), driving rapid law reform despite media ownership concentration.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Australian Human Rights Commission Act 1986 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Establishes the AHRC and defines its powers to investigate, conciliate, and report to Parliament.',
      },
      {
        name: 'Sex Discrimination and Fair Work (Respect at Work) Amendment Act 2021 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Enacted following the AHRC’s Respect@Work (2020) inquiry, creating a positive duty to prevent workplace sexual harassment.',
      },
    ],
    cases: [
      {
        citation: 'Plaintiff M70/2011 v Minister for Immigration and Citizenship (Malaysian Solution Case) (2011) 244 CLR 144',
        principle: 'High Court invalidated the federal offshore transfer arrangement with Malaysia because Malaysia lacked binding domestic refugee protections under s 198A of the Migration Act 1958 (Cth).',
      },
      {
        citation: 'Eatock v Bolt (2011) 197 FCR 261',
        principle: 'Federal Court enforced s 18C of the Racial Discrimination Act 1975 (Cth) after an unsuccessful AHRC conciliation.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ABC Four Corners ("Australia’s Shame", 2016)',
        type: 'Media',
        impact: 'Broadcast of abuse inside Don Dale Youth Detention Centre triggered the Royal Commission into the Protection and Detention of Children in the NT within 24 hours.',
      },
      {
        actor: 'Human Rights Law Centre (HRLC)',
        type: 'NGO',
        impact: 'Runs strategic High Court and Federal Court test litigation on asylum, Indigenous rights, and protest freedoms.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Courts deliver binding remedies within narrow statutory/constitutional bounds, while the AHRC, NGOs, and investigative media play a vital agenda-setting and law-reform role (e.g. Respect@Work, Don Dale) despite lacking direct coercive power.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the role of the Australian Human Rights Commission, courts, NGOs, and the media in promoting and enforcing human rights in Australia. (8 marks)',
      marks: 8,
      scaffold: [
        'Evaluate AHRC: strengths (conciliation, Respect@Work, The Forgotten Children) vs weaknesses (non-binding recommendations, no coercive power).',
        'Evaluate Courts & Tribunals: High Court constitutional review (Plaintiff M70/2011), Federal Court (Eatock v Bolt), NCAT—high cost/accessibility barriers.',
        'Evaluate NGOs (HRLC, ASRC) & Media (ABC Four Corners Don Dale 2016) as catalysts for law reform.',
      ],
    },
  },
  {
    id: 'australia-charter-of-rights',
    code: '2.2d',
    groupId: 'australia',
    groupTitle: '2. Promoting and Enforcing Human Rights — Australia',
    syllabusTitle: 'A Charter of Rights (arguments for and against)',
    learnTo: 'Evaluate the effectiveness of Australian responses in promoting and enforcing human rights.',
    nesaKeywords: ['Evaluate', 'Assess'],
    summary:
      'Australia is the only Western democracy without a national Charter or Bill of Rights. Debate centres on whether a federal statutory or constitutional Charter would improve protection for vulnerable groups or undermine parliamentary sovereignty.',
    keyConcepts: [
      {
        heading: 'Arguments For a Federal Charter of Rights',
        points: [
          'Closes Gaps in Existing Law: Protects rights not covered by the Constitution (e.g. right to life, freedom from torture, fair trial, privacy, Indigenous cultural rights).',
          'Protects Vulnerable Minorities: Shields asylum seekers, detainees, First Nations peoples, and people with disability when majoritarian politics fails them.',
          'Improves Government Accountability & Culture: Forces Parliament to issue Statements of Compatibility with every new bill and trains public servants to weigh human rights.',
          'Unifies Complex Patchwork & Aligns with International Obligations: Translates ICCPR/ICESCR commitments into clear domestic standards.',
          'State/Territory Precedent: ACT (2004), Victoria (2006), and Queensland (2019) operate statutory "dialogue model" Charters without disabling government.',
        ],
      },
      {
        heading: 'Arguments Against a Federal Charter of Rights',
        points: [
          'Adequacy of Current System: Australia’s separation of powers, independent judiciary, free press, and anti-discrimination statutes already safeguard rights effectively.',
          'Erosion of Parliamentary Sovereignty ("Democratic Deficit"): Shifts policy-making power from elected MPs to unelected judges (especially under a constitutional model).',
          'Excessive Litigation & Cost: Could encourage US-style rights litigation, delaying public administration and increasing legal costs.',
          'Rigidity / Inflexibility: Entrenched constitutional rights (e.g. US Second Amendment) are extremely difficult to adapt to new social challenges (whereas a statutory Charter can still be overridden by Parliament).',
          'Risk of Defining Rights Too Narrowly: Listing specific rights may imply unenumerated rights are excluded.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Human Rights Act 2004 (ACT)',
        jurisdiction: 'Comparative',
        detail: 'First sub-national statutory Charter in Australia using a "dialogue model".',
      },
      {
        name: 'Charter of Human Rights and Responsibilities Act 2006 (Vic)',
        jurisdiction: 'Comparative',
        detail: 'Requires compatibility statements and permits Supreme Court declarations of inconsistent interpretation (Parliament retains final say).',
      },
      {
        name: 'Human Rights Act 2019 (Qld)',
        jurisdiction: 'Comparative',
        detail: 'Protects 23 human rights, including cultural rights of Aboriginal and Torres Strait Islander peoples and right to education/health.',
      },
      {
        name: 'Human Rights (Parliamentary Scrutiny) Act 2011 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Federal compromise requiring Statements of Compatibility for bills, without creating judicial remedies.',
      },
    ],
    cases: [
      {
        citation: 'Momcilovic v The Queen (2011) 245 CLR 1',
        principle: 'High Court upheld the constitutional validity of Victoria’s statutory Charter (affirming courts can interpret laws consistently with rights without exercising invalid legislative power).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Australian Human Rights Commission (Free + Equal Position Paper, 2023) & Law Council of Australia',
        type: 'NGO',
        impact: 'Actively campaigns for a federal statutory Human Rights Act modelled on Vic/Qld dialogue frameworks.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'A statutory "dialogue model" Charter (rather than an entrenched US-style constitutional Bill of Rights) offers the strongest balance: preserving parliamentary sovereignty while forcing transparent executive accountability and protecting minorities.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Assess whether Australia should adopt a federal Charter of Rights to improve human rights protection. (10 marks)',
      marks: 10,
      scaffold: [
        'Explain Australia’s unique status without a national Charter and distinguish statutory (dialogue) vs constitutional models.',
        'Evaluate arguments FOR: filling gaps in Constitution/common law, protecting minorities, compatibility scrutiny, success in ACT/Vic/Qld (Momcilovic).',
        'Evaluate arguments AGAINST: adequacy of current democracy, judicial activism/democratic deficit, litigation cost, parliamentary override limits.',
        'Deliver a reasoned judgement recommending (or rejecting) a statutory dialogue Charter.',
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
      'Human trafficking and modern slavery involve the recruitment, transportation, harbouring, or exploitation of persons through coercion, deception, or abuse of vulnerability for forced labour, sexual servitude, debt bondage, or forced marriage.',
    keyConcepts: [
      {
        heading: 'Nature & Scope of the Contemporary Issue',
        points: [
          'Distinction: Human trafficking is the illegal movement/recruitment for exploitation (distinct from people smuggling, which is consensual illegal border crossing), while slavery/slavery-like practices involve exercising powers of ownership or control over a person.',
          'Global Scale: ILO and Walk Free (2022–2023) estimate ~50 million people live in modern slavery worldwide (27.6M in forced labour; 22M in forced marriage).',
          'Australian Context: Walk Free estimates ~41,000 people in modern slavery conditions in Australia; AFP received 340+ reports in 2022–23 across forced marriage, sexual exploitation, domestic servitude, and agricultural/hospitality labour exploitation.',
        ],
      },
      {
        heading: 'International Legal Responses',
        points: [
          'Palermo Protocol (2000) (Protocol to Prevent, Suppress and Punish Trafficking in Persons, supplementing the UN Convention against Transnational Organized Crime): Defines trafficking globally, criminalises conduct, and mandates victim assistance.',
          'ILO Forced Labour Convention (1930) & 2014 Protocol: Binds ratifying states to suppress forced labour and provide victim remedies.',
          'International Courts & Monitoring: ICC Rome Statute Art 7(1)(c) prosecutes enslavement as a crime against humanity; US Trafficking in Persons (TIP) Report pressures states through diplomatic tier rankings.',
          'Effectiveness: Strong international consensus and definition (Palermo), yet poor enforcement in source/transit states due to corruption, weak rule of law, and state sovereignty.',
        ],
      },
      {
        heading: 'Australian Domestic Legal Responses',
        points: [
          'Criminal Code Act 1995 (Cth) Divisions 270 & 271 (amended by Crimes Legislation Amendment (Slavery, Slavery-like Conditions and People Trafficking) Act 2013 (Cth)): Criminalises slavery, servitude, forced labour, deceptive recruiting, debt bondage, and forced marriage (up to 25 years’ imprisonment).',
          'Modern Slavery Act 2018 (Cth): Requires Australian entities with >$100M consolidated revenue to publish annual Modern Slavery Statements detailing supply-chain risks. Limitation: lacks financial penalties for non-compliance or an independent Anti-Slavery Commissioner until the 2024 federal Commissioner appointment.',
          'Modern Slavery Act 2018 (NSW) (amended 2021): Established the NSW Anti-slavery Commissioner to monitor NSW government procurement and raise awareness.',
          'Enforcement & Victim Support: Australian Federal Police (AFP) Human Trafficking Teams and the Support for Trafficked People Program (Red Cross). Limitation: Historically low prosecution/conviction rates due to witness trauma, language barriers, and fear of deportation (though visa protections exist under the Bridging F / Referred Stay Visa framework).',
        ],
      },
      {
        heading: 'Non-Legal Responses (NGOs & Media)',
        points: [
          'Anti-Slavery Australia (UTS): Provides free specialist legal representation, policy submissions, and forced-marriage support (My Blue Sky).',
          'ACRATH (Australian Catholic Religious Against Trafficking in Humans) & Salvation Army Safe House: Provide front-line accommodation, counselling, and supply-chain advocacy.',
          'Walk Free Foundation: Publishes the Global Slavery Index, quantifying modern slavery and ranking corporate/government responses.',
          'The Media: ABC Four Corners, The Sydney Morning Herald, and SBS investigations into exploited migrant farm workers, 7-Eleven wage theft, and sham-visa brothels spurred parliamentary inquiries and the Modern Slavery Act 2018 (Cth).',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'UN Palermo Protocol (2000)',
        jurisdiction: 'International',
        detail: 'First globally agreed legal definition of trafficking in persons; ratified by Australia in 2005.',
      },
      {
        name: 'Criminal Code Act 1995 (Cth) Divisions 270 & 271',
        jurisdiction: 'Commonwealth',
        detail: 'Criminalises slavery, forced labour, sexual servitude, debt bondage, organ trafficking, and forced marriage.',
      },
      {
        name: 'Modern Slavery Act 2018 (Cth) & Modern Slavery Act 2018 (NSW)',
        jurisdiction: 'Commonwealth',
        detail: 'Mandates corporate supply-chain reporting (>$100M revenue) and establishes the NSW Anti-slavery Commissioner.',
      },
    ],
    cases: [
      {
        citation: 'R v Tang (2008) 237 CLR 1',
        principle: 'First successful High Court slavery conviction (brothel owner Wei Tang); confirmed slavery under s 270.3 includes de facto power to control victims’ movement and labour via confiscated passports and debt.',
      },
      {
        citation: 'R v Kovacs [2008] QCA 417',
        principle: 'Confirmed victims subjected to isolated domestic servitude and sham marriage can constitute slavery even without physical locks.',
      },
      {
        citation: 'R v Pulini [2024] / R v Maran [2021] VSC',
        principle: 'Recent Australian convictions demonstrating expanded prosecutorial use of forced labour and exit-trafficking offences in domestic settings.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Anti-Slavery Australia & ACRATH',
        type: 'NGO',
        impact: 'Delivers victim-centred legal advocacy and drove inclusion of forced marriage and standalone Anti-Slavery Commissioner reforms.',
      },
      {
        actor: 'Walk Free Foundation & Investigative Media (ABC / SMH)',
        type: 'Media',
        impact: 'Global Slavery Index data and migrant-worker exposés built political momentum for the Modern Slavery Act 2018 (Cth).',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Legal responses in Australia are moderately effective at establishing comprehensive criminal offences (Divs 270–271, R v Tang) and supply-chain transparency (Modern Slavery Act 2018), but suffer from low conviction rates, victim reluctance, and absence of strict civil penalties for corporate non-reporting. Non-legal responses (Anti-Slavery Australia, Walk Free, investigative media) are highly effective at victim support and driving law reform, though they lack enforcement power.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of legal and non-legal responses to human trafficking and slavery. (15 marks)',
      marks: 15,
      scaffold: [
        'Define human trafficking and modern slavery and establish contemporary scale (Walk Free / AFP data).',
        'Evaluate international legal responses: Palermo Protocol (2000), ILO Forced Labour Convention, Rome Statute vs sovereignty and corruption in source countries.',
        'Evaluate Australian domestic legal responses: Criminal Code Divs 270–271, R v Tang (2008), R v Kovacs, Modern Slavery Act 2018 (Cth & NSW) vs low conviction rates and lack of financial penalties under the 2018 Cth Act.',
        'Evaluate non-legal responses: Anti-Slavery Australia, ACRATH, Salvation Army, Walk Free, investigative media—strong awareness and victim protection vs zero coercive authority.',
        'Synthesise an integrated Band 6 judgement across enforceability, compliance, resource efficiency, and protection of victims.',
      ],
    },
  },
];
