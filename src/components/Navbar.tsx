import React, { useState, useEffect } from 'react';
import { SITE } from '../data/portfolioData';

interface NavbarProps {
  onOpenLiveSession?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenLiveSession }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-3 md:px-6 pt-3">
      <div
        className={`glass max-w-7xl mx-auto rounded-2xl px-5 md:px-8 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'py-2.5 !bg-[#111113]/80' : 'py-3.5'
        }`}
      >
        <a
          href="/"
          className="text-white text-2xl font-black tracking-tight uppercase group flex items-center"
        >
          <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
            {SITE.name.charAt(0)}
          </span>
          <span className="group-hover:text-red-500 transition-colors duration-300">
            {SITE.name.slice(1)}.
          </span>
        </a>

        <div className="hidden md:flex items-center gap-3.5 lg:gap-6">
          {['Projects', 'About', 'Services', 'Skills', 'Achievements', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-xs md:text-sm font-bold text-gray-400 uppercase tracking-[0.15em] transition-colors duration-300 hover:text-white group whitespace-nowrap"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-red-600 transition-all duration-300 ease-out group-hover:w-full shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenLiveSession}
            className="relative text-xs md:text-sm font-bold text-gray-400 uppercase tracking-[0.15em] transition-colors duration-300 hover:text-white group cursor-pointer whitespace-nowrap"
          >
            Live Sessions
            <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-red-600 transition-all duration-300 ease-out group-hover:w-full shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenLiveSession}
            className="md:hidden glass glass-hover inline-block px-3.5 py-2 rounded-full text-gray-200 hover:text-white text-[10px] font-bold uppercase tracking-wider cursor-pointer whitespace-nowrap"
          >
            Live Sessions
          </button>
          <a
            href="#contact"
            className="hidden sm:inline-block glass-red px-5 py-2 rounded-full text-white text-xs font-bold uppercase tracking-wider whitespace-nowrap"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </nav>
  );
};
