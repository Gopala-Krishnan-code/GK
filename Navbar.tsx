import React from 'react';
import { Leaf } from 'lucide-react';

export function Navbar({ onHome }) {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#F1F5E9]/85 border-b border-[#A8B99A]/35 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-2">
        {/* Brand Title */}
        <button
          onClick={onHome}
          aria-label="Go to home page"
          className="flex min-h-11 items-center gap-2 text-left group focus:outline-none"
        >
          <span className="w-8 h-8 rounded-full bg-[#A8B99A]/30 flex items-center justify-center text-[#49634B] group-hover:bg-[#A8B99A]/50 transition">
            <Leaf className="w-4 h-4" />
          </span>
          <span
            className="text-lg sm:text-xl font-semibold tracking-tight text-[#49634B]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Sorna&apos;s Little World
          </span>
        </button>

      </div>
    </header>
  );
}
