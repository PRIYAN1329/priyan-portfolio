import React from 'react';
import {
  Box,
  CircuitBoard,
  Cog,
  DraftingCompass,
  Gauge,
  PencilRuler,
  Shapes,
  Wrench,
} from 'lucide-react';
import { TECH_ICONS } from './techIcons';
import { TECH_STACK } from '../data/portfolioData';

const ICON_CLASS =
  'shrink-0 w-14 h-14 md:w-16 md:h-16 transition-transform duration-300 group-hover:scale-110';

const ENGINEERING_ICON_MAP: Record<
  string,
  React.FC<{ className?: string; 'aria-label'?: string }>
> = {
  solidworks: ({ className, 'aria-label': ariaLabel }) => (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label={ariaLabel}
      className={className}
      style={{ filter: 'drop-shadow(0 0 10px rgba(226, 35, 26, 0.55))' }}
    >
      <path d="M12 2.5L20.2 7.2L12 11.9L3.8 7.2Z" fill="#ff4b58" />
      <path d="M3.8 7.2L12 11.9V21.5L3.8 16.8Z" fill="#E2231A" />
      <path d="M20.2 7.2V16.8L12 21.5V11.9Z" fill="#9e141c" />
      <path
        d="M12 2.5L20.2 7.2V16.8L12 21.5L3.8 16.8V7.2Z M3.8 7.2L12 11.9L20.2 7.2 M12 11.9V21.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.15"
        strokeLinejoin="round"
        strokeOpacity="0.9"
      />
      <path
        d="M7.8 4.9L12 7.3L16.2 4.9"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.85"
      />
    </svg>
  ),
  cad: ({ className, 'aria-label': ariaLabel }) => (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label={ariaLabel}
      fill="none"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ filter: 'drop-shadow(0 0 10px rgba(255, 42, 59, 0.45))' }}
    >
      <path d="M12 3v10" stroke="#ff3b4b" />
      <path d="M9.5 5.5L12 3l2.5 2.5" stroke="#ff3b4b" />
      <path d="M12 13l8.5 4.8" stroke="#f3f4f6" />
      <path d="M18.8 14.2l1.7 3.6-3.9.4" stroke="#f3f4f6" />
      <path d="M12 13l-8.5 4.8" stroke="#f3f4f6" />
      <path d="M7.4 18.2l-3.9-.4 1.7-3.6" stroke="#f3f4f6" />
      <circle cx="12" cy="13" r="1.6" fill="#ff3b4b" stroke="none" />
    </svg>
  ),
  '3d modelling': ({ className, 'aria-label': ariaLabel }) => (
    <Box
      aria-label={ariaLabel}
      role="img"
      strokeWidth={1.75}
      className={className}
      style={{ color: '#f3f4f6', filter: 'drop-shadow(0 0 10px rgba(255, 42, 59, 0.45))' }}
    />
  ),
  'mechanical design': ({ className, 'aria-label': ariaLabel }) => (
    <Cog
      aria-label={ariaLabel}
      role="img"
      strokeWidth={1.75}
      className={className}
      style={{ color: '#f3f4f6', filter: 'drop-shadow(0 0 10px rgba(255, 42, 59, 0.45))' }}
    />
  ),
  'product design': ({ className, 'aria-label': ariaLabel }) => (
    <Shapes
      aria-label={ariaLabel}
      role="img"
      strokeWidth={1.75}
      className={className}
      style={{ color: '#f3f4f6', filter: 'drop-shadow(0 0 10px rgba(255, 42, 59, 0.45))' }}
    />
  ),
  cam: ({ className, 'aria-label': ariaLabel }) => (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label={ariaLabel}
      fill="none"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ filter: 'drop-shadow(0 0 10px rgba(255, 42, 59, 0.45))' }}
    >
      <path d="M9 3h6v4l-1.5 2.5h-3L9 7z" stroke="#f3f4f6" />
      <path d="M10.5 9.5v4l1.5 1.5 1.5-1.5v-4" stroke="#f3f4f6" />
      <path d="M4 17.5h16" stroke="#ff3b4b" />
      <path d="M4 20.5h12" stroke="#f3f4f6" />
      <circle cx="18.5" cy="20.5" r="1.25" fill="#ff3b4b" stroke="none" />
    </svg>
  ),
  electronics: ({ className, 'aria-label': ariaLabel }) => (
    <CircuitBoard
      aria-label={ariaLabel}
      role="img"
      strokeWidth={1.75}
      className={className}
      style={{ color: '#f3f4f6', filter: 'drop-shadow(0 0 10px rgba(255, 42, 59, 0.45))' }}
    />
  ),
  'pneumatic systems': ({ className, 'aria-label': ariaLabel }) => (
    <Gauge
      aria-label={ariaLabel}
      role="img"
      strokeWidth={1.75}
      className={className}
      style={{ color: '#f3f4f6', filter: 'drop-shadow(0 0 10px rgba(255, 42, 59, 0.45))' }}
    />
  ),
  'mechanical fabrication': ({ className, 'aria-label': ariaLabel }) => (
    <Wrench
      aria-label={ariaLabel}
      role="img"
      strokeWidth={1.75}
      className={className}
      style={{ color: '#f3f4f6', filter: 'drop-shadow(0 0 10px rgba(255, 42, 59, 0.45))' }}
    />
  ),
  'technical drawing': ({ className, 'aria-label': ariaLabel }) => (
    <DraftingCompass
      aria-label={ariaLabel}
      role="img"
      strokeWidth={1.75}
      className={className}
      style={{ color: '#f3f4f6', filter: 'drop-shadow(0 0 10px rgba(255, 42, 59, 0.45))' }}
    />
  ),
  'engineering design': ({ className, 'aria-label': ariaLabel }) => (
    <PencilRuler
      aria-label={ariaLabel}
      role="img"
      strokeWidth={1.75}
      className={className}
      style={{ color: '#f3f4f6', filter: 'drop-shadow(0 0 10px rgba(255, 42, 59, 0.45))' }}
    />
  ),
};

