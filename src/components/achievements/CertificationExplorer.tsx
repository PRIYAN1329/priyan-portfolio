import React, { useMemo, useState } from 'react';
import { ArrowLeft, Award, Layers } from 'lucide-react';
import {
  CERTIFICATIONS,
  type CertificateFilterCategory,
  type CertificateRecord,
} from '../../data/certificates';
import { CertificateFilters } from './CertificateFilters';
import { CertificateCarousel } from './CertificateCarousel';
import { CertificateModal } from './CertificateModal';

interface CertificationExplorerProps {
  onBack: () => void;
}

export const CertificationExplorer: React.FC<CertificationExplorerProps> = ({
  onBack,
}) => {
  const [selectedFilter, setSelectedFilter] =
    useState<CertificateFilterCategory>('All');
  const [activeCertificate, setActiveCertificate] =
    useState<CertificateRecord | null>(null);

  const filteredCertificates = useMemo(() => {
    if (selectedFilter === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((cert) =>
      cert.filterCategories.includes(selectedFilter)
    );
  }, [selectedFilter]);

  const currentModalIndex = activeCertificate
    ? filteredCertificates.findIndex((c) => c.id === activeCertificate.id)
    : -1;

  const handleNavigateModal = (direction: 1 | -1) => {
    if (currentModalIndex === -1 || filteredCertificates.length === 0) return;
    const nextIdx =
      (currentModalIndex + direction + filteredCertificates.length) %
      filteredCertificates.length;
    setActiveCertificate(filteredCertificates[nextIdx]);
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="glass glass-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-100 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 text-[#ff334b]" />
          <span>Back</span>
        </button>

        <span className="glass-chip-red inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white tabular-nums">
          <Award className="h-3.5 w-3.5" />
          {String(CERTIFICATIONS.length).padStart(2, '0')} CERTIFICATIONS
        </span>
      </div>

      {/* Section Introduction & Mini Stats */}
      <div className="glass glass-panel-card rounded-3xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff334b]">
            Certifications &amp; Achievements
          </span>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white">
            Courses, Internships, Competitions &amp; Technical Credentials
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-gray-300">
            An overview of my technical learning journey, certifications, competitions,
            internships, and participation in technology-focused events.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 shrink-0">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
            <span className="block text-2xl sm:text-3xl font-bold text-white tabular-nums">
              11<span className="text-[#ff334b]">+</span>
            </span>
            <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-wider text-gray-400">
              Certificates &amp; Achievements
            </span>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
            <span className="flex items-center gap-1.5 text-xl sm:text-2xl font-bold text-white">
              <Layers className="h-5 w-5 text-[#ff334b]" />
              Multiple
            </span>
            <span className="mt-1 block text-[11px] font-medium uppercase tracking-wider text-gray-400">
              Technical &amp; Learning Domains
            </span>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <CertificateFilters
        selected={selectedFilter}
        onSelect={setSelectedFilter}
        certificates={CERTIFICATIONS}
      />

      {/* Animated Infinite Horizontal Certificate Showcase */}
      <CertificateCarousel
        certificates={filteredCertificates}
        onSelect={setActiveCertificate}
        filterKey={selectedFilter}
      />

      {/* Certificate Detail Modal */}
      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
        onNavigate={handleNavigateModal}
        totalCount={filteredCertificates.length}
        currentIndex={currentModalIndex}
      />
    </div>
  );
};
