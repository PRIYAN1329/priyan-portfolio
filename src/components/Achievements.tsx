import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { PATENTS, type PatentPublication } from '../data/patents';
import { CERTIFICATIONS } from '../data/certificates';
import {
  AchievementDetailView,
  type ActiveAchievementItem,
} from './AchievementModal';
import { CertificationExplorer } from './achievements/CertificationExplorer';

gsap.registerPlugin(ScrollTrigger);

type CategoryMode = 'patents' | 'certifications';
type LayerStep = 1 | 2 | 3;

function shortestAngleDiff(target: number, current: number) {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

function wrapAngle(rad: number) {
  let a = rad % (Math.PI * 2);
  if (a > Math.PI) a -= Math.PI * 2;
  if (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export const Achievements: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const stageContainerRef = useRef<HTMLDivElement>(null);

  const [layer, setLayer] = useState<LayerStep>(1);
  const [category, setCategory] = useState<CategoryMode>('patents');
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);

  const [renderAngle, setRenderAngle] = useState(0);
  const angleRef = useRef(0);
  const dragOffsetRef = useRef<number | null>(null);
  const dragStartXRef = useRef(0);
  const dragOriginXRef = useRef(0);
  const dragMovedRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);

  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
        .fromTo(
          titleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }
        )
        .fromTo(
          stageContainerRef.current,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
          '-=0.25'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const items: PatentPublication[] = PATENTS;
  const total = items.length;
  const stepAngle = (Math.PI * 2) / total;

  useEffect(() => {
    if (layer !== 2 || category !== 'patents') return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      const target = activeIndex * stepAngle;
      angleRef.current = target;
      setRenderAngle(target);
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (dragOffsetRef.current !== null) {
        angleRef.current = dragOffsetRef.current;
        setRenderAngle(angleRef.current);
        return;
      }

      const target = activeIndex * stepAngle;
      const diff = shortestAngleDiff(target, angleRef.current);
      if (Math.abs(diff) < 0.0008) {
        angleRef.current = target;
        setRenderAngle(target);
        return;
      }

      angleRef.current += diff * (1 - Math.exp(-9.5 * dt));
      setRenderAngle(angleRef.current);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [layer, category, activeIndex, stepAngle]);

  useEffect(() => {
    if (layer !== 2 || category !== 'patents' || !autoRotate || isInteracting) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [layer, category, autoRotate, isInteracting, total]);

  useEffect(() => {
    if (layer !== 2 || category !== 'patents') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + total) % total);
      } else if (e.key === 'Escape') {
        setLayer(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [layer, category, total]);

  const handleEnterCategory = (selected: CategoryMode) => {
    setCategory(selected);
    setActiveIndex(0);
    angleRef.current = 0;
    setRenderAngle(0);
    setLayer(2);
  };

  const handleOpenDetail = (idx: number) => {
    setActiveIndex(idx);
    setLayer(3);
  };

  const handleNavigateDetail = (direction: 1 | -1) => {
    setActiveIndex((prev) => (prev + direction + total) % total);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    dragOriginXRef.current = e.clientX;
    dragMovedRef.current = false;
    dragOffsetRef.current = angleRef.current;
    activePointerIdRef.current = e.pointerId;
    setIsInteracting(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragOffsetRef.current === null) return;
    if (!dragMovedRef.current && Math.abs(e.clientX - dragOriginXRef.current) > 8) {
      dragMovedRef.current = true;
      if (activePointerIdRef.current !== null) {
        e.currentTarget.setPointerCapture?.(activePointerIdRef.current);
      }
    }
    if (!dragMovedRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    const sensitivity = viewportWidth < 640 ? 0.0085 : 0.0055;
    dragOffsetRef.current = angleRef.current - dx * sensitivity;
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = () => {
    if (dragOffsetRef.current === null) return;
    if (dragMovedRef.current) {
      const snapped = Math.round(dragOffsetRef.current / stepAngle);
      const normalized = ((snapped % total) + total) % total;
      setActiveIndex(normalized);
    }
    dragOffsetRef.current = null;
    activePointerIdRef.current = null;
    setIsInteracting(false);
    window.setTimeout(() => {
      dragMovedRef.current = false;
    }, 0);
  };

  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
  const radiusX = isMobile ? 132 : isTablet ? 235 : 340;
  const radiusZ = isMobile ? 90 : isTablet ? 155 : 210;
  const cardWidth = isMobile ? 236 : isTablet ? 276 : 312;
  const cardHeight = isMobile ? 310 : isTablet ? 344 : 368;

  const activeDetail: ActiveAchievementItem = {
    kind: 'patent',
    item: PATENTS[activeIndex] ?? PATENTS[0],
    index: activeIndex,
  };

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-28 px-5 md:px-12 lg:px-16 flex flex-col items-center justify-center overflow-hidden border-t border-white/5"
    >
      {/* Section Title */}
      <div ref={titleRef} className="flex flex-col items-center text-center mb-14 z-10">
        <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-2 flex items-center gap-1.5">
          <img src="/assets/icon.svg" alt="" aria-hidden="true" className="w-5 h-5 object-contain" />
          Patents &amp; Credentials
        </span>
        <h2 className="text-5xl md:text-7xl font-black tracking-tight uppercase text-white">
          ACHIEVEMENTS.
        </h2>
        <div className="w-20 h-1.5 bg-[#a31515] mt-3 rounded-full" />
      </div>

      {/* 3-Layer Interactive Stage */}
      <div ref={stageContainerRef} className="relative w-full max-w-7xl z-10">
        <div className="red-halo" aria-hidden="true" />

        <AnimatePresence mode="wait">
          {/* ───────────── LAYER 1: CATEGORY SELECTION ───────────── */}
          {layer === 1 && (
            <motion.div
              key="layer-1"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-4xl"
            >
              <div className="grid-blur grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {/* PATENTS */}
                <button
                  type="button"
                  onClick={() => handleEnterCategory('patents')}
                  className="glass glass-grid-card group relative flex flex-col justify-between gap-8 rounded-3xl p-7 sm:p-9 text-left focus:outline-none"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[#ff334b]/40 bg-[#a31515]/20 text-[#ff334b] shadow-[0_0_24px_rgba(255,42,59,0.22)] transition-transform duration-300 group-hover:scale-105">
                      <ShieldCheck className="h-7 w-7" />
                    </span>
                    <span className="glass-chip-red rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white tabular-nums">
                      {String(PATENTS.length).padStart(2, '0')} PATENTS
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white group-hover:text-[#ff334b] transition-colors">
                      PATENTS
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-gray-400">
                      Published Patent Applications
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold uppercase tracking-[0.18em] text-gray-300 group-hover:text-white">
                    <span>Open Patent Explorer</span>
                    <ArrowUpRight className="h-4 w-4 text-[#ff334b] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>

                {/* CERTIFICATIONS */}
                <button
                  type="button"
                  onClick={() => handleEnterCategory('certifications')}
                  className="glass glass-grid-card group relative flex flex-col justify-between gap-8 rounded-3xl p-7 sm:p-9 text-left focus:outline-none"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[#ff334b]/40 bg-[#a31515]/20 text-[#ff334b] shadow-[0_0_24px_rgba(255,42,59,0.22)] transition-transform duration-300 group-hover:scale-105">
                      <Award className="h-7 w-7" />
                    </span>
                    <span className="glass-chip-red rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white tabular-nums">
                      {String(CERTIFICATIONS.length).padStart(2, '0')} CERTIFICATIONS
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white group-hover:text-[#ff334b] transition-colors">
                      CERTIFICATIONS
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-gray-400">
                      Courses &amp; Credentials
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold uppercase tracking-[0.18em] text-gray-300 group-hover:text-white">
                    <span>Open Certification Explorer</span>
                    <ArrowUpRight className="h-4 w-4 text-[#ff334b] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* ───────────── LAYER 2: PATENT 3D CAROUSEL OR 11-CERTIFICATE SHOWCASE ───────────── */}
          {layer === 2 && category === 'certifications' && (
            <motion.div
              key="layer-2-certifications"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <CertificationExplorer onBack={() => setLayer(1)} />
            </motion.div>
          )}

          {layer === 2 && category === 'patents' && (
            <motion.div
              key="layer-2-patents"
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.985 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              {/* Layer 2 Top Controls */}
              <div className="mb-4 flex w-full max-w-5xl flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setLayer(1)}
                  className="glass glass-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-100 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4 text-[#ff334b]" />
                  <span>Back</span>
                </button>

                <div className="flex items-center gap-2.5">
                  <span className="glass-chip-red inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {String(PATENTS.length).padStart(2, '0')} PATENTS
                  </span>
                  <span className="glass-chip rounded-full px-3 py-1.5 text-xs font-mono text-gray-300 tabular-nums">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAutoRotate((v) => !v)}
                    aria-label={autoRotate ? 'Pause carousel rotation' : 'Resume carousel rotation'}
                    title={autoRotate ? 'Pause rotation' : 'Auto-rotate'}
                    className="glass-chip grid h-8 w-8 place-items-center rounded-full text-gray-300 hover:border-[#ff334b]/50 hover:text-white"
                  >
                    {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              {/* 3D Orbital Stage */}
              <div
                className="relative w-full max-w-6xl select-none overflow-hidden touch-pan-y"
                style={{
                  height: cardHeight + 48,
                  perspective: isMobile ? '900px' : isTablet ? '1150px' : '1450px',
                }}
                onMouseEnter={() => setIsInteracting(true)}
                onMouseLeave={() => {
                  if (dragOffsetRef.current === null) setIsInteracting(false);
                }}
                onFocus={() => setIsInteracting(true)}
                onBlur={() => setIsInteracting(false)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                <div
                  className="relative h-full w-full flex items-center justify-center"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {items.map((item, idx) => {
                    const rel = wrapAngle(idx * stepAngle - renderAngle);
                    const cos = Math.cos(rel);
                    const sin = Math.sin(rel);
                    const frontness = (cos + 1) / 2;

                    const tx = sin * radiusX;
                    const tz = cos * radiusZ - radiusZ * 0.15;
                    const ty = (1 - cos) * -10;
                    const rotateY = -(rel * 180) / Math.PI * 0.42;
                    const scale = 0.68 + 0.34 * frontness;
                    const opacity = 0.22 + 0.78 * Math.pow(frontness, 1.35);
                    const zIndex = Math.round(frontness * 100);
                    const isFocused = idx === activeIndex;

                    const numCode = String(idx + 1).padStart(2, '0');

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          if (dragMovedRef.current) return;
                          if (isFocused) {
                            handleOpenDetail(idx);
                          } else {
                            setActiveIndex(idx);
                          }
                        }}
                        aria-label={
                          isFocused
                            ? `Open details for ${item.title}`
                            : `Focus ${item.title}`
                        }
                        style={{
                          width: cardWidth,
                          height: cardHeight,
                          zIndex,
                          opacity,
                          transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                          willChange: 'transform, opacity',
                        }}
                        className={`glass absolute flex flex-col justify-between rounded-3xl p-4 sm:p-5 text-left transition-[border-color,box-shadow] duration-300 focus:outline-none ${
                          isFocused
                            ? 'glass-panel-card border-[#ff334b]/65 shadow-[0_24px_70px_-18px_rgba(0,0,0,0.92),0_0_46px_-18px_rgba(255,42,59,0.55)] cursor-pointer'
                            : 'border-white/10 hover:border-[#ff334b]/35 cursor-pointer'
                        }`}
                      >
                        {/* Top Header Strip */}
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`rounded-xl px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                              isFocused
                                ? 'bg-[#d81e2f] text-white shadow-[0_0_16px_rgba(216,30,47,0.5)]'
                                : 'glass-chip text-gray-300'
                            }`}
                          >
                            {numCode}
                          </span>

                          <span
                            className={`truncate rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                              isFocused
                                ? 'border border-[#ff334b]/45 bg-[#a31515]/25 text-red-200'
                                : 'glass-chip text-gray-400'
                            }`}
                          >
                            {item.applicationNumber}
                          </span>
                        </div>

                        {/* Middle Preview + Title */}
                        <div className="my-auto flex flex-col gap-2.5 py-2">
                          <div className="relative h-28 w-full overflow-hidden rounded-xl border border-white/15 bg-white/[0.94] p-1">
                            <img
                              src={item.image}
                              alt={item.title}
                              draggable={false}
                              loading="lazy"
                              className="h-full w-full object-contain"
                            />
                            <span className="absolute bottom-1.5 right-1.5 rounded-full bg-black/75 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-red-300">
                              {item.publicationDate}
                            </span>
                          </div>

                          <span className="truncate text-[10px] font-bold uppercase tracking-[0.16em] text-red-400">
                            {item.category}
                          </span>

                          <h3
                            className={`line-clamp-3 text-sm sm:text-base font-semibold leading-snug ${
                              isFocused ? 'text-white' : 'text-gray-200'
                            }`}
                          >
                            {item.title}
                          </h3>
                        </div>

                        {/* Card Footer Action */}
                        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] font-bold uppercase tracking-wider">
                          <span className={isFocused ? 'text-red-300' : 'text-gray-500'}>
                            {isFocused ? 'Inspect Details' : 'Select Card'}
                          </span>
                          <ArrowUpRight
                            className={`h-4 w-4 transition-transform ${
                              isFocused ? 'text-[#ff334b]' : 'text-gray-500'
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Carousel Controls */}
              <div className="mt-4 flex flex-col items-center gap-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                    aria-label="Previous item"
                    className="glass glass-hover grid h-10 w-10 place-items-center rounded-full text-gray-200 hover:text-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <div className="flex items-center gap-2" role="tablist" aria-label="Carousel items">
                    {items.map((item, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Select item ${idx + 1}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'w-7 bg-[#ff334b] shadow-[0_0_12px_rgba(255,51,75,0.8)]'
                              : 'w-2 bg-white/25 hover:bg-white/50'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                    aria-label="Next item"
                    className="glass glass-hover grid h-10 w-10 place-items-center rounded-full text-gray-200 hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenDetail(activeIndex)}
                  className="glass-red inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                >
                  <span>
                    Open {category === 'patents' ? 'Patent' : 'Certificate'} Details
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ───────────── LAYER 3: INDIVIDUAL DETAIL VIEW ───────────── */}
          {layer === 3 && (
            <motion.div
              key="layer-3"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              <AchievementDetailView
                active={activeDetail}
                onBack={() => setLayer(2)}
                onNavigate={handleNavigateDetail}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
