'use client';

import { motion } from 'framer-motion';
import { BarChart2, Wallet, Newspaper, Bot } from 'lucide-react';

const featuresData = [
  {
    icon: BarChart2,
    title: 'Real-time Price Tracking',
    description: 'Monitor live cryptocurrency prices with interactive charts and advanced filtering.',
  },
  {
    icon: Wallet,
    title: 'Portfolio Management',
    description: 'Track your total portfolio value, profit/loss, and individual asset performance.',
  },
  {
    icon: Newspaper,
    title: 'Market News Aggregation',
    description: 'Stay updated with top headlines and summaries from major crypto news sources.',
  },
  {
    icon: Bot,
    title: 'AI Price Prediction',
    description: 'Leverage our AI to get future price trends and confidence scores for your favorite coins.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

export function Features() {
  return (
    <section id="features" className="bg-[#0f172a] py-20 sm:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Powerful Features for Every Crypto Investor
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Everything you need to navigate the crypto market with confidence.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {featuresData.map((feature, index) => (
            <motion.div
              key={feature.title}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:bg-white/10 hover:shadow-2xl hover:shadow-primary/20"
            >
              <div className="absolute top-0 left-0 h-24 w-24 rounded-full bg-primary/20 blur-3xl transition-all duration-500 group-hover:h-32 group-hover:w-32"></div>
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-gray-400">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
