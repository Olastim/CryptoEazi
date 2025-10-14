import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ConditionalLayout } from './conditional-layout';
import { Web3ModalProvider } from '@/lib/web3-provider';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'CryptoEazi',
  description: 'Track, manage, and predict cryptocurrency prices with ease.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Web3ModalProvider>
          <ConditionalLayout>{children}</ConditionalLayout>
        </Web3ModalProvider>
        <Toaster />
      </body>
    </html>
  );
}
