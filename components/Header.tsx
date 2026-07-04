'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#F5F3EF]/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="font-serif text-xl tracking-tight text-[#111625]">
          Arctic Travels
        </a>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#regions" className="font-sans text-sm text-[#5A6275] hover:text-[#111625] transition-colors">
            Regions
          </a>
          <a href="#lodging" className="font-sans text-sm text-[#5A6275] hover:text-[#111625] transition-colors">
            Lodging
          </a>
          <a href="#resorts" className="font-sans text-sm text-[#5A6275] hover:text-[#111625] transition-colors">
            Resorts
          </a>
          <a href="#passes" className="font-sans text-sm text-[#5A6275] hover:text-[#111625] transition-colors">
            Passes
          </a>
          <a
            href="#book"
            className="font-sans text-xs uppercase tracking-widest text-[#111625] border border-[#111625] px-4 py-2 rounded-sm hover:bg-[#111625] hover:text-white transition-all"
          >
            Book Now
          </a>
        </nav>
      </div>
    </header>
  );
}