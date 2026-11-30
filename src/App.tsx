/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import {
  PRIMARY_NAVIGATION,
  CONCEPT_PARTNERS,
  PageRouteId,
} from './data/brandConcept';
import {
  resolveInitialIntroState,
  getNextAndPrevDestinations,
} from './utils/navigationLogic';
import { MonolithPrimaryLogo } from './components/BrandMarks';
import { CinematicIntro } from './components/CinematicIntro';
import { NavigationSystem } from './components/NavigationSystem';
import { HomeView } from './pages/HomeView';
import { TeamView, GarageView } from './pages/TeamAndGarageViews';
import { RacingView, NewsroomView } from './pages/RacingAndNewsroomViews';
import {
  BrandIdentityView,
  PartnersView,
  CollectionView,
} from './pages/IdentityPartnersCollectionViews';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const reduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return resolveInitialIntroState(window.location.search, reduced).showIntro;
  });

  const [activePage, setActivePage] = useState<PageRouteId>('home');

  useEffect(() => {
    document.body.dataset.route = activePage;
  }, [activePage]);

  const handleNavigate = (page: PageRouteId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { current, prev, next } = getNextAndPrevDestinations(activePage);

  return (
    <div className="min-h-screen flex flex-col bg-[#07090E] text-[#F4F3EF]">
      {/* First-Visit Cinematic Car Reveal Sequence */}
      {showIntro && <CinematicIntro onComplete={() => setShowIntro(false)} />}

      {/* Top Bar & Full-Screen 01-08 Immersive Navigation */}
      <NavigationSystem
        activePage={activePage}
        onNavigate={handleNavigate}
        onReplayIntro={() => setShowIntro(true)}
      />

      {/* Active Multi-Page Concept View */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onReplayIntro={() => setShowIntro(true)}
          />
        )}
        {activePage === 'team' && <TeamView onNavigate={handleNavigate} />}
        {activePage === 'garage' && <GarageView onNavigate={handleNavigate} />}
        {activePage === 'racing' && <RacingView />}
        {activePage === 'newsroom' && <NewsroomView />}
        {activePage === 'identity' && <BrandIdentityView />}
        {activePage === 'partners' && <PartnersView onNavigate={handleNavigate} />}
        {activePage === 'collection' && <CollectionView />}
      </main>

      {/* Sequential Chapter Transition Bar (01 — 08 Architecture) */}
      <section
        aria-label="Chapter Sequence Pagination"
        className="border-t border-white/15 bg-[#050608]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-x border-white/10">
          <button
            type="button"
            onClick={() => handleNavigate(prev.id)}
            className="group flex items-center gap-4 text-left p-6 hover:bg-white/[0.03] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#94A3B8] group-hover:text-[#E63222] shrink-0" />
            <div>
              <div className="font-mono-tech text-[11px] text-[#94A3B8]">
                PREVIOUS CHAPTER · {prev.index}
              </div>
              <div className="font-display text-2xl font-bold text-[#F4F3EF]">
                {prev.label}
              </div>
            </div>
          </button>

          <div className="p-6 text-center flex flex-col justify-center">
            <div className="font-mono-tech text-xs text-[#E63222]">
              CHAPTER {current.index} OF 08
            </div>
            <div className="font-display text-2xl font-bold text-[#F4F3EF] mt-0.5">
              {current.label}
            </div>
            <div className="font-mono-tech text-xs text-[#94A3B8]">
              {current.koreanSubtitle}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleNavigate(next.id)}
            className="group flex items-center justify-end gap-4 text-right p-6 hover:bg-white/[0.03] transition-colors cursor-pointer"
          >
            <div>
              <div className="font-mono-tech text-[11px] text-[#94A3B8]">
                NEXT CHAPTER · {next.index}
              </div>
              <div className="font-display text-2xl font-bold text-[#F4F3EF]">
                {next.label}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#E63222] shrink-0" />
          </button>
        </div>
      </section>

      {/* Quiet Architectural Footer & Concept Disclaimer */}
      <footer className="border-t border-white/15 bg-[#050608] text-[#94A3B8]">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <MonolithPrimaryLogo className="w-8 h-8" />
                <span className="font-display text-2xl font-bold tracking-wider text-[#F4F3EF]">
                  HYUNDAI GROUP FORMULA 1 TEAM
                </span>
              </div>
              <p className="text-xs leading-relaxed max-w-md mb-6">
                An independent motorsport visual concept, digital brand book, and multi-page
                interactive prototype exploring an original creative direction inspired by
                contemporary Korean industrial design and Formula 1 engineering.
              </p>
              <button
                type="button"
                onClick={() => setShowIntro(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono-tech text-[#F4F3EF] bg-[#0B1220] hover:bg-[#E63222] border border-white/15 transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3" />
                <span>REPLAY LAUNCH SEQUENCE</span>
              </button>
            </div>

            {/* 01 — 08 Directory Mirror */}
            <div className="lg:col-span-4">
              <div className="font-mono-tech text-xs text-[#F4F3EF] mb-4">
                ARCHITECTURAL INDEX (01—08)
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs font-mono-tech">
                {PRIMARY_NAVIGATION.map((nav) => (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => handleNavigate(nav.id)}
                    className={`text-left hover:text-[#E63222] transition-colors cursor-pointer ${
                      activePage === nav.id ? 'text-[#E63222] font-semibold' : 'text-[#94A3B8]'
                    }`}
                  >
                    {nav.index} — {nav.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Concept Partner Ecosystem */}
            <div className="lg:col-span-3">
              <div className="font-mono-tech text-xs text-[#F4F3EF] mb-4">
                CONCEPT PARTNER ECOSYSTEM
              </div>
              <ul className="space-y-2 text-xs font-mono-tech">
                {CONCEPT_PARTNERS.map((partner) => (
                  <li key={partner.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate('partners')}
                      className="hover:text-[#F4F3EF] transition-colors cursor-pointer"
                    >
                      {partner.index} · {partner.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono-tech">
            <span>
              INDEPENDENT PORTFOLIO CONCEPT — NOT AN OFFICIAL HYUNDAI, FORMULA 1, FIA, OR SPONSOR WEBSITE.
            </span>
            <span>PROJECT MONOLITH · HG-26 VISUAL SYSTEM</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
