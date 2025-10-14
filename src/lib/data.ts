import {
  BitcoinIcon,
  EthereumIcon,
  CardanoIcon,
  SolanaIcon,
  DogecoinIcon,
} from '@/components/icons';
import type { Cryptocurrency, PortfolioAsset, NewsArticle } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const cryptocurrencies: Cryptocurrency[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 68123.45,
    change24h: 2.5,
    marketCap: 1340000000000,
    icon: BitcoinIcon,
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3543.21,
    change24h: -1.2,
    marketCap: 425000000000,
    icon: EthereumIcon,
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    price: 0.45,
    change24h: 5.1,
    marketCap: 16000000000,
    icon: CardanoIcon,
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    price: 150.78,
    change24h: -3.4,
    marketCap: 69000000000,
    icon: SolanaIcon,
  },
  {
    id: 'dogecoin',
    name: 'Dogecoin',
    symbol: 'DOGE',
    price: 0.15,
    change24h: 10.8,
    marketCap: 21000000000,
    icon: DogecoinIcon,
  },
];

export const portfolioAssets: PortfolioAsset[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    amount: 0.5,
    value: 34061.73,
    icon: BitcoinIcon,
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    amount: 10,
    value: 35432.1,
    icon: EthereumIcon,
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    amount: 5000,
    value: 2250,
    icon: CardanoIcon,
  },
];

const newsImages = {
  'news-1': PlaceHolderImages.find((img) => img.id === 'news-1')!,
  'news-2': PlaceHolderImages.find((img) => img.id === 'news-2')!,
  'news-3': PlaceHolderImages.find((img) => img.id === 'news-3')!,
  'news-4': PlaceHolderImages.find((img) => img.id === 'news-4')!,
}

export const newsArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'Bitcoin Surges Past $68,000 as Market Sentiment Turns Bullish',
    source: 'Crypto News Daily',
    publishedAt: '2 hours ago',
    summary:
      'Bitcoin has seen a significant price increase, breaking the $68,000 resistance level amidst a wave of positive market sentiment and institutional interest.',
    imageUrl: newsImages['news-1'].imageUrl,
    imageHint: newsImages['news-1'].imageHint,
  },
  {
    id: '2',
    title: 'Ethereum Upgrade "Pectra" Details Revealed, Focus on User Experience',
    source: 'ETH World',
    publishedAt: '5 hours ago',
    summary:
      'The next major Ethereum upgrade, codenamed "Pectra", will focus on improving user experience with features like account abstraction and EIP-3074.',
    imageUrl: newsImages['news-2'].imageUrl,
    imageHint: newsImages['news-2'].imageHint,
  },
  {
    id: '3',
    title: 'The Rise of Decentralized AI: How Blockchain is Changing aI',
    source: 'Tech Chronicle',
    publishedAt: '1 day ago',
    summary:
      'Decentralized AI projects are leveraging blockchain technology to create more transparent, secure, and accessible artificial intelligence systems.',
    imageUrl: newsImages['news-3'].imageUrl,
    imageHint: newsImages['news-3'].imageHint,
  },
  {
    id: '4',
    title: 'Regulatory Landscape for Crypto in 2024: What to Expect',
    source: 'Finance Today',
    publishedAt: '2 days ago',
    summary:
      'Experts weigh in on the potential regulatory changes for the cryptocurrency market in the coming year, with a focus on stablecoins and DeFi platforms.',
    imageUrl: newsImages['news-4'].imageUrl,
    imageHint: newsImages['news-4'].imageHint,
  },
];
