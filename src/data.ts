import { Transaction, MetricCard, PortfolioAsset, BentoSolution, Milestone, CaseStudy } from './types';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "TX-9021",
    sender: "Apex Treasury (USD)",
    recipient: "Acme Corp Europe (EUR)",
    amount: 12450000.00,
    status: "Completed",
    date: "2026-07-02 18:42",
    category: "Cross-Border Settlement",
    reference: "REF-889-ACME-EUR"
  },
  {
    id: "TX-9020",
    sender: "Global Logistics Inc",
    recipient: "Apex Liquidity Pool (USD)",
    amount: 4850000.00,
    status: "Completed",
    date: "2026-07-02 16:15",
    category: "Treasury Inflow",
    reference: "REF-210-GLI-USD"
  },
  {
    id: "TX-9019",
    sender: "Apex Liquidity Pool (USD)",
    recipient: "Stripe Settlement",
    amount: 2500000.00,
    status: "Completed",
    date: "2026-07-02 14:30",
    category: "Merchant Payout",
    reference: "REF-904-STRIPE"
  },
  {
    id: "TX-9018",
    sender: "Apex Capital (USD)",
    recipient: "Fintech Ventures Fund",
    amount: 7500000.00,
    status: "Pending",
    date: "2026-07-02 12:05",
    category: "VC Capital Call",
    reference: "REF-034-VC-CALL"
  },
  {
    id: "TX-9017",
    sender: "Horizon Dynamics Ltd",
    recipient: "Apex Escrow Account",
    amount: 1890000.00,
    status: "Completed",
    date: "2026-07-02 09:12",
    category: "Escrow Deposit",
    reference: "REF-712-HD-ESCROW"
  },
  {
    id: "TX-9016",
    sender: "Apex Escrow Account",
    recipient: "Prime Real Estate Group",
    amount: 15400000.00,
    status: "Failed",
    date: "2026-07-01 17:45",
    category: "Commercial Acquisition",
    reference: "REF-401-PREG-FAIL"
  }
];

export const METRIC_CARDS: MetricCard[] = [
  {
    label: "Total Liquidity Managed",
    value: "$18.42B",
    change: "+14.8%",
    trend: "up",
    timeframe: "vs last quarter"
  },
  {
    label: "Average Settlement Time",
    value: "1.4s",
    change: "-42.1%",
    trend: "up", // up is good here, representing improvement (downward time is up trend)
    timeframe: "vs legacy networks"
  },
  {
    label: "Daily Routing Volume",
    value: "$342.8M",
    change: "+8.3%",
    trend: "up",
    timeframe: "vs last week"
  },
  {
    label: "Escrow Assets Vaulted",
    value: "$2.15B",
    change: "+22.4%",
    trend: "up",
    timeframe: "vs last month"
  }
];

export const PORTFOLIO_ASSETS: PortfolioAsset[] = [
  { name: "US Treasury Bonds", symbol: "USTB", value: 7420000000, allocation: 40, color: "#00E676", change: 1.2 },
  { name: "Global Sovereign Debt", symbol: "GSD", value: 3710000000, allocation: 20, color: "#3B82F6", change: -0.4 },
  { name: "USD Liquid Yield", symbol: "USDY", value: 2782500000, allocation: 15, color: "#A855F7", change: 4.8 },
  { name: "Strategic Tech Equities", symbol: "STE", value: 1855000000, allocation: 10, color: "#F59E0B", change: 12.4 },
  { name: "High-Yield Corporate Cash", symbol: "HYCC", value: 1855000000, allocation: 10, color: "#14B8A6", change: 2.1 },
  { name: "Alternative Opportunities", symbol: "ALT", value: 927500000, allocation: 5, color: "#EC4899", change: 8.5 }
];

