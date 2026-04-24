export type RiskTier = "Safe" | "Watch" | "Distressed" | "Critical";
export type DivergenceStatus = "aligned-distress" | "aligned-low" | "diverging";

export interface ShapDriver {
  label: string;
  widthPct: number;
  value: string;
  positive: boolean;
}

export interface SectorPeer {
  ticker: string;
  name: string;
  riskPct: number;
}

export interface Company {
  ticker: string;
  name: string;
  sector: string;
  updatedDate: string;
  riskPct: number;
  tier: RiskTier;
  liquidity: string;
  liquidityNegative: boolean;
  leverage: string;
  leverageNegative: boolean;
  netMargin: string;
  netMarginNegative: boolean;
  cashFlow: string;
  cashFlowNegative: boolean;
  trendValues: number[];
  shapDrivers: ShapDriver[];
  summaryLead: string;
  summaryBody: string;
  signalText: string;
  divergenceStatus: DivergenceStatus;
  survivalTime: string;
  survivalConfidence: string;
  sentimentScore: string;
  mdaFilingDate: string;
  peers: SectorPeer[];
}

export const COMPANIES: Record<string, Company> = {
  BMTM: {
    ticker: "BMTM",
    name: "Bit Brother Limited",
    sector: "Technology",
    updatedDate: "2025-07-31",
    riskPct: 86,
    tier: "Critical",
    liquidity: "0.42x",
    liquidityNegative: false,
    leverage: "4.2x",
    leverageNegative: true,
    netMargin: "-34%",
    netMarginNegative: true,
    cashFlow: "-$12M",
    cashFlowNegative: true,
    trendValues: [18, 22, 26, 34, 42, 55, 64, 86],
    shapDrivers: [
      { label: "current_ratio", widthPct: 72, value: "+18.2%", positive: false },
      { label: "debt_to_assets", widthPct: 58, value: "+14.6%", positive: false },
      { label: "net_income_ratio", widthPct: 45, value: "+11.3%", positive: false },
      { label: "working_capital_ratio", widthPct: 35, value: "+8.8%", positive: false },
      { label: "retained_earnings_ratio", widthPct: 20, value: "-5.1%", positive: true },
    ],
    summaryLead: "High probability of financial distress within 12 months.",
    summaryBody:
      " The model scores BMTM at 86% bankruptcy risk, driven primarily by deteriorating liquidity (current ratio 0.42x, below the 1.0x safety threshold) and elevated leverage. MD&A analysis flags going concern language in the most recent 10-K filing. Recommend escalation to credit committee.",
    signalText:
      "Financial model (86%) and MD&A sentiment (-0.71) both indicate high risk — signals aligned on distress.",
    divergenceStatus: "aligned-distress",
    survivalTime: "4–8 months",
    survivalConfidence: "72–91%",
    sentimentScore: "-0.71",
    mdaFilingDate: "2025-03-15",
    peers: [
      { ticker: "NVTK", name: "Nova Technologies", riskPct: 14 },
      { ticker: "CPHR", name: "Cipher Systems", riskPct: 22 },
      { ticker: "RHNO", name: "Rhino Innovations", riskPct: 5 },
    ],
  },
  ACME: {
    ticker: "ACME",
    name: "Acme Holdings",
    sector: "Consumer Discretionary",
    updatedDate: "2025-07-28",
    riskPct: 68,
    tier: "Distressed",
    liquidity: "0.91x",
    liquidityNegative: false,
    leverage: "3.8x",
    leverageNegative: true,
    netMargin: "-18%",
    netMarginNegative: true,
    cashFlow: "-$5M",
    cashFlowNegative: true,
    trendValues: [12, 15, 19, 28, 35, 44, 58, 68],
    shapDrivers: [
      { label: "debt_to_assets", widthPct: 67, value: "+16.1%", positive: false },
      { label: "net_income_ratio", widthPct: 52, value: "+12.4%", positive: false },
      { label: "working_capital_ratio", widthPct: 38, value: "+9.2%", positive: false },
      { label: "current_ratio", widthPct: 31, value: "+7.5%", positive: false },
      { label: "retained_earnings_ratio", widthPct: 16, value: "-3.8%", positive: true },
    ],
    summaryLead: "Elevated risk of financial distress.",
    summaryBody:
      " ACME shows deteriorating leverage at 3.8x and negative margins. The MD&A filing contains increased uncertainty language but no going concern opinion yet. Liquidity is near the safety threshold at 0.91x. Monitor closely for further deterioration.",
    signalText:
      "Financial model (68%) and MD&A sentiment (-0.42) both negative — signals aligned.",
    divergenceStatus: "aligned-distress",
    survivalTime: "8–14 months",
    survivalConfidence: "58–72%",
    sentimentScore: "-0.42",
    mdaFilingDate: "2025-04-02",
    peers: [
      { ticker: "LXRY", name: "Luxora Brands", riskPct: 28 },
      { ticker: "PRMO", name: "Primo Retail", riskPct: 41 },
      { ticker: "DVNT", name: "Devant Group", riskPct: 15 },
    ],
  },
  OIBRQ: {
    ticker: "OIBRQ",
    name: "Oi S.A.",
    sector: "Telecom",
    updatedDate: "2025-07-15",
    riskPct: 32,
    tier: "Watch",
    liquidity: "1.8x",
    liquidityNegative: false,
    leverage: "2.1x",
    leverageNegative: false,
    netMargin: "-5%",
    netMarginNegative: true,
    cashFlow: "+$2M",
    cashFlowNegative: false,
    trendValues: [8, 10, 12, 15, 18, 22, 28, 32],
    shapDrivers: [
      { label: "net_income_ratio", widthPct: 35, value: "+8.3%", positive: false },
      { label: "debt_to_assets", widthPct: 21, value: "+5.1%", positive: false },
      { label: "working_capital_ratio", widthPct: 13, value: "-3.2%", positive: true },
      { label: "current_ratio", widthPct: 20, value: "-4.7%", positive: true },
      { label: "retained_earnings_ratio", widthPct: 12, value: "-2.9%", positive: true },
    ],
    summaryLead: "Moderate risk.",
    summaryBody:
      " OIBRQ shows mixed signals — leverage is manageable at 2.1x and liquidity is adequate, but profitability remains negative. MD&A sentiment has shifted notably negative, creating a divergence with the moderate financial score. Worth monitoring.",
    signalText:
      "Financial model (32%) indicates moderate risk, but MD&A sentiment (-0.38) is more negative than expected — signals diverging.",
    divergenceStatus: "diverging",
    survivalTime: "18+ months",
    survivalConfidence: "25–38%",
    sentimentScore: "-0.38",
    mdaFilingDate: "2025-05-10",
    peers: [
      { ticker: "TLKM", name: "Telkom Global", riskPct: 18 },
      { ticker: "NXWV", name: "NextWave Comm", riskPct: 25 },
      { ticker: "SPCT", name: "Spectrum Holdings", riskPct: 9 },
    ],
  },
  RHNO: {
    ticker: "RHNO",
    name: "Rhino Innovations",
    sector: "Technology",
    updatedDate: "2025-07-20",
    riskPct: 5,
    tier: "Safe",
    liquidity: "3.95x",
    liquidityNegative: false,
    leverage: "0.0x",
    leverageNegative: false,
    netMargin: "-9%",
    netMarginNegative: true,
    cashFlow: "+$0M",
    cashFlowNegative: false,
    trendValues: [3, 4, 3, 5, 4, 6, 5, 5],
    shapDrivers: [
      { label: "retained_earnings_ratio", widthPct: 38, value: "-9.1%", positive: true },
      { label: "working_capital_ratio", widthPct: 34, value: "-8.2%", positive: true },
      { label: "equity_to_liabilities", widthPct: 29, value: "-7.0%", positive: true },
      { label: "current_ratio", widthPct: 23, value: "+5.6%", positive: false },
      { label: "debt_to_assets", widthPct: 18, value: "-4.3%", positive: true },
    ],
    summaryLead: "Low risk.",
    summaryBody:
      " RHNO maintains zero long-term debt and strong liquidity at 3.95x. Despite negative net margin, the balance sheet is healthy with positive equity. No red flags detected in MD&A language.",
    signalText:
      "Financial model (5%) and MD&A sentiment (+0.82) both positive — signals aligned on low risk.",
    divergenceStatus: "aligned-low",
    survivalTime: "Not applicable — low risk",
    survivalConfidence: "N/A",
    sentimentScore: "+0.82",
    mdaFilingDate: "2025-03-28",
    peers: [
      { ticker: "NVTK", name: "Nova Technologies", riskPct: 14 },
      { ticker: "CPHR", name: "Cipher Systems", riskPct: 22 },
      { ticker: "BMTM", name: "Bit Brother Limited", riskPct: 86 },
    ],
  },
  ZETA: {
    ticker: "ZETA",
    name: "Zeta Corp",
    sector: "Industrial",
    updatedDate: "2025-07-22",
    riskPct: 8,
    tier: "Safe",
    liquidity: "2.4x",
    liquidityNegative: false,
    leverage: "0.3x",
    leverageNegative: false,
    netMargin: "6%",
    netMarginNegative: false,
    cashFlow: "+$8M",
    cashFlowNegative: false,
    trendValues: [10, 9, 11, 8, 9, 7, 8, 8],
    shapDrivers: [
      { label: "retained_earnings_ratio", widthPct: 32, value: "-7.8%", positive: true },
      { label: "current_ratio", widthPct: 27, value: "-6.5%", positive: true },
      { label: "working_capital_ratio", widthPct: 22, value: "-5.3%", positive: true },
      { label: "debt_to_assets", widthPct: 9, value: "+2.1%", positive: false },
      { label: "net_income_ratio", widthPct: 8, value: "-1.9%", positive: true },
    ],
    summaryLead: "Low risk.",
    summaryBody:
      " ZETA has strong fundamentals — positive margins, healthy liquidity, and minimal leverage. Auditor change flagged as a procedural note but does not indicate elevated risk.",
    signalText:
      "Financial model (8%) and MD&A sentiment (+0.65) both positive — signals aligned.",
    divergenceStatus: "aligned-low",
    survivalTime: "Not applicable — low risk",
    survivalConfidence: "N/A",
    sentimentScore: "+0.65",
    mdaFilingDate: "2025-04-18",
    peers: [
      { ticker: "FRGX", name: "Forge Industrial", riskPct: 19 },
      { ticker: "MTNL", name: "Mantl Corp", riskPct: 12 },
      { ticker: "BOLT", name: "Bolt Manufacturing", riskPct: 31 },
    ],
  },
};

export const WATCHLIST_TICKERS = ["BMTM", "ACME", "OIBRQ", "RHNO", "ZETA"];

export const QUARTERS = ["Q1'23", "Q2'23", "Q3'23", "Q4'23", "Q1'24", "Q2'24", "Q3'24", "Q4'24"];

export const TABLE_DATA = [
  { ticker: "BMTM", name: "Bit Brother Ltd", score: "86%", tier: "Critical" as RiskTier, delta: "+12%", deltaUp: true, signal: "Going concern language" },
  { ticker: "ACME", name: "Acme Holdings", score: "68%", tier: "Distressed" as RiskTier, delta: "+22%", deltaUp: true, signal: "Leverage ratio 4.2x" },
  { ticker: "OIBRQ", name: "Oi S.A.", score: "32%", tier: "Watch" as RiskTier, delta: "+5%", deltaUp: true, signal: "Sentiment divergence" },
  { ticker: "RHNO", name: "Rhino Innovations", score: "5%", tier: "Safe" as RiskTier, delta: "-2%", deltaUp: false, signal: "—" },
  { ticker: "ZETA", name: "Zeta Corp", score: "8%", tier: "Safe" as RiskTier, delta: "-1%", deltaUp: false, signal: "Auditor change" },
];
