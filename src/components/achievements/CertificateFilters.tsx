import React from 'react';
import { motion } from 'framer-motion';
import {
  CERTIFICATE_FILTERS,
  type CertificateFilterCategory,
  type CertificateRecord,
} from '../../data/certificates';

interface CertificateFiltersProps {
  selected: CertificateFilterCategory;
  onSelect: (category: CertificateFilterCategory) => void;
  certificates: CertificateRecord[];
}

export const CertificateFilters: React.FC<CertificateFiltersProps> = ({
  selected,
  onSelect,
  certificates,
}) => {
  const getCount = (cat: CertificateFilterCategory) =>
    cat === 'All'
      ? certificates.length
      : certificates.filter((c) => c.filterCategories.includes(cat)).length;

  return (
    <div
      role="tablist"
      aria-label="Filter certificates by category"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {CERTIFICATE_FILTERS.map((cat) => {
        const isActive = selected === cat;
        const count = getCount(cat);

        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(cat)}
            className={`relative inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors focus:outline-none ${
              isActive
                ? 'text-white'
                : 'glass-chip text-gray-300 hover:border-[#ff334b]/45 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="cert-filter-active-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="glass-chip-red absolute inset-0 rounded-full"
              />
            )}
            <span className="relative z-10">{cat}</span>
            <span
              className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                isActive ? 'bg-black/30 text-white' : 'bg-white/[0.06] text-gray-400'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
