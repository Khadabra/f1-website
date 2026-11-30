import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  ASSETS,
  CONCEPT_PARTNERS,
  NEWS_ARTICLES,
  PageRouteId,
} from '../data/brandConcept';
import {
  MonolithPrimaryLogo,
  RacingNumberDisplay,
  ChassisOrthographicBlueprint,
} from '../components/BrandMarks';

interface HomeViewProps {
  onNavigate: (page: PageRouteId) => void;
  onReplayIntro: () => void;
}

export function HomeView({ onNavigate, onReplayIntro }: HomeViewProps) {
  return (
    <div className="bg-[#050608] text-[#F4F3EF]">
      {/* 1. FULL-VIEWPORT WIND-TUNNEL HERO */}
      <section className="relative min-h-[88vh] flex flex-col justify-between border-b border-white/15 overflow-hidden">
        {/* Full-Bleed Studio Car Photograph */}
        <div className="absolute inset-0 z-0">
          <img
            src={ASSETS.heroCar}
            alt="Hyundai Group Formula 1 Team HG-26 Challenger in Wind Tunnel"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/45 to-[#050608]/40"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#050608]/90 via-[#050608]/25 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Subtle Architectural Vertical Hairline Grid */}
        <div
          className="pointer-events-none absolute inset-0 z-0 max-w-7xl mx-auto border-x border-white/[0.07] grid grid-cols-4"
          aria-hidden="true"
        >
          <div className="border-r border-white/[0.05]" />
          <div className="border-r border-white/[0.05]" />
          <div className="border-r border-white/[0.05]" />
        </div>

        {/* Top Telemetry Strip */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 pt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs font-mono-tech text-[#F4F3EF]/85">
            <span className="text-[#E63222] font-semibold">CHASSIS HG-26</span>
            <span aria-hidden="true">·</span>
            <span>NAMYANG & SEOUL WIND-TUNNEL FACILITY</span>
            <span aria-hidden="true">·</span>
            <span className="hidden sm:inline">INDEPENDENT CONCEPT</span>
          </div>

          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono-tech text-[#F4F3EF] bg-[#050608]/80 hover:bg-[#E63222] border border-white/25 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Play className="w-3 h-3" />
            <span>WATCH LAUNCH SEQUENCE</span>
          </button>
        </div>

        {/* Main Hero Editorial Statement */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-3 mb-4">
              <MonolithPrimaryLogo className="w-8 h-8" />
              <span className="font-mono-tech text-xs tracking-[0.22em] text-[#E63222]">
                HYUNDAI GROUP FORMULA 1 TEAM · PROJECT MONOLITH
              </span>
            </div>

            <h1
              className="font-display font-bold text-[#F4F3EF] tracking-tight leading-[0.9] mb-6"
              style={{ fontSize: 'clamp(3.25rem, 7.2vw, 6.5rem)', textWrap: 'balance' }}
            >
              FORM FOLLOWS FORCE.
            </h1>

            <p className="text-base sm:text-lg text-[#F4F3EF]/85 max-w-xl leading-relaxed mb-8">
              An original motorsport brand architecture conceived from zero. Built at the
              intersection of contemporary Korean industrial design, Satin Namdaemun Navy
              aerodynamics, and raw autoclave carbon precision.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('garage')}
                className="inline-flex items-center gap-3 px-6 py-3.5 text-xs font-mono-tech font-semibold text-[#F4F3EF] bg-[#E63222] hover:bg-[#c9281a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>03 — EXPLORE THE GARAGE</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('identity')}
                className="inline-flex items-center gap-3 px-6 py-3.5 text-xs font-mono-tech font-medium text-[#F4F3EF] bg-[#050608]/85 hover:bg-white hover:text-[#050608] border border-white/30 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>06 — DIGITAL BRAND BOOK</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="border-l-2 border-[#E63222] pl-5 py-1 bg-[#050608]/75 backdrop-blur-md pr-5">
              <div className="font-mono-tech text-[11px] text-[#94A3B8]">
                COMPETITION ALLOCATION
              </div>
              <div className="flex items-center gap-4 mt-2">
                <RacingNumberDisplay number="24" size="sm" />
                <div>
                  <div className="font-display text-2xl font-bold text-[#F4F3EF] leading-none">
                    HG-26 MONOLITH
                  </div>
                  <div className="font-mono-tech text-xs text-[#94A3B8] mt-1">
                    798.0 KG · 1.6L V6 HYBRID
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Edge-to-Edge F1 Pit-Wall Telemetry & Calendar Ribbon */}
        <div className="relative z-10 border-t border-white/15 bg-[#050608]/95 backdrop-blur-md">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
            <button
              type="button"
              onClick={() => onNavigate('racing')}
              className="p-4 sm:px-6 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
            >
              <div className="font-mono-tech text-[10px] text-[#E63222]">
                R01 · CIRCUIT STUDY
              </div>
              <div className="font-display text-xl font-bold text-[#F4F3EF] mt-0.5">
                Incheon Songdo Night Street
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('garage')}
              className="p-4 sm:px-6 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
            >
              <div className="font-mono-tech text-[10px] text-[#94A3B8]">
                LIVERY ARCHITECTURE
              </div>
              <div className="font-display text-xl font-bold text-[#F4F3EF] mt-0.5">
                18 GU Satin Navy & Raw Carbon
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('partners')}
              className="p-4 sm:px-6 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
            >
              <div className="font-mono-tech text-[10px] text-[#94A3B8]">
                CONCEPT ECOSYSTEM
              </div>
              <div className="font-display text-xl font-bold text-[#F4F3EF] mt-0.5">
                06 Integrated Partner Alliances
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('collection')}
              className="p-4 sm:px-6 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
            >
              <div className="font-mono-tech text-[10px] text-[#94A3B8]">
                TECHNICAL CAPSULE
              </div>
              <div className="font-display text-xl font-bold text-[#F4F3EF] mt-0.5">
                Capsule 01 · Seoul Outerwear
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 2. STARK BAEKJA PORCELAIN EDITORIAL GATEFOLD SPREAD (HIGH-CONTRAST LIGHT SURFACE SHIFT) */}
      <section className="bg-[#F3F2EE] text-[#07090E] border-b border-black/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-black/15">
          {/* Left 6 Columns: Editorial Monograph Typography */}
          <div className="lg:col-span-6 p-6 sm:p-12 lg:p-16 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-xs font-mono-tech text-[#E63222] mb-6">
                <span>CHAPTER 01</span>
                <span aria-hidden="true">·</span>
                <span>ART DIRECTION & DESIGN MANIFESTO</span>
              </div>

              <h2
                className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#07090E] leading-[0.94] mb-8"
                style={{ textWrap: 'balance' }}
              >
                KOREAN INDUSTRIAL RESTRAINT ON AN INTERNATIONAL GRID.
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-[#07090E]/80 leading-relaxed mb-8">
                <p>
                  Modern Formula 1 liveries frequently collapse under visual noise—clashing
                  sponsor gradients and arbitrary swooshes that camouflage the engineering
                  sculpture of the chassis.
                </p>
                <p>
                  Inspired by contemporary Korean architecture, dark basalt stone, and Baekja
                  porcelain, our concept strips away every non-functional ornament. A single
                  6 mm Hwaseong Vermilion datum line divides Satin Midnight Navy bodywork from
                  raw structural carbon.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-black/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <MonolithPrimaryLogo className="w-8 h-8" darkOnLight={true} />
                <span className="font-mono-tech text-xs text-[#07090E]/70">
                  60% SATIN NAVY · 30% RAW CARBON · 10% VERMILION
                </span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('identity')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono-tech font-semibold text-[#F4F3EF] bg-[#07090E] hover:bg-[#E63222] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>READ BRAND MONOGRAPH</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right 6 Columns: Full-Bleed Night Street Circuit Photography */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#050608] text-[#F4F3EF]">
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              <img
                src={ASSETS.nightCircuitAction}
                alt="HG-26 Formula 1 Car Braking Hard at Night with Glowing Carbon Discs"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-[#050608]/85 border border-white/20 font-mono-tech text-[11px] text-[#F4F3EF]">
                PLATE 02 · INCHEON SONGDO NIGHT STREET STUDY
              </div>
            </div>

            <div className="p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <div className="font-mono-tech text-xs text-[#E63222]">
                  CARBON-CERAMIC THERMAL PEAK · 1,100°C
                </div>
                <div className="font-display text-2xl font-bold text-[#F4F3EF] mt-0.5">
                  Engineered for Floodlit Street Circuit Contrast
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('racing')}
                className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#F4F3EF] hover:text-[#E63222] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>04 — CIRCUIT STUDIES</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PHOTOREALISTIC SIDE-PROFILE LIVERY & SUBSYSTEM WORKBENCH PREVIEW */}
      <section className="border-b border-white/15 bg-[#050608]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono-tech text-[#E63222] mb-2">
                CHAPTER 02 · THE GARAGE & AERODYNAMIC ARCHITECTURE
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold text-[#F4F3EF] tracking-tight leading-none">
                CHASSIS HG-26: SIDE-PROFILE STUDIO PLATE
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('garage')}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono-tech font-semibold text-[#F4F3EF] bg-[#E63222] hover:bg-[#c9281a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>OPEN INTERACTIVE GARAGE (03)</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <ChassisOrthographicBlueprint
            showAirflow={true}
            onSelectHotspot={() => onNavigate('garage')}
          />
        </div>
      </section>

      {/* 4. EDGE-TO-EDGE TRIPTYCH: NOMEX WEARPACK, CARBON HELMET & COCKPIT TELEMETRY */}
      <section className="border-b border-white/15 bg-[#050608]">
        <div className="max-w-7xl mx-auto border-x border-white/10">
          <div className="p-6 sm:p-10 border-b border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono-tech text-[#E63222] mb-2">
                CHAPTER 03 · THE TEAM & PROTECTIVE EQUIPMENT
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold text-[#F4F3EF] tracking-tight leading-none">
                WEARABLE ARCHITECTURE: SUIT, HELMET & COCKPIT
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono-tech font-semibold text-[#F4F3EF] bg-[#0B1220] hover:bg-[#E63222] border border-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>02 — EXPLORE THE TEAM</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* 3-Column Full-Bleed Photographic Triptych */}
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {/* Panel 1: Fireproof Nomex Wearpack */}
            <div
              onClick={() => onNavigate('team')}
              className="group flex flex-col justify-between cursor-pointer bg-[#050608]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#030406]">
                <img
                  src={ASSETS.wearpackMannequin}
                  alt="HG-26 Fireproof Nomex Racing Suit on Architectural Mannequin"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-8 border-t border-white/10">
                <div className="font-mono-tech text-xs text-[#E63222] mb-1">
                  APPLICATION 01 · FIA 8856-2018 WEARPACK
                </div>
                <h3 className="font-display text-3xl font-bold text-[#F4F3EF] group-hover:text-[#E63222] transition-colors mb-2">
                  3-Layer Quilted Nomex IIIA Suit
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Tailored in Namdaemun Midnight Navy with matte charcoal shoulder yokes and
                  3 mm Hwaseong Vermilion structural seam piping.
                </p>
              </div>
            </div>

            {/* Panel 2: Carbon Fiber Racing Helmet */}
            <div
              onClick={() => onNavigate('team')}
              className="group flex flex-col justify-between cursor-pointer bg-[#050608]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#030406]">
                <img
                  src={ASSETS.helmetStudio}
                  alt="HG-26 Autoclave Carbon Fiber Racing Helmet"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-8 border-t border-white/10">
                <div className="font-mono-tech text-xs text-[#E63222] mb-1">
                  APPLICATION 02 · FIA 8860-2018 ABP HELMET
                </div>
                <h3 className="font-display text-3xl font-bold text-[#F4F3EF] group-hover:text-[#E63222] transition-colors mb-2">
                  Exposed Twill & Vermilion Joinery
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Autoclave carbon crown paired with satin midnight navy aero fairings and
                  interlocking Baekja Porcelain datum vectors.
                </p>
              </div>
            </div>

            {/* Panel 3: Cockpit & Steering Wheel Telemetry */}
            <div
              onClick={() => onNavigate('garage')}
              className="group flex flex-col justify-between cursor-pointer bg-[#050608]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#030406]">
                <img
                  src={ASSETS.cockpitMacro}
                  alt="HG-26 Cockpit Halo and Carbon Steering Wheel Telemetry Display"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-8 border-t border-white/10">
                <div className="font-mono-tech text-xs text-[#E63222] mb-1">
                  APPLICATION 03 · COCKPIT HUMAN-MACHINE UI
                </div>
                <h3 className="font-display text-3xl font-bold text-[#F4F3EF] group-hover:text-[#E63222] transition-colors mb-2">
                  Titanium Halo & Samsung OLED Hub
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Custom 1,800-nit telemetry display sharing our tabular JetBrains Mono numeric
                  architecture for instantaneous 350 km/h legibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL BROADSHEET NEWSROOM INDEX (STARK PORCELAIN PAPER SPREAD) */}
      <section className="bg-[#F3F2EE] text-[#07090E] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b-2 border-[#07090E]">
            <div>
              <div className="text-xs font-mono-tech text-[#E63222] mb-2">
                CHAPTER 04 · THE MONOLITH JOURNAL (05 — NEWSROOM)
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#07090E] leading-none">
                EDITORIAL DISPATCHES & TECHNICAL ESSAYS
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('newsroom')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono-tech font-semibold text-[#F4F3EF] bg-[#07090E] hover:bg-[#E63222] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>OPEN FULL NEWSROOM</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Broadsheet Horizontal Editorial Rows */}
          <div className="divide-y divide-black/15">
            {NEWS_ARTICLES.map((article, idx) => (
              <article
                key={article.id}
                onClick={() => onNavigate('newsroom')}
                className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center cursor-pointer"
              >
                <div className="lg:col-span-2 font-mono-tech text-xs text-[#07090E]/60">
                  <div className="text-[#E63222] font-semibold">0{idx + 1} · {article.category}</div>
                  <div className="mt-1">{article.date} · {article.readTime}</div>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#07090E] group-hover:text-[#E63222] transition-colors leading-tight">
                    {article.title}
                  </h3>
                </div>

                <div className="lg:col-span-3 text-sm text-[#07090E]/75 leading-relaxed">
                  {article.excerpt}
                </div>

                <div className="lg:col-span-2 aspect-[16/10] overflow-hidden bg-[#07090E]">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONCEPT PARTNER ECOSYSTEM & CAPSULE 01 COLLECTION GATEFOLD */}
      <section className="bg-[#050608] text-[#F4F3EF]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10 border-x border-white/10">
          {/* Left 6 Columns: Six Fictional Concept Partners Table */}
          <div className="lg:col-span-6 p-6 sm:p-12 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono-tech text-[#E63222] mb-2">
                CHAPTER 05 · CONCEPT PARTNER ECOSYSTEM (07)
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F3EF] tracking-tight mb-4">
                SIX CONCEPT ALLIANCES
              </h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed mb-8">
                Each fictional concept partner is integrated into the HG-26 livery using a
                strict monochrome Baekja Porcelain typographic system.
              </p>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {CONCEPT_PARTNERS.map((partner) => (
                  <button
                    key={partner.id}
                    type="button"
                    onClick={() => onNavigate('partners')}
                    className="w-full py-4 flex items-center justify-between text-left group hover:bg-white/[0.02] transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono-tech text-xs text-[#E63222]">
                        {partner.index}
                      </span>
                      <div>
                        <div className="font-display text-2xl font-bold text-[#F4F3EF] group-hover:text-[#E63222] transition-colors">
                          {partner.name}
                        </div>
                        <div className="font-mono-tech text-[11px] text-[#94A3B8]">
                          {partner.tier}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono-tech text-xs text-[#94A3B8] group-hover:text-[#F4F3EF]">
                      {partner.liveryZone.split('&')[0]} →
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('partners')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono-tech font-semibold text-[#F4F3EF] bg-[#0B1220] hover:bg-[#E63222] border border-white/20 transition-colors cursor-pointer"
              >
                <span>07 — LAUNCH PARTNER LIVERY MAPPER</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right 6 Columns: Capsule 01 Technical Outerwear & Archival Flatlay */}
          <div className="lg:col-span-6 p-6 sm:p-12 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono-tech text-[#E63222] mb-2">
                CHAPTER 06 · CAPSULE 01 SEOUL COLLECTION (08)
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F3EF] tracking-tight mb-4">
                TECHNICAL OUTERWEAR & ARCHIVAL OBJECTS
              </h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                Co-designed with our fictional Shinsegae International concept atelier:
                3-layer GORE-TEX paddock storm shells, Cordura ripstop headwear, Grade 5
                titanium flasks, and the 240-page linen-bound design monograph.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div
                  onClick={() => onNavigate('collection')}
                  className="aspect-[4/3] overflow-hidden bg-[#030406] border border-white/10 cursor-pointer"
                >
                  <img
                    src={ASSETS.collectionJacket}
                    alt="3L GORE-TEX Paddock Storm Shell on Basalt Stone"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div
                  onClick={() => onNavigate('collection')}
                  className="aspect-[4/3] overflow-hidden bg-[#030406] border border-white/10 cursor-pointer"
                >
                  <img
                    src={ASSETS.collectionFlatlay}
                    alt="Capsule 01 Paddock Cap, Titanium Flask, and Design Monograph Book"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="font-mono-tech text-xs text-[#94A3B8]">
                06 ARCHIVAL OBJECTS · SPECIFICATION SHEETS
              </span>
              <button
                type="button"
                onClick={() => onNavigate('collection')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono-tech font-semibold text-[#F4F3EF] bg-[#E63222] hover:bg-[#c9281a] transition-colors cursor-pointer"
              >
                <span>08 — EXPLORE COLLECTION</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
