import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full bg-slate-900/80 backdrop-blur-md border-b" style={{ borderColor: 'var(--glass-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-accent rounded-sm flex items-center justify-center">
                <span className="text-slate-900 font-bold text-xl leading-none">a</span>
              </div>
              <span className="font-bold text-xl tracking-wide hidden sm:block">ANGEL</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:ml-6 lg:ml-10 md:flex md:space-x-4 lg:space-x-8">
              <Link href="/" className="text-white hover:text-brand-accent px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap">
                Home
              </Link>
              <Link href="#" className="text-gray-300 hover:text-brand-accent px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap">
                Crowdfund
              </Link>
              <Link href="#" className="text-gray-300 hover:text-brand-accent px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap">
                The Guild
              </Link>
              <Link href="/talent-network" className="text-gray-300 hover:text-brand-accent px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap">
                Talent Network
              </Link>
              <Link href="/actor-portal" className="text-gray-300 hover:text-brand-accent px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap">
                Actor Portal
              </Link>
            </div>
          </div>

          {/* Right Menu & Avatar */}
          <div className="flex items-center space-x-4">
            <Link href="/for-actors" className="hidden lg:flex items-center text-xs font-bold uppercase tracking-wider text-brand-accent border border-brand-accent/30 bg-brand-accent/10 hover:bg-brand-accent hover:text-slate-900 px-3 py-1.5 rounded-full transition-all">
              Actors: Join the Guild
            </Link>
            <button className="hidden sm:block text-gray-300 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-brand-accent to-blue-500 overflow-hidden border-2 border-slate-700 cursor-pointer hover:border-brand-accent transition-colors">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Angel" alt="User Avatar" className="h-full w-full object-cover" />
            </div>
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button className="text-gray-300 hover:text-white p-2">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
