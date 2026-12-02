import {
  SyllabusDotPoint,
  SyllabusGroupMeta,
  SyllabusOverview,
} from '../types/syllabus';

export const MARKETING_OVERVIEW: SyllabusOverview = {
  coursePart: 'HSC Topic 2: Marketing',
  weighting: '25% of indicative course time',
  principalFocus:
    'The focus of this topic is the main elements involved in the development and implementation of successful marketing strategies.',
  themesAndChallenges: [
    'Examine contemporary issues in why businesses succeed or fail in marketing',
    'Investigate the strategic role and interdependence of marketing with other functions',
    'Analyse legal and ethical influences shaping Australian marketing practice',
    'Apply the six-step marketing process from situational analysis to control',
    'Evaluate the marketing mix (7Ps), e-marketing, and global marketing strategies',
  ],
};

export const MARKETING_GROUPS: SyllabusGroupMeta[] = [
  { id: 'role', index: '01', title: 'Role of Marketing' },
  { id: 'influences', index: '02', title: 'Influences on Marketing' },
  { id: 'process', index: '03', title: 'Marketing Process' },
  { id: 'strategies', index: '04', title: 'Marketing Strategies' },
];

export const MARKETING_DOT_POINTS: SyllabusDotPoint[] = [
  // =========================================================================
  // 1. ROLE OF MARKETING
  // =========================================================================
  {
    id: 'mkt-strategic-role',
    code: '1.1',
    groupId: 'role',
    groupTitle: '1. Role of Marketing',
    syllabusTitle: 'Strategic role of marketing goods and services',
    learnTo: 'Examine why businesses succeed or fail in marketing; assess the strategic role of marketing.',
    nesaKeywords: ['Describe', 'Explain', 'Evaluate'],
    summary:
      'Marketing links a business with customers to translate wants into revenue and achieve long-term profit maximisation.',
    keyConcepts: [
      {
        heading: 'Strategic Goals for the Business & Society',
        points: [
          'Profit Maximisation: Occurs where total revenue exceeds total costs by the widest sustainable margin.',
          'Marketing Plan Alignment: Translates corporate financial goals into revenue-driving market share targets.',
          'Brand Awareness & Loyalty: Builds enduring customer preference so rivals cannot compete purely on price.',
          'Societal Benefits: Delivers wider product choice, higher living standards, and retail/media employment.',
        ],
      },
    ],
    tensionAnalysis:
      'Chasing short-term sales spikes via heavy discounting lifts volume, yet erodes brand equity and long-run profit margins.',
    legislationAndInstruments: [
      {
        name: 'Profit Maximisation Equation',
        jurisdiction: 'Formula',
        detail: 'Total Profit = Total Revenue (Price × Quantity Sold) − Total Costs.',
      },
    ],
    cases: [
      {
        citation: 'Apple Inc. (Strategic Brand Equity & Profit Share)',
        principle: 'Uses ecosystem lock-in and premium branding to capture top industry profit margins beyond unit share.',
      },
      {
        citation: 'Bunnings Warehouse (Category Brand Dominance)',
        principle: 'Combines "Lowest Prices Are Just the Beginning" positioning with service to win dominant market share.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Shareholders & Retail Consumers',
        type: 'Stakeholder',
        impact: 'Demand durable revenue growth alongside genuine product innovation and competitive value.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Effective marketing does not merely sell existing stock—it creates enduring customer value that drives long-term profit maximisation.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain the strategic role of marketing in achieving profit maximisation for a large business. (4 marks)',
      marks: 4,
      scaffold: [
        'Define marketing as planning and executing product, price, promotion, and place to satisfy wants.',
        'Link marketing directly to revenue generation, brand loyalty, and profit maximisation.',
        'Support with a real business example (Apple or Bunnings).',
      ],
    },
  },
  {
    id: 'mkt-interdependence',
    code: '1.2',
    groupId: 'role',
    groupTitle: '1. Role of Marketing',
    syllabusTitle: 'Interdependence with other key business functions',
    learnTo: 'Assess the relationship between marketing and the other key business functions.',
    nesaKeywords: ['Assess', 'Explain'],
    summary:
      'Interdependence means Marketing relies mutually on Operations, Finance, and HR to design, fund, and deliver customer promises.',
    keyConcepts: [
      {
        heading: 'Two-Way Functional Links',
        points: [
          'Marketing and Operations: Marketing specifies product features and demand forecasts; Operations sets capacity limits.',
          'Marketing and Finance: Finance sets campaign budgets and tracks ROI; Marketing brings in cash inflows and sales.',
          'Marketing and HR: HR hires and trains persuasive sales/service staff; Marketing sets customer-experience standards.',
        ],
      },
    ],
    tensionAnalysis:
      'Promising viral launch delivery without Operations stock or Finance liquidity turns marketing success into stock-out backlash.',
    legislationAndInstruments: [
      {
        name: 'Marketing Concept Integration Rule',
        jurisdiction: 'Framework',
        detail: 'Always show BIDIRECTIONAL reliance between Marketing and Operations, Finance, and Human Resources.',
      },
    ],
    cases: [
      {
        citation: 'Nike Inc. (Direct-to-Consumer Cross-Functional Shift)',
        principle: 'Marketing app demand feeds Operations factory runs, Finance digital margins, and HR retail coaching.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Institutional Investors & Customers',
        type: 'Stakeholder',
        impact: 'Penalise brands whose promotional promises fail operational stock availability or service quality.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Marketing fails in isolation; its campaigns only drive profit when Operations supplies quality, Finance funds scale, and HR delivers service.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the interdependence between marketing and two other key business functions. (6 marks)',
      marks: 6,
      scaffold: [
        'Define interdependence.',
        'Explain two-way links with Operations (specs/forecasts vs supply capacity) and Finance (budgets/ROI vs sales revenue).',
        'Assess consequences of poor functional alignment using a real example.',
      ],
    },
  },
  {
    id: 'mkt-approaches',
    code: '1.3',
    groupId: 'role',
    groupTitle: '1. Role of Marketing',
    syllabusTitle: 'Production, selling, marketing approaches',
    learnTo: 'Examine historical shifts in marketing orientation.',
    nesaKeywords: ['Compare', 'Explain'],
    summary:
      'Business philosophy evolved from production efficiency to aggressive selling, and finally to customer-focused relationship marketing.',
    keyConcepts: [
      {
        heading: 'Evolution of Business Marketing Philosophies',
        points: [
          'Production Approach (1820s–1920s): Focused purely on output volume assuming high-quality goods sell themselves.',
          'Selling Approach (1920s–1960s): Used persuasion, ads, and sales teams to push supply once competition surged.',
          'Marketing Approach Stage 1 (1960s–1980s): Placed market research first to build what buyers actually wanted.',
          'Marketing Approach Stage 2 (1980s+): Integrates CSR, total customer orientation, and long-term relationship marketing.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing the Three Approaches to Marketing',
      columns: ['Approach', 'Core Focus', 'Historical Driver & Example'],
      rows: [
        ['Production Approach', 'Manufacturing volume and low unit cost.', 'Demand > supply (Ford Model T: "any colour so long as black").'],
        ['Selling Approach', 'Persuading buyers via heavy advertising & sales.', 'Rising post-war output outstripped natural demand.'],
        ['Marketing Approach', 'Customer needs, CSR, and lifelong loyalty.', 'Affluent buyers with choices (Apple, Patagonia, Woolworths).'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'Relationship Marketing & CSR Shift',
        jurisdiction: 'Framework',
        detail: 'Stage 2 of the marketing approach treats ethical sustainability and retention as core value drivers.',
      },
    ],
    cases: [
      {
        citation: 'Ford Model T (Production) vs Tesla / Apple (Marketing Stage 2)',
        principle: 'Ford optimised assembly output without choice; Tesla builds around user needs, sustainability, and loyalty.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Modern Ethical Consumers',
        type: 'Stakeholder',
        impact: 'Reject hard-sell tactics in favour of transparent, sustainable brands.',
      },
    ],
    nesaFraming: {
      directive: 'Compare',
      judgement:
        'Modern firms thrive under Stage 2 Marketing—embedding customer insight, CSR, and relationship retention before production begins.',
    },
    examPractice: {
      directive: 'Compare',
      question: 'Compare the selling approach with the modern marketing approach. (4 marks)',
      marks: 4,
      scaffold: [
        'Define selling approach (make product first, persuade buyers via heavy promotion).',
        'Define marketing approach Stages 1 & 2 (research customer wants first, CSR, relationship marketing).',
        'Contrast orientation and long-term loyalty outcomes.',
      ],
    },
  },
  {
    id: 'mkt-types-of-markets',
    code: '1.4',
    groupId: 'role',
    groupTitle: '1. Role of Marketing',
    syllabusTitle: 'Types of markets — resource, industrial, intermediate, consumer, mass, niche',
    learnTo: 'Distinguish between different types of markets.',
    nesaKeywords: ['Describe', 'Distinguish'],
    summary:
      'Markets classify by who buys and why—spanning primary resource inputs, B2B production/resale, and mass or niche consumers.',
    keyConcepts: [
      {
        heading: 'The Six Syllabus Market Types',
        points: [
          'Resource Market: Primary-sector extraction buyers/sellers trading agriculture, mining, forestry, and fishing.',
          'Industrial Market: Secondary/tertiary businesses purchasing raw inputs or equipment to make other products.',
          'Intermediate Market: Wholesalers and retailers buying finished goods strictly to resell at a profit.',
          'Consumer Market: Individuals and households buying goods and services for personal final consumption.',
          'Mass Market: Seller mass-produces, mass-distributes, and mass-promotes one uniform product for all.',
          'Niche Market: Narrowly selected micro-segment with specific, specialised buyer needs and low direct rivalry.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Summary of the Six NESA Market Types',
      columns: ['Market Type', 'Buyer Profile', 'Real-World Example'],
      rows: [
        ['Resource', 'Primary producers and commodity buyers.', 'BHP iron ore mining; Australian wheat farms.'],
        ['Industrial', 'Manufacturers using inputs in production.', 'Tip Top Bakery buying commercial flour and ovens.'],
        ['Intermediate', 'Wholesalers and retail resellers.', 'Metcash IGA supplying independent supermarkets; Subway franchisees.'],
        ['Consumer', 'Households buying for personal use.', 'Shoppers buying groceries, smartphones, or flights.'],
        ['Mass', 'Broad population with standardised needs.', 'Coca-Cola Classic, electricity, table salt.'],
        ['Niche', 'Tightly defined specialist segment.', 'Gluten-free vegan bakeries, Rolex, Ferrari.'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'B2B vs B2C Market Classification',
        jurisdiction: 'Framework',
        detail: 'Resource, industrial, and intermediate are Business-to-Business (B2B); consumer divides into mass or niche.',
      },
    ],
    cases: [
      {
        citation: 'Coca-Cola Europacific Partners (Mass vs Niche Extensions)',
        principle: 'Pairs mass-market Coca-Cola Classic with niche variants like Mount Franklin Lightly Sparkling.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Small Business & Industry Associations',
        type: 'Stakeholder',
        impact: 'Highlight how niche targeting lets SMEs avoid head-on price wars with mass multinationals.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Correctly classifying B2B vs consumer markets dictates pricing, personal selling, and distribution choices.',
    },
    examPractice: {
      directive: 'Distinguish',
      question: 'Distinguish between industrial, intermediate, and niche markets using examples. (4 marks)',
      marks: 4,
      scaffold: [
        'Define industrial market (buying inputs to produce outputs, e.g. bakery buying flour).',
        'Define intermediate market (buying finished goods to resell, e.g. wholesaler/retailer).',
        'Define niche market (narrow specialised consumer group, e.g. luxury Swiss watches).',
      ],
    },
  },

  // =========================================================================
  // 2. INFLUENCES ON MARKETING
  // =========================================================================
  {
    id: 'mkt-customer-choice-factors',
    code: '2.1',
    groupId: 'influences',
    groupTitle: '2. Influences on Marketing',
    syllabusTitle: 'Factors influencing customer choice — psychological, sociocultural, economic, government',
    learnTo: 'Analyse how psychological, sociocultural, economic, and government factors shape buying behaviour.',
    nesaKeywords: ['Explain', 'Analyse'],
    summary:
      'Customer buying decisions are shaped by four interacting forces: psychological mindset, social environment, economic cycles, and government policy.',
    keyConcepts: [
      {
        heading: 'Four Key Influences on Customer Choice',
        points: [
          'Psychological Factors: Internal mental drivers—perception, motives, attitudes, personality/self-image, and learning.',
          'Sociocultural Factors: External social forces—social class, culture/subculture, family roles, and peer groups.',
          'Economic Factors: Macro conditions—boom vs contraction cycles, inflation, interest rates, and household income.',
          'Government Factors: Fiscal/monetary policy, age laws, sin taxes, and product bans altering spending and demand.',
        ],
      },
    ],
    tensionAnalysis:
      'During high-inflation RBA rate hikes, economic contraction forces shoppers away from prestige brands toward discount private labels.',
    legislationAndInstruments: [
      {
        name: 'Excise Tariff Act 1921 & RBA Monetary Policy',
        jurisdiction: 'Regulation',
        detail: 'Fuel/tobacco/alcohol excises and interest-rate changes directly reshape household discretionary spending.',
      },
    ],
    cases: [
      {
        citation: 'ALDI & Coles Own-Brand Surge (Economic Influence)',
        principle: 'Cost-of-living pressures pushed Australian households from national brands to cheaper supermarket private labels.',
      },
      {
        citation: 'Lululemon / Nike (Psychological & Sociocultural Influence)',
        principle: 'Leverages self-image motives and peer-group fitness culture to sustain premium activewear pricing.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Roy Morgan & Westpac Consumer Sentiment Index',
        type: 'Research / Reform',
        impact: 'Tracks monthly household confidence guiding retail promotional and discounting shifts.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'Winning marketers adapt messaging to psychological motives and sociocultural shifts while flexing price points across economic cycles.',
    },
    examPractice: {
      directive: 'Analyse',
      question: 'Analyse how psychological and economic factors influence customer choice and marketing strategies. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain psychological factors (perception, motives, attitude, personality, learning) with brand examples.',
        'Explain economic factors (boom vs downturn, interest rates, disposable income) with ALDI/supermarkets.',
        'Link both directly to pricing, product, and promotion adaptations.',
      ],
    },
  },
  {
    id: 'mkt-consumer-laws',
    code: '2.2',
    groupId: 'influences',
    groupTitle: '2. Influences on Marketing',
    syllabusTitle: 'Consumer laws — deceptive and misleading advertising, price discrimination, implied conditions, warranties',
    learnTo: 'Assess the impact of consumer laws on marketing strategies.',
    nesaKeywords: ['Explain', 'Assess'],
    summary:
      'The Australian Consumer Law (ACL) restricts deceptive ads, certain price discrimination, and breach of statutory guarantees and warranties.',
    keyConcepts: [
      {
        heading: 'Four Mandatory ACL Compliance Areas',
        points: [
          'Deceptive & Misleading Advertising: Bans false claims, fine-print traps, fake before/afters, and bait-and-switch (ss 18, 29).',
          'Price Discrimination: Charging different buyers varied prices; illegal only if substantially lessening competition (CCA).',
          'Implied Conditions (Guarantees): Automatic statutory rules that goods be of acceptable quality (s 54) and fit for purpose (s 55).',
          'Warranties: Promises to repair, replace, or refund; store warranties cannot override mandatory ACL consumer guarantees.',
        ],
      },
    ],
    tensionAnalysis:
      'Aggressive urgency ads and fine-print pricing lift short-term conversions, yet trigger multi-million-dollar ACCC penalties.',
    legislationAndInstruments: [
      {
        name: 'Competition and Consumer Act 2010 (Cth) Sch 2 (ACL)',
        jurisdiction: 'Commonwealth',
        detail: 'Enforces ss 18/29 misleading conduct bans, ss 54–56 consumer guarantees, and up to $50M+ corporate fines.',
      },
      {
        name: 'Fair Trading Act 1987 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Applies ACL rules locally within NSW via NSW Fair Trading enforcement.',
      },
    ],
    cases: [
      {
        citation: 'ACCC v Coles Supermarkets Australia Pty Ltd [2014] FCA 634',
        principle: 'Fined $2.5M for misleading "Baked Today / Freshly Baked" bread ads when loaves were par-baked offshore.',
      },
      {
        citation: 'ACCC v Apple Pty Ltd [2018] FCA 953',
        principle: 'Fined $9M for falsely telling buyers third-party repairs voided statutory ACL warranty guarantees.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ACCC & CHOICE Australia',
        type: 'Regulator',
        impact: 'Investigates greenwashing, drip pricing, and fake reviews, issuing heavy fines and public shonky awards.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'ACL enforcement under hefty CCA fines forces marketers to embed legal sign-off across pricing, labels, and refund training.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Outline four consumer law areas under the Australian Consumer Law and explain how they restrict marketing practices. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain deceptive/misleading advertising (Coles bread case, bait advertising).',
        'Explain price discrimination (CCA competition test) and implied conditions (acceptable quality s 54).',
        'Explain warranties vs statutory ACL guarantees (ACCC v Apple [2018]).',
      ],
    },
  },
  {
    id: 'mkt-ethical-influences',
    code: '2.3',
    groupId: 'influences',
    groupTitle: '2. Influences on Marketing',
    syllabusTitle: 'Ethical — truth, accuracy and good taste in advertising, products that may damage health, engaging in fair competition, sugging',
    learnTo: 'Evaluate ethical issues in marketing and self-regulatory responses.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'Ethical marketing exceeds legal minimums across ad truth/taste, health-harming goods, fair competition, and banning deceptive sugging.',
    keyConcepts: [
      {
        heading: 'Four Core Ethical Issues & Self-Regulation',
        points: [
          'Truth, Accuracy & Good Taste: Avoids hidden fees, exaggerated puffery, and offensive/sexualised content (Ad Standards).',
          'Products Damaging Health: Limits youth targeting for junk food, gambling, vaping, and tobacco (plain packaging 2011).',
          'Engaging in Fair Competition: Rejects cartels, predatory pricing, and supplier bullying (Part IV CCA compliance).',
          'Sugging (Surveys): "Selling Under the Guise of a Market Research Survey" breaches privacy and destroys trust.',
        ],
      },
    ],
    tensionAnalysis:
      'Self-regulation by Ad Standards allows rapid campaign adaptation, yet critics warn voluntary codes lack punitive fines.',
    legislationAndInstruments: [
      {
        name: 'Tobacco Plain Packaging Act 2011 (Cth) & CCA Part IV',
        jurisdiction: 'Commonwealth',
        detail: 'Strips tobacco branding to protect public health and outlaws anti-competitive cartels/market-power abuse.',
      },
      {
        name: 'AANA Code of Ethics (Ad Standards)',
        jurisdiction: 'Framework',
        detail: 'Industry self-regulatory framework handling community complaints on ad truth, taste, and children.',
      },
    ],
    cases: [
      {
        citation: 'ACCC v Coles (Supplier Conduct, 2014) & Flight Centre [2016] HCA 49',
        principle: 'Penalised unconscionable supplier pressure and attempted airfare price-fixing undermining fair competition.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Ad Standards & Obesity Policy Coalition',
        type: 'Regulator',
        impact: 'Removes offensive ads via public complaints and lobbies to ban junk-food ads during children’s viewing.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Ethical self-regulation protects brand equity when proactively adopted, though statutory bans (like tobacco plain packaging) are needed where profit conflicts with health.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the role of ethical considerations in shaping contemporary marketing decisions. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain all four syllabus areas: truth/taste (Ad Standards), health-damaging products, fair competition, and sugging.',
        'Evaluate voluntary self-regulation vs statutory intervention (Tobacco Plain Packaging 2011).',
        'Assess impact on long-term brand reputation and consumer trust.',
      ],
    },
  },

  // =========================================================================
  // 3. MARKETING PROCESS
  // =========================================================================
  {
    id: 'mkt-situational-analysis',
    code: '3.1',
    groupId: 'process',
    groupTitle: '3. Marketing Process',
    syllabusTitle: 'Situational analysis — SWOT, product life cycle',
    learnTo: 'Conduct a SWOT analysis and evaluate strategies across the product life cycle.',
    nesaKeywords: ['Describe', 'Analyse'],
    summary:
      'Situational analysis audits current market standing via internal/external SWOT analysis and the four-stage Product Life Cycle.',
    keyConcepts: [
      {
        heading: 'SWOT Analysis & Product Life Cycle (PLC)',
        points: [
          'SWOT Analysis: Maps internal Strengths & Weaknesses (control) alongside external Opportunities & Threats.',
          'Introduction Stage: Slow sales, heavy promotion, price skimming or penetration to build awareness.',
          'Growth Stage: Rising sales and profits, wider distribution, emerging competitors, quality improvements.',
          'Maturity Stage: Peak sales plateau; rivals compete via differentiation, loyalty perks, and price cuts.',
          'Decline & Extension: Falling sales trigger product deletion or extension via rebranding/new markets (Coca-Cola Zero).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Marketing Strategies Across the Product Life Cycle',
      columns: ['PLC Stage', 'Sales & Profit', 'Typical 4Ps Focus'],
      rows: [
        ['Introduction', 'Low sales, negative/low profit.', 'Skimming/penetration pricing; heavy awareness promotion; selective place.'],
        ['Growth', 'Rapidly climbing sales & profit.', 'Expanded distribution channels; feature upgrades; brand differentiation.'],
        ['Maturity', 'Sales plateau; fierce competition.', 'Competitive discounting; loyalty promotion; line extensions.'],
        ['Decline', 'Falling sales & shrinking margins.', 'Harvest/cut promotion, discount clearance, or rejuvenate/delete SKU.'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'SMEIDI Marketing Process Mnemonic',
        jurisdiction: 'Framework',
        detail: 'Situational analysis → Market research → Establishing objectives → Identifying targets → Developing strategies → Implementation/control.',
      },
    ],
    cases: [
      {
        citation: 'Apple iPod → iPhone / Coca-Cola Zero Sugar (PLC Transitions)',
        principle: 'Apple cannibalised the declining iPod via iPhone innovation; Coca-Cola extended mature soda with Zero Sugar.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Industry Analysts (Gartner / IBISWorld)',
        type: 'Research / Reform',
        impact: 'Benchmarks category saturation and tech disruption signalling Maturity or Decline.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'Always separate internal SWOT factors (Strengths/Weaknesses) from external forces (Opportunities/Threats) and match 4Ps directly to PLC stage.',
    },
    examPractice: {
      directive: 'Analyse',
      question: 'Explain how SWOT analysis and the product life cycle guide marketing planning. (5 marks)',
      marks: 5,
      scaffold: [
        'Distinguish internal SWOT (S/W) from external SWOT (O/T).',
        'Outline the four PLC stages (Introduction, Growth, Maturity, Decline) + extension.',
        'Show how strategies adjust at Maturity or Decline using a real example.',
      ],
    },
  },
  {
    id: 'mkt-market-research',
    code: '3.2',
    groupId: 'process',
    groupTitle: '3. Marketing Process',
    syllabusTitle: 'Market research',
    learnTo: 'Explain the three-step market research process using primary and secondary data.',
    nesaKeywords: ['Describe', 'Explain'],
    summary:
      'Market research systematically gathers and interprets primary and secondary data to cut launch risk and guide strategy.',
    keyConcepts: [
      {
        heading: 'Three-Step Market Research Process',
        points: [
          'Information Needs (Step 1): Defines exact problem and data required before spending money on collection.',
          'Primary Data Collection (Step 2a): Original first-hand facts gathered via surveys, observation, and experiments.',
          'Secondary Data Collection (Step 2b): Existing internal (CRM/sales reports) and external (ABS, IBISWorld) data.',
          'Analysis & Interpretation (Step 3): Uses statistical cross-tabulation to uncover buying patterns and trends.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Primary vs Secondary Market Research Data',
      columns: ['Dimension', 'Primary Data', 'Secondary Data'],
      rows: [
        ['Origin', 'Collected first-hand for current project.', 'Already collected earlier (ABS, sales logs, IBISWorld).'],
        ['Methods', 'Surveys, focus groups, observation, field tests.', 'Internal databases, census reports, trade journals.'],
        ['Pros & Cons', 'Highly specific and current; slow and costly.', 'Fast and cheap; may be outdated or too broad.'],
      ],
    },
    tensionAnalysis:
      'Primary focus groups give rich specific insights at high cost, whereas cheap secondary census data risks stale assumptions.',
    legislationAndInstruments: [
      {
        name: 'Privacy Act 1988 (Cth) — Australian Privacy Principles',
        jurisdiction: 'Regulation',
        detail: 'Restricts how marketers collect, store, and disclose personal customer survey and CRM tracking data.',
      },
    ],
    cases: [
      {
        citation: 'Woolworths & Netflix (Data-Driven Research)',
        principle: 'Woolworths mines Everyday Rewards loyalty data (internal secondary); Netflix A/B tests thumbnails (primary experiment).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Australian Bureau of Statistics (ABS) & Roy Morgan',
        type: 'Research / Reform',
        impact: 'Supplies reliable external secondary demographic and household expenditure datasets.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Strong marketers blend cheap internal/external secondary data first, then fund targeted primary experiments to validate hypotheses.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain the three steps of market research and contrast primary and secondary data sources. (5 marks)',
      marks: 5,
      scaffold: [
        'Outline Steps 1–3: determining information needs, collecting data, analysing/interpreting.',
        'Contrast primary methods (surveys, observation, experiment) with internal/external secondary data.',
        'Illustrate with a real business (Woolworths or Netflix).',
      ],
    },
  },
  {
    id: 'mkt-objectives',
    code: '3.3',
    groupId: 'process',
    groupTitle: '3. Marketing Process',
    syllabusTitle: 'Establishing market objectives',
    learnTo: 'Explain the three core marketing objectives and calculate market share.',
    nesaKeywords: ['Describe', 'Explain'],
    summary:
      'Marketing objectives set measurable SMART goals targeting higher market share, expanded product range, and superior customer service.',
    keyConcepts: [
      {
        heading: 'Core NESA Marketing Objectives',
        points: [
          'SMART Criteria: Objectives must be Specific, Measurable, Achievable, Realistic, and Time-bound.',
          'Increasing Market Share: Lifting a business’s percentage of total industry sales over competitors.',
          'Expanding Product Mix: Adding new goods/services or product lines to capture evolving customer tastes.',
          'Maximising Customer Service: Exceeding buyer expectations pre- and post-sale to boost retention and referrals.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Market Share Formula',
        jurisdiction: 'Formula',
        detail: 'Market Share (%) = (Business Sales ÷ Total Market Sales) × 100.',
      },
      {
        name: 'Worked Example — Supermarket Market Share Calculation',
        jurisdiction: 'Worked Example',
        detail: 'If total Australian grocery market sales equal $140B and Woolworths records $51.8B in food sales, Market Share = ($51.8B ÷ $140B) × 100 = 37.0%.',
      },
    ],
    cases: [
      {
        citation: 'Woolworths vs ALDI (Market Share & Product Range)',
        principle: 'Woolworths defends ~37% share via Metro convenience expansion; ALDI grows share via curated private-label lines.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Roy Morgan & Canstar Blue',
        type: 'Research / Reform',
        impact: 'Tracks annual customer satisfaction and brand market-share benchmarks across Australian sectors.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Write SMART marketing objectives explicitly tied to one of the three syllabus pillars: market share, product range, or customer service.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Outline the three main marketing objectives a business can establish and explain why objectives should be SMART. (4 marks)',
      marks: 4,
      scaffold: [
        'Define SMART (Specific, Measurable, Achievable, Realistic, Time-bound).',
        'Explain increasing market share (with formula), expanding product mix, and maximising customer service.',
      ],
    },
  },
  {
    id: 'mkt-target-markets',
    code: '3.4',
    groupId: 'process',
    groupTitle: '3. Marketing Process',
    syllabusTitle: 'Identifying target markets',
    learnTo: 'Compare mass, market segmentation, and niche targeting approaches.',
    nesaKeywords: ['Describe', 'Compare', 'Justify'],
    summary:
      'Businesses select primary and secondary target markets using either a mass, market segmentation, or niche targeting approach.',
    keyConcepts: [
      {
        heading: 'Target Market Selection & Three Approaches',
        points: [
          'Primary vs Secondary Target: Primary is the main focus group; secondary is a smaller, less crucial buyer group.',
          'Mass Marketing Approach: One uniform marketing mix aimed at the total market (economies of scale).',
          'Market Segmentation Approach: Divides market into distinct groups and tailors specific mixes to each.',
          'Niche Marketing Approach: Concentrates all effort on one narrowly defined micro-segment with specialised needs.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Mass vs Market Segmentation vs Niche Approaches',
      columns: ['Approach', 'Target Focus', 'Benefit & Real Example'],
      rows: [
        ['Mass Marketing', 'Total market, single 4P mix.', 'Lowest unit cost & scale (e.g. table salt, base electricity).'],
        ['Market Segmentation', 'Multiple distinct segments, tailored mixes.', 'Matches varied tastes precisely (e.g. Toyota Yaris vs LandCruiser).'],
        ['Niche Marketing', 'Single narrow specialist micro-market.', 'Low price rivalry, high margins (e.g. luxury Rolex, vegan skincare).'],
      ],
    },
    tensionAnalysis:
      'Niche targeting shields SMEs from price wars via premium margins, yet leaves revenue exposed if that narrow segment shrinks.',
    legislationAndInstruments: [
      {
        name: 'Primary vs Secondary Target Matrix',
        jurisdiction: 'Framework',
        detail: 'Example: Toys "R" Us primarily targets parents (purchasers) and secondarily targets children (influencers).',
      },
    ],
    cases: [
      {
        citation: 'Toyota Australia (Multi-Segment Targeting)',
        principle: 'Targets budget commuters (Yaris), families (RAV4), and trades/rural fleets (HiLux) with tailored mixes.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Digital Ad Platforms & Consumer Privacy Advocates',
        type: 'Stakeholder',
        impact: 'Enable hyper-granular micro-targeting while raising consent and algorithmic bias scrutiny.',
      },
    ],
    nesaFraming: {
      directive: 'Justify',
      judgement:
        'Select mass marketing only for undifferentiated staples; modern diverse demand rewards segmentation or high-margin niches.',
    },
    examPractice: {
      directive: 'Compare',
      question: 'Compare mass marketing, market segmentation, and niche marketing approaches with reference to examples. (6 marks)',
      marks: 6,
      scaffold: [
        'Define primary and secondary target markets.',
        'Compare mass (one mix, economies of scale), segmentation (tailored sub-groups), and niche (micro-segment).',
        'Support each with a clear Australian or global business example.',
      ],
    },
  },
  {
    id: 'mkt-developing-strategies',
    code: '3.5',
    groupId: 'process',
    groupTitle: '3. Marketing Process',
    syllabusTitle: 'Developing marketing strategies',
    learnTo: 'Explain how marketing strategies combine the marketing mix to achieve objectives.',
    nesaKeywords: ['Describe', 'Explain'],
    summary:
      'Developing strategies translates objectives and target markets into an integrated Marketing Mix (4Ps, extended to 7Ps for services).',
    keyConcepts: [
      {
        heading: 'Integrating the Marketing Mix (4Ps + 7Ps)',
        points: [
          'Product: Features, quality, design, branding, and packaging tailored to target buyer expectations.',
          'Price: Pricing method and strategy aligned with perceived brand quality and competitor benchmarks.',
          'Promotion: Integrated mix of ads, personal selling, sales promos, PR, and digital touchpoints.',
          'Place & Extended 3Ps: Distribution channels plus People, Processes, and Physical Evidence for services.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Marketing Mix Alignment Rule (4Ps / 7Ps)',
        jurisdiction: 'Framework',
        detail: 'All Ps must stay internally consistent—e.g. luxury product quality requires premium pricing and selective place.',
      },
    ],
    cases: [
      {
        citation: 'Apple Inc. (Coherent 7Ps Alignment)',
        principle: 'Pairs minimalist hardware (Product), price skimming (Price), selective retail (Place), and Genius Bar staff (People).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Design & Brand Consultancies',
        type: 'Stakeholder',
        impact: 'Audit brand consistency across packaging, digital storefronts, pricing, and staff service.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Marketing strategies only succeed when all 4Ps (or 7Ps) reinforce a single coherent brand position.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain why all elements of the marketing mix must be aligned when developing marketing strategies. (4 marks)',
      marks: 4,
      scaffold: [
        'Outline the 4Ps (Product, Price, Promotion, Place) plus People/Processes/Physical Evidence for services.',
        'Explain internal consistency (premium product fails if sold at heavy discount in budget outlets).',
        'Apply Apple or luxury retail example.',
      ],
    },
  },
  {
    id: 'mkt-implementation-monitoring-controlling',
    code: '3.6',
    groupId: 'process',
    groupTitle: '3. Marketing Process',
    syllabusTitle: 'Implementation, monitoring and controlling — financial forecast, actual vs planned, revising strategy',
    learnTo: 'Analyse financial forecasts and KPIs (sales, market share, profitability) to revise marketing strategies.',
    nesaKeywords: ['Explain', 'Analyse', 'Evaluate'],
    summary:
      'Implementation executes the marketing plan, while monitoring and controlling tracks financial forecasts and KPIs to trigger timely revisions.',
    keyConcepts: [
      {
        heading: 'Implementation, Forecasts & Three Control KPIs',
        points: [
          'Implementation: Turning plans into daily action via staff scheduling, budgets, and campaign launch timelines.',
          'Developing a Financial Forecast: Estimates expected campaign costs alongside projected sales revenue before launch.',
          'Sales Analysis: Compares actual unit/dollar sales against planned targets by product, region, or rep.',
          'Market Share Analysis: Evaluates whether sales shifts reflect internal campaign performance or industry trends.',
          'Marketing Profitability Analysis: Measures financial return (Marketing ROI) after subtracting marketing costs.',
          'Revising the Strategy: Adjusts 4Ps mix, develops new products, or deletes underperforming lines when variances show.',
        ],
      },
    ],
    tensionAnalysis:
      'Sales revenue alone can mislead managers—rising sales during a boom may still hide falling market share and shrinking ROI.',
    legislationAndInstruments: [
      {
        name: 'Marketing ROI & Sales Variance Formulas',
        jurisdiction: 'Formula',
        detail: 'Sales Variance = Actual Sales − Planned Sales. Marketing ROI (%) = [(Gross Profit from Campaign − Marketing Cost) ÷ Marketing Cost] × 100.',
      },
      {
        name: 'Worked Example — Campaign Control & Variance Audit',
        jurisdiction: 'Worked Example',
        detail: 'Planned sales = $500,000; actual = $440,000 (variance = −$60,000 or −12%). If total industry sales jumped +10% simultaneously, Market Share fell sharply—requiring price/promotion revision or SKU deletion.',
      },
    ],
    cases: [
      {
        citation: 'Target Australia → Kmart Conversions & Product Deletion',
        principle: 'Wesfarmers revised retail strategy after weak sales/profitability KPIs, converting stores and deleting slow lines.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Google Analytics & Retail POS Dashboards',
        type: 'Stakeholder',
        impact: 'Enable real-time KPI tracking so marketers pivot ad spend mid-campaign rather than waiting year-end.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Combining Sales, Market Share, and Profitability/ROI analyses prevents false confidence and triggers timely 4P revisions.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how a business uses financial forecasts and three control analyses to monitor and revise its marketing strategy. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain implementation and developing a financial forecast (cost vs revenue estimates).',
        'Explain comparing actual vs planned via Sales Analysis, Market Share Analysis, and Marketing Profitability Analysis.',
        'Explain three revision options: modifying 4Ps, new product development, or product deletion.',
      ],
    },
  },

  // =========================================================================
  // 4. MARKETING STRATEGIES
  // =========================================================================
  {
    id: 'mkt-segmentation-differentiation-positioning',
    code: '4.1',
    groupId: 'strategies',
    groupTitle: '4. Marketing Strategies',
    syllabusTitle: 'Market segmentation, product/service differentiation and positioning',
    learnTo: 'Apply the four segmentation variables and evaluate differentiation and positioning strategies.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'Businesses divide markets via four segmentation bases, differentiate offerings from rivals, and carve a clear perceptual position.',
    keyConcepts: [
      {
        heading: 'Four Segmentation Variables',
        points: [
          'Demographic Segmentation: Splits buyers by age, gender, income, education, occupation, and family size.',
          'Geographic Segmentation: Splits buyers by country, state, urban/regional location, and local climate.',
          'Psychographic Segmentation: Splits buyers by lifestyle, values, social class, hobbies, and personality traits.',
          'Behavioural Segmentation: Splits buyers by usage rate, purchase occasion, loyalty, and desired product benefits.',
        ],
      },
      {
        heading: 'Differentiation & Positioning',
        points: [
          'Product/Service Differentiation: Stands out via customer service, environmental care, convenience, or ethics.',
          'Product/Service Positioning: Creates a distinct mental image relative to rivals (luxury vs value perceptual map).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Four Bases of Market Segmentation',
      columns: ['Variable', 'Key Characteristics', 'Example'],
      rows: [
        ['Demographic', 'Age, gender, income, family lifecycle.', 'Apple Watch SE (youth/budget) vs Watch Ultra (high-income).'],
        ['Geographic', 'Region, climate, urban vs rural density.', 'Kathmandu stocking heavier down jackets in Melbourne/NZ.'],
        ['Psychographic', 'Values, lifestyle, personality, interests.', 'Patagonia targeting eco-conscious outdoor activists.'],
        ['Behavioural', 'Purchase occasion, loyalty, benefits sought.', 'Qantas Frequent Flyer tiers rewarding high-frequency flyers.'],
      ],
    },
    tensionAnalysis:
      'Over-segmenting increases production and ad costs across too many variants, eroding scale economies.',
    legislationAndInstruments: [
      {
        name: 'Perceptual Positioning Map Framework',
        jurisdiction: 'Framework',
        detail: 'Plots brands across two key buyer dimensions (typically Price vs Quality) to spot uncrowded market gaps.',
      },
    ],
    cases: [
      {
        citation: 'Woolworths vs ALDI vs David Jones (Positioning Contrast)',
        principle: 'ALDI positions on low-price simplicity, Woolworths on fresh convenience, and David Jones on luxury.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Consumers & Brand Tracking Firms',
        type: 'Stakeholder',
        impact: 'Verify whether claimed ethical or quality differentiation matches real post-purchase experience.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Effective segmentation pairs behavioural/psychographic insights with clear differentiation—securing pricing power over generic rivals.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how a business uses market segmentation, differentiation, and positioning to gain a competitive advantage. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain all four segmentation variables (demographic, geographic, psychographic, behavioural).',
        'Explain differentiation factors (service, environment, convenience, social/ethical).',
        'Explain positioning with real brand comparison (e.g. ALDI vs Woolworths or Apple).',
      ],
    },
  },
  {
    id: 'mkt-products-goods-services',
    code: '4.2',
    groupId: 'strategies',
    groupTitle: '4. Marketing Strategies',
    syllabusTitle: 'Products — goods and/or services: branding, packaging',
    learnTo: 'Evaluate product strategies including the total product concept, branding, and packaging.',
    nesaKeywords: ['Describe', 'Evaluate'],
    summary:
      'Products combine tangible features with augmented benefits, using distinctive branding and protective, informative packaging.',
    keyConcepts: [
      {
        heading: 'Total Product Concept, Branding & Packaging',
        points: [
          'Total Product Concept: Bundles tangible features (size, design) with intangible benefits (prestige, warranties).',
          'Branding & Logos: Identifies the seller, signals consistent quality, lowers perceived risk, and builds equity.',
          'Brand Ownership Types: Manufacturer brands (Nike), private/store brands (Coles Finest), and generic unbranded.',
          'Packaging Functions: Protects goods, aids shelf standout via colour/shape, meets ACL labelling, and cuts waste.',
        ],
      },
    ],
    tensionAnalysis:
      'Supermarket private labels lift retail gross margins, yet alienate major manufacturer brands competing on the same shelf.',
    legislationAndInstruments: [
      {
        name: 'Australian Consumer Law & Food Standards Code Labelling',
        jurisdiction: 'Regulation',
        detail: 'Mandates accurate Country of Origin labels, nutrition panels, allergen warnings, and weights.',
      },
    ],
    cases: [
      {
        citation: 'Coca-Cola Bottle & Apple Unboxing (Packaging & Brand Equity)',
        principle: 'Iconic contour bottle and Apple’s minimalist white boxes reinforce premium brand identity instantly.',
      },
      {
        citation: 'Coles & Woolworths Private-Label Expansion',
        principle: 'Grew "Coles Finest" and "Macro Organic" house brands to win higher margins and store exclusivity.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'APCO (Australian Packaging Covenant Organisation)',
        type: 'NGO',
        impact: 'Pressures major brands to adopt recyclable, minimal circular packaging under 2025 sustainability targets.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Strong branding builds price elasticity resilience, while eco-compliant packaging protects both logistics and CSR reputation.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the role of branding and packaging in the marketing of goods and services. (6 marks)',
      marks: 6,
      scaffold: [
        'Define total product concept (tangible + intangible benefits).',
        'Evaluate branding (manufacturer, private, generic; consumer assurance & brand equity).',
        'Evaluate packaging (protection, shelf promotion, ACL labelling, sustainability).',
      ],
    },
  },
  {
    id: 'mkt-price',
    code: '4.3',
    groupId: 'strategies',
    groupTitle: '4. Marketing Strategies',
    syllabusTitle: 'Price — methods (cost, market, competition-based), strategies (skimming, penetration, loss leaders, price points), price and quality interaction',
    learnTo: 'Calculate cost-based prices and evaluate pricing methods, strategies, and price-quality perception.',
    nesaKeywords: ['Calculate', 'Explain', 'Evaluate'],
    summary:
      'Pricing selects a base method (cost, market, or competition), tactical strategies, and price-quality signals matching brand position.',
    keyConcepts: [
      {
        heading: 'Pricing Methods',
        points: [
          'Cost-Based (Cost-Plus): Adds fixed percentage markup to unit cost—simple, though ignores demand or rival prices.',
          'Market-Based Pricing: Sets price flexibly by current customer demand relative to available market supply.',
          'Competition-Based Pricing: Sets price below, equal to, or above key rivals where products appear similar.',
        ],
      },
      {
        heading: 'Pricing Strategies & Price-Quality Interaction',
        points: [
          'Price Skimming: Charges highest initial price to early adopters before lowering it as competition arrives (iPhone).',
          'Price Penetration: Launches at lowest price to rapidly seize market share and block rivals (streaming intros).',
          'Loss Leaders: Prices select staples below cost to pull shoppers inside to buy full-margin items (supermarkets).',
          'Price Points: Uses fixed preset price tiers (e.g. $29, $59, $99 apparel) simplifying buyer trade-ups.',
          'Price-Quality Interaction: Prestige buyers equate higher price with superior quality; low prices signal budget value.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing the Four NESA Pricing Strategies',
      columns: ['Strategy', 'Mechanism', 'Best Context & Risk'],
      rows: [
        ['Price Skimming', 'High launch price → gradual drops.', 'Innovative tech (Apple); attracts fast rival imitation.'],
        ['Price Penetration', 'Low entry price → rapid share.', 'Crowded markets (Disney+ launch); hard to raise prices later.'],
        ['Loss Leaders', 'Sold below cost to drive store traffic.', 'Supermarkets (Coles milk/roast chooks); drains margin if abused.'],
        ['Price Points', 'Preset tiered price steps.', 'Retail apparel/watches; simplifies comparison across quality levels.'],
      ],
    },
    tensionAnalysis:
      'Using deep price penetration wins rapid market share, yet teaches buyers to wait for discounts and damages prestige.',
    legislationAndInstruments: [
      {
        name: 'Cost-Plus Pricing Formula & ACL Predatory Pricing Ban',
        jurisdiction: 'Formula',
        detail: 'Selling Price = Cost + (Cost × Markup %). Under CCA s 46, sustained below-cost pricing to crush rivals is illegal.',
      },
      {
        name: 'Worked Example — Cost-Plus Pricing Calculation',
        jurisdiction: 'Worked Example',
        detail: 'If unit production cost is $80 and target markup is 35%, Selling Price = $80 + ($80 × 0.35) = $108.00.',
      },
    ],
    cases: [
      {
        citation: 'Apple (Skimming) vs Streaming Services / ALDI (Penetration)',
        principle: 'Apple skims flagship iPhones before keeping older tiers at lower price points; Disney+ used penetration.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ACCC & Consumer Watchdogs',
        type: 'Regulator',
        impact: 'Penalises fake "was/now" discount claims and misuse of market power via predatory loss-leading.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Effective pricing matches method and strategy to PLC stage and price-quality positioning without sparking destructive price wars.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the use of price skimming, price penetration, and loss leaders in achieving marketing objectives. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain cost, market, and competition pricing methods briefly.',
        'Evaluate skimming (early margin recovery vs fast competition), penetration (share growth vs low margins), and loss leaders (foot traffic vs margin drain).',
        'Connect to price-quality interaction and real examples.',
      ],
    },
  },
  {
    id: 'mkt-promotion',
    code: '4.4',
    groupId: 'strategies',
    groupTitle: '4. Marketing Strategies',
    syllabusTitle: 'Promotion — promotion mix (advertising, personal selling & relationship marketing, sales promotions, publicity & PR) and communication process (opinion leaders, word of mouth)',
    learnTo: 'Evaluate elements of the promotion mix and the communication process.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'Promotion informs and persuades buyers via four mix tools—amplified by credible opinion leaders and organic word of mouth.',
    keyConcepts: [
      {
        heading: 'Four Elements of the Promotion Mix',
        points: [
          'Advertising: Paid mass-media or targeted digital messages building long-term awareness across broad audiences.',
          'Personal Selling & Relationship Marketing: Face-to-face tailored pitching plus CRM loyalty programs (Everyday Rewards).',
          'Sales Promotions: Short-term incentives (coupons, free samples, BOGOF, competitions) driving immediate purchase.',
          'Publicity & Public Relations (PR): Unpaid media stories plus managed sponsorships and events building goodwill.',
        ],
      },
      {
        heading: 'The Communication Process',
        points: [
          'Opinion Leaders: Respected athletes, experts, or influencers whose endorsement transfers credibility to a brand.',
          'Word of Mouth (WOM): Peer recommendations and Google/TikTok reviews carrying far higher trust than paid ads.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Evaluating Promotion Mix Elements',
      columns: ['Element', 'Primary Advantage', 'Key Limitation'],
      rows: [
        ['Advertising', 'Reaches mass or hyper-targeted audiences rapidly.', 'Expensive upfront; easily skipped or blocked online.'],
        ['Personal Selling / CRM', 'Tailored persuasion and high repeat loyalty.', 'High wage cost per contact; slow reach.'],
        ['Sales Promotions', 'Immediate short-term sales lift.', 'Overuse trains shoppers to wait for discounts.'],
        ['Publicity & PR', 'High third-party credibility at low media cost.', 'Zero editorial control over negative news spin.'],
      ],
    },
    tensionAnalysis:
      'Uncontrolled word of mouth and PR multiply authentic reach cheaply, yet instantly magnify product scandals or influencer missteps.',
    legislationAndInstruments: [
      {
        name: 'ACL & AANA Influencer Disclosure Rules',
        jurisdiction: 'Regulation',
        detail: 'Sponsored opinion-leader posts must be clearly labelled (#ad / #sponsored) or risk misleading-conduct fines.',
      },
    ],
    cases: [
      {
        citation: 'Qantas Frequent Flyer & Nike Athlete Endorsements',
        principle: 'Qantas builds lifetime retention via loyalty points (relationship marketing); Nike leverages sports opinion leaders.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ProductReview, TikTok Creators & Ad Standards',
        type: 'Media',
        impact: 'Amplify peer word-of-mouth reviews while enforcing transparent paid-sponsorship disclosures.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'An integrated promotion mix outperforms any single channel—pairing awareness ads with CRM loyalty, short promos, and peer WOM.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of the promotion mix and communication process for a consumer business. (8 marks)',
      marks: 8,
      scaffold: [
        'Evaluate advertising, personal selling & relationship marketing, sales promotions, and publicity/PR.',
        'Explain communication channels: opinion leaders and word of mouth.',
        'Support with real examples (Qantas Frequent Flyer, Nike, influencers) and weigh cost vs trust.',
      ],
    },
  },
  {
    id: 'mkt-place-distribution',
    code: '4.5',
    groupId: 'strategies',
    groupTitle: '4. Marketing Strategies',
    syllabusTitle: 'Place/distribution — distribution channels, channel choice (intensive, selective, exclusive), physical distribution issues (transport, warehousing, inventory)',
    learnTo: 'Compare distribution channel choices and evaluate physical distribution logistics.',
    nesaKeywords: ['Describe', 'Compare', 'Evaluate'],
    summary:
      'Place moves products from producer to consumer via chosen channel structures, market coverage intensity, and physical logistics.',
    keyConcepts: [
      {
        heading: 'Distribution Channels & Channel Choice',
        points: [
          'Channel Structures: Producer→Consumer (direct), Producer→Retailer→Consumer, or via Wholesalers and Agents.',
          'Non-Store Retailing: E-commerce sites, mobile apps, and vending skip physical stores for direct national reach.',
          'Intensive Distribution: Saturates every available outlet for convenience staples (Coca-Cola, Mars, Panadol).',
          'Selective Distribution: Uses moderate vetted retailers protecting brand quality (Apple, Country Road, Nike).',
          'Exclusive Distribution: Grants one outlet territorial monopoly for prestige or technical fit (Rolex, Ferrari).',
        ],
      },
      {
        heading: 'Physical Distribution Issues',
        points: [
          'Transport: Selects rail, road, air, or sea freight balancing speed, cost, and perishable cold-chain needs.',
          'Warehousing: Stores and consolidates stock at automated hubs to cut delivery lead times and handling damage.',
          'Inventory Control: Balances stock-out prevention against excessive warehouse holding and spoilage costs.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Channel Choice Coverage Comparison',
      columns: ['Coverage Type', 'Outlet Density', 'Product Type & Example'],
      rows: [
        ['Intensive', 'Maximum outlets everywhere.', 'Low-cost convenience items (Coca-Cola, Cadbury).'],
        ['Selective', 'Moderate curated specialist stores.', 'Shopping goods & electronics (Apple, JB Hi-Fi, Country Road).'],
        ['Exclusive', 'Single dealer per territory.', 'Prestige/custom goods (Rolex, luxury cars).'],
      ],
    },
    tensionAnalysis:
      'Direct e-commerce captures full retail margin and customer data, yet risks channel conflict with existing wholesale partners.',
    legislationAndInstruments: [
      {
        name: 'Channel Intensity Alignment Rule',
        jurisdiction: 'Framework',
        detail: 'Match channel intensity directly to product positioning: convenience = intensive; prestige = exclusive.',
      },
    ],
    cases: [
      {
        citation: 'Apple Inc. (Selective Distribution + Automated Direct Fulfilment)',
        principle: 'Combines flagship Apple Stores and vetted carriers (Telstra/JB Hi-Fi) with tight air-freight inventory control.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Australian Freight Operators & Retail Landlords',
        type: 'Stakeholder',
        impact: 'Shape last-mile shipping speeds and showroom lease footprints across omni-channel retail.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Superior place strategy aligns outlet selectivity with brand image while using automated warehousing to prevent stock-outs.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate how channel choice and physical distribution issues contribute to marketing success. (6 marks)',
      marks: 6,
      scaffold: [
        'Contrast distribution channels (direct vs retailer/wholesaler/agent).',
        'Compare intensive, selective, and exclusive coverage with examples.',
        'Evaluate transport, warehousing, and inventory control impacts on availability and cost.',
      ],
    },
  },
  {
    id: 'mkt-extended-7ps',
    code: '4.6',
    groupId: 'strategies',
    groupTitle: '4. Marketing Strategies',
    syllabusTitle: 'People, processes and physical evidence',
    learnTo: 'Explain why people, processes, and physical evidence are critical for service and retail marketing.',
    nesaKeywords: ['Explain', 'Assess'],
    summary:
      'For intangible services, customers judge quality through People, seamless Processes, and tangible Physical Evidence (the extended 7Ps).',
    keyConcepts: [
      {
        heading: 'The Extended 3Ps for Services',
        points: [
          'People: Quality, empathy, training, and appearance of staff interacting directly with customers (HR link).',
          'Processes: End-to-end procedures from booking and checkout to delivery and complaint handling.',
          'Physical Evidence: Tangible proof of invisible service quality—store ambience, uniforms, lounges, website UX.',
        ],
      },
    ],
    tensionAnalysis:
      'Replacing frontline People with self-service Processes cuts payroll costs, yet alienates older or complex-need buyers.',
    legislationAndInstruments: [
      {
        name: 'Extended 7Ps Service Framework',
        jurisdiction: 'Framework',
        detail: 'Supplements the 4Ps (Product, Price, Promotion, Place) with People, Processes, and Physical Evidence.',
      },
    ],
    cases: [
      {
        citation: 'Qantas & Apple Stores (Extended 7Ps Benchmark)',
        principle: 'Qantas excels via trained cabin crew (People), app check-in (Processes), and First Lounges (Physical Evidence).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Hospitality & Retail Customer Panels',
        type: 'Stakeholder',
        impact: 'Rate staff friendliness, queue wait times, and venue cleanliness directly in public satisfaction scores.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Because services cannot be inspected beforehand, People, Processes, and Physical Evidence are the decisive differentiators.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how people, processes, and physical evidence influence customer perceptions of a service business. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain why intangible services rely on the extended 3Ps.',
        'Define and apply People, Processes, and Physical Evidence to a real business (Qantas or McDonald’s).',
      ],
    },
  },
  {
    id: 'mkt-e-marketing',
    code: '4.7',
    groupId: 'strategies',
    groupTitle: '4. Marketing Strategies',
    syllabusTitle: 'E-marketing',
    learnTo: 'Evaluate e-marketing technologies, benefits, and privacy/spam constraints.',
    nesaKeywords: ['Describe', 'Evaluate'],
    summary:
      'E-marketing leverages digital media—websites, social platforms, SMS, podcasts, blogs, and location-based mobile targeting—to engage global buyers.',
    keyConcepts: [
      {
        heading: 'Digital Technologies & Strategic Evaluation',
        points: [
          'Core E-Marketing Tools: Interactive web pages, podcasts, SMS alerts, blogs, and social media (Web 2.0 / TikTok).',
          'Targeted Reach Tools: Search engine marketing (SEO/SEM) and geo-fenced mobile location-based offers.',
          'Key Advantages: Global 24/7 reach, hyper-personalisation, low cost-per-click, and exact real-time ROI tracking.',
          'Key Risks & Regulation: Privacy Act 1988 and Spam Act 2003 opt-in rules, cyber mistrust, and instant viral backlash.',
        ],
      },
    ],
    tensionAnalysis:
      'Behavioural cookies and AI targeting lift ad ROI dramatically, yet spark consumer privacy backlash and tight consent rules.',
    legislationAndInstruments: [
      {
        name: 'Spam Act 2003 (Cth) & Privacy Act 1988 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Mandates clear consent, sender identity, and working unsubscribe links on commercial emails/SMS.',
      },
    ],
    cases: [
      {
        citation: 'Gymshark & Mecca Cosmetica (Social E-Marketing Scale)',
        principle: 'Built billion-dollar followings using TikTok/Instagram creators, podcasts, and personalised app drops.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ACMA & Digital Rights Advocates',
        type: 'Regulator',
        impact: 'Fines brands violating Spam Act opt-out rules and pushes stricter social-media data protections.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'E-marketing delivers unmatched ROI precision and global scale, provided brands respect Privacy/Spam laws and digital trust.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the use of e-marketing technologies in a business’s overall marketing strategy. (6 marks)',
      marks: 6,
      scaffold: [
        'Identify syllabus technologies (web pages, podcasts, SMS, blogs, Web 2.0 social media, location-based marketing).',
        'Assess benefits (global reach, cost efficiency, real-time analytics, personalisation).',
        'Assess risks (Spam Act 2003, Privacy Act 1988, security fears, viral negativity).',
      ],
    },
  },
  {
    id: 'mkt-global-marketing',
    code: '4.8',
    groupId: 'strategies',
    groupTitle: '4. Marketing Strategies',
    syllabusTitle: 'Global marketing — global branding, standardisation, customisation, global pricing, competitive positioning',
    learnTo: 'Evaluate global marketing strategies across standardisation, customisation, and global pricing.',
    nesaKeywords: ['Compare', 'Evaluate'],
    summary:
      'Global marketing adapts branding, standardised vs customised mixes, global pricing, and competitive positioning across international markets.',
    keyConcepts: [
      {
        heading: 'Five Global Marketing Decisions',
        points: [
          'Global Branding: Uses universal name, logo, and slogan across countries to capture recognition and scale (Nike).',
          'Standardisation Approach: Keeps product and promotion uniform worldwide—slashing R&D and unit costs (Apple).',
          'Customisation (Glocal) Approach: Adapts mix to local tastes, culture, language, and income (McDonald’s menus).',
          'Global Pricing Options: Chooses customised pricing, market-customised (flexible local), or standard worldwide pricing.',
          'Competitive Positioning: Defines unique global value against multinational rivals (quality, price, or innovation).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Standardisation vs Customisation & Global Pricing',
      columns: ['Strategy', 'Core Feature', 'Example & Trade-Off'],
      rows: [
        ['Standardisation', 'Uniform product/mix globally.', 'Apple iPhone / IKEA; achieves huge scale, risks cultural mismatch.'],
        ['Customisation', 'Tailored to local culture & rules.', 'McDonald’s McSpicy/McAloo Tikki; lifts local fit at higher cost.'],
        ['Customised Pricing', 'Cost-plus + export tariffs/FX added.', 'Luxury cars priced higher abroad; risks parallel grey imports.'],
        ['Market-Customised', 'Adjusted flexibly to local rivals.', 'Netflix local subscription tiers matching country purchasing power.'],
        ['Standard Worldwide', 'Identical price everywhere (plus FX).', 'Global digital software licences; ignores local income gaps.'],
      ],
    },
    tensionAnalysis:
      'Pure global standardisation maximises economies of scale, yet often fails locally where cultural norms, laws, or incomes differ.',
    legislationAndInstruments: [
      {
        name: 'Foreign Tariffs, Labelling & Competition Laws',
        jurisdiction: 'International',
        detail: 'Import duties, local language packaging laws, and foreign ad bans limit pure standardisation.',
      },
    ],
    cases: [
      {
        citation: 'McDonald’s & Netflix (Glocalisation & Market-Customised Pricing)',
        principle: 'McDonald’s pairs global Golden Arches branding with local menus; Netflix sets regional tier pricing.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Local Consumer Groups & Trade Regulators',
        type: 'Stakeholder',
        impact: 'Expect foreign multinationals to respect local cultural values and fair transparent pricing.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Successful multinationals use hybrid "glocalisation"—standardising core global branding and tech while customising menus, language, and local pricing.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the strategies of standardisation, customisation, and global pricing in global marketing. (8 marks)',
      marks: 8,
      scaffold: [
        'Explain global branding and competitive positioning.',
        'Compare standardisation (scale/cost savings) vs customisation (local cultural fit) using Apple and McDonald’s.',
        'Evaluate the three global pricing strategies (customised, market-customised, standard worldwide).',
      ],
    },
  },
];
