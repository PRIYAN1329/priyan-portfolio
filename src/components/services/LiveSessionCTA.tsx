import React from 'react';
import { CalendarPlus } from 'lucide-react';

interface LiveSessionCTAProps {
  onOpenLiveSession: () => void;
}

export const LiveSessionCTA: React.FC<LiveSessionCTAProps> = ({ onOpenLiveSession }) => {
  return (
    <div className="mt-12 w-full max-w-4xl z-10">
      <div className="glass glass-panel-card relative overflow-hidden rounded-3xl border border-red-500/25 p-6 sm:p-8 md:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-red-600/15 blur-3xl"
        />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#ff334b]">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
              ONLINE LEARNING
            </span>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
              Interested in Learning Something New?
            </h3>

            <p className="text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed">
              Explore practical online learning sessions, technical demonstrations, CAD training,
              engineering concepts, project guidance and skill development through interactive live
              sessions.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenLiveSession}
            className="glass-red shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white cursor-pointer hover:-translate-y-0.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            <CalendarPlus className="w-4 h-4 shrink-0" />
            REGISTER FOR A LIVE SESSION
          </button>
        </div>
      </div>
    </div>
  );
};
