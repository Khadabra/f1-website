import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PRIMARY_NAVIGATION, PageRouteId } from '../data/brandConcept';
import { MonolithPrimaryLogo } from './BrandMarks';

interface NavigationSystemProps {
  activePage: PageRouteId;
  onNavigate: (page: PageRouteId) => void;
  onReplayIntro: () => void;
}

export function NavigationSystem({
  activePage,
  onNavigate,
  onReplayIntro,
}: NavigationSystemProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<PageRouteId>(activePage);

  useEffect(() => {
    setHoveredId(activePage);
  }, [activePage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const previewItem =
    PRIMARY_NAVIGATION.find((item) => item.id === hoveredId) ?? PRIMARY_NAVIGATION[0];

  const handleSelectRoute = (id: PageRouteId) => {
    onNavigate(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 py-3.5 sm:py-4 bg-[#050608]/95 backdrop-blur-md border-b border-white/10">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleSelectRoute('home')}
          className="text-sm sm:text-lg font-display font-bold tracking-wider text-[#F4F3EF] hover:text-[#E63222] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          HYUNDAI GROUP FORMULA 1 TEAM
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Quick Navigation"
          className="hidden lg:flex items-center gap-8 text-xs font-mono-tech text-[#94A3B8]"
        >
          {(
            [
              { id: 'home', label: '01. Home' },
              { id: 'team', label: '02. The Team' },
              { id: 'garage', label: '03. The Garage' },
              { id: 'racing', label: '04. Racing' },
              { id: 'identity', label: '06. Brand Identity' },
            ] as { id: PageRouteId; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectRoute(item.id)}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activePage === item.id
                  ? 'text-[#F4F3EF] border-[#E63222]'
                  : 'border-transparent hover:text-[#F4F3EF]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Immersive Full-Screen Navigation Trigger) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open full-screen 01 to 08 navigation index"
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-mono-tech font-medium text-[#F4F3EF] bg-[#0B101B] hover:bg-[#E63222] border border-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Menu className="w-3.5 h-3.5" />
            <span>INDEX 01—08</span>
          </button>
        </div>
      </header>

      {/* Immersive Full-Screen Architectural Navigation Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#050608] text-[#F4F3EF] flex flex-col justify-between overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Full-Screen Brand Experience Navigation"
        >
          {/* Overlay Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <MonolithPrimaryLogo className="w-7 h-7" />
              <span className="font-mono-tech text-xs tracking-widest text-[#94A3B8]">
                HYUNDAI GROUP FORMULA 1 TEAM · DIRECTORY 01—08
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onReplayIntro();
                }}
                className="px-3.5 py-2 text-xs font-mono-tech text-[#94A3B8] hover:text-[#F4F3EF] border border-white/15 hover:border-white/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                REPLAY LAUNCH REVEAL
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono-tech font-semibold text-[#F4F3EF] bg-[#E63222] hover:bg-[#c9281a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>CLOSE</span>
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Edge-to-Edge Split Directory Grid */}
          <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {/* Left 7 Columns: 01 — 08 Primary Routes */}
            <div className="lg:col-span-7 flex flex-col justify-center divide-y divide-white/10">
              {PRIMARY_NAVIGATION.map((item) => {
                const isCurrent = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(item.id)}
                    onFocus={() => setHoveredId(item.id)}
                    onClick={() => handleSelectRoute(item.id)}
                    className={`w-full group flex items-baseline justify-between py-4 sm:py-5 px-6 sm:px-12 text-left transition-colors cursor-pointer ${
                      isCurrent ? 'bg-[#0B1220]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-baseline gap-6">
                      <span
                        className={`font-mono-tech text-xs sm:text-sm ${
                          isCurrent
                            ? 'text-[#E63222] font-semibold'
                            : 'text-[#94A3B8] group-hover:text-[#E63222]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F3EF] group-hover:translate-x-2 transition-transform">
                        {item.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="hidden sm:inline-block font-mono-tech text-xs text-[#94A3B8]">
                        {item.koreanSubtitle}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#E63222] transition-colors" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 5 Columns: Full-Bleed Editorial Plate Preview */}
            <div className="lg:col-span-5 relative bg-[#070A10] flex flex-col justify-between p-8 sm:p-12">
              <div className="flex items-center justify-between text-xs font-mono-tech text-[#E63222] pb-4 border-b border-white/10">
                <span>CHAPTER {previewItem.index}</span>
                <span>{previewItem.focalMetric}</span>
              </div>

              <div className="my-6 aspect-[16/10] w-full overflow-hidden bg-[#030406] border border-white/10">
                <img
                  src={previewItem.previewImage}
                  alt={previewItem.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>

              <div>
                <div className="font-mono-tech text-xs text-[#94A3B8] mb-1">
                  {previewItem.koreanSubtitle}
                </div>
                <h3 className="font-display text-4xl font-bold text-[#F4F3EF] mb-2">
                  {previewItem.index} — {previewItem.label}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {previewItem.summary}
                </p>
              </div>
            </div>
          </div>

          {/* Overlay Footer Disclaimer */}
          <div className="px-6 py-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tech text-[#94A3B8]">
            <span>
              FICTIONAL INDEPENDENT MOTORSPORT CONCEPT — NOT AN OFFICIAL HYUNDAI, FORMULA 1, OR FIA WEBSITE.
            </span>
            <span>N-LINE · S-OIL · SAMSUNG · SHINSEGAE · SK HYNIX · KB FINANCIAL</span>
          </div>
        </div>
      )}
    </>
  );
}
