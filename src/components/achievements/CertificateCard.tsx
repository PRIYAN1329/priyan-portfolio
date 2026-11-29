import React from 'react';
import { Award, Eye } from 'lucide-react';
import type { CertificateRecord } from '../../data/certificates';

interface CertificateCardProps {
  certificate: CertificateRecord;
  onSelect: (cert: CertificateRecord) => void;
  className?: string;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certificate,
  onSelect,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(certificate)}
      aria-label={`View certificate: ${certificate.title} from ${certificate.organization}`}
      className={`glass glass-grid-card group relative flex flex-col overflow-hidden rounded-3xl p-3.5 text-left transition-all duration-300 hover:scale-[1.02] focus:outline-none ${className}`}
    >
      {/* Certificate Image Container (main visual element) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b0a0e]">
        <img
          src={certificate.image}
          alt={certificate.title}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

        {/* Top Badge */}
        <span className="glass-chip-red absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
          <Award className="h-3 w-3" />
          {certificate.certificateType}
        </span>

        {/* Hover Reveal Indicator */}
        <span className="glass-chip absolute bottom-2.5 right-2.5 inline-flex translate-y-1.5 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <Eye className="h-3.5 w-3.5 text-[#ff334b]" />
          View Certificate
        </span>
      </div>

      {/* Card Copy */}
      <div className="flex flex-1 flex-col justify-between gap-2 px-1.5 pb-1 pt-3.5">
        <div>
          <span className="block truncate text-[10px] font-bold uppercase tracking-[0.16em] text-red-400">
            {certificate.category}
          </span>
          <h3 className="mt-1 line-clamp-2 text-sm sm:text-base font-semibold leading-snug text-white group-hover:text-red-100 transition-colors">
            {certificate.title}
          </h3>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[11px] text-gray-400">
          <span className="truncate font-medium text-gray-300">
            {certificate.organization}
          </span>
          <span className="shrink-0 font-mono text-[10px] text-gray-400">
            {certificate.date}
          </span>
        </div>
      </div>
    </button>
  );
};
