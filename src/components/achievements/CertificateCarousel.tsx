import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutGrid, Pause, Play } from 'lucide-react';
import type { CertificateRecord } from '../../data/certificates';
import { CertificateCard } from './CertificateCard';

interface CertificateCarouselProps {
  certificates: CertificateRecord[];
  onSelect: (cert: CertificateRecord) => void;
  filterKey: string;
}

export const CertificateCarousel: React.FC<CertificateCarouselProps> = ({
  certificates,
  onSelect,
  filterKey,
}) => {
  const [paused, setPaused] = useState(false);
  const [gridView, setGridView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const canMarquee = certificates.length >= 4 && !gridView && !reducedMotion;
  // Scale duration proportionally so scroll speed stays comfortable regardless of filtered count
  const durationSeconds = Math.max(24, certificates.length * 4.5);

  return (
    <div className="w-full space-y-5">
      {/* Carousel Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
          Showing{' '}
          <strong className="font-bold text-white tabular-nums">
            {certificates.length}
          </strong>{' '}
          {certificates.length === 1 ? 'certificate' : 'certificates'} · Click any card to inspect
        </span>

        <div className="flex items-center gap-2">
          {certificates.length >= 4 && !gridView && !reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-200 hover:border-[#ff334b]/50 hover:text-white"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#ff334b]" />
                  Resume Track
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#ff334b]" />
                  Pause Track
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => setGridView((v) => !v)}
            className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-200 hover:border-[#ff334b]/50 hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#ff334b]" />
            {gridView ? 'Animated Track' : 'View All Grid'}
          </button>
        </div>
      </div>

      {/* Animated Track or Responsive Grid */}
      <AnimatePresence mode="wait">
        {canMarquee ? (
          <motion.div
            key={`marquee-${filterKey}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="cert-marquee-viewport relative w-full overflow-hidden py-3"
            data-paused={paused ? 'true' : 'false'}
          >
            {/* Soft edge fades matching dark canvas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-16 bg-gradient-to-r from-[#07070a] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-16 bg-gradient-to-l from-[#07070a] to-transparent"
            />

            <div
              className="cert-marquee-track flex w-max items-stretch gap-5 will-change-transform"
              style={{ animationDuration: `${durationSeconds}s` }}
            >
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1 ? true : undefined}
                  className="flex shrink-0 items-stretch gap-5"
                >
                  {certificates.map((cert) => (
                    <CertificateCard
                      key={`${dupIndex}-${cert.id}`}
                      certificate={cert}
                      onSelect={onSelect}
                      className="w-[272px] sm:w-[310px] lg:w-[330px] shrink-0"
                    />
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`grid-${filterKey}-${gridView ? 'grid' : 'few'}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid-blur grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 py-2"
          >
            {certificates.map((cert) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                onSelect={onSelect}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
