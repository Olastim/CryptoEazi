'use client';
import { useWeb3Modal } from '@web3modal/wagmi/react';
import { Button } from './ui/button';
import { useAccount, useDisconnect } from 'wagmi';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function ConnectWalletButton() {
  const { open } = useWeb3Modal();
  const { isConnected } = useAccount();
  const router = useRouter();

  useEffect(() => {
    if (isConnected) {
      router.push('/dashboard');
    }
  }, [isConnected, router]);

  return (
    <Button
      onClick={() => open()}
      className="rounded-full bg-primary px-6 font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:shadow-primary/50"
    >
      Connect Wallet
    </Button>
  );
}
