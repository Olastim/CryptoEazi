'use client';

import Link from 'next/link';
import { CryptoEaziLogo } from '@/components/icons';
import { motion } from 'framer-motion';
import { ConnectWalletButton } from '@/components/connect-wallet-button';

export function Header() {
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
        <ConnectWalletButton />
      </div>
    </motion.header>
  );
}
