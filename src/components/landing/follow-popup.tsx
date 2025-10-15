'use client';

import { useState, useEffect } from 'react';
import { XIcon } from '@/components/icons';

export default function FollowPopup() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 2000); // shows 2s after page load
    return () => clearTimeout(timer);
  }, []);

  if (!showPopup) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 animate-fadeIn"
      onClick={() => setShowPopup(false)}
    >
      <div
        className="bg-[#0d1117] text-center p-6 rounded-2xl shadow-xl w-[90%] max-w-sm animate-scaleIn border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <XIcon className="mx-auto mb-4 w-8 h-8 text-white" />
        <h2 className="text-white text-xl font-bold mb-2">Stay Updated!</h2>
        <p className="text-gray-400 mb-5">
          Follow me on X for the latest updates, crypto insights, and
          announcements about{' '}
          <span className="text-blue-400 font-semibold">CryptoEazi</span>.
        </p>

        <a
          href="https://x.com/timothy75555?s=21"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#1D9BF0] text-white py-2 px-6 rounded-full font-semibold hover:bg-[#1a8cd8] inline-flex items-center justify-center gap-2 transition w-full"
        >
          Follow on X
        </a>

        <button
          onClick={() => setShowPopup(false)}
          className="block mt-4 text-gray-400 hover:text-white text-sm w-full py-2"
        >
          Maybe Later
        </button>
      </div>
    </div>
  );
}