export const SOLUTIONS: BentoSolution[] = [
  {
    id: "digital-banking",
    title: "Digital Banking",
    category: "Neo-Banking Infrastructure",
    description: "Multi-currency accounts, instant digital onboarding, and automated regulatory tracking for global enterprises.",
    iconName: "ShieldCheck",
    metrics: "$8.4B deposits secured",
    detailedPoints: ["Sub-second ledger ledgering", "Integrated SWIFT/SEPA gateways", "Multi-entity account nesting"]
  },
  {
    id: "payments",
    title: "Global Payments",
    category: "Cross-Border Pipelines",
    description: "Frictionless international payments and instant FX settlement with algorithmic routing optimized for speed and cost.",
    iconName: "Globe",
    metrics: "140+ currencies supported",
    detailedPoints: ["Instant corridor optimization", "Auto-hedging FX options", "Real-time tracking of intermediate hops"]
  },
  {
    id: "treasury",
    title: "Treasury Management",
    category: "Yield & Liquidity",
    description: "Consolidate and optimize global cash balances. Deploy liquid assets dynamically into low-risk treasury bonds.",
    iconName: "Briefcase",
    metrics: "4.85% average liquid yield",
    detailedPoints: ["Automated sweeps and pools", "Real-time cash forecasting", "Structured capital investment modules"]
  },
  {
    id: "corporate-finance",
    title: "Corporate Finance",
    category: "Capital Allocations",
    description: "Structured corporate credit, cap table management, and secondary market liquidity portals in one enterprise console.",
    iconName: "Zap",
    metrics: "$2.1B credit lines active",
    detailedPoints: ["Dynamic credit limit underwriting", "Automated waterfall payouts", "Multi-series stock ledgering"]
  },
  {
    id: "investment-management",
    title: "Investment Management",
    category: "Wealth Architecture",
    description: "Sophisticated portfolio modeling tools and direct access to high-grade debt markets, sovereign products, and alternative asset classes.",
    iconName: "Layers",
    metrics: "99.99% model accuracy",
    detailedPoints: ["Automated target portfolio drift rebalancing", "Stress-testing under extreme scenarios", "Direct market maker routing"]
  },
  {
    id: "compliance",
    title: "Regulatory Compliance",
    category: "Automated Oversight",
    description: "Continuous automated screening, tax localization, and audit-ready reporting integrated directly into standard ledgers.",
    iconName: "CheckCircle",
    metrics: "SOC2 Type II & ISO 27001",
    detailedPoints: ["PEP & Sanctions real-time screening", "Cross-jurisdiction tax localization", "One-click auditor export tools"]
  },
  {
    id: "fraud-prevention",
    title: "AI Fraud Prevention",
    category: "Predictive Security",
    description: "Deep learning models evaluate risk levels of transactions under 10ms, detecting anomalies before settlement.",
    iconName: "Fingerprint",
    metrics: "<0.001% false positive rate",
    detailedPoints: ["Consolidated behavior fingerprinting", "Zero-trust request signing keys", "Staged step-up authentication"]
  }
];

export const MILESTONES: Milestone[] = [
  {
    year: "2020",
    title: "Genesis of Apex",
    description: "Founded by enterprise architects and algorithmic traders to build the next-generation global clearing ledger."
  },
  {
    year: "2022",
    title: "Series B & Network Launch",
    description: "Raised $120M led by sovereign wealth groups. Launched real-time global treasury routing engine across 4 continents."
  },
  {
    year: "2024",
    title: "Enterprise Vaulting Integration",
    description: "Introduced smart contract escrows and custody vaults, crossing the milestone of $10B in cumulative volume."
  },
  {
    year: "2026",
    title: "The Next Frontier",
    description: "Expanding liquidity pipelines into fractionalized sovereign debt, next-gen FX clearing hubs, and real-time compliance."
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Scaling Cross-Border FX Settlement",
    client: "Global Logistics Group",
    metrics: "Saved $14.2M / Settlement time reduced from 3 days to 1.8 seconds",
    summary: "How a fortune-500 logistics organization consolidated 40+ regional bank relationships into a single Apex treasury interface, routing $1.2B annually.",
    category: "Payments"
  },
  {
    title: "Deploying Liquid Cash to Yield-Bearing Assets",
    client: "Innovate Unicorn SaaS",
    metrics: "Earned +$4.8M incremental annual yield with 0 liquidity lockups",
    summary: "How a high-growth tech startup programmatically routed standard operations balances into overnight USTB yield pools, boosting treasury efficiency.",
    category: "Treasury"
  },
  {
    title: "Securing High-Frequency Merchant Settling",
    client: "E-Commerce Prime Network",
    metrics: "Reduced chargeback/fraud rate by 82% with absolute Zero settlement friction",
    summary: "Utilizing Apex's predictive risk scoring, E-Commerce Prime successfully authorized and routed high-volume global transactions without slowing down checkouts.",
    category: "Compliance & Security"
  }
];

export const FAQ_ITEMS = [
  {
    question: "How does Apex Capital guarantee near-instant settlement times?",
    answer: "Apex achieves sub-second clearing and routing by leveraging proprietary high-frequency ledger matching and deep pre-funded regional liquidity pools. This entirely bypasses the traditional intermediary correspondent banking chain, turning cross-border transfers into direct internal ledger updates."
  },
  {
    question: "Is my corporate cash safe and secured with Apex?",
    answer: "Absolutely. All client cash assets are placed in bankruptcy-remote custody structures at AA-rated systemic global banks. Furthermore, Apex's digital platform infrastructure is SOC2 Type II audited, ISO 27001 certified, and utilizes multi-party computation (MPC) keys to sign ledger changes."
  },
  {
    question: "Can we integrate Apex with existing ERP tools like SAP or NetSuite?",
    answer: "Yes. The Apex developer workspace includes standardized real-time webhooks, full JSON RESTful APIs, and pre-built connector blueprints for standard platforms including NetSuite, SAP, Workday, and Salesforce, enabling seamless daily reconciliations."
  },
  {
    question: "What yield assets are available in the Treasury Suite?",
    answer: "Our automated treasury allocation modules route funds primarily into high-grade short-term US Treasury bills, AA+ sovereign debt funds, and highly-liquid bank cash yield structures. Clients configure risk metrics, target liquidity profiles, and credit parameters."
  }
];
