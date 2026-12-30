'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Search } from 'lucide-react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white font-bold">C</div>
            <span className="font-bold text-xl text-gray-900">Canadian Uni Admissions</span>
          </Link>
          
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-red-600">Home</Link>
            <Link href="/universities" className="text-gray-700 hover:text-red-600">Universities</Link>
            <Link href="/resources" className="text-gray-700 hover:text-red-600">Resources</Link>
            <Link href="/about" className="text-gray-700 hover:text-red-600">About</Link>
          </nav>

          <div className="hidden md:flex items-center">
            <Link href="/universities" className="flex items-center text-gray-700 hover:text-red-600">
              <Search className="w-5 h-5 mr-1" />
              Search
            </Link>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/" className="block px-3 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/universities" className="block px-3 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setMobileOpen(false)}>Universities</Link>
            <Link href="/resources" className="block px-3 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setMobileOpen(false)}>Resources</Link>
            <Link href="/about" className="block px-3 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setMobileOpen(false)}>About</Link>
          </div>
        </div>
      )}
    </header>
  );
}
