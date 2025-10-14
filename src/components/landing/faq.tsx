'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqData = [
  {
    question: 'What is CryptoEazi and how does it work?',
    answer:
      'CryptoEazi is a crypto intelligence platform that helps you track live prices, manage your portfolio, and get AI-powered insights to make smarter investment decisions.',
  },
  {
    question: 'How do I connect my crypto wallet?',
    answer:
      'Simply click the “Connect Wallet” button at the top of the page. You can connect using MetaMask, WalletConnect, or Coinbase Wallet securely.',
  },
  {
    question: 'Can I track multiple cryptocurrencies at once?',
    answer:
      'Yes! You can add as many coins as you want to your portfolio and view real-time value changes all in one dashboard.',
  },
  {
    question: 'How does the AI price prediction feature work?',
    answer:
      'Our AI analyzes live market data, technical indicators, and crypto news sentiment to forecast short-term price trends.',
  },
  {
    question: 'Is CryptoEazi free to use?',
    answer:
      'Absolutely! You can use the main tracking and portfolio features for free. Premium tools will be available in future updates.',
  },
  {
    question: 'What data sources power your market insights?',
    answer:
      'We use trusted APIs like CoinGecko and CryptoPanic to deliver accurate market data and news updates.',
  },
  {
    question: 'How secure is my information and wallet connection?',
    answer:
      'Security is our top priority. Your wallet connection happens directly between you and your wallet provider — CryptoEazi never stores your private keys.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-[#0b1120] py-20 sm:py-28">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Get quick answers about how CryptoEazi helps you stay ahead in the
            crypto market.
          </p>
        </div>
        <div className="mt-16">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqData.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-lg border border-white/10 bg-white/5 px-6 transition-all duration-300 hover:bg-white/10 hover:shadow-lg hover:shadow-primary/10"
              >
                <AccordionTrigger className="py-5 text-left font-semibold text-gray-200 hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-gray-400">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
