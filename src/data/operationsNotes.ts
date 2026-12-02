import {
  SyllabusDotPoint,
  SyllabusGroupMeta,
  SyllabusOverview,
} from '../types/syllabus';

export const OPERATIONS_OVERVIEW: SyllabusOverview = {
  coursePart: 'HSC Topic 1: Operations',
  weighting: '25% of indicative course time',
  principalFocus:
    'The focus of this topic is the strategies for effective operations management in large businesses.',
  themesAndChallenges: [
    'Discuss the balance between cost and quality in operations strategy',
    'Examine the impact of globalisation on operations strategy',
    'Identify the breadth of government policies that affect operations management',
    'Explain why corporate social responsibility is a key concern in operations management',
    'Describe the features of effective operations management in a large business',
    'Assess the relationship between operations and the other key business functions',
  ],
};

export const OPERATIONS_GROUPS: SyllabusGroupMeta[] = [
  { id: 'role', index: '01', title: 'Role of Operations Management' },
  { id: 'influences', index: '02', title: 'Influences on Operations Management' },
  { id: 'processes', index: '03', title: 'Operations Processes' },
  { id: 'strategies', index: '04', title: 'Operations Strategies' },
];

export const OPERATIONS_DOT_POINTS: SyllabusDotPoint[] = [
  // =========================================================================
  // 1. ROLE OF OPERATIONS MANAGEMENT
  // =========================================================================
  {
    id: 'ops-strategic-role',
    code: '1.1',
    groupId: 'role',
    groupTitle: '1. Role of Operations Management',
    syllabusTitle: 'Strategic role of operations management — cost leadership, good/service differentiation',
    learnTo: 'Discuss the balance between cost and quality in operations strategy; describe the features of effective operations management.',
    nesaKeywords: ['Describe', 'Discuss', 'Evaluate'],
    summary:
      'Operations transforms inputs into outputs to win long-term competitive advantage through cost leadership or good/service differentiation.',
    keyConcepts: [
      {
        heading: 'Cost Leadership',
        points: [
          'Cost Leadership: Operating at the lowest unit cost to offer competitive prices profitably.',
          'Cost Levers: Uses economies of scale, standardisation, automation, and global sourcing.',
          'Unit Cost Formula: Total Operations Cost ÷ Total Output Volume lowers per-unit cost as scale rises.',
          'Cost-Quality Trade-off: Excessive cost cutting risks product defects, returns, and brand damage.',
        ],
      },
      {
        heading: 'Good/Service Differentiation',
        points: [
          'Differentiation: Offering unique features or superior quality so buyers pay a premium.',
          'Goods Differentiation: Varies product design, durability, quality, and warranties (e.g. Apple).',
          'Services Differentiation: Varies time spent, staff expertise, qualifications, and supporting technology.',
          'Cross-Branding: Strategic alliances add joint value (Woolworths–Qantas Frequent Flyer, Shell–Coles).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Cost Leadership vs Good/Service Differentiation',
      columns: ['Dimension', 'Cost Leadership', 'Good/Service Differentiation'],
      rows: [
        ['Primary Objective', 'Lowest unit cost and price competitiveness.', 'Unique features or superior quality supporting premium pricing.'],
        ['Operations Focus', 'Standardisation, bulk buying, automation, scale.', 'R&D, customisation, quality assurance, skilled labour.'],
        ['Key Risk', 'Brand erosion or defects from aggressive cost cuts.', 'High production costs pricing out mass-market demand.'],
        ['Real-World Example', 'ALDI / Jetstar (28-minute aircraft turnarounds).', 'Apple (design/iOS) / Qantas (lounges & full service).'],
      ],
    },
    tensionAnalysis:
      'Cutting unit costs too hard erodes quality and brand trust, while over-engineering quality squeezes profit margins.',
    legislationAndInstruments: [
      {
        name: 'Unit Cost Formula',
        jurisdiction: 'Formula',
        detail: 'Unit Cost = Total Fixed & Variable Operations Costs ÷ Total Units Produced.',
      },
      {
        name: 'Worked Example — Qantas Fleet Standardisation',
        jurisdiction: 'Worked Example',
        detail: 'Jetstar runs an all-Airbus A320/A321 fleet to cut training and spare-parts costs (cost leadership), while Qantas mainline differentiates with lounges and multi-class cabins.',
      },
    ],
    cases: [
      {
        citation: 'Qantas Group (Jetstar Cost Leadership vs Qantas Differentiation)',
        principle: 'Dual-brand model pairs Jetstar 28-min turnarounds with premium Qantas full-service yield.',
      },
      {
        citation: 'ALDI Australia (Standardised Cost Leadership)',
        principle: 'Stocks ~1,800 core SKUs in pallet-ready aisles to slash labour and logistics costs.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Consumers & Institutional Investors',
        type: 'Stakeholder',
        impact: 'Reward sustained margin growth (cost leadership) or high Net Promoter Scores (differentiation).',
      },
    ],
    nesaFraming: {
      directive: 'Discuss',
      judgement:
        'Cost leadership and differentiation reinforce each other when efficiency savings inside operations fund superior product quality.',
    },
    examPractice: {
      directive: 'Discuss',
      question: 'Discuss how operations management uses cost leadership and good/service differentiation to achieve a strategic competitive advantage. (6 marks)',
      marks: 6,
      scaffold: [
        'Define strategic role of operations (long-term competitive advantage).',
        'Explain cost leadership (economies of scale, standardisation, Unit Cost formula) with ALDI or Jetstar.',
        'Explain good/service differentiation (features, quality, cross-branding) with Apple or Qantas.',
        'Discuss the strategic balance between lowering costs and protecting quality.',
      ],
    },
  },
  {
    id: 'ops-goods-services-industries',
    code: '1.2',
    groupId: 'role',
    groupTitle: '1. Role of Operations Management',
    syllabusTitle: 'Goods and/or services in different industries',
    learnTo: 'Describe the features of effective operations management.',
    nesaKeywords: ['Describe', 'Compare'],
    summary:
      'Operations vary between tangible, storable goods and intangible, customised services—though large firms routinely bundle both.',
    keyConcepts: [
      {
        heading: 'Goods vs Services Characteristics',
        points: [
          'Standardised Goods: Mass-produced, uniform, capital-intensive outputs (e.g. Coca-Cola cans, cars).',
          'Customised Goods: Varied to exact customer specs using flexible processes (e.g. bespoke homes).',
          'Perishable vs Non-Perishable: Fresh food demands cold chains and short lead times; electronics allow global storage.',
          'Standardised vs Customised Services: Fast food follows fixed scripts; surgery and legal advice are bespoke.',
          'Self-Service & Bundling: Digital checkouts shift labour to buyers while firms bundle hardware with care.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Standardised vs Customised Goods & Services',
      columns: ['Characteristic', 'Standardised Goods', 'Customised Services'],
      rows: [
        ['Tangibility', 'Tangible, physical, storable as inventory.', 'Intangible, consumed simultaneously as delivered.'],
        ['Production Process', 'Capital-intensive, assembly-line, high volume.', 'Labour-intensive, high customer contact, high variety.'],
        ['Quality Measurement', 'Objective technical tolerances (defect rates, weight).', 'Subjective customer perception (expertise, speed).'],
        ['Example', 'Arnott’s Biscuits / Toyota Corolla mass assembly.', 'Macquarie Bank wealth advisory / hospital surgery.'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'Australian Consumer Law (ACL) — Competition and Consumer Act 2010 (Cth) Sch 2',
        jurisdiction: 'Regulation',
        detail: 'Imposes statutory guarantees of acceptable quality (goods) and due care and skill (services).',
      },
    ],
    cases: [
      {
        citation: 'McDonald’s Australia (Product + Self-Service Operations)',
        principle: 'Pairs standardised kitchen inputs with self-order kiosks to cut counter labour and errors.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Consumers & Retail Associations',
        type: 'Stakeholder',
        impact: 'Demand seamless bundling of physical goods with digital after-sales service.',
      },
    ],
    nesaFraming: {
      directive: 'Compare',
      judgement:
        'Contrast tangible, storable, capital-heavy goods with simultaneous, labour-intensive services while noting hybrid bundling.',
    },
    examPractice: {
      directive: 'Compare',
      question: 'Compare the operations processes required for standardised goods with those required for customised services. (4 marks)',
      marks: 4,
      scaffold: [
        'Contrast tangibility and storability (inventory vs simultaneous consumption).',
        'Contrast production layout and capital- vs labour-intensity.',
        'Provide contrasting examples (Arnott’s vs legal/medical advisory).',
      ],
    },
  },
  {
    id: 'ops-interdependence',
    code: '1.3',
    groupId: 'role',
    groupTitle: '1. Role of Operations Management',
    syllabusTitle: 'Interdependence with other key business functions',
    learnTo: 'Assess the relationship between operations and the other key business functions.',
    nesaKeywords: ['Assess', 'Explain'],
    summary:
      'Interdependence means Operations, Marketing, Finance, and HR rely mutually on each other to achieve unified strategic goals.',
    keyConcepts: [
      {
        heading: 'Two-Way Functional Links',
        points: [
          'Operations and Marketing: Marketing forecasts demand and specs; Operations limits shape pricing and delivery promises.',
          'Operations and Finance: Finance funds capex and tech upgrades; Operations cuts COGS and generates sellable output.',
          'Operations and HR: HR recruits, trains, and manages change; Operations defines task designs and WHS needs.',
        ],
      },
    ],
    tensionAnalysis:
      'Siloed decisions fail—cutting R&D budgets starves differentiation, while aggressive marketing promises overload operational capacity.',
    legislationAndInstruments: [
      {
        name: 'Interdependence Analytical Framework',
        jurisdiction: 'Framework',
        detail: 'Always demonstrate BIDIRECTIONAL reliance between Operations and each other key business function.',
      },
    ],
    cases: [
      {
        citation: 'Apple Inc. (Cross-Functional Interdependence)',
        principle: 'Marketing sets demand, Finance funds tooling, HR hires engineers, and Operations scales production.',
      },
      {
        citation: 'Qantas (Operations–Finance–HR Interdependence)',
        principle: 'Finance funds fuel-saving 787 jets while HR negotiates pilot agreements to avoid strikes.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Shareholders & Supply Chain Partners',
        type: 'Stakeholder',
        impact: 'Expect cross-functional alignment so bottlenecks or disputes do not erode earnings.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Operations cannot thrive alone; profitability relies on bidirectional alignment with Finance (capital), Marketing (demand), and HR (skills).',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the importance of interdependence between operations and two other key business functions. (6 marks)',
      marks: 6,
      scaffold: [
        'Define interdependence clearly.',
        'Analyse two-way links between Operations & Finance (capital vs COGS/output).',
        'Analyse two-way links with Marketing or HR (forecasts/skills vs capacity/task design).',
        'Support with Apple or Qantas and deliver an explicit judgement.',
      ],
    },
  },

  // =========================================================================
  // 2. INFLUENCES ON OPERATIONS MANAGEMENT
  // =========================================================================
  {
    id: 'ops-influences-external',
    code: '2.1',
    groupId: 'influences',
    groupTitle: '2. Influences on Operations Management',
    syllabusTitle: 'Globalisation, technology, quality expectations, cost-based competition, government policies, legal regulation, environmental sustainability',
    learnTo: 'Examine the impact of globalisation on operations strategy; identify the breadth of government policies that affect operations management.',
    nesaKeywords: ['Examine', 'Identify', 'Explain'],
    summary:
      'External market, technological, regulatory, and ecological forces continually dictate how operations source inputs, automate, and compete.',
    keyConcepts: [
      {
        heading: 'Market & Competitive Influences',
        points: [
          'Globalisation: Enables global sourcing and offshoring, but exposes supply chains to FX and tariff shocks.',
          'Technology: Robotics, CAD/CAM, and AI forecasting boost precision, cut defects, and speed production.',
          'Quality Expectations: Buyer demands for durability and fitness for purpose require strict quality systems.',
          'Cost-Based Competition: Price rivalry forces waste elimination, standardisation, scale, or offshoring.',
        ],
      },
      {
        heading: 'Regulatory & Ecological Influences',
        points: [
          'Government Policies: Interest rates, FTAs, R&D incentives, and carbon caps directly alter operating costs.',
          'Legal Regulation: Mandatory compliance under WHS Act 2011 (NSW), environmental laws, and ACL safety rules.',
          'Environmental Sustainability: Cutting emissions, water use, and landfill waste to protect future generations.',
        ],
      },
    ],
    tensionAnalysis:
      'Cost-based competition and globalisation push offshoring, clashing with domestic regulations and sustainability expectations.',
    legislationAndInstruments: [
      {
        name: 'Work Health and Safety Act 2011 (NSW)',
        jurisdiction: 'NSW',
        detail: 'Mandates safe machinery, work systems, and hazard training across all operations sites.',
      },
      {
        name: 'Competition and Consumer Act 2010 (Cth) (ACL)',
        jurisdiction: 'Commonwealth',
        detail: 'Enforces mandatory product safety standards, truthful labelling, and consumer guarantees.',
      },
      {
        name: 'Modern Slavery Act 2018 (Cth) & Safeguard Mechanism',
        jurisdiction: 'Commonwealth',
        detail: 'Requires supply-chain slavery reports (>$100M) and progressive industrial emissions cuts.',
      },
    ],
    cases: [
      {
        citation: 'Apple Inc. (Globalisation & Technology Influence)',
        principle: 'Designs in California, sources globally across 40+ nations, and assembles in China/India/Vietnam.',
      },
      {
        citation: 'Qantas (Government Policy & Environmental Influence)',
        principle: 'Shaped by air-services treaties, fuel excise, Safeguard Mechanism caps, and CASA safety rules.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'SafeWork NSW, ACCC & CHOICE',
        type: 'Regulator',
        impact: 'Audits safety and defects, issuing fines or recalls that force rapid operational redesign.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'Globalisation and technology drive scale and speed, while policies and legal regulations set non-negotiable compliance floors.',
    },
    examPractice: {
      directive: 'Examine',
      question: 'Examine how globalisation and legal regulation influence the operations management of a large business. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain globalisation (global sourcing, offshoring, FX/tariff risk) with Apple or IKEA.',
        'Identify legal regulations (WHS Act 2011, ACL 2010, environmental laws) and compliance costs.',
        'Assess how operations stays competitive while legally compliant.',
      ],
    },
  },
  {
    id: 'ops-corporate-social-responsibility',
    code: '2.2',
    groupId: 'influences',
    groupTitle: '2. Influences on Operations Management',
    syllabusTitle: 'Corporate social responsibility (CSR): legal compliance vs ethical responsibility; environmental sustainability and social responsibility',
    learnTo: 'Explain why corporate social responsibility is a key concern in operations management.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'CSR pushes operations beyond minimum legal rules toward the triple bottom line (people, planet, profit) in labour and ecology.',
    keyConcepts: [
      {
        heading: 'Legal Compliance vs Ethical Responsibility',
        points: [
          'Legal Compliance: Obeying compulsory minimum safety, wage, environmental, and reporting laws to avoid fines.',
          'Ethical Responsibility: Voluntarily exceeding legal minimums globally, such as auditing Tier-2 suppliers for living wages.',
          'Compliance vs Outsourcing: High onshore compliance pushes offshoring, requiring supplier codes to protect reputation.',
        ],
      },
      {
        heading: 'Environmental Sustainability & Social Responsibility',
        points: [
          'Environmental Sustainability: Adopting renewables, circular packaging, water recycling, and Scope 1–3 carbon cuts.',
          'Social Responsibility: Ensuring fair pay, safe factories, and Indigenous procurement to strengthen loyalty and ESG trust.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Legal Compliance vs Ethical Responsibility in Operations',
      columns: ['Dimension', 'Legal Compliance', 'Ethical Responsibility'],
      rows: [
        ['Basis', 'Compulsory statutory law (fines if breached).', 'Voluntary moral expectations (triple bottom line).'],
        ['Scope', 'Minimum legal rules per operating country.', 'Consistent ethical standards even where laws are lax.'],
        ['Example', 'Filing a Modern Slavery Act 2018 (Cth) statement.', 'Funding overseas factory audits and living wages early.'],
      ],
    },
    tensionAnalysis:
      'Ethical audits and green logistics raise short-term unit costs, yet neglecting CSR risks boycotts, fines, and ESG divestment.',
    legislationAndInstruments: [
      {
        name: 'Modern Slavery Act 2018 (Cth)',
        jurisdiction: 'Commonwealth',
        detail: 'Mandates annual public modern-slavery risk statements from entities earning >$100M.',
      },
      {
        name: 'Triple Bottom Line Framework',
        jurisdiction: 'Framework',
        detail: 'Evaluates operations across Financial (Profit), Social (People), and Environmental (Planet) results.',
      },
    ],
    cases: [
      {
        citation: 'Patagonia & IKEA (Proactive CSR & Circular Operations)',
        principle: 'IKEA uses FSC timber and solar stores; Patagonia repairs gear and recycles fibres.',
      },
      {
        citation: 'Qantas (Sustainable Aviation Fuel & Carbon Targets)',
        principle: 'Targets net zero by 2050 via Sustainable Aviation Fuel partnerships to curb flight emissions.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Baptist World Aid (Ethical Fashion Guide) & ESG Investors',
        type: 'NGO',
        impact: 'Publishes supply-chain grades pressuring retailers to verify living wages beyond legal minimums.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'CSR is vital strategically because ESG investors and buyers punish unethical offshoring, turning ethics into long-term risk protection.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Distinguish between legal compliance and ethical responsibility, and explain why CSR is a key concern in operations management. (6 marks)',
      marks: 6,
      scaffold: [
        'Contrast legal compliance (mandatory minimums) with ethical responsibility (voluntary higher standards).',
        'Explain environmental sustainability and social responsibility (triple bottom line).',
        'Justify strategic CSR value (loyalty, avoiding boycotts, ESG capital) using a real business.',
      ],
    },
  },

  // =========================================================================
  // 3. OPERATIONS PROCESSES
  // =========================================================================
  {
    id: 'ops-processes-inputs',
    code: '3.1',
    groupId: 'processes',
    groupTitle: '3. Operations Processes',
    syllabusTitle: 'Inputs: transformed resources and transforming resources',
    learnTo: 'Describe the features of effective operations management.',
    nesaKeywords: ['Describe'],
    summary:
      'Inputs divide into transformed resources (changed during production: MIC) and transforming resources (those doing the work: HF).',
    keyConcepts: [
      {
        heading: 'Transformed Resources (MIC)',
        points: [
          'Materials: Raw materials (ore, flour, silicon) and intermediate parts converted into finished goods.',
          'Information: Market forecasts, KPIs, and customer data guiding how inputs are converted.',
          'Customers: Transformed when their choices shape outputs or services alter them (surgery, flights, tuition).',
        ],
      },
      {
        heading: 'Transforming Resources (HR & Facilities)',
        points: [
          'Human Resources (HR): Skilled, motivated employees coordinating materials, equipment, and information.',
          'Facilities: Plant, factories, terminals, and machinery governed by location, capacity, and layout.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Input Classification Mnemonic (MIC + HF)',
        jurisdiction: 'Framework',
        detail: 'Transformed = Materials, Information, Customers (MIC). Transforming = Human Resources, Facilities (HF).',
      },
    ],
    cases: [
      {
        citation: 'Qantas (Inputs in Aviation Operations)',
        principle: 'Transforms fuel, flight data, and passengers using pilots/crew (HR) and aircraft/terminals (facilities).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Suppliers & Workforce Unions',
        type: 'Stakeholder',
        impact: 'Reliable material supply and stable industrial relations directly govern input continuity.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Keep inputs clear: customers and information are transformed resources, while employees and machinery are transforming resources.',
    },
    examPractice: {
      directive: 'Describe',
      question: 'Distinguish between transformed and transforming resources with reference to a service-based business. (4 marks)',
      marks: 4,
      scaffold: [
        'Define transformed resources (MIC) and apply to a service business (Qantas passengers, data, catering).',
        'Define transforming resources (HR & Facilities) and apply (pilots/crew, aircraft/terminals).',
      ],
    },
  },
  {
    id: 'ops-processes-4vs',
    code: '3.2',
    groupId: 'processes',
    groupTitle: '3. Operations Processes',
    syllabusTitle: 'Transformation processes: influence of volume, variety, variation in demand, and visibility (4Vs)',
    learnTo: 'Describe the features of effective operations management; discuss the balance between cost and quality.',
    nesaKeywords: ['Describe', 'Explain', 'Assess'],
    summary:
      'Transformation turns inputs into outputs, shaped directly by Volume, Variety, Variation in demand, and Visibility (the 4Vs).',
    keyConcepts: [
      {
        heading: 'The Four Vs Framework',
        points: [
          'Volume: Output quantity; high volume enables assembly-line automation and low unit cost (economies of scale).',
          'Variety (Mix Flexibility): Product range offered; high variety requires flexible machinery and multi-skilled staff.',
          'Variation in Demand: Seasonal spikes force flexible casual rosters, dynamic forecasting, and buffer stock.',
          'Visibility (Customer Contact): High-contact services (clinics, cafes) prioritise service skill over pure back-office speed.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Operational Impact of the Four Vs',
      columns: ['4V Factor', 'High Level Characteristic', 'Low Level Characteristic'],
      rows: [
        ['Volume', 'Standardised assembly lines, automation, low unit cost.', 'Small-batch production, flexible workflow, higher cost.'],
        ['Variety', 'Complex scheduling, multi-skilled staff, varied parts.', 'Uniform inputs, streamlined flow, fast changeovers.'],
        ['Variation in Demand', 'Casual labour scaling, dynamic forecasting, safety stock.', 'Stable schedules and permanent full-time staffing.'],
        ['Visibility', 'Customer-facing layout prioritising service quality.', 'Back-office automation focused on speed and low cost.'],
      ],
    },
    tensionAnalysis:
      'High variety and visibility lift customer satisfaction, yet cut volume efficiency and push unit costs higher.',
    legislationAndInstruments: [
      {
        name: 'Volume Flexibility & Lead Time',
        jurisdiction: 'Framework',
        detail: 'Measures how fast transformation adjusts to demand shifts; failure causes stock-outs or excess waste.',
      },
    ],
    cases: [
      {
        citation: 'McDonald’s vs Fine-Dining Restaurant (4Vs Contrast)',
        principle: 'McDonald’s pairs high volume and meal spikes with standardised prep; fine dining runs low volume, high variety.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Retail & Hospitality Unions',
        type: 'Stakeholder',
        impact: 'Demand predictable rostering where employers rely on casual staff for demand spikes.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Connect each of the 4Vs directly to facility layout, labour flexibility, and unit cost outcomes.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how the four Vs (volume, variety, variation in demand, and visibility) influence a business’s transformation processes. (6 marks)',
      marks: 6,
      scaffold: [
        'Define transformation and name the 4Vs.',
        'Explain how high vs low levels of each V dictate layout, staffing, and unit cost.',
        'Illustrate with concrete business examples (McDonald’s or Qantas).',
      ],
    },
  },
  {
    id: 'ops-processes-sequencing-scheduling',
    code: '3.3',
    groupId: 'processes',
    groupTitle: '3. Operations Processes',
    syllabusTitle: 'Sequencing and scheduling — Gantt charts, critical path analysis (CPA)',
    learnTo: 'Describe the features of effective operations management.',
    nesaKeywords: ['Describe', 'Explain'],
    summary:
      'Sequencing orders tasks and scheduling sets their timing—managed visually with Gantt charts and dependency-mapped Critical Path Analysis.',
    keyConcepts: [
      {
        heading: 'Gantt Charts vs Critical Path Analysis (CPA)',
        points: [
          'Gantt Chart: Horizontal bar chart plotting tasks over time; easy to track progress, but omits task dependencies.',
          'Critical Path Analysis (CPA): Network diagram mapping sequence and duration; longest path equals minimum finish time.',
          'Float (Slack) Time: Spare time a non-critical task can slip without delaying final project completion.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Critical Path Analysis (CPA) Formulas',
        jurisdiction: 'Formula',
        detail: 'Minimum Completion Time = Longest network path sum. Task Float = Critical Path − Non-Critical Path.',
      },
      {
        name: 'Worked Example — Product Launch CPA Calculation',
        jurisdiction: 'Worked Example',
        detail: 'Path A(3w)→B(5w)→D(4w) = 12 weeks; parallel Path A(3w)→C(2w)→D(4w) = 9 weeks. Critical Path = A–B–D = 12 weeks (minimum time); Task C float = 12 − 9 = 3 weeks.',
      },
    ],
    cases: [
      {
        citation: 'Qantas Aircraft Heavy Maintenance',
        principle: 'Uses CPA schedules to run engine, avionics, and cabin overhauls in parallel, cutting hangar downtime.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Project Management Software Providers',
        type: 'Stakeholder',
        impact: 'Digital Gantt and CPA tools trigger real-time bottleneck alerts across global teams.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Key exam rule: the Critical Path is the LONGEST path through the network, giving the SHORTEST time to finish all tasks.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Distinguish between a Gantt chart and Critical Path Analysis (CPA), and explain why identifying the critical path improves operations efficiency. (4 marks)',
      marks: 4,
      scaffold: [
        'Describe Gantt charts (bar timeline, no explicit dependencies).',
        'Define CPA (network diagram; critical path = longest path = minimum completion time) and float.',
        'Explain how focusing resources on zero-float tasks prevents delays.',
      ],
    },
  },
  {
    id: 'ops-processes-tech-task-layout',
    code: '3.4',
    groupId: 'processes',
    groupTitle: '3. Operations Processes',
    syllabusTitle: 'Technology, task design, and process layout',
    learnTo: 'Describe the features of effective operations management.',
    nesaKeywords: ['Describe', 'Explain'],
    summary:
      'Effective operations align office/manufacturing technology, clear ergonomic task design, and the right physical layout for the 4Vs.',
    keyConcepts: [
      {
        heading: 'Technology, Task Design & Four Process Layouts',
        points: [
          'Office & Manufacturing Tech: ERP, robotics, CAD/CAM, and 3D printing raise precision and cut long-run labour cost.',
          'Task Design: Breaks jobs into safe, clear steps integrated closely with HR skills audits and WHS compliance.',
          'Process Layout: Groups equipment by shared function (hospital wards, workshops) for high variety, low volume.',
          'Product Layout: Sequential assembly line for uniform high-volume production (cars, beverage bottling).',
          'Fixed-Position Layout: Product stays stationary while labour and tools come to it (aircraft, bridges, ships).',
          'Office Layout: Arranges desks, pods, and quiet zones to streamline information flow and teamwork.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Choosing the Optimal Operations Layout',
      columns: ['Layout Type', 'Structure', 'Best Suited For & Example'],
      rows: [
        ['Process Layout', 'Grouped by shared function/equipment.', 'High variety, intermittent flow (hospitals, print shops).'],
        ['Product Layout', 'Sequential assembly line.', 'High volume, standardised output (Toyota car plants).'],
        ['Fixed-Position Layout', 'Product fixed; resources move to site.', 'Massive immobile builds (Boeing 787, bridges).'],
        ['Office Layout', 'Zones tailored for data and teamwork.', 'Service and admin hubs (CBA head office).'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'Ergonomics & Work Health and Safety Act 2011 (NSW)',
        jurisdiction: 'Regulation',
        detail: 'Task design and workspace layout must minimise strain, collision hazards, and repetitive injury.',
      },
    ],
    cases: [
      {
        citation: 'Amazon Fulfilment Centres (Robotics & Layout Integration)',
        principle: 'Autonomous Kiva robots bring shelf pods straight to packers, slashing warehouse walking time.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Workplace Ergonomists & Unions',
        type: 'Stakeholder',
        impact: 'Audit automated warehouse task design to prevent excessive pacing injuries.',
      },
    ],
    nesaFraming: {
      directive: 'Describe',
      judgement:
        'Match layout choice directly to the 4Vs: high volume fits product layouts, while high variety demands process layouts.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how technology, task design, and process layout improve transformation efficiency. (5 marks)',
      marks: 5,
      scaffold: [
        'Explain office and manufacturing technology (ERP, CAD/CAM, robotics).',
        'Explain ergonomic task design linked to HR and WHS.',
        'Contrast at least two layouts (product vs process vs fixed-position) with examples.',
      ],
    },
  },
  {
    id: 'ops-processes-monitoring-control-improvement',
    code: '3.5',
    groupId: 'processes',
    groupTitle: '3. Operations Processes',
    syllabusTitle: 'Monitoring, control, and improvement',
    learnTo: 'Describe the features of effective operations management.',
    nesaKeywords: ['Describe', 'Explain'],
    summary:
      'Operations uses continuous feedback loops—measuring KPIs (monitoring), fixing variances (control), and eliminating bottlenecks (improvement).',
    keyConcepts: [
      {
        heading: 'The Continuous Operations Feedback Loop',
        points: [
          'Monitoring: Tracks actual performance via KPIs like lead times, defect rates, inventory turnover, and capacity use.',
          'Control: Compares KPIs against targets and takes immediate corrective action (recalibrating machines, shifting rosters).',
          'Improvement: Systematically eliminates bottlenecks and waste across time, process flows, quality, cost, and efficiency.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Key Operations KPIs (Formulas)',
        jurisdiction: 'Formula',
        detail: 'Capacity Utilisation (%) = (Actual Output ÷ Max Capacity) × 100. Defect Rate (%) = (Defects ÷ Total Units) × 100.',
      },
    ],
    cases: [
      {
        citation: 'Toyota Motor Corporation (Andon Cord & Kaizen)',
        principle: 'Workers pull the Andon cord to halt the line and fix defects at the source rather than shipping faults.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Industry Quality Auditors (ISO)',
        type: 'Stakeholder',
        impact: 'Require documented KPI monitoring and corrective-action logs for certification.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Monitoring without control is passive data; true improvement removes root-cause bottlenecks rather than merely firefighting.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain the relationship between monitoring, control, and improvement in operations processes. (4 marks)',
      marks: 4,
      scaffold: [
        'Define monitoring (measuring KPIs like lead times and defect rates).',
        'Define control (comparing actual vs target and taking corrective action).',
        'Define improvement (systematic elimination of bottlenecks and waste, e.g. Toyota Kaizen).',
      ],
    },
  },
  {
    id: 'ops-processes-outputs',
    code: '3.6',
    groupId: 'processes',
    groupTitle: '3. Operations Processes',
    syllabusTitle: 'Outputs: customer service and warranties',
    learnTo: 'Describe the features of effective operations management; explain why CSR/legal compliance matter.',
    nesaKeywords: ['Describe', 'Assess'],
    summary:
      'Outputs are final goods and services delivered to buyers, sustained by responsive customer service and legally compliant warranties.',
    keyConcepts: [
      {
        heading: 'Customer Service & Warranties',
        points: [
          'Customer Service: Meeting and exceeding buyer expectations before, during, and after sale to earn higher margins.',
          'Warranties: Legally binding promises to repair, replace, or refund faulty goods within a stated period.',
          'ACL Statutory Guarantees: Automatic consumer guarantees apply for a "reasonable time" regardless of shorter store warranties.',
          'Quality Feedback Signal: Rising warranty claims expose defects in transformation or supplier inputs requiring urgent fixes.',
        ],
      },
    ],
    tensionAnalysis:
      'Generous warranties build buyer confidence and differentiation, yet inflate after-sales costs unless defect rates remain low.',
    legislationAndInstruments: [
      {
        name: 'Competition and Consumer Act 2010 (Cth) Sch 2 (Australian Consumer Law)',
        jurisdiction: 'Regulation',
        detail: 'Enforces statutory consumer guarantees alongside any voluntary manufacturer warranties.',
      },
    ],
    cases: [
      {
        citation: 'Kia Australia (7-Year Unlimited Kilometre Warranty)',
        principle: 'Used an industry-leading 7-year warranty to signal build reliability and expand market share.',
      },
      {
        citation: 'ACCC v Apple Pty Ltd [2018] FCA 953',
        principle: 'Fined $9M for falsely claiming third-party screen repairs voided statutory ACL warranty rights.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'CHOICE & ProductReview.com.au',
        type: 'Media',
        impact: 'Publicises post-sale service failures and warranty disputes, damaging brand equity.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Warranties act simultaneously as a differentiator (Kia), a legal duty (ACL), and a defect feedback loop for operations.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how customer service and warranties contribute to effective operations management. (4 marks)',
      marks: 4,
      scaffold: [
        'Define outputs, customer service, and warranties.',
        'Explain strategic loyalty/differentiation (Kia 7-year warranty).',
        'Explain operational defect feedback and ACL statutory compliance (ACCC v Apple).',
      ],
    },
  },

  // =========================================================================
  // 4. OPERATIONS STRATEGIES
  // =========================================================================
  {
    id: 'ops-strategies-performance-objectives',
    code: '4.1',
    groupId: 'strategies',
    groupTitle: '4. Operations Strategies',
    syllabusTitle: 'Performance objectives — quality, speed, dependability, flexibility, customisation, cost',
    learnTo: 'Discuss the balance between cost and quality in operations strategy; evaluate operations strategies against performance objectives.',
    nesaKeywords: ['Describe', 'Assess', 'Evaluate'],
    summary:
      'Operations performance objectives are the six measurable targets guiding strategy to delight customers and lift profitability.',
    keyConcepts: [
      {
        heading: 'The Six Operations Performance Objectives',
        points: [
          'Quality Objective: Conformance to design specs, durability, and service excellence (cuts rework waste).',
          'Speed Objective: Minimising lead, processing, and wait times to satisfy rapid market demand (e.g. Amazon).',
          'Dependability Objective: Delivering consistent product reliability and on-time service punctuality.',
          'Flexibility Objective: Adapting volume, product mix, or schedules rapidly to demand shifts.',
          'Customisation Objective: Tailoring outputs to individual buyers cleanly via mass customisation (e.g. Nike By You).',
          'Cost Objective: Minimising per-unit expenses via technology, waste reduction, and supplier negotiation.',
        ],
      },
    ],
    tensionAnalysis:
      'Pushing higher customisation and quality often lifts costs and slows speed, forcing focus on brand-aligned priorities.',
    legislationAndInstruments: [
      {
        name: 'On-Time Performance (OTP) & Defect Benchmarks',
        jurisdiction: 'Framework',
        detail: 'HSC essays should evaluate every strategy (JIT, TQM, outsourcing, tech) directly against these six objectives.',
      },
    ],
    cases: [
      {
        citation: 'Qantas (Dependability & Quality vs Cost)',
        principle: 'Prioritises engineering safety quality and on-time departures while tightly managing fuel and labour costs.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'BITRE On-Time Statistics & Roy Morgan Surveys',
        type: 'Research / Reform',
        impact: 'Publishes monthly punctuality and reliability rankings comparing competing operators.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Performance objectives are the evaluation yardstick for Section 4—judge every strategy by its trade-offs across all six.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how improving quality and speed can conflict with, or support, the cost performance objective. (5 marks)',
      marks: 5,
      scaffold: [
        'Define quality, speed, and cost objectives.',
        'Explain trade-offs (premium materials or express freight raise unit costs).',
        'Explain synergies (fewer defects cut scrap/warranty costs; faster throughput cuts holding costs).',
      ],
    },
  },
  {
    id: 'ops-strategies-new-product-design',
    code: '4.2',
    groupId: 'strategies',
    groupTitle: '4. Operations Strategies',
    syllabusTitle: 'New product or service design and development',
    learnTo: 'Discuss the balance between cost and quality in operations strategy.',
    nesaKeywords: ['Describe', 'Assess'],
    summary:
      'Ongoing product and service development sustains differentiation—driven either by consumer research or R&D technology breakthroughs.',
    keyConcepts: [
      {
        heading: 'Approaches & Operational Considerations',
        points: [
          'Consumer-Driven Design: Uses market research to identify unmet buyer needs before designing products.',
          'Technology-Driven Design: Uses R&D breakthroughs to invent capabilities buyers did not yet imagine (e.g. Dyson).',
          'Operational Constraints: Requires checking quality targets, supplier component capacity, tooling capex, and cost.',
          'Service Design Elements: Balances explicit service (tangible outcome), implicit service (comfort), and customisation.',
        ],
      },
    ],
    legislationAndInstruments: [
      {
        name: 'Intellectual Property Protection (Patents Act 1990 (Cth))',
        jurisdiction: 'Regulation',
        detail: 'Patents, trademarks, and registered designs legally shield R&D innovations from imitation.',
      },
    ],
    cases: [
      {
        citation: 'Apple Inc. (Custom Apple Silicon & Product Development)',
        principle: 'Replaced Intel chips with custom M-series silicon via R&D and TSMC tooling for superior battery/speed.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Early Adopters & Tech Media Reviews',
        type: 'Media',
        impact: 'Rapid feedback on first-generation launches drives fast iterative redesigns.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Successful design depends on tight alignment across Marketing (insights), Finance (R&D capex), and Operations (manufacturability).',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Outline the two approaches to product design and development and explain two operational factors managers must consider. (4 marks)',
      marks: 4,
      scaffold: [
        'Outline consumer-preference vs technological-innovation approaches.',
        'Explain two operational factors: supply-chain capacity and cost-quality balance.',
      ],
    },
  },
  {
    id: 'ops-strategies-supply-chain-management',
    code: '4.3',
    groupId: 'strategies',
    groupTitle: '4. Operations Strategies',
    syllabusTitle: 'Supply chain management — logistics, e-commerce, global sourcing',
    learnTo: 'Examine the impact of globalisation on operations strategy; evaluate operations strategies.',
    nesaKeywords: ['Explain', 'Examine', 'Evaluate'],
    summary:
      'Supply chain management (SCM) integrates sourcing, e-commerce, and logistics across inputs and outputs to cut cost and boost speed.',
    keyConcepts: [
      {
        heading: 'Three Core Pillars of SCM',
        points: [
          'Global Sourcing: Buying inputs worldwide for lower cost or specialist skill, weighed against FX and shipping risk.',
          'Supplier Rationalisation: Cutting total suppliers to build deeper, more reliable long-term supply partnerships.',
          'E-Commerce (B2B & B2C): Uses EDI e-procurement for automatic B2B restocking and direct online B2C fulfilment.',
          'Logistics & Distribution: Coordinates road/rail/air/sea freight, warehousing, cross-docking hubs, and protective packaging.',
        ],
      },
    ],
    tensionAnalysis:
      'Global sourcing lowers input costs, yet exposes operations to shipping delays, currency swings, and modern slavery risks.',
    legislationAndInstruments: [
      {
        name: 'Incoterms & Biosecurity Act 2015 (Cth)',
        jurisdiction: 'Regulation',
        detail: 'Sets global shipping risk rules and strict Australian quarantine checks on imported inputs.',
      },
    ],
    cases: [
      {
        citation: 'Inditex / Zara (Agile Supply Chain & Cross-Docking)',
        principle: 'Pairs near-shore plants with automated hubs and air freight to move sketches to stores in ~15 days.',
      },
      {
        citation: 'Woolworths (Automated Regional Distribution Centres)',
        principle: 'Uses automated Melbourne/Sydney hubs and EDI supplier ordering to lift shelf dependability.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Consumers & Green Logistics Groups',
        type: 'Stakeholder',
        impact: 'Demand same-day e-commerce speed alongside lower packaging waste and electric fleets.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Strong SCM balances low-cost global sourcing with dual-supplier resilience and cross-docking hubs to survive supply shocks.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the role of global sourcing, e-commerce, and logistics in effective supply chain management. (8 marks)',
      marks: 8,
      scaffold: [
        'Define SCM and evaluate global sourcing (cost/skills vs FX, lead-time, and CSR risks).',
        'Evaluate e-commerce (B2B EDI automation and B2C direct fulfilment).',
        'Evaluate logistics (transport modes, cross-docking hubs, packaging) with Zara or Woolworths.',
      ],
    },
  },
  {
    id: 'ops-strategies-outsourcing',
    code: '4.4',
    groupId: 'strategies',
    groupTitle: '4. Operations Strategies',
    syllabusTitle: 'Outsourcing — advantages and disadvantages',
    learnTo: 'Examine the impact of globalisation on operations strategy; evaluate operations strategies.',
    nesaKeywords: ['Assess', 'Evaluate'],
    summary:
      'Outsourcing contracts specific non-core functions (IT, manufacturing, call centres) to external specialists onshore or offshore.',
    keyConcepts: [
      {
        heading: 'Advantages vs Disadvantages of Outsourcing',
        points: [
          'Cost & Core Focus: Cuts labour/overhead expenses via scale and lets managers focus on core competencies.',
          'Capability & SLAs: Gains specialist external expertise governed by enforceable Service Level Agreements (SLAs).',
          'Control & Transition Costs: Risks quality drops, data leaks, cultural barriers, and high initial payback periods.',
          'Morale & Legal Risk: Domestic redundancies damage workforce morale, brand image, and Fair Work compliance.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Outsourcing Evaluation Summary',
      columns: ['Advantages', 'Disadvantages'],
      rows: [
        ['Lower operating costs via offshore wages & scale.', 'High initial redundancy and transition payback costs.'],
        ['Access to specialist tech and external expertise.', 'Loss of direct control over quality, lead times, and IP.'],
        ['Frees management to focus on core competencies.', 'Language/time-zone barriers and domestic workforce backlash.'],
      ],
    },
    tensionAnalysis:
      'Offshore outsourcing maximises short-term savings, yet risks service drops, reputational harm, and unlawful redundancy payouts.',
    legislationAndInstruments: [
      {
        name: 'Fair Work Act 2009 (Cth) Part 3-1 (Adverse Action)',
        jurisdiction: 'Regulation',
        detail: 'Prohibits outsourcing conducted to unlawfully evade enterprise agreements or union protections.',
      },
    ],
    cases: [
      {
        citation: 'Qantas Airways Ltd v Transport Workers Union [2023] HCA 27',
        principle: 'High Court upheld $100M+ liability after Qantas illegally outsourced ~1,700 ground-crew jobs.',
      },
      {
        citation: 'Apple Inc. (Foxconn / TSMC Strategic Outsourcing)',
        principle: 'Outsources hardware fabrication to specialists while keeping high-margin design and iOS in-house.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Transport Workers’ Union (TWU) & Media',
        type: 'Stakeholder',
        impact: 'Litigated Qantas ground-crew outsourcing, proving acute legal and reputational risks.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Outsourcing works well for non-core manufacturing under tight SLAs (Apple), but backfires when breaching workplace law (Qantas TWU).',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the use of outsourcing as an operations strategy. (6 marks)',
      marks: 6,
      scaffold: [
        'Define outsourcing (onshore/offshore contracting).',
        'Assess advantages (cost savings, core focus, specialist skills, SLAs).',
        'Assess disadvantages (quality/IP loss, payback cost, Qantas TWU [2023] legal risk).',
      ],
    },
  },
  {
    id: 'ops-strategies-technology',
    code: '4.5',
    groupId: 'strategies',
    groupTitle: '4. Operations Strategies',
    syllabusTitle: 'Technology — leading edge, established',
    learnTo: 'Evaluate operations strategies.',
    nesaKeywords: ['Compare', 'Evaluate'],
    summary:
      'Managers balance high-risk, high-differentiation leading-edge technology against proven, dependable established technology.',
    keyConcepts: [
      {
        heading: 'Leading Edge vs Established Technology',
        points: [
          'Leading Edge Technology: Most innovative tech available (AI forecasting, autonomous robotics, 3nm chips).',
          'Leading Edge Trade-off: Delivers first-mover speed and differentiation, but brings high capex and bug risk.',
          'Established Technology: Proven, widely adopted tools (barcoding, POS terminals, CAD/CAM, standard ERP software).',
          'Established Trade-off: Gives predictable low-risk dependability, though competitors using newer tech may gain a lead.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Leading Edge vs Established Technology',
      columns: ['Criteria', 'Leading Edge Technology', 'Established Technology'],
      rows: [
        ['Maturity & Risk', 'Cutting-edge; high risk of bugs or rapid obsolescence.', 'Proven, reliable, predictable daily operation.'],
        ['Capital Cost', 'Very high R&D, capex, and staff retraining cost.', 'Affordable purchase and low maintenance overhead.'],
        ['Strategic Benefit', 'First-mover differentiation and speed breakthroughs.', 'Stable cost control and dependable workflows.'],
        ['Example', 'Woolworths robotic picking / Tesla Gigafactory AI.', 'In-store barcode scanners / standard POS & ERP.'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'Privacy Act 1988 (Cth) & Cyber Security Compliance',
        jurisdiction: 'Regulation',
        detail: 'Deploying AI, cloud ERP, and automated tracking requires strict customer data-breach safeguards.',
      },
    ],
    cases: [
      {
        citation: 'Woolworths & Coles (Robotic Fulfilment vs In-Store POS)',
        principle: 'Deploy leading-edge robotic warehouses for online speed alongside established in-store barcode POS.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Employees & Tech Ethics Advocates',
        type: 'Stakeholder',
        impact: 'Raise concerns over automation job displacement and algorithmic workplace monitoring.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Optimal operations run established tech for dependable core tasks and target leading-edge tech where scale justifies capex risk.',
    },
    examPractice: {
      directive: 'Compare',
      question: 'Compare leading edge and established technology as operations strategies, referring to a real business. (4 marks)',
      marks: 4,
      scaffold: [
        'Compare leading edge (first-mover advantage vs capex/bug risk) and established tech (dependable vs obsolescence risk).',
        'Apply to Woolworths or Coles using both across distribution and stores.',
      ],
    },
  },
  {
    id: 'ops-strategies-inventory-management',
    code: '4.6',
    groupId: 'strategies',
    groupTitle: '4. Operations Strategies',
    syllabusTitle: 'Inventory management — holding stock, LIFO, FIFO, JIT',
    learnTo: 'Discuss the balance between cost and quality in operations strategy; evaluate operations strategies.',
    nesaKeywords: ['Describe', 'Evaluate'],
    summary:
      'Inventory management balances stock buffers against holding waste, valuing and controlling flows via FIFO, LIFO, or Just-In-Time.',
    keyConcepts: [
      {
        heading: 'Holding Stock: Advantages vs Disadvantages',
        points: [
          'Stock Advantages: Meets sudden demand, buffers supplier delays, and captures bulk-buying discounts.',
          'Stock Disadvantages: Ties up cash and incurs storage, insurance, spoilage, and obsolescence costs.',
        ],
      },
      {
        heading: 'Inventory Valuation & Flow Methods',
        points: [
          'LIFO (Last-In, First-Out): Assumes newest stock sells first; lifts COGS under inflation (disallowed under AASB 102).',
          'FIFO (First-In, First-Out): Assumes oldest stock sells first; prevents perishable spoilage and lifts closing stock value.',
          'JIT (Just-In-Time): Holds minimal stock so parts arrive as needed—cuts storage costs, yet risks total halts.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Inventory Valuation & Management Methods',
      columns: ['Method', 'Key Principle', 'Financial / Operational Effect (Rising Prices)'],
      rows: [
        ['FIFO (First-In, First-Out)', 'Oldest stock sold first (essential for food).', 'Lower COGS → Higher Gross Profit & Closing Stock value.'],
        ['LIFO (Last-In, First-Out)', 'Newest stock sold first.', 'Higher COGS → Lower Profit (banned under Australian AASB 102).'],
        ['JIT (Just-In-Time)', 'Zero/minimal stock; inputs arrive as needed.', 'Slashes storage waste; high stock-out risk during delays.'],
      ],
    },
    tensionAnalysis:
      'JIT slashes holding waste, yet leaves production exposed to global bottlenecks like semiconductor shortages.',
    legislationAndInstruments: [
      {
        name: 'Inventory Valuation Formulas (FIFO vs LIFO)',
        jurisdiction: 'Formula',
        detail: 'COGS = Opening Stock + Purchases − Closing Stock. During inflation, FIFO gives lower COGS than LIFO.',
      },
      {
        name: 'Worked Example — FIFO vs LIFO Valuation',
        jurisdiction: 'Worked Example',
        detail: 'Buy 100 @ $10 + 100 @ $14; sell 120 @ $25 ($3,000 rev). FIFO: COGS = $1,280, GP = $1,720, Closing = $1,120. LIFO: COGS = $1,600, GP = $1,400, Closing = $800.',
      },
    ],
    cases: [
      {
        citation: 'Toyota (JIT Pioneer) & Apple (Tight Inventory Turnover)',
        principle: 'Toyota uses JIT to cut storage and surface defects fast; Apple trims stock days to avoid tech obsolescence.',
      },
      {
        citation: 'Woolworths (FIFO Fresh Produce Management)',
        principle: 'Strictly rotates dairy, meat, and produce via FIFO to prevent spoilage and satisfy ACL freshness rules.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Australian Accounting Standards Board (AASB 102)',
        type: 'Research / Reform',
        impact: 'Permits FIFO and weighted-average cost while prohibiting LIFO for official Australian reporting.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'JIT maximises cost efficiency and cash flow only with ultra-reliable suppliers; otherwise lean safety buffers protect dependability.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the use of Just-In-Time (JIT) inventory management compared with holding buffer stock. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain advantages and disadvantages of holding stock.',
        'Explain JIT (lean stock arrival, minimal warehousing/spoilage).',
        'Evaluate trade-off: JIT boosts cash flow vs costly production halts during supply shocks.',
      ],
    },
  },
  {
    id: 'ops-strategies-quality-management',
    code: '4.7',
    groupId: 'strategies',
    groupTitle: '4. Operations Strategies',
    syllabusTitle: 'Quality management — control, assurance, improvement (TQM)',
    learnTo: 'Discuss the balance between cost and quality in operations strategy; evaluate operations strategies.',
    nesaKeywords: ['Describe', 'Assess', 'Evaluate'],
    summary:
      'Quality management spans reactive inspection (control), proactive certified systems (assurance), and organisation-wide improvement (TQM).',
    keyConcepts: [
      {
        heading: 'Three Approaches to Quality Management',
        points: [
          'Quality Control (Reactive): Inspects outputs at checkpoints to catch defects *after* waste has already occurred.',
          'Quality Assurance (Proactive): Uses documented systems and ISO 9001 standards to prevent errors *before* production.',
          'Total Quality Management (TQM): Deming-inspired whole-staff culture using Kaizen and quality circles continuously.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Quality Control vs Quality Assurance vs TQM',
      columns: ['Approach', 'Timing & Focus', 'Strength & Limitation'],
      rows: [
        ['Quality Control', 'Reactive — inspection during/after production.', 'Catches faulty items before sale, yet creates scrap waste.'],
        ['Quality Assurance', 'Proactive — certified systems (ISO 9001).', 'Builds B2B trust and consistency; heavy audit costs.'],
        ['Quality Improvement (TQM)', 'Ongoing — entire workforce culture (Kaizen).', 'Sustained quality and lower long-run cost; needs cultural buy-in.'],
      ],
    },
    tensionAnalysis:
      'Proactive assurance and TQM require high upfront training and audit spending, yet slash long-term scrap and recall costs.',
    legislationAndInstruments: [
      {
        name: 'ISO 9001 Quality Management Standard',
        jurisdiction: 'Framework',
        detail: 'Global quality assurance benchmark certifying systematic defect prevention and customer focus.',
      },
    ],
    cases: [
      {
        citation: 'Toyota (TQM & Kaizen) vs Samsung Note 7 Recall (2016)',
        principle: 'Toyota empowers every worker via Kaizen; Samsung’s rushed Note 7 quality control cost >US$5B in recalls.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Standards Australia & CHOICE',
        type: 'Stakeholder',
        impact: 'Independent lab tests and safety certifications strongly shape consumer trust and demand.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Proactive Quality Assurance and TQM beat standalone Quality Control by preventing defects early—lifting quality while cutting unit cost.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of quality control, quality assurance, and Total Quality Management (TQM) in achieving operations objectives. (6 marks)',
      marks: 6,
      scaffold: [
        'Contrast reactive quality control, proactive quality assurance (ISO 9001), and TQM (Kaizen).',
        'Evaluate against cost, quality, and dependability using Toyota and Samsung.',
      ],
    },
  },
  {
    id: 'ops-strategies-overcoming-resistance-change',
    code: '4.8',
    groupId: 'strategies',
    groupTitle: '4. Operations Strategies',
    syllabusTitle: 'Overcoming resistance to change — financial costs and inertia',
    learnTo: 'Evaluate operations strategies; assess interdependence with HR and Finance.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'Operational upgrades face financial transition costs and psychological workforce inertia that require coordinated Finance and HR action.',
    keyConcepts: [
      {
        heading: 'Sources of Resistance & Change Management Strategies',
        points: [
          'Financial Costs: Purchasing new equipment, statutory redundancies (Fair Work Act s 119), retraining, and plant layout.',
          'Psychological Inertia: Workforce fear of job loss, lost status, or disruption to familiar daily routines.',
          'Change Management: Transparent consultation, change agents, phased rollouts, retraining, and staged leasing.',
        ],
      },
    ],
    tensionAnalysis:
      'Rushing change without funding retraining or easing worker anxiety triggers strikes and turnover that erase efficiency gains.',
    legislationAndInstruments: [
      {
        name: 'Fair Work Act 2009 (Cth) s 119 (Redundancy Pay)',
        jurisdiction: 'Regulation',
        detail: 'Mandates service-based severance pay when automation or restructuring makes roles genuinely redundant.',
      },
    ],
    cases: [
      {
        citation: 'Woolworths & Commonwealth Bank (Retraining & Digital Rollout)',
        principle: 'Funded structured retraining and redeployment during self-checkout and cloud shifts to cut inertia.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Trade Unions (SDA, ASU, TWU)',
        type: 'Stakeholder',
        impact: 'Enforce Enterprise Agreement consultation clauses requiring notice and retraining before restructuring.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Link explicitly to Finance (funding capex, redundancies, and leasing) and HR (overcoming inertia via consultation and change agents).',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain the financial and psychological barriers to operational change and how a large business can overcome them. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain four financial costs: equipment purchase, redundancies (s 119), retraining, plant layout.',
        'Explain psychological inertia and workplace culture.',
        'Detail solutions: communication, change agents, participation, staged financing.',
      ],
    },
  },
  {
    id: 'ops-strategies-global-factors',
    code: '4.9',
    groupId: 'strategies',
    groupTitle: '4. Operations Strategies',
    syllabusTitle: 'Global factors — global sourcing, economies of scale, scanning and learning, R&D',
    learnTo: 'Examine the impact of globalisation on operations strategy; evaluate operations strategies.',
    nesaKeywords: ['Examine', 'Evaluate'],
    summary:
      'Globalisation creates four strategic levers: global sourcing, global economies of scale, international scanning/learning, and R&D.',
    keyConcepts: [
      {
        heading: 'Four Global Operations Strategies',
        points: [
          'Global Sourcing: Purchasing inputs worldwide for lower costs or specialist skills, weighed against FX and CSR risk.',
          'Global Economies of Scale: Scaling global output across mega-hubs to spread fixed costs and slash unit cost.',
          'Scanning and Learning: Monitoring global rivals to adopt best practices like Japanese Kaizen and JIT.',
          'Research and Development (R&D): Developing patented products and processes across global labs for differentiation.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Evaluating the Four Global Factors',
      columns: ['Global Factor', 'Strategic Gain', 'Primary Operational Risk'],
      rows: [
        ['Global Sourcing', 'Lower input costs and specialist capabilities.', 'Logistics bottlenecks, FX swings, modern slavery risk.'],
        ['Economies of Scale', 'Lowest unit cost via massive global volume.', 'Diseconomies of scale if mega-hubs grow bureaucratic.'],
        ['Scanning & Learning', 'Fast adoption of proven lean/tech breakthroughs.', 'Cultural clash if imported methods ignore local norms.'],
        ['R&D', 'Patented differentiation and durable competitive edge.', 'Heavy upfront sunk costs with uncertain commercial returns.'],
      ],
    },
    tensionAnalysis:
      'Global scale and sourcing cut unit costs sharply, yet heighten tariff and pandemic risks—driving "China + 1" diversification.',
    legislationAndInstruments: [
      {
        name: 'Australian R&D Tax Incentive & Free Trade Agreements (FTAs)',
        jurisdiction: 'Regulation',
        detail: 'Federal R&D tax offsets spur local innovation, while FTAs slash tariffs on imported components.',
      },
    ],
    cases: [
      {
        citation: 'Apple Inc. & CSL Limited (Global R&D and Scale)',
        principle: 'Apple pairs global sourcing with multi-billion R&D; CSL operates global R&D and plasma plants worldwide.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'OECD & World Trade Organization (WTO)',
        type: 'Stakeholder',
        impact: 'Shape global tariff predictability and cross-border intellectual property enforcement.',
      },
    ],
    nesaFraming: {
      directive: 'Examine',
      judgement:
        'Global factors convert local plants into integrated global value chains, combining scale and R&D with resilient diversification.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate how global factors influence the operations strategies of a large business. (8 marks)',
      marks: 8,
      scaffold: [
        'Define globalisation’s strategic impact on operations.',
        'Evaluate all four factors: global sourcing, economies of scale, scanning/learning, and R&D.',
        'Use Apple, CSL, or Toyota to weigh scale/innovation gains against geopolitical and CSR risks.',
      ],
    },
  },
];
