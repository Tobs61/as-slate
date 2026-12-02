import {
  SyllabusDotPoint,
  SyllabusGroupMeta,
  SyllabusOverview,
} from '../types/syllabus';

export const FINANCE_OVERVIEW: SyllabusOverview = {
  coursePart: 'HSC Topic 3: Finance',
  weighting: '25% of indicative course time',
  principalFocus:
    'The focus of this topic is the role of interpreting financial information in the planning and management of a business.',
  themesAndChallenges: [
    'Evaluate the five core financial objectives and short-term vs long-term trade-offs',
    'Assess internal and external debt and equity funding sources and institutional markets',
    'Construct and interpret cash flow statements, income statements, and balance sheets',
    'Calculate and evaluate liquidity, gearing, profitability, and efficiency ratios',
    'Critically assess financial report limitations, ethics, and global financial strategies',
  ],
};

export const FINANCE_GROUPS: SyllabusGroupMeta[] = [
  { id: 'role', index: '01', title: 'Role of Financial Management' },
  { id: 'influences', index: '02', title: 'Influences on Financial Management' },
  { id: 'processes', index: '03', title: 'Processes of Financial Management' },
  { id: 'strategies', index: '04', title: 'Financial Management Strategies' },
];

export const FINANCE_DOT_POINTS: SyllabusDotPoint[] = [
  // =========================================================================
  // 1. ROLE OF FINANCIAL MANAGEMENT
  // =========================================================================
  {
    id: 'fin-strategic-role',
    code: '1.1',
    groupId: 'role',
    groupTitle: '1. Role of Financial Management',
    syllabusTitle: 'Strategic role of financial management',
    learnTo: 'Examine the strategic role of financial management in long-term business planning and resource allocation.',
    nesaKeywords: ['Describe', 'Explain', 'Evaluate'],
    summary:
      'Strategic financial management plans, monitors, and allocates capital resources so a business achieves long-term goals and survival.',
    keyConcepts: [
      {
        heading: 'Core Strategic Financial Decisions',
        points: [
          'Strategic Planning Cycle: Translates 3–5 year corporate goals into capital budgets, asset mixes, and funding targets.',
          'Resource Allocation: Channels finite cash toward highest-return projects while starving low-yield divisions.',
          'Risk & Cash Protection: Maintains liquidity buffers and insurance against recessions, rate hikes, and supplier shocks.',
          'Shareholder Value Creation: Maximises long-term share price, dividends, and net worth rather than one-off cash spikes.',
        ],
      },
    ],
    tensionAnalysis:
      'Deferring R&D or equipment upgrades boosts this year’s cash flow, yet slowly erodes competitive strength and asset value.',
    legislationAndInstruments: [
      {
        name: 'Strategic Financial Planning Framework',
        jurisdiction: 'Framework',
        detail: 'Sets financial goals → sources capital → allocates funds to operations/marketing/HR → monitors KPIs via ratios.',
      },
    ],
    cases: [
      {
        citation: 'Woolworths Group (Strategic Capital Reallocation)',
        principle: 'Divested Endeavour drinks and reinvested billions into automated fulfilment centres and digital loyalty growth.',
      },
      {
        citation: 'Qantas Airways (Fleet Renewal Strategy)',
        principle: 'Balances capital expenditure on fuel-efficient A321XLR/A350 aircraft against net-debt target ranges.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Institutional Shareholders & Credit Rating Agencies',
        type: 'Stakeholder',
        impact: 'Demand disciplined capital allocation, predictable dividends, and conservative debt-to-equity governance.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Effective strategic financial management secures both immediate cash survival and sustainable multi-year capital growth.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain the strategic role of financial management in achieving long-term business goals. (4 marks)',
      marks: 4,
      scaffold: [
        'Define strategic financial management (planning, sourcing, allocating, and monitoring money over 3–5+ years).',
        'Explain how budgeting, risk protection, and capital allocation support long-term profitability and solvency.',
        'Illustrate with a real business example (Woolworths or Qantas).',
      ],
    },
  },
  {
    id: 'fin-objectives',
    code: '1.2',
    groupId: 'role',
    groupTitle: '1. Role of Financial Management',
    syllabusTitle: 'Objectives of financial management — profitability, growth, efficiency, liquidity, solvency; short-term and long-term',
    learnTo: 'Evaluate the five financial objectives and explain conflicts between short-term and long-term goals.',
    nesaKeywords: ['Describe', 'Explain', 'Evaluate'],
    summary:
      'Financial managers balance five objectives—profitability, growth, efficiency, liquidity, and solvency—across short- and long-term horizons.',
    keyConcepts: [
      {
        heading: 'The Five Financial Objectives (PLEGS)',
        points: [
          'Profitability: Maximising revenue minus expenses over time (measured via Gross/Net Profit and ROE ratios).',
          'Liquidity: Meeting short-term financial obligations as they fall due within 12 months (Current Ratio).',
          'Efficiency: Minimising operating costs and assets needed to generate each dollar of revenue (Expense Ratio).',
          'Growth: Increasing business size, market share, store footprint, and total asset value sustainably.',
          'Solvency: Meeting long-term debt commitments beyond 12 months without risking insolvency (Debt-to-Equity).',
        ],
      },
      {
        heading: 'Short-Term vs Long-Term Time Horizons',
        points: [
          'Short-Term Objectives: Tactical 1–2 year targets covering quarterly liquidity, budgets, and cost containment.',
          'Long-Term Objectives: Strategic 5+ year targets focusing on market expansion, R&D, and solvency stability.',
          'Inter-Objective Conflict: Rapid debt-funded growth lifts size yet often worsens short-term liquidity and solvency.',
        ],
      },
    ],
    comparisonTable: {
      title: 'The Five NESA Financial Objectives (PLEGS)',
      columns: ['Objective', 'Core Meaning', 'Primary Ratio & Horizon'],
      rows: [
        ['Profitability', 'Ability to maximise profit after costs.', 'Gross Profit, Net Profit, ROE (Short & Long).'],
        ['Liquidity', 'Paying debts due within 12 months.', 'Current Ratio (Short-term: < 12 months).'],
        ['Efficiency', 'Using minimum inputs per sales dollar.', 'Expense Ratio & AR Turnover (Short-term).'],
        ['Growth', 'Expanding size, sales, and asset base.', 'Revenue/asset % growth (Long-term: 3–5+ yrs).'],
        ['Solvency', 'Repaying long-term debts sustainably.', 'Debt-to-Equity Ratio (Long-term: > 12 months).'],
      ],
    },
    tensionAnalysis:
      'Maximising short-term quarterly profit by slashing training and maintenance undermines long-term growth, efficiency, and brand equity.',
    legislationAndInstruments: [
      {
        name: 'Corporations Act 2001 (Cth) s 588G — Insolvent Trading Duty',
        jurisdiction: 'Commonwealth',
        detail: 'Directors face personal liability if a company incurs debt while unable to pay debts as they fall due.',
      },
    ],
    cases: [
      {
        citation: 'Virgin Australia (2020 Voluntary Administration)',
        principle: 'High long-term debt (weak solvency) left cash reserves unable to survive pandemic liquidity collapse.',
      },
      {
        citation: 'Afterpay / Block (Growth vs Profitability Trade-off)',
        principle: 'Sacrificed early short-term profitability to fund rapid global user growth and merchant expansion.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ASX Investors & Bank Lenders',
        type: 'Stakeholder',
        impact: 'Scrutinise quarterly cash liquidity alongside multi-year return on equity and debt covenants.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Profitability without liquidity causes immediate cash failure, while aggressive growth without solvency risks long-term collapse.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Distinguish between liquidity and solvency, and explain a conflict between short-term and long-term financial objectives. (5 marks)',
      marks: 5,
      scaffold: [
        'Define liquidity (<12 months obligations, Current Ratio) vs solvency (>12 months obligations, Debt-to-Equity).',
        'Explain a clear short- vs long-term conflict (e.g. heavy R&D or expansion lowers short-term profit to lift long-term growth).',
        'Support with Virgin Australia or Afterpay evidence.',
      ],
    },
  },
  {
    id: 'fin-interdependence',
    code: '1.3',
    groupId: 'role',
    groupTitle: '1. Role of Financial Management',
    syllabusTitle: 'Interdependence with other key business functions',
    learnTo: 'Analyse the two-way interdependence between Finance and Operations, Marketing, and Human Resources.',
    nesaKeywords: ['Explain', 'Analyse'],
    summary:
      'Finance mutually relies on Operations, Marketing, and HR—funding budgets and enforcing ROI controls while depending on them for revenue and cost efficiency.',
    keyConcepts: [
      {
        heading: 'Bidirectional Links Across Key Business Functions',
        points: [
          'Finance and Operations: Finance funds capex/automation budgets; Operations cuts unit costs and inventory waste.',
          'Finance and Marketing: Finance sets ad budgets and tracks sales ROI; Marketing generates vital cash inflows.',
          'Finance and HR: Finance funds payroll, training, and bonuses; HR boosts productivity and curbs costly turnover.',
        ],
      },
    ],
    tensionAnalysis:
      'Strict Finance budget freezes curb short-term outflows, yet starve Operations machinery and Marketing campaigns that generate future cash.',
    legislationAndInstruments: [
      {
        name: 'Cross-Functional Capital Budgeting',
        jurisdiction: 'Framework',
        detail: 'Finance evaluates Operations machinery, Marketing launches, and HR training using ROI and payback forecasts.',
      },
    ],
    cases: [
      {
        citation: 'Wesfarmers / Kmart (Finance–Operations–HR Alignment)',
        principle: 'Finance funded automated store tech while Operations cut supply costs and HR streamlined floor rosters.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Employees & Department Heads',
        type: 'Stakeholder',
        impact: 'Rely on transparent Finance budget allocations to hit sales, output, and retention KPIs.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'Finance acts as the cash gatekeeper and scoreboard—useless unless paired with efficient Operations, revenue-driving Marketing, and skilled HR.',
    },
    examPractice: {
      directive: 'Analyse',
      question: 'Analyse the interdependence between finance and two other key business functions. (6 marks)',
      marks: 6,
      scaffold: [
        'Define interdependence as mutual two-way reliance.',
        'Analyse Finance ↔ Operations (funding machinery vs lowering COGS/wastage).',
        'Analyse Finance ↔ Marketing or HR (campaign/payroll budgets vs sales inflows/labour productivity).',
      ],
    },
  },

  // =========================================================================
  // 2. INFLUENCES ON FINANCIAL MANAGEMENT
  // =========================================================================
  {
    id: 'fin-internal-sources',
    code: '2.1',
    groupId: 'influences',
    groupTitle: '2. Influences on Financial Management',
    syllabusTitle: 'Internal sources of finance — retained profits',
    learnTo: 'Assess retained profits as an internal source of finance compared with owner’s equity.',
    nesaKeywords: ['Describe', 'Explain', 'Assess'],
    summary:
      'Internal finance comes from within the business—primarily retained profits reinvested rather than distributed as dividends.',
    keyConcepts: [
      {
        heading: 'Retained Profits & Owner’s Equity',
        points: [
          'Retained Profits: Net profit kept inside the business after paying tax and shareholder dividends (~50% typical ASX retention).',
          'Zero Interest & Control Kept: Carries no debt interest repayments, loan covenants, or dilution of ownership control.',
          'Opportunity Cost & Limits: Slow to accumulate for startups and restricts immediate cash dividends to shareholders.',
          'Owner’s Equity Injection: Founder’s personal savings or asset sales injected at startup before profits exist.',
        ],
      },
    ],
    tensionAnalysis:
      'Reinvesting 100% of profit funds debt-free expansion, yet angers income-focused shareholders expecting regular dividends.',
    legislationAndInstruments: [
      {
        name: 'Retained Profits Accounting Link',
        jurisdiction: 'Formula',
        detail: 'Addition to Retained Profits = Net Profit After Tax (NPAT) − Dividends Paid.',
      },
    ],
    cases: [
      {
        citation: 'BHP & Berkshire Hathaway (Retained Earnings Strategy)',
        principle: 'BHP balances cash dividends with retained earnings; Berkshire retained virtually all profits to compound value.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Retail & Retiree Shareholders',
        type: 'Stakeholder',
        impact: 'Balance desire for franked dividend income against long-term capital growth from retained profits.',
      },
    ],
    nesaFraming: {
      directive: 'Assess',
      judgement:
        'Retained profits are the cheapest, lowest-risk capital source for mature firms, though insufficient alone for mega-expansions.',
    },
    examPractice: {
      directive: 'Assess',
      question: 'Assess the use of retained profits as a source of business finance. (4 marks)',
      marks: 4,
      scaffold: [
        'Define retained profits (earnings not paid out as dividends).',
        'Assess advantages (no interest, no ownership dilution, strengthens solvency).',
        'Assess limitations (unavailable to loss-making startups, smaller dividend payouts).',
      ],
    },
  },
  {
    id: 'fin-external-debt',
    code: '2.2',
    groupId: 'influences',
    groupTitle: '2. Influences on Financial Management',
    syllabusTitle: 'External sources of finance — debt: short-term (overdraft, commercial bills, factoring) and long-term (mortgage, debentures, unsecured notes, leasing)',
    learnTo: 'Compare short-term and long-term external debt instruments and match each to business purpose.',
    nesaKeywords: ['Describe', 'Compare', 'Evaluate'],
    summary:
      'External debt provides borrowed funds with tax-deductible interest across short-term liquidity tools (<12 months) and long-term asset loans.',
    keyConcepts: [
      {
        heading: 'Short-Term Debt Borrowing (< 12 Months)',
        points: [
          'Bank Overdraft: Flexible facility allowing withdrawals beyond account balance up to an agreed cap at daily interest.',
          'Commercial Bills: Short-term written IOUs ($100k+, 30–180 days) issued by large firms for immediate working capital.',
          'Factoring: Selling accounts receivable to a factor firm at a discount (e.g. 90% cash now) for instant liquidity.',
        ],
      },
      {
        heading: 'Long-Term Debt Borrowing (> 12 Months)',
        points: [
          'Mortgage: Long-term loan secured directly against real property (land/warehouses) at lower interest rates.',
          'Debentures: Fixed-interest corporate loans backed by security over company assets—never issued by banks.',
          'Unsecured Notes: Higher-interest loans backed only by borrower creditworthiness with no asset collateral.',
          'Leasing: Paying regular rentals to use equipment/fleets without upfront purchase cost (operating vs financial lease).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Short-Term vs Long-Term External Debt Instruments',
      columns: ['Instrument', 'Term & Security', 'Best Business Purpose'],
      rows: [
        ['Overdraft', 'Short-term (<12m); variable high rate.', 'Bridging temporary seasonal cash-flow gaps.'],
        ['Commercial Bills', 'Short-term (30–180 days); $100k+.', 'Large-firm inventory or payroll working capital.'],
        ['Factoring', 'Immediate cash on invoices (with/without recourse).', 'Speeding up slow accounts receivable collections.'],
        ['Mortgage', 'Long-term (15–30 yrs); secured by property.', 'Purchasing warehouses, stores, or factories.'],
        ['Debentures', 'Long-term fixed rate; asset-secured.', 'Corporate expansion without issuing new shares.'],
        ['Unsecured Notes', 'Long-term; no asset security, highest rate.', 'Established firms with strong credit ratings.'],
        ['Leasing', 'Multi-year fixed rental payments.', 'Vehicles, IT, or machinery needing regular upgrades.'],
      ],
    },
    tensionAnalysis:
      'Factoring and overdrafts solve urgent cash shortfalls instantly, yet carry steep fees and interest that erode net profit margins.',
    legislationAndInstruments: [
      {
        name: 'Income Tax Assessment Act 1997 (Cth) — Interest Tax Shield',
        jurisdiction: 'Commonwealth',
        detail: 'Interest paid on business debt is tax-deductible, lowering the effective after-tax cost of borrowing.',
      },
    ],
    cases: [
      {
        citation: 'Qantas & Toll Group (Operating Leases & Corporate Bonds)',
        principle: 'Leases aircraft/trucks to preserve upfront cash while issuing fixed-rate debt notes for long-term assets.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Major Banks & Equipment Lessors',
        type: 'Stakeholder',
        impact: 'Impose strict debt-covenant ratios and asset collateral valuations before approving loans.',
      },
    ],
    nesaFraming: {
      directive: 'Compare',
      judgement:
        'Match debt maturity strictly to asset life—use overdrafts/factoring for short-term working capital and mortgages/leasing for long-term assets.',
    },
    examPractice: {
      directive: 'Compare',
      question: 'Compare two short-term and two long-term external debt sources available to a growing retail business. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain overdrafts (flexible day-to-day liquidity) vs factoring (selling receivables at a discount).',
        'Explain mortgages (property-secured long-term) vs leasing (renting equipment without capex).',
        'Compare cost, security, and suitability to asset lifespan.',
      ],
    },
  },
  {
    id: 'fin-external-equity',
    code: '2.3',
    groupId: 'influences',
    groupTitle: '2. Influences on Financial Management',
    syllabusTitle: 'External sources of finance — equity: ordinary shares (new issues, rights issues, placements, share purchase plans) and private equity',
    learnTo: 'Distinguish the four types of ordinary share issues and evaluate private equity funding.',
    nesaKeywords: ['Describe', 'Distinguish', 'Evaluate'],
    summary:
      'External equity raises permanent capital without compulsory interest repayments by selling ordinary public shares or private equity stakes.',
    keyConcepts: [
      {
        heading: 'Four Ways to Issue Ordinary Shares (Public Companies)',
        points: [
          'New Issue (IPO / Primary Issue): Shares sold for the first time via an ASX prospectus to raise fresh capital.',
          'Rights Issue: Pro-rata discounted shares offered strictly to existing shareholders in proportion to holdings.',
          'Placements: Fast allotment of shares directly to large institutional investors without a full prospectus.',
          'Share Purchase Plan (SPP): Discounted shares (up to $30k/holder) offered to existing retail investors brokerage-free.',
        ],
      },
      {
        heading: 'Private Equity',
        points: [
          'Private Equity Funding: Capital invested by private funds into unlisted firms in exchange for major ownership/board seats.',
          'Ownership Dilution Trade-off: Avoids debt interest and strengthens solvency, yet dilutes founder control permanently.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing Ordinary Share Issues & Private Equity',
      columns: ['Equity Type', 'Target Investors', 'Key Advantage & Requirement'],
      rows: [
        ['New Issue (IPO)', 'General public via ASX.', 'Massive capital scale; costly prospectus & ASIC rules.'],
        ['Rights Issue', 'Existing shareholders (pro-rata).', 'Preserves current ownership proportions at a discount.'],
        ['Placement', 'Institutions (super/investment funds).', 'Raises cash fast without prospectus; dilutes retail holders.'],
        ['Share Purchase Plan', 'Existing retail shareholders.', 'Cheap, brokerage-free top-up capped per shareholder.'],
        ['Private Equity', 'Private equity funds / venture capital.', 'Unlisted firms gain cash + expertise; sacrifices control.'],
      ],
    },
    tensionAnalysis:
      'Institutional placements raise emergency cash overnight without a prospectus, yet dilute small retail shareholders’ voting power.',
    legislationAndInstruments: [
      {
        name: 'Corporations Act 2001 (Cth) Ch 6D — Disclosure & Prospectus',
        jurisdiction: 'Commonwealth',
        detail: 'Requires ASIC-lodged prospectuses for public new issues while capping placements at 15% annually under ASX rules.',
      },
    ],
    cases: [
      {
        citation: 'Qantas (2020 Placement + Share Purchase Plan) & Canva (Private Equity)',
        principle: 'Qantas raised $1.4B via placement and SPP; unlisted Canva scaled via global private venture capital.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Retail Shareholder Associations (ASA)',
        type: 'Stakeholder',
        impact: 'Lobby companies to pair institutional placements with fair SPPs so retail investors are not diluted.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'External equity eliminates bankruptcy debt-repayment risk during downturns, at the permanent price of shared profits and diluted control.',
    },
    examPractice: {
      directive: 'Distinguish',
      question: 'Distinguish between a rights issue, a placement, and a share purchase plan as sources of equity finance. (6 marks)',
      marks: 6,
      scaffold: [
        'Define ordinary shares as permanent external equity without compulsory repayments.',
        'Distinguish rights issue (pro-rata existing holders), placement (direct to institutions, fast), and SPP (capped retail offer without prospectus).',
        'Evaluate dilution and speed implications.',
      ],
    },
  },
  {
    id: 'fin-institutions',
    code: '2.4',
    groupId: 'influences',
    groupTitle: '2. Influences on Financial Management',
    syllabusTitle: 'Financial institutions — banks, investment banks, finance companies, superannuation funds, life insurance companies, unit trusts and the Australian Securities Exchange (ASX)',
    learnTo: 'Explain the role of the seven syllabus financial institutions in channelling funds to businesses.',
    nesaKeywords: ['Describe', 'Explain'],
    summary:
      'Seven Australian financial institutions intermediate between savers and borrowers—supplying loans, underwriting, superannuation equity, and ASX share trading.',
    keyConcepts: [
      {
        heading: 'The Seven Syllabus Financial Institutions',
        points: [
          'Banks: Largest deposit-takers supplying overdrafts, commercial loans, mortgages, and payment systems (CBA, NAB).',
          'Investment Banks: Advise corporations on M&A, underwrite share IPOs, and arrange complex debt/derivatives (Macquarie).',
          'Finance Companies: Non-bank lenders offering higher-rate chattel mortgages, factoring, and equipment leases.',
          'Superannuation Funds: Pool compulsory worker savings (~11.5%+) into long-term ASX shares and property (AustralianSuper).',
          'Life Insurance Companies: Invest policy premiums into corporate bonds, property, and shares to cover future payouts.',
          'Unit Trusts: Pool smaller investors’ cash under a trustee into diversified property, equity, or cash assets.',
          'Australian Securities Exchange (ASX): Operates primary market (new IPO capital) and secondary market (trading existing shares).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Role of the Seven Financial Institutions',
      columns: ['Institution', 'Core Business Funding Role', 'Australian Example'],
      rows: [
        ['Banks', 'Overdrafts, business loans, mortgages.', 'CBA, Westpac, NAB, ANZ.'],
        ['Investment Banks', 'IPO underwriting, M&A advice, FX hedging.', 'Macquarie Group, Goldman Sachs.'],
        ['Finance Companies', 'Equipment leases, factoring, quick secured debt.', 'Pepper Money, FlexiGroup / Humm.'],
        ['Superannuation Funds', 'Long-term institutional equity & infrastructure buyers.', 'AustralianSuper, Hostplus.'],
        ['Life Insurance', 'Invests premiums in long-dated bonds & shares.', 'TAL, AIA Australia.'],
        ['Unit Trusts', 'Pooled managed property/share funds.', 'Vanguard / Charter Hall trusts.'],
        ['ASX', 'Primary IPO raising + secondary liquidity market.', 'ASX Limited (primary & secondary).'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'APRA Prudential Supervision & ASX Listing Rules',
        jurisdiction: 'Regulation',
        detail: 'APRA regulates bank/super capital adequacy while ASX enforces continuous market disclosure.',
      },
    ],
    cases: [
      {
        citation: 'Macquarie Group & AustralianSuper (Institutional Capital Flow)',
        principle: 'Macquarie underwrites corporate debt/equity raises while super funds anchor large ASX placements.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'APRA & Retail Depositors',
        type: 'Regulator',
        impact: 'Demand prudent lending standards so bank deposits and retirement savings remain secure.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Australia’s $3.9T+ superannuation pool and ASX primary/secondary markets give listed firms deep access to long-term equity capital.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain the distinct roles of investment banks, superannuation funds, and the ASX in financing Australian businesses. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain investment banks (underwriting IPOs, M&A advice, bespoke corporate debt).',
        'Explain superannuation funds (investing compulsory retirement pools into corporate equity/bonds).',
        'Explain the ASX (distinguishing primary market capital raising from secondary share liquidity).',
      ],
    },
  },
  {
    id: 'fin-government',
    code: '2.5',
    groupId: 'influences',
    groupTitle: '2. Influences on Financial Management',
    syllabusTitle: 'Influence of government — Australian Securities and Investments Commission (ASIC), company taxation',
    learnTo: 'Analyse how ASIC regulation and Australian company taxation influence business financial decisions.',
    nesaKeywords: ['Describe', 'Explain', 'Analyse'],
    summary:
      'The Australian Government shapes financial management via ASIC’s corporate enforcement and compulsory company taxation.',
    keyConcepts: [
      {
        heading: 'ASIC & Company Taxation',
        points: [
          'ASIC Mandate: Independent statutory watchdog enforcing the Corporations Act 2001 across disclosure, reporting, and directors.',
          'ASIC Market Protection: Investigates fraud, insider trading, and insolvent trading—protecting investor confidence.',
          'Company Tax Rates: Flat federal tax on taxable profits—30% standard corporate rate or 25% for base-rate SMEs (<$50M).',
          'Tax Planning Impact: Reduces net retained profit yet lowers debt cost via tax-deductible interest and depreciation.',
        ],
      },
    ],
    tensionAnalysis:
      'Higher corporate tax compliance cuts immediate distributable cash, yet ASIC enforcement lowers borrowing risk premia by preserving market trust.',
    legislationAndInstruments: [
      {
        name: 'Corporations Act 2001 (Cth) & Company Tax Formula',
        jurisdiction: 'Commonwealth',
        detail: 'Corporate Tax = Taxable Profit × 30% (or 25% if aggregated turnover < $50M). ASIC penalises reporting breaches.',
      },
      {
        name: 'Worked Example — Company Tax & Debt Tax Shield',
        jurisdiction: 'Worked Example',
        detail: 'If a large firm earns $2,000,000 profit before tax at 30%, Tax Paid = $600,000 and Net Profit After Tax = $1,400,000. Deductible interest of $100,000 lowers tax by $30,000.',
      },
    ],
    cases: [
      {
        citation: 'ASIC v Cassimatis / Star Entertainment Inquiries',
        principle: 'Demonstrates ASIC enforcing strict director duties and continuous financial disclosure standards.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ATO & Governance Institute of Australia',
        type: 'Regulator',
        impact: 'Audit multinational profit-shifting and train company boards on statutory tax and ASIC compliance.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'ASIC’s strict transparency rules lift compliance costs, yet lower Australia’s cost of capital by reassuring global investors.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how ASIC and company taxation influence financial management decisions. (4 marks)',
      marks: 4,
      scaffold: [
        'Explain ASIC’s role under the Corporations Act (monitoring reporting, fraud, insolvent trading).',
        'Explain company tax (30% standard / 25% base-rate SME, paid on taxable profits, interest tax-deductibility).',
      ],
    },
  },
  {
    id: 'fin-global-influences',
    code: '2.6',
    groupId: 'influences',
    groupTitle: '2. Influences on Financial Management',
    syllabusTitle: 'Global market influences — economic outlook, availability of funds, interest rates',
    learnTo: 'Analyse how global economic outlook, fund availability, and foreign interest rates affect Australian business finance.',
    nesaKeywords: ['Explain', 'Analyse'],
    summary:
      'Global economic conditions—economic outlook, international fund availability, and offshore interest rates—directly alter Australian borrowing cost and demand.',
    keyConcepts: [
      {
        heading: 'Three Interlinked Global Influences',
        points: [
          'Global Economic Outlook: Projected world GDP growth drives export demand, revenue forecasts, and capex confidence.',
          'Availability of Funds: Ease with which banks and firms tap global credit markets (freezes sharply during crises like GFC).',
          'Global Interest Rates: Overseas central bank rates (US Fed, ECB) influence local borrowing costs and AUD exchange movements.',
        ],
      },
    ],
    tensionAnalysis:
      'Borrowing offshore at lower US or Japanese interest rates saves interest initially, yet exposes firms to sudden exchange-rate losses.',
    legislationAndInstruments: [
      {
        name: 'Global Liquidity & Rate Transmission',
        jurisdiction: 'International',
        detail: 'Australian banks fund ~25–30% of wholesale lending offshore; global rate hikes immediately raise local debt costs.',
      },
    ],
    cases: [
      {
        citation: '2008 GFC & 2022–24 Global Inflation Tightening',
        principle: 'Tight global liquidity and coordinated Fed/RBA rate hikes drove up Australian corporate debt servicing costs.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'IMF, World Bank & US Federal Reserve',
        type: 'IGO / Body',
        impact: 'Shape global growth expectations and benchmark sovereign interest-rate cycles.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'Uncontrolled global credit freezes and foreign rate spikes require Australian firms to maintain conservative gearing and diversified funding.',
    },
    examPractice: {
      directive: 'Analyse',
      question: 'Analyse how global economic outlook, availability of funds, and interest rates influence financial management. (6 marks)',
      marks: 6,
      scaffold: [
        'Analyse global economic outlook (export sales confidence vs cautious cash hoarding in downturns).',
        'Analyse availability of funds (global credit ease vs GFC-style freezes).',
        'Analyse interest rates (cheaper overseas rates vs FX risk and rising debt repayments).',
      ],
    },
  },

  // =========================================================================
  // 3. PROCESSES OF FINANCIAL MANAGEMENT
  // =========================================================================
  {
    id: 'fin-planning-implementing',
    code: '3.1',
    groupId: 'processes',
    groupTitle: '3. Processes of Financial Management',
    syllabusTitle: 'Planning and implementing — financial needs, budgets, record systems, financial risks, financial controls',
    learnTo: 'Explain the five components of financial planning and implementing.',
    nesaKeywords: ['Describe', 'Explain'],
    summary:
      'Financial planning translates strategic goals into needs estimates, operating/financial budgets, accurate records, risk mitigation, and internal controls.',
    keyConcepts: [
      {
        heading: 'Five Planning & Implementing Elements',
        points: [
          'Financial Needs: Determines required capital across business size, current PLC phase, and expansion plans.',
          'Budgets: Quantifies expected cash, operating (sales/COGS/expenses), and project (capex/R&D) plans in dollar terms.',
          'Record Systems: Automated accounting software (Xero, MYOB) ensuring reliable, error-free, timely transaction tracking.',
          'Financial Risks: Evaluates theft, bad debts, liquidity failure, and FX/rate shocks—mitigated via cash reserves and insurance.',
          'Financial Controls: Policies preventing fraud and waste—separation of duties, spending caps, stock checks, and variance audits.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Three NESA Budget Categories',
      columns: ['Budget Type', 'What It Tracks', 'Specific Examples'],
      rows: [
        ['Operating Budgets', 'Day-to-day revenue & running costs.', 'Sales, production, raw materials, labour, COGS budgets.'],
        ['Project Budgets', 'Long-term capital expenditure & assets.', 'New factory build, R&D lab, IT fleet upgrade.'],
        ['Financial Budgets', 'Liquidity & overall financial position.', 'Cash flow budget, budgeted income statement & balance sheet.'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'Corporations Act 2001 s 286 — Financial Records Rule',
        jurisdiction: 'Commonwealth',
        detail: 'Requires companies to keep written financial records accurately explaining transactions for 7 years.',
      },
    ],
    cases: [
      {
        citation: 'Xero & Woolworths Variance Budgeting',
        principle: 'Cloud record systems track weekly store budget variances to flag theft, spoilage, or wage blowouts immediately.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'CPA Australia & Chartered Accountants ANZ',
        type: 'Stakeholder',
        impact: 'Set internal control best practices such as dual payment sign-off and independent cash reconciliations.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Budgets and record systems only protect profitability when backed by strict financial controls like separation of duties.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how budgets, record systems, and financial controls assist a business in implementing financial plans. (6 marks)',
      marks: 6,
      scaffold: [
        'Outline the three budget categories (operating, project, financial) as control benchmarks.',
        'Explain record systems (accuracy, timeliness, Xero/MYOB) and financial risk management.',
        'Explain financial controls (separation of duties, authorisation limits, asset protection).',
      ],
    },
  },
  {
    id: 'fin-debt-vs-equity',
    code: '3.2',
    groupId: 'processes',
    groupTitle: '3. Processes of Financial Management',
    syllabusTitle: 'Debt and equity financing — advantages and disadvantages of each, and matching terms and source of finance to business purpose',
    learnTo: 'Evaluate debt versus equity financing and justify matching funding terms to business purpose.',
    nesaKeywords: ['Compare', 'Justify', 'Evaluate'],
    summary:
      'Businesses choose between debt and equity by weighing tax-deductible interest and retained control against solvency risk and ownership dilution, strictly matching terms to asset life.',
    keyConcepts: [
      {
        heading: 'Debt vs Equity Trade-Offs & Matching Principle',
        points: [
          'Debt Advantages: Readily available, zero ownership dilution, fixed timeline, and tax-deductible interest payments.',
          'Debt Disadvantages: Compulsory principal/interest repayments regardless of profit, security risk, and higher gearing.',
          'Equity Advantages: No compulsory repayments or maturity date, lowers gearing/bankruptcy risk, strengthens cash flow.',
          'Equity Disadvantages: Permanent ownership dilution, dividends not tax-deductible, and slower/costlier share issue process.',
          'Matching Principle: Short-term assets (stock) require short-term debt (overdraft); long-term assets require long-term debt/equity.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Evaluating Debt vs Equity Financing',
      columns: ['Criterion', 'Debt Financing', 'Equity Financing'],
      rows: [
        ['Ownership & Control', 'Retained 100% by owners.', 'Diluted across new shareholders / PE.'],
        ['Repayments', 'Compulsory principal + interest.', 'Discretionary dividends only when profitable.'],
        ['Tax Treatment', 'Interest is tax-deductible.', 'Dividends paid out of after-tax profit.'],
        ['Risk & Solvency', 'Increases gearing & insolvency risk.', 'Lowers gearing; cushions downturns.'],
      ],
    },
    tensionAnalysis:
      'Funding a 15-year factory using a short-term bank overdraft breaches the matching principle and triggers severe liquidity distress.',
    legislationAndInstruments: [
      {
        name: 'Matching Principle Rule',
        jurisdiction: 'Framework',
        detail: 'Match loan duration to asset earning life: short-term needs → short-term debt; fixed assets → mortgage/lease/equity.',
      },
    ],
    cases: [
      {
        citation: 'BHP (Conservative Debt) vs Startup Equity Raises',
        principle: 'Mature cash-rich miners use low-cost tax-deductible bonds; high-risk startups rely on equity to avoid loan defaults.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Bank Credit Officers & Equity Analysts',
        type: 'Stakeholder',
        impact: 'Penalise businesses that mismatch short-term credit lines with long-term capital purchases.',
      },
    ],
    nesaFraming: {
      directive: 'Justify',
      judgement:
        'A balanced capital structure exploits debt’s tax shield when cash flows are stable, while matching loan terms strictly to asset lifespans.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate debt and equity financing for a business planning to purchase a $4 million warehouse, applying the matching principle. (6 marks)',
      marks: 6,
      scaffold: [
        'Compare advantages/disadvantages of debt (tax shield, no dilution vs compulsory interest, gearing) and equity (no compulsory payout vs dilution).',
        'Apply the matching principle: a $4M long-term property must match long-term finance (mortgage or share issue), never an overdraft.',
      ],
    },
  },
  {
    id: 'fin-monitoring-statements',
    code: '3.3',
    groupId: 'processes',
    groupTitle: '3. Processes of Financial Management',
    syllabusTitle: 'Monitoring and controlling — cash flow statement, income statement, balance sheet',
    learnTo: 'Interpret and construct cash flow statements, income statements, and balance sheets.',
    nesaKeywords: ['Calculate', 'Explain', 'Analyse'],
    summary:
      'Three core financial statements monitor cash movements (Cash Flow), trading profit (Income Statement), and financial position (Balance Sheet).',
    keyConcepts: [
      {
        heading: 'The Three Primary Financial Statements',
        points: [
          'Cash Flow Statement: Shows cash inflows/outflows over time split into Operating, Investing, and Financing activities.',
          'Income Statement: Summarises trading Revenue, COGS, Gross Profit, Expenses, and Net Profit over an accounting period.',
          'Balance Sheet: Snapshot on one date showing Assets = Liabilities + Owners’ Equity (verifies liquidity and solvency).',
          'Current vs Non-Current Split: Current items convert or fall due within 12 months; non-current items exceed 12 months.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing the Three Financial Statements',
      columns: ['Statement', 'Time Scope', 'Core Structure & Insight'],
      rows: [
        ['Cash Flow Statement', 'Period of time (month/year).', 'Operating + Investing + Financing cash = Closing Cash.'],
        ['Income Statement', 'Period of time (12 months).', 'Sales − COGS = Gross Profit; GP − Expenses = Net Profit.'],
        ['Balance Sheet', 'Single point in time (30 June).', 'Assets = Liabilities + Owners’ Equity (net worth & gearing).'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'Core Financial Statement Formulas',
        jurisdiction: 'Formula',
        detail: 'COGS = Opening Stock + Purchases − Closing Stock. Gross Profit = Sales − COGS. Net Profit = Gross Profit − Expenses. Closing Cash = Opening Cash + Cash Inflows − Cash Outflows. Assets = Liabilities + Owners’ Equity.',
      },
      {
        name: 'Worked Example — Income Statement & Cash Flow Figures',
        jurisdiction: 'Worked Example',
        detail: 'Sales = $800,000; Opening Stock = $60,000 + Purchases $440,000 − Closing Stock $100,000 → COGS = $400,000 → Gross Profit = $400,000. Less Expenses $260,000 → Net Profit = $140,000.',
      },
    ],
    cases: [
      {
        citation: 'Dick Smith Electronics (2016 Collapse — Profit vs Cash)',
        principle: 'Reported positive accounting paper profits while operating cash flows collapsed amid bloated unsaleable inventory.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'AASB (Australian Accounting Standards Board)',
        type: 'Regulator',
        impact: 'Mandates standardised formats across ASX-listed cash flow, income, and balance sheet reports.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'Managers must read all three statements together—an income statement can show accounting profit even while cash flow turns fatally negative.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how a business uses the cash flow statement, income statement, and balance sheet to monitor performance. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain Cash Flow Statement (operating/investing/financing inflows vs outflows; closing cash).',
        'Explain Income Statement (Sales, COGS, Gross Profit, Expenses, Net Profit over a period).',
        'Explain Balance Sheet (Assets = Liabilities + Equity snapshot on one date; liquidity/solvency).',
      ],
    },
  },
  {
    id: 'fin-ratios-liquidity-gearing',
    code: '3.4',
    groupId: 'processes',
    groupTitle: '3. Processes of Financial Management',
    syllabusTitle: 'Financial ratios — liquidity (current ratio) and gearing (debt to equity ratio)',
    learnTo: 'Calculate and interpret the current ratio and debt-to-equity ratio against industry benchmarks.',
    nesaKeywords: ['Calculate', 'Analyse', 'Evaluate'],
    summary:
      'Liquidity (Current Ratio) tests ability to pay debts within 12 months, while Gearing (Debt-to-Equity) measures long-term financial leverage and solvency.',
    keyConcepts: [
      {
        heading: 'Liquidity & Gearing Ratios',
        points: [
          'Current Ratio (Liquidity): Current Assets ÷ Current Liabilities; benchmark ~2:1 shows comfortable short-term safety.',
          'Too Low vs Too High Liquidity: Under 1:1 risks immediate cash default; over 3:1 suggests idle cash earning low returns.',
          'Debt-to-Equity Ratio (Gearing): Total Liabilities ÷ Total Equity; benchmark <1:1 (<100%) for SMEs, up to ~1.5:1 large firms.',
          'High Gearing Impact: Amplifies ROE in booms via leverage, yet creates severe interest-default risk during rate hikes.',
        ],
      },
    ],
    tensionAnalysis:
      'Raising gearing boosts potential owner returns without diluting equity, yet threatens solvency if earnings fall or RBA rates climb.',
    legislationAndInstruments: [
      {
        name: 'Current Ratio & Debt-to-Equity Formulas',
        jurisdiction: 'Formula',
        detail: 'Current Ratio = Current Assets ÷ Current Liabilities (expressed X:1). Debt to Equity Ratio = Total Liabilities ÷ Total Equity (expressed % or X:1).',
      },
      {
        name: 'Worked Example — Liquidity & Gearing Calculation',
        jurisdiction: 'Worked Example',
        detail: 'CA = $360,000, CL = $200,000 → Current Ratio = 360,000 ÷ 200,000 = 1.8:1 (acceptable liquidity). Total Liabilities = $900,000, Total Equity = $600,000 → Debt-to-Equity = 900,000 ÷ 600,000 = 1.5:1 (or 150%, moderately high gearing).',
      },
    ],
    cases: [
      {
        citation: 'Supermarkets vs Airlines (Benchmark Context)',
        principle: 'Woolworths safely runs near ~0.7–0.9:1 Current Ratio due to rapid daily cash stock turnover, unlike manufacturers.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Commercial Banks & Credit Agencies',
        type: 'Stakeholder',
        impact: 'Include minimum Current Ratio and maximum Debt-to-Equity covenants in corporate loan contracts.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Always interpret liquidity and gearing against industry turnover speed—supermarkets tolerate lower Current Ratios than slow-stock manufacturers.',
    },
    examPractice: {
      directive: 'Calculate',
      question: 'Given Current Assets $240,000, Current Liabilities $160,000, Total Liabilities $500,000, and Total Equity $400,000, calculate and comment on liquidity and gearing. (4 marks)',
      marks: 4,
      scaffold: [
        'Current Ratio = 240,000 ÷ 160,000 = 1.5:1 (satisfactory short-term liquidity, slightly below 2:1 benchmark).',
        'Debt to Equity = 500,000 ÷ 400,000 = 1.25:1 or 125% (more debt than equity; moderate-high gearing risk).',
      ],
    },
  },
  {
    id: 'fin-ratios-profitability',
    code: '3.5',
    groupId: 'processes',
    groupTitle: '3. Processes of Financial Management',
    syllabusTitle: 'Financial ratios — profitability (gross profit ratio, net profit ratio, return on equity ratio)',
    learnTo: 'Calculate and evaluate gross profit ratio, net profit ratio, and return on equity ratio.',
    nesaKeywords: ['Calculate', 'Analyse', 'Evaluate'],
    summary:
      'Three profitability ratios track trading markup (Gross Profit), expense control (Net Profit), and owner investment return (Return on Equity).',
    keyConcepts: [
      {
        heading: 'The Three NESA Profitability Ratios',
        points: [
          'Gross Profit Ratio: (Gross Profit ÷ Sales) × 100; measures trading markup and COGS/supplier pricing efficiency.',
          'Net Profit Ratio: (Net Profit ÷ Sales) × 100; shows cents of final profit kept per sales dollar after all expenses.',
          'Return on Equity (ROE): (Net Profit ÷ Total Equity) × 100; measures owner profit return vs alternative investments.',
          'Diagnostic Gap: High Gross Profit paired with low Net Profit pinpoints bloated operating wages, rent, or marketing.',
        ],
      },
    ],
    tensionAnalysis:
      'Cutting retail prices to grow sales volume lifts revenue quickly, yet shrinks Gross and Net Profit ratios per unit sold.',
    legislationAndInstruments: [
      {
        name: 'Three Profitability Ratio Formulas',
        jurisdiction: 'Formula',
        detail: 'Gross Profit Ratio = (Gross Profit ÷ Sales) × 100. Net Profit Ratio = (Net Profit ÷ Sales) × 100. Return on Equity = (Net Profit ÷ Total Equity) × 100.',
      },
      {
        name: 'Worked Example — Profitability Ratios Calculation',
        jurisdiction: 'Worked Example',
        detail: 'Sales = $1,000,000, Gross Profit = $420,000, Net Profit = $120,000, Total Equity = $600,000. GP Ratio = (420k ÷ 1,000k) × 100 = 42%. NP Ratio = (120k ÷ 1,000k) × 100 = 12%. ROE = (120k ÷ 600k) × 100 = 20%.',
      },
    ],
    cases: [
      {
        citation: 'JB Hi-Fi vs Luxury Retail (Volume vs Margin Model)',
        principle: 'JB Hi-Fi earns a slim ~3.5% Net Profit Ratio yet achieves >30% ROE via high stock turnover and lean stores.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Equity Analysts & Shareholders',
        type: 'Stakeholder',
        impact: 'Compare corporate ROE directly against bank term-deposit and ASX market benchmarks (~10–15%+).',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Compare Gross Profit vs Net Profit ratios side-by-side to isolate whether margin problems stem from COGS/pricing or overhead expenses.',
    },
    examPractice: {
      directive: 'Analyse',
      question: 'A firm’s Gross Profit Ratio rose from 38% to 44% while its Net Profit Ratio fell from 14% to 9%. Analyse what this indicates and recommend two improvements. (5 marks)',
      marks: 5,
      scaffold: [
        'Explain GP improvement (cheaper COGS or higher selling prices).',
        'Explain why NP fell simultaneously (operating expenses—wages, rent, marketing, interest—grew faster than sales).',
        'Recommend expense minimisation/cost centres and reviewing expense ratio.',
      ],
    },
  },
  {
    id: 'fin-ratios-efficiency-comparative',
    code: '3.6',
    groupId: 'processes',
    groupTitle: '3. Processes of Financial Management',
    syllabusTitle: 'Financial ratios — efficiency (expense ratio, accounts receivable turnover ratio) and comparative ratio analysis',
    learnTo: 'Calculate efficiency ratios including debtor collection days, and apply comparative ratio analysis.',
    nesaKeywords: ['Calculate', 'Analyse', 'Compare'],
    summary:
      'Efficiency ratios track operating cost discipline (Expense Ratio) and credit collection speed (AR Turnover), interpreted via three comparative benchmarks.',
    keyConcepts: [
      {
        heading: 'Efficiency Ratios & Comparative Analysis',
        points: [
          'Expense Ratio: (Total Expenses ÷ Sales) × 100; lower percentages prove tighter operational cost discipline.',
          'Accounts Receivable Turnover: Sales ÷ Accounts Receivable; shows how many times annually credit debtors pay up.',
          'Average Collection Period: 365 ÷ Accounts Receivable Turnover; converts turnover ratio into exact average debtor days.',
          'Comparative Ratio Analysis: Evaluates ratios (1) over different time periods, (2) against industry standards, and (3) with similar peers.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Three Pillars of Comparative Ratio Analysis',
      columns: ['Comparison Type', 'What It Compares', 'Why Needed for Full Marks'],
      rows: [
        ['Over Different Time Periods', 'Current year vs past 3–5 years.', 'Spots improving or deteriorating financial trends early.'],
        ['Against Industry Standards', 'Firm vs ABS/sector averages.', 'Judges whether 1.2:1 liquidity is risky or normal in that industry.'],
        ['With Similar Businesses', 'Firm vs direct peer competitor.', 'Benchmarks relative competitive performance (e.g. Coles vs Woolworths).'],
      ],
    },
    legislationAndInstruments: [
      {
        name: 'Efficiency & Debtor Days Formulas',
        jurisdiction: 'Formula',
        detail: 'Expense Ratio = (Total Expenses ÷ Sales) × 100. AR Turnover = Sales ÷ Accounts Receivable. Debtor Collection Days = 365 ÷ AR Turnover.',
      },
      {
        name: 'Worked Example — Efficiency Ratios Calculation',
        jurisdiction: 'Worked Example',
        detail: 'Sales = $730,000, Expenses = $182,500, Accounts Receivable = $73,000. Expense Ratio = (182.5k ÷ 730k) × 100 = 25%. AR Turnover = 730k ÷ 73k = 10 times/yr → 365 ÷ 10 = 36.5 days (slow if credit terms are 30 days).',
      },
    ],
    cases: [
      {
        citation: 'Coles vs Woolworths (Peer & Time-Series Benchmarking)',
        principle: 'Analysts compare Coles and Woolworths expense ratios year-on-year to judge warehouse automation savings.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Management Consultants & Auditors',
        type: 'Stakeholder',
        impact: 'Compare debtor collection days directly against stated 14- or 30-day invoice payment terms.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'A raw ratio is meaningless in isolation—always convert AR turnover into days (365 ÷ ratio) and benchmark across time, standards, and peers.',
    },
    examPractice: {
      directive: 'Calculate',
      question: 'Sales are $912,500 and Accounts Receivable are $125,000 on 30-day credit terms. Calculate AR turnover and average collection days, and assess credit efficiency. (4 marks)',
      marks: 4,
      scaffold: [
        'AR Turnover = $912,500 ÷ $125,000 = 7.3 times per year.',
        'Collection Days = 365 ÷ 7.3 = 50 days.',
        'Assess: 50 days significantly exceeds 30-day terms, tying up working capital and risking bad debts.',
      ],
    },
  },
  {
    id: 'fin-limitations-reports',
    code: '3.7',
    groupId: 'processes',
    groupTitle: '3. Processes of Financial Management',
    syllabusTitle: 'Limitations of financial reports — normalised earnings, capitalising expenses, valuing assets, timing issues, debt repayments, notes to the financial statements',
    learnTo: 'Critically evaluate six key limitations that can distort financial statements and ratio interpretations.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'Six accounting practices—normalised earnings, capitalised expenses, asset valuation, timing gaps, hidden debt terms, and fine-print notes—can distort reported health.',
    keyConcepts: [
      {
        heading: 'Six Syllabus Limitations of Financial Reports',
        points: [
          'Normalised Earnings: Adjusting out one-off windfalls or disasters (land sales, floods) can be biased to flatter profit.',
          'Capitalising Expenses: Recording R&D or maintenance as Balance Sheet assets instead of Income Statement costs inflates short-term profit.',
          'Valuing Assets: Historical cost ignores inflation, while market appraisals/intangibles (goodwill, brands) are subjective.',
          'Timing Issues: Delaying invoices or recognising seasonal revenue across 30 June skews single-year performance.',
          'Debt Repayments: Balance Sheets omit loan repayment dates, rollover terms, or off-balance-sheet guarantees.',
          'Notes to Financial Statements: Crucial accounting policies, lease terms, and contingent liabilities sit buried in fine print.',
        ],
      },
    ],
    comparisonTable: {
      title: 'How the Six Limitations Distort Financial Analysis',
      columns: ['Limitation', 'Accounting Distortion', 'Analytical Risk'],
      rows: [
        ['Normalised Earnings', 'Strips out "unusual" gains or losses.', 'Management may exclude recurring restructuring losses.'],
        ['Capitalising Expenses', 'Treats operating costs as long-term assets.', 'Artificially boosts current Net Profit & ROE.'],
        ['Valuing Assets', 'Historical cost vs subjective goodwill estimates.', 'Understates appreciated land or inflates asset worth.'],
        ['Timing Issues', 'Shifting sales/costs around 30 June cut-off.', 'Makes a single year appear stronger or weaker than true.'],
        ['Debt Repayments', 'Missing maturity dates and loan covenants.', 'Hides imminent refinancing or default pressure.'],
        ['Notes to Statements', 'Buries methods & contingencies in dense text.', 'Surface ratio checks miss off-balance-sheet liabilities.'],
      ],
    },
    tensionAnalysis:
      'Capitalising software or R&D spreads costs over future years legitimately, yet abusive capitalisation masked collapse in scandals like WorldCom.',
    legislationAndInstruments: [
      {
        name: 'Australian Accounting Standards (AASB) & Historical Cost Rule',
        jurisdiction: 'Regulation',
        detail: 'Permits either cost or revaluation models while requiring full disclosure of valuation assumptions in Notes.',
      },
    ],
    cases: [
      {
        citation: 'Qantas / Virgin Goodwill Impairments & WorldCom',
        principle: 'WorldCom fraudulently capitalised operating line expenses as assets; airlines regularly write down intangible goodwill.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Forensic Analysts & Institutional Investors',
        type: 'Stakeholder',
        impact: 'Always read the Notes to the Financial Statements before trusting headline Net Profit or Debt-to-Equity ratios.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Headline statements never tell the full truth—investors must scrutinise the Notes, cash flows, and multi-year trends to uncover distortions.',
    },
    examPractice: {
      directive: 'Explain',
      question: 'Explain how capitalising expenses, valuing assets, and timing issues limit the usefulness of financial reports. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain capitalising expenses (recording expenses as assets inflates Net Profit and assets).',
        'Explain valuing assets (historical cost vs current market value; subjective goodwill/intangibles).',
        'Explain timing issues (revenue/expense cut-off around 30 June distorting single-period profit).',
      ],
    },
  },
  {
    id: 'fin-ethical-issues',
    code: '3.8',
    groupId: 'processes',
    groupTitle: '3. Processes of Financial Management',
    syllabusTitle: 'Ethical issues related to financial reports',
    learnTo: 'Evaluate ethical responsibilities in financial reporting including audits, record keeping, and GST compliance.',
    nesaKeywords: ['Discuss', 'Evaluate'],
    summary:
      'Ethical financial reporting goes beyond technical legality via independent audited accounts, honest record keeping, accurate GST/tax reporting, and transparent disclosures.',
    keyConcepts: [
      {
        heading: 'Core Ethical Financial Reporting Practices',
        points: [
          'Audited Accounts: Independent external verification—internal, management, and mandatory external audits check true fairness.',
          'Record Keeping Honesty: Recording every cash transaction transparently rather than keeping "off-the-books" cash receipts.',
          'Reporting Practices & Stakeholders: Presenting truthful asset values and profit trends without misleading shareholders or banks.',
          'GST & Tax Compliance: Remitting collected 10% Goods and Services Tax (BAS) honestly and avoiding aggressive profit-shifting.',
        ],
      },
    ],
    tensionAnalysis:
      'Window-dressing year-end profits lifts executive bonuses and share prices briefly, yet triggers ASIC bans and catastrophic reputational collapse.',
    legislationAndInstruments: [
      {
        name: 'Corporations Act 2001 s 301 & A New Tax System (GST) Act 1999',
        jurisdiction: 'Commonwealth',
        detail: 'Mandates external financial audits for public/large companies and accurate quarterly BAS GST remittance to the ATO.',
      },
    ],
    cases: [
      {
        citation: 'ABC Learning Centres & PwC Australia Governance Reforms',
        principle: 'ABC Learning collapsed amid aggressive accounting valuations; PwC tax-leak fallout tightened ethical audit scrutiny.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ATO, ASIC & Investigative Financial Media (AFR)',
        type: 'Media',
        impact: 'Expose tax minimisation, audit conflicts of interest, and inflated corporate earnings publicly.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Independent external audits and transparent reporting are essential to preserve capital-market trust, even though audits add compliance cost.',
    },
    examPractice: {
      directive: 'Discuss',
      question: 'Discuss the role of audited accounts and ethical reporting practices in maintaining stakeholder confidence. (5 marks)',
      marks: 5,
      scaffold: [
        'Define internal, management, and independent external audits.',
        'Discuss honest record keeping, GST compliance, and avoiding deceptive window-dressing.',
        'Weigh audit compliance costs against investor trust and ASIC penalties.',
      ],
    },
  },

  // =========================================================================
  // 4. FINANCIAL MANAGEMENT STRATEGIES
  // =========================================================================
  {
    id: 'fin-cash-flow-mgmt',
    code: '4.1',
    groupId: 'strategies',
    groupTitle: '4. Financial Management Strategies',
    syllabusTitle: 'Cash flow management — cash flow statements, distribution of payments, discounts for early payment, factoring',
    learnTo: 'Evaluate cash flow management strategies to prevent temporary liquidity shortfalls.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'Cash flow management synchronises cash inflows and outflows using cash flow statements, payment distribution, early-payment discounts, and factoring.',
    keyConcepts: [
      {
        heading: 'Cash Flow Management Strategies',
        points: [
          'Cash Flow Statements (Forecasting): Maps monthly cash inflows vs outflows to pinpoint seasonal shortfalls weeks ahead.',
          'Distribution of Payments: Spreads major annual bills (tax, insurance, leases) monthly so outflows do not cluster.',
          'Discounts for Early Payment: Offers credit customers e.g. "2/10, net 30" (2% off if paid within 10 days) to speed inflows.',
          'Factoring: Sells unpaid invoices to a specialist factor for immediate ~85–90% cash without waiting 30–60 days.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Evaluating Cash Flow Management Strategies',
      columns: ['Strategy', 'Cash Flow Benefit', 'Cost or Trade-Off'],
      rows: [
        ['Cash Flow Statements', 'Spots upcoming cash deficits early.', 'Requires accurate sales & timing forecasts.'],
        ['Distribution of Payments', 'Smooths large lump-sum cash drains.', 'Requires supplier negotiation; may incur small admin fees.'],
        ['Early-Payment Discounts', 'Accelerates debtor cash inflows.', 'Reduces profit margin by the % discount offered.'],
        ['Factoring', 'Instant cash & outsources collections.', 'Factor keeps ~5–15% commission; recourse risk if unpaid.'],
      ],
    },
    tensionAnalysis:
      'Early-payment discounts and factoring turn slow invoices into immediate cash liquidity, yet directly reduce Net Profit margins.',
    legislationAndInstruments: [
      {
        name: 'Credit Trade Terms ("2/10, Net 30")',
        jurisdiction: 'Framework',
        detail: 'Buyers receive a 2% invoice discount if settled inside 10 days; full balance falls due in 30 days.',
      },
    ],
    cases: [
      {
        citation: 'B2B Construction & Wholesale Firms (Factoring & Payment Spread)',
        principle: 'Subcontractors factor progress invoices during peak payroll months while negotiating staged supplier payments.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Australian Small Business & Family Enterprise Ombudsman (ASBFEO)',
        type: 'Regulator',
        impact: 'Pressures large corporations to pay small SME suppliers within 20–30 days to protect cash flow.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Use distribution of payments first as a zero-cost timing fix; reserve early-payment discounts and factoring for urgent liquidity shortfalls.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate three strategies a business can implement to overcome recurring monthly cash flow shortages. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain distribution of payments (smoothing lumpy bills, low cost).',
        'Evaluate discounts for early payment (faster inflows vs margin loss).',
        'Evaluate factoring (immediate cash vs steep fee and customer relationship risk), guided by cash flow statements.',
      ],
    },
  },
  {
    id: 'fin-working-capital-mgmt',
    code: '4.2',
    groupId: 'strategies',
    groupTitle: '4. Financial Management Strategies',
    syllabusTitle: 'Working capital management — control of current assets (cash, receivables, inventories), control of current liabilities (payables, loans, overdrafts), leasing, sale and lease back',
    learnTo: 'Calculate net working capital and evaluate asset, liability, leasing, and sale-and-lease-back strategies.',
    nesaKeywords: ['Calculate', 'Explain', 'Evaluate'],
    summary:
      'Working capital management optimises current assets and current liabilities—backed by leasing and sale-and-lease-back—to fund daily operations.',
    keyConcepts: [
      {
        heading: 'Control of Current Assets & Current Liabilities',
        points: [
          'Control of Cash: Cash budgets keep enough liquidity for bills while investing excess cash in short-term deposits.',
          'Control of Receivables: Credit checks, strict 14–30 day limits, automated reminders, and factoring curb slow payers.',
          'Control of Inventories: Just-in-Time (JIT), barcoding, and regular stocktakes prevent overstocking and spoilage.',
          'Control of Payables & Overdrafts: Stretching supplier credit up to due date (without penalty) while minimising costly overdrafts.',
        ],
      },
      {
        heading: 'Leasing & Sale and Lease Back',
        points: [
          'Leasing Strategy: Rents vehicles/machinery for fixed tax-deductible payments instead of tying up working capital.',
          'Sale and Lease Back: Sells owned land/buildings to an investor for a cash injection, then leases them back long-term.',
        ],
      },
    ],
    tensionAnalysis:
      'Sale and lease back injects millions into immediate working capital and cuts debt, yet forfeits future property capital gains and adds rent.',
    legislationAndInstruments: [
      {
        name: 'Net Working Capital Formula',
        jurisdiction: 'Formula',
        detail: 'Net Working Capital = Current Assets − Current Liabilities. Working Capital Ratio (Current Ratio) = CA ÷ CL.',
      },
      {
        name: 'Worked Example — Working Capital Calculation',
        jurisdiction: 'Worked Example',
        detail: 'If Current Assets = $480,000 and Current Liabilities = $300,000, Net Working Capital = $180,000 and Working Capital Ratio = 1.6:1.',
      },
    ],
    cases: [
      {
        citation: 'Bunnings / Woolworths & Qantas (Sale and Lease Back)',
        principle: 'Major retailers sell and lease back store/warehouse properties to unlock cash for high-return store growth.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Real Estate Investment Trusts (REITs) & Trade Suppliers',
        type: 'Stakeholder',
        impact: 'REITs purchase corporate properties in sale-and-lease-back deals while suppliers tighten credit on late payers.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Tight JIT inventory and receivable controls boost liquidity sustainably, whereas sale and lease back trades long-term asset ownership for immediate cash.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate how controlling current assets, current liabilities, and sale and lease back improve working capital. (8 marks)',
      marks: 8,
      scaffold: [
        'Define Net Working Capital (CA − CL).',
        'Evaluate control of cash, receivables (credit checks/terms), and inventories (JIT).',
        'Evaluate control of payables/loans/overdrafts plus leasing and sale and lease back (cash injection vs ongoing rent & lost appreciation).',
      ],
    },
  },
  {
    id: 'fin-profitability-mgmt',
    code: '4.3',
    groupId: 'strategies',
    groupTitle: '4. Financial Management Strategies',
    syllabusTitle: 'Profitability management — cost controls (fixed and variable, cost centres, expense minimisation) and revenue controls (marketing objectives)',
    learnTo: 'Evaluate cost control and revenue control strategies used to maximise profitability.',
    nesaKeywords: ['Explain', 'Evaluate'],
    summary:
      'Profitability management boosts net margins simultaneously through cost controls (fixed/variable, cost centres, expense minimisation) and revenue controls.',
    keyConcepts: [
      {
        heading: 'Cost Controls & Revenue Controls',
        points: [
          'Fixed vs Variable Costs: Fixed (rent, insurance) stay constant with output; variable (materials, freight) scale directly with volume.',
          'Cost Centres: Allocates specific indirect/direct costs to individual departments or stores so managers stay accountable.',
          'Expense Minimisation: Eliminates waste, streamlines casual rosters, adopts solar/LED energy, and renegotiates leases.',
          'Revenue Controls (Marketing Objectives): Aligns sales targets, SKU sales mix, and price levels to lift high-margin revenue.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Cost Controls vs Revenue Controls',
      columns: ['Control Pillar', 'Specific Mechanism', 'Strategic Risk if Overdone'],
      rows: [
        ['Fixed & Variable Cuts', 'Renegotiate rent; bulk-buy inputs.', 'Cheaper raw materials can erode product quality.'],
        ['Cost Centres', 'Track store/unit expense budgets.', 'Departments may protect budgets instead of collaborating.'],
        ['Expense Minimisation', 'Cut waste, automation, energy savings.', 'Over-cutting staff harms customer service & sales.'],
        ['Revenue Controls', 'Optimise sales mix, pricing, promo ROI.', 'Chasing volume via heavy discounts ruins GP margins.'],
      ],
    },
    tensionAnalysis:
      'Aggressive expense minimisation lifts short-term Net Profit, yet cutting frontline staff or quality quickly undermines long-term revenue.',
    legislationAndInstruments: [
      {
        name: 'Break-Even & Cost Structure Link',
        jurisdiction: 'Formula',
        detail: 'Break-Even Units = Fixed Costs ÷ (Selling Price per Unit − Variable Cost per Unit). Lower fixed/variable costs lower break-even volume.',
      },
    ],
    cases: [
      {
        citation: 'Woolworths Solar/LED Rollout & Kmart Direct Sourcing',
        principle: 'Woolworths cuts fixed energy expenses via store solar; Kmart trims variable COGS via direct Asian factory sourcing.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Retail Unions (SDA) & Shoppers',
        type: 'Stakeholder',
        impact: 'Push back if payroll expense minimisation leads to understaffed stores and poor customer service.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Sustainable profitability requires cutting non-value waste (energy, supply inefficiencies) while protecting quality-driving revenue growth.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the effectiveness of cost controls and revenue controls in improving business profitability. (6 marks)',
      marks: 6,
      scaffold: [
        'Explain cost controls: fixed vs variable costs, cost centres, and expense minimisation (with risks to quality/staffing).',
        'Explain revenue controls: marketing sales objectives, sales mix toward high-margin SKUs, and pricing alignment.',
      ],
    },
  },
  {
    id: 'fin-global-financial-mgmt',
    code: '4.4',
    groupId: 'strategies',
    groupTitle: '4. Financial Management Strategies',
    syllabusTitle: 'Global financial management — exchange rates, interest rates, methods of international payment (payment in advance, letter of credit, clean payment, bill of exchange), hedging, derivatives',
    learnTo: 'Evaluate global financial risks and strategies across exchange rates, international payment methods, hedging, and derivatives.',
    nesaKeywords: ['Explain', 'Compare', 'Evaluate'],
    summary:
      'Global financial management mitigates cross-border currency, interest-rate, and non-payment risks using tailored payment methods, hedging, and derivatives.',
    keyConcepts: [
      {
        heading: 'Global Currency, Interest & International Payments',
        points: [
          'Exchange Rate Impact: AUD appreciation makes imports cheaper yet hurts Australian exporters’ overseas competitiveness.',
          'Global Interest Rates: Borrowing in lower-rate offshore currencies cuts interest yet adds exchange-rate repayment risk.',
          'Payment in Advance: Exporter gets paid before shipping—zero risk for exporter, maximum risk for importer.',
          'Letter of Credit (LOC): Importer’s bank guarantees payment once valid shipping documents prove dispatch (balanced security).',
          'Clean Payment: Goods ship before buyer remits payment on open account—lowest risk for importer, highest for exporter.',
          'Bill of Exchange: Exporter’s written demand ordering importer to pay via banks—documents against payment or acceptance.',
        ],
      },
      {
        heading: 'Hedging & Three Derivative Instruments',
        points: [
          'Natural Hedging: Matches overseas revenues with offshore costs/subsidiaries in the exact same foreign currency.',
          'Forward Exchange Contract: Locks in a guaranteed future exchange rate today with a bank for an upcoming transaction.',
          'Currency Option Contract: Gives the holder the right—without obligation—to buy/sell currency at an agreed strike rate.',
          'Swap Contract: Exchanges cash flows or debt interest/currency streams between two parties to lower borrowing/FX risk.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Risk Spectrum of International Payment Methods',
      columns: ['Payment Method', 'Exporter Risk', 'Importer Risk & Mechanism'],
      rows: [
        ['Payment in Advance', 'Lowest (paid pre-ship).', 'Highest (pays before goods arrive).'],
        ['Letter of Credit', 'Low (bank guarantees payout).', 'Low–Moderate (pays only on shipping proof).'],
        ['Bill of Exchange', 'Moderate (bank-handled documents).', 'Moderate (documents against payment/acceptance).'],
        ['Clean Payment', 'Highest (ships before payment).', 'Lowest (inspects goods before remitting).'],
      ],
    },
    tensionAnalysis:
      'Locking in a forward exchange contract eliminates upside gains if the AUD moves favourably, whereas currency options cost an upfront fee.',
    legislationAndInstruments: [
      {
        name: 'AUD Appreciation vs Depreciation Rule',
        jurisdiction: 'Framework',
        detail: 'Stronger AUD (e.g. A$1 = US$0.65 → US$0.75) lowers import costs and foreign-debt principal, yet slashes AUD export receipts.',
      },
      {
        name: 'Worked Example — Exchange Rate Impact on Imports',
        jurisdiction: 'Worked Example',
        detail: 'Buying US$100,000 of stock at A$1 = US$0.65 costs A$153,846. If AUD appreciates to US$0.80, cost falls to A$125,000 (saving A$28,846).',
      },
    ],
    cases: [
      {
        citation: 'Qantas Airways (Fuel & Currency Hedging Program)',
        principle: 'Uses forward contracts, options, and swaps to hedge USD jet-fuel and aircraft-lease exposure months ahead.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Export Finance Australia & Commercial FX Desks',
        type: 'Stakeholder',
        impact: 'Provide letters of credit, export guarantees, and derivative hedging contracts for Australian traders.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Using Letters of Credit with forward contracts or options secures predictable cross-border cash flows despite volatile currency markets.',
    },
    examPractice: {
      directive: 'Evaluate',
      question: 'Evaluate the methods of international payment and derivative strategies used to manage global financial risk. (8 marks)',
      marks: 8,
      scaffold: [
        'Explain FX appreciation/depreciation and global interest-rate risk.',
        'Compare payment in advance, letter of credit (balanced), bill of exchange, and clean payment along the risk spectrum.',
        'Evaluate natural hedging and the three derivatives: forward exchange contracts, options, and swaps (Qantas example).',
      ],
    },
  },
];
