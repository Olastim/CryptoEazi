export type Cryptocurrency = {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  icon: React.ComponentType<{ className?: string }>;
};

export type PortfolioAsset = {
  id: string;
  name: string;
  symbol: string;
  amount: number;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
};

export type NewsArticle = {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  summary: string;
  imageUrl: string;
  imageHint: string;
};
