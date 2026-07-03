export interface Transaction {
  id: string;
  sender: string;
  recipient: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Failed';
  date: string;
  category: string;
  reference: string;
}

export interface MetricCard {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  timeframe: string;
}

export interface PortfolioAsset {
  name: string;
  symbol: string;
  value: number;
  allocation: number;
  color: string;
  change: number;
}

export interface BentoSolution {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  metrics: string;
  detailedPoints: string[];
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  title: string;
  client: string;
  metrics: string;
  summary: string;
  category: string;
}
