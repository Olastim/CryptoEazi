import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ConditionalLayout } from './conditional-layout';
import { Web3ModalProvider } from '@/lib/web3-provider';
import { ThemeProvider } from '@/components/theme-provider';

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
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Web3ModalProvider>
            <ConditionalLayout>{children}</ConditionalLayout>
          </Web3ModalProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
