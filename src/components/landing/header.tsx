'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CryptoEaziLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export function Header() {
  const router = useRouter();

  const connectWallet = () => {
    // Placeholder for wallet connection logic
    console.log('Connecting wallet...');
    // On successful connection, redirect to dashboard
    router.push('/dashboard');
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
  ];

  return (
    <motion.header
      id="home"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full bg-[#0b1120]/80 backdrop-blur-md"
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <CryptoEaziLogo className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold">CryptoEazi</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <Button
          onClick={connectWallet}
          className="rounded-full bg-primary px-6 font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:shadow-primary/50"
        >
          Connect Wallet
        </Button>
      </div>
    </motion.header>
  );
}