const TOOLS = TECH_STACK.map((label) => {
  const key = label.toLowerCase();
  const icon = TECH_ICONS.find((i) => i.label.toLowerCase() === key);
  const CustomIcon = ENGINEERING_ICON_MAP[key];
  return {
    label,
    color: icon?.color ?? '#ff2a3b',
    path: icon?.path ?? '',
    CustomIcon,
  };
});

/** Software & tools shown as tall capsules (logo on top, name below). Edit TECH_STACK in src/data/portfolioData.ts. */

export const SoftwareStrip: React.FC = () => (
  <div className="relative w-full max-w-7xl mt-24 z-10 flex flex-col items-center">
    <div className="red-halo" aria-hidden="true" />
    <span className="relative text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-4">
      Languages &amp; Tools
    </span>
    <h3 className="relative text-4xl md:text-6xl font-black tracking-tight uppercase text-white mb-12">
      MY TECH STACK.
    </h3>
    <ul className="grid-blur relative flex flex-wrap justify-center gap-4 md:gap-6 list-none p-0 m-0">
      {TOOLS.map((tool) => (
        <li
          key={tool.label}
          className="matrix-item glass glass-grid-card group w-[132px] h-[190px] md:w-[148px] md:h-[216px] xl:w-[152px] xl:h-[224px] rounded-3xl flex flex-col items-center justify-center gap-5 px-2"
        >
          {tool.CustomIcon ? (
            <tool.CustomIcon className={ICON_CLASS} aria-label={tool.label} />
          ) : (
            <svg
              viewBox="0 0 24 24"
              role="img"
              aria-label={tool.label}
              className={ICON_CLASS}
              style={{ fill: tool.color, filter: `drop-shadow(0 0 10px ${tool.color}55)` }}
            >
              {tool.path ? (
                <path d={tool.path} />
              ) : (
                <text x="12" y="17" textAnchor="middle" fontSize="16" fontWeight="800">
                  {tool.label.charAt(0).toUpperCase()}
                </text>
              )}
            </svg>
          )}
          <span className="text-xs md:text-sm font-semibold text-gray-400 group-hover:text-gray-100 transition-colors text-center leading-tight whitespace-pre-line">
            {tool.label}
          </span>
        </li>
      ))}
    </ul>
  </div>
);
