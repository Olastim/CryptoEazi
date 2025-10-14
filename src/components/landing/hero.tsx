'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useWeb3Modal } from '@web3modal/wagmi/react';
import { useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ConnectWalletButton } from '../connect-wallet-button';

export function Hero() {
  const { open } = useWeb3Modal();
  const { isConnected } = useAccount();
  const router = useRouter();

  useEffect(() => {
    if (isConnected) {
      router.push('/dashboard');
    }
  }, [isConnected, router]);


  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(63,81,181,0.2)_0%,_rgba(11,17,32,0)_60%)]"></div>
      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          Your All-in-One Crypto Companion.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-gray-300"
        >
          Track prices, manage portfolios, and get AI-powered market
          predictions in one place.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <ConnectWalletButton />
          <Button
            onClick={scrollToFeatures}
            size="lg"
            variant="outline"
            className="w-full rounded-full border-primary/50 bg-transparent px-8 font-semibold text-primary/90 transition-all hover:border-primary hover:bg-primary/10 hover:text-primary sm:w-auto"
          >
            Explore Features
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
