'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useWeb3Modal } from '@web3modal/wagmi/react';
import { useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ConnectWalletButton } from '../connect-wallet-button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');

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
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(63,81,181,0.2)_0%,_rgba(11,17,32,0)_60%)]"></div>
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="max-w-xl text-center md:text-left">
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
              className="mt-6 text-lg text-gray-300"
            >
              Track prices, manage portfolios, and get AI-powered market
              predictions in one place.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row md:justify-start"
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
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative"
          >
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt="CryptoEazi Dashboard"
                width={600}
                height={400}
                className="rounded-xl shadow-2xl shadow-primary/20"
                data-ai-hint={heroImage.imageHint}
              />
            )}
            <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-accent/20 blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
