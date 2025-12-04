export type MarketType = 'US' | 'CN' | 'HK';

export interface HoldingChange {
  date: string;
  type: 'increase' | 'decrease' | 'new';
  amount: number; // In millions
  institution: string;
}

export interface Stock {
  symbol: string;
  name: string;
  sector: string;
  price: number;
  changePercent: number;
  institutionalHoldingPct: number; // Percentage of float held by institutions
  fundHoldingAmount: number; // Total value in Billions
  topHolders: string[];
  history: HoldingChange[];
  lastUpdated: string;
  market: MarketType;
  currency: string;
}

export interface MarketAnalysis {
  summary: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  keyFactors: string[];
}

export type ViewMode = 'dashboard' | 'analysis' | 'settings';