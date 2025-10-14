import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#0b1120] py-8">
      <div className="container mx-auto flex flex-col items-center justify-between px-4 md:flex-row md:px-6">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} CryptoEazi. All Rights Reserved.
        </p>
        <div className="mt-4 flex gap-6 md:mt-0">
          <Link href="#" className="text-sm text-gray-400 hover:text-white">
            Privacy Policy
          </Link>
          <Link href="#" className="text-sm text-gray-400 hover:text-white">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
