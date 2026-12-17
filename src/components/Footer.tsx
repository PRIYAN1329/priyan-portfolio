import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE, SOCIALS } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();
const COMPANY_URL = 'https://ragreon-tech-website.netlify.app/';

export const Footer: React.FC = () => {
  return (
    <footer className="glass-bar w-full text-white pt-14 pb-24 px-6 md:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-1">
          <a href="/" className="text-2xl font-black tracking-tight uppercase flex items-center">
            <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">{SITE.name.charAt(0)}</span>
            <span>{SITE.name.slice(1)}.</span>
          </a>
          <p className="text-[11px] text-gray-400 font-mono tracking-widest uppercase">
            {SITE.role}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {SOCIALS.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-chip px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-all hover:scale-105"
            >
              {social.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-5 text-xs text-gray-400 uppercase tracking-widest font-bold">
            <a href="#about" className="hover:text-red-500 transition-colors">About</a>
            <a href="#skills" className="hover:text-red-500 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-red-500 transition-colors">Projects</a>
            <a href="#services" className="hover:text-red-500 transition-colors">Services</a>
            <a href="#achievements" className="hover:text-red-500 transition-colors">Achievements</a>
            <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
          </div>
          <div className="flex flex-col items-center md:items-end gap-2 sm:gap-1.5 text-center md:text-right">
            <div className="text-[11px] text-gray-500 font-mono uppercase tracking-wider">
              &copy; {CURRENT_YEAR} {SITE.name}. All rights reserved.
            </div>
            <p className="text-[11px] text-gray-400 font-mono tracking-wider leading-relaxed">
              Designed &amp; Developed by{' '}
              <a
                href={COMPANY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RagReon Tech — Visit official website (opens in a new tab)"
                className="group inline-flex items-center gap-1 font-semibold text-red-500 hover:text-red-400 transition-colors duration-200 underline decoration-red-500/35 underline-offset-4 hover:decoration-red-400/80"
              >
                <span>RagReon Tech</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
