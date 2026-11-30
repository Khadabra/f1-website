import React, { useState } from 'react';
import { X, BookOpen, Maximize2 } from 'lucide-react';
import {
  CIRCUIT_CONCEPTS,
  NEWS_ARTICLES,
  ASSETS,
  NewsArticle,
} from '../data/brandConcept';
import { filterNewsArticles } from '../utils/navigationLogic';

export function RacingView() {
  const [selectedCircuitIndex, setSelectedCircuitIndex] = useState(0);
  const [wingTrim, setWingTrim] = useState<'high' | 'medium' | 'low'>('medium');

  const activeCircuit = CIRCUIT_CONCEPTS[selectedCircuitIndex] ?? CIRCUIT_CONCEPTS[0];

  return (
    <div className="bg-[#050608] text-[#F4F3EF] min-h-screen">
      {/* Full-Bleed Night Street Circuit Hero Banner */}
      <section className="relative border-b border-white/15 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-6 sm:p-12 lg:p-16 flex flex-col justify-between bg-[#050608]">
            <div>
              <div className="flex items-center gap-3 text-xs font-mono-tech text-[#E63222] mb-4">
                <span>04 — RACING</span>
                <span aria-hidden="true">·</span>
                <span>CIRCUIT CORRELATION & TELEMETRY STUDIES</span>
              </div>
              <h1
                className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#F4F3EF] leading-[0.92] mb-6"
                style={{ textWrap: 'balance' }}
              >
                SIX CIRCUITS. ONE AERODYNAMIC WINDOW.
              </h1>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                Explore how the fictional HYUNDAI GROUP FORMULA 1 TEAM calibrates downforce,
                brake thermal cooling, and hybrid energy deployment across our Incheon Songdo
                Night Street Circuit concept, Yeongam proving ground, and four historic
                international benchmarks.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tech text-[#94A3B8]">
              <span>FICTIONAL CONCEPT CALENDAR · NO LIVE TIMING CLAIMED</span>
              <span className="text-[#E63222]">ACTIVE STUDY: {activeCircuit.round}</span>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[320px] bg-[#030406]">
            <img
              src={ASSETS.nightCircuitAction}
              alt="HG-26 Formula 1 Car Braking at Night Street Circuit"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#050608]/90 border border-white/15 backdrop-blur-md flex items-center justify-between font-mono-tech text-xs">
              <span>INCHEON SONGDO NIGHT STREET CONCEPT · TURN 14 BRAKING ZONE</span>
              <span className="text-[#E63222]">PEAK DISC TEMP: 1,080°C</span>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal F1 Race Calendar Strip + Active Circuit Telemetry Workbench */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-b border-white/15">
        {/* 6-Round Horizontal Calendar Selector (Inspired by Formula1.com / McLaren / Aston Martin Schedule Modules) */}
        <div className="mb-10">
          <div className="text-xs font-mono-tech text-[#94A3B8] mb-3">
            SELECT CIRCUIT CORRELATION ROUND (R01 — R06)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-white/15 divide-x divide-y lg:divide-y-0 divide-white/10 bg-[#070A10]">
            {CIRCUIT_CONCEPTS.map((circuit, idx) => {
              const isSelected = idx === selectedCircuitIndex;
              return (
                <button
                  key={circuit.round}
                  type="button"
                  onClick={() => setSelectedCircuitIndex(idx)}
                  className={`p-4 text-left transition-colors flex flex-col justify-between cursor-pointer ${
                    isSelected ? 'bg-[#E63222] text-[#F4F3EF]' : 'hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px] mb-3">
                    <span className={isSelected ? 'text-white font-semibold' : 'text-[#E63222]'}>
                      {circuit.round.split(' ')[0]}
                    </span>
                    <span className={isSelected ? 'text-white/90' : 'text-[#94A3B8]'}>
                      {circuit.country}
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold text-[#F4F3EF] leading-tight">
                      {circuit.location.split('·')[0]}
                    </div>
                    <div
                      className={`font-mono-tech text-[11px] mt-1 ${
                        isSelected ? 'text-white/90' : 'text-[#94A3B8]'
                      }`}
                    >
                      {circuit.lengthKm}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Circuit Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/10 bg-[#070A10]">
          {/* Vector Track Geometry */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-white/10">
              <div>
                <div className="text-xs font-mono-tech text-[#E63222]">
                  {activeCircuit.round} · {activeCircuit.type}
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F4F3EF]">
                  {activeCircuit.name}
                </h2>
              </div>
              <span className="font-mono-tech text-xs text-[#94A3B8]">
                {activeCircuit.location}
              </span>
            </div>

            <div className="bg-[#050608] border border-white/10 p-6 mb-6 flex items-center justify-center">
              <svg
                viewBox="0 0 380 220"
                className="w-full max-w-md h-52"
                fill="none"
                role="img"
                aria-label={`Circuit layout for ${activeCircuit.name}`}
              >
                <g stroke="#94A3B8" strokeOpacity="0.12" strokeWidth="1">
                  <line x1="0" y1="55" x2="380" y2="55" />
                  <line x1="0" y1="110" x2="380" y2="110" />
                  <line x1="0" y1="165" x2="380" y2="165" />
                  <line x1="95" y1="0" x2="95" y2="220" />
                  <line x1="190" y1="0" x2="190" y2="220" />
                  <line x1="285" y1="0" x2="285" y2="220" />
                </g>
                <path
                  d={activeCircuit.svgPath}
                  stroke="#F4F3EF"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={activeCircuit.svgPath}
                  stroke="#E63222"
                  strokeWidth="2"
                  strokeDasharray="18 24"
                />
                <circle cx="110" cy="145" r="5" fill="#E63222" />
                <text
                  x="122"
                  y="149"
                  fill="#F4F3EF"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  SECTOR 1 TIMING LOOP
                </text>
              </svg>
            </div>

            <p className="text-sm text-[#94A3B8] leading-relaxed">
              {activeCircuit.keySectorNote}
            </p>
          </div>

          {/* Right 5 Columns: Telemetry Metrics & Wing Setup Trim */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono-tech text-[#E63222] mb-2">
                CIRCUIT TELEMETRY PARAMETERS
              </div>
              <div className="grid grid-cols-2 gap-4 my-6 font-mono-tech">
                <div className="p-4 bg-[#050608] border border-white/10">
                  <div className="text-[11px] text-[#94A3B8]">TRACK LENGTH</div>
                  <div className="text-2xl font-bold text-[#F4F3EF] mt-1">
                    {activeCircuit.lengthKm}
                  </div>
                </div>
                <div className="p-4 bg-[#050608] border border-white/10">
                  <div className="text-[11px] text-[#94A3B8]">SIMULATED VMAX</div>
                  <div className="text-2xl font-bold text-[#E63222] mt-1">
                    {activeCircuit.topSpeedKmh}
                  </div>
                </div>
                <div className="p-4 bg-[#050608] border border-white/10">
                  <div className="text-[11px] text-[#94A3B8]">FULL THROTTLE</div>
                  <div className="text-2xl font-bold text-[#F4F3EF] mt-1">
                    {activeCircuit.fullThrottlePct}
                  </div>
                </div>
                <div className="p-4 bg-[#050608] border border-white/10">
                  <div className="text-[11px] text-[#94A3B8]">CORNERS</div>
                  <div className="text-2xl font-bold text-[#F4F3EF] mt-1">
                    {activeCircuit.corners} Turns
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="text-xs font-mono-tech text-[#94A3B8] mb-3">
                  SELECT SIMULATED HG-26 AERO WING TRIM:
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'high', label: 'High Load' },
                      { id: 'medium', label: 'Balanced' },
                      { id: 'low', label: 'Low Drag' },
                    ] as const
                  ).map((trim) => (
                    <button
                      key={trim.id}
                      type="button"
                      onClick={() => setWingTrim(trim.id)}
                      className={`py-2 px-3 text-xs font-mono-tech border transition-colors cursor-pointer ${
                        wingTrim === trim.id
                          ? 'bg-[#E63222] text-[#F4F3EF] border-[#E63222] font-semibold'
                          : 'bg-[#050608] text-[#94A3B8] border-white/15 hover:text-[#F4F3EF]'
                      }`}
                    >
                      {trim.label}
                    </button>
                  ))}
                </div>

                <div className="mt-4 p-4 bg-[#050608] border border-white/10 font-mono-tech text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#94A3B8]">FRONT AXLE AERO BALANCE</span>
                    <span className="text-[#F4F3EF]">
                      {wingTrim === 'high' ? '46.8%' : wingTrim === 'medium' ? '45.2%' : '43.4%'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#94A3B8]">DRS ACTIVATION GAIN</span>
                    <span className="text-[#E63222]">
                      {wingTrim === 'high' ? '+18.4 km/h' : wingTrim === 'medium' ? '+15.2 km/h' : '+11.8 km/h'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-[11px] font-mono-tech text-[#94A3B8]">
              PEAK BRAKING LOAD: {activeCircuit.peakBrakeG}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function NewsroomView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);

  const filteredArticles = filterNewsArticles(selectedCategory);
  const CATEGORIES = ['ALL', 'Design & Identity', 'Aero & Engineering', 'Concept Briefs'];

  return (
    <div className="bg-[#F3F2EE] text-[#07090E] min-h-screen">
      {/* Stark Baekja Porcelain Monograph Header */}
      <section className="border-b-2 border-[#07090E]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#E63222] font-semibold">
              <span>05 — NEWSROOM</span>
              <span aria-hidden="true">·</span>
              <span>THE MONOLITH JOURNAL & STUDIO PHOTOGRAPHY ARCHIVE</span>
            </div>
            <span className="text-xs font-mono-tech text-[#07090E]/70">
              ISSUE 01 · SEOUL MOTORSPORT MONOGRAPH
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#07090E] leading-none">
            EDITORIAL DISPATCHES & DESIGN ESSAYS
          </h1>
        </div>
      </section>

      {/* Broadsheet Filter Bar & Editorial Spreads */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-b-2 border-[#07090E]">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-black/15">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-mono-tech border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#07090E] text-[#F4F3EF] border-[#07090E] font-semibold'
                    : 'bg-transparent text-[#07090E]/70 border-black/20 hover:border-[#07090E]'
                }`}
              >
                {cat === 'ALL' ? 'All Essays (04)' : cat}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono-tech text-[#07090E]/70">
            CLICK ANY ESSAY TO OPEN FULL MONOGRAPH READER
          </span>
        </div>

        <div className="divide-y divide-black/15">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center cursor-pointer"
            >
              <div className="lg:col-span-5 aspect-[16/10] overflow-hidden bg-[#07090E]">
                <img
                  src={article.image}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#07090E]/60 mb-3">
                    <span className="text-[#E63222] font-semibold">{article.issueNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#07090E] group-hover:text-[#E63222] transition-colors leading-[0.98] mb-3">
                    {article.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#07090E]/75 leading-relaxed mb-6">
                    {article.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-black/15">
                  <span className="text-xs font-mono-tech text-[#07090E]/60">
                    {article.author}
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs font-mono-tech font-semibold text-[#07090E] group-hover:text-[#E63222]">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>READ FULL ESSAY →</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Dark Contact Sheet Gallery: All 8 Bespoke Studio Plates */}
      <section className="bg-[#050608] text-[#F4F3EF] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono-tech text-[#E63222] mb-1">
                CAMPAIGN CONTACT SHEET
              </div>
              <h2 className="font-display text-4xl font-bold text-[#F4F3EF]">
                HIGH-RESOLUTION STUDIO PLATES (CLICK TO ENLARGE)
              </h2>
            </div>
            <span className="font-mono-tech text-xs text-[#94A3B8]">
              08 BESPOKE PHOTOGRAPHIC PLATES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                src: ASSETS.heroCar,
                title: 'Plate 01 · Wind-Tunnel 3/4 Profile',
                spec: 'HG-26 Launch Spec · Chamber 01',
              },
              {
                src: ASSETS.sideProfileCar,
                title: 'Plate 02 · Orthographic Side Profile',
                spec: '60/30/10 Satin Navy & Raw Carbon',
              },
              {
                src: ASSETS.nightCircuitAction,
                title: 'Plate 03 · Incheon Night Street Study',
                spec: '1,100°C Glowing Carbon Brake Discs',
              },
              {
                src: ASSETS.cockpitMacro,
                title: 'Plate 04 · Cockpit & Steering OLED',
                spec: 'Titanium Halo & Carbon Wheel',
              },
              {
                src: ASSETS.wearpackMannequin,
                title: 'Plate 05 · Fireproof Nomex Wearpack',
                spec: '3-Layer Quilted Torso & Vermilion Piping',
              },
              {
                src: ASSETS.helmetStudio,
                title: 'Plate 06 · Carbon Racing Helmet',
                spec: 'Exposed Twill & Joinery Vectors',
              },
              {
                src: ASSETS.collectionJacket,
                title: 'Plate 07 · 3L GORE-TEX Storm Shell',
                spec: 'Capsule 01 Paddock Outerwear',
              },
              {
                src: ASSETS.collectionFlatlay,
                title: 'Plate 08 · Capsule 01 Archival Objects',
                spec: 'Ripstop Cap, Titanium Flask & Monograph',
              },
            ].map((plate) => (
              <button
                key={plate.title}
                type="button"
                onClick={() =>
                  setLightboxImage({ src: plate.src, caption: `${plate.title} — ${plate.spec}` })
                }
                className="group text-left bg-[#0A0E17] border border-white/10 hover:border-[#E63222] transition-colors overflow-hidden cursor-pointer flex flex-col justify-between"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#030406] relative">
                  <img
                    src={plate.src}
                    alt={plate.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-[#050608]/80 p-1.5 border border-white/20">
                    <Maximize2 className="w-3.5 h-3.5 text-[#F4F3EF]" />
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-xs font-semibold text-[#F4F3EF] group-hover:text-[#E63222]">
                    {plate.title}
                  </div>
                  <div className="font-mono-tech text-[11px] text-[#94A3B8] mt-1">
                    {plate.spec}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Full Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#050608]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <div className="bg-[#F3F2EE] text-[#07090E] border border-black/20 max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-12">
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b-2 border-[#07090E]">
              <div className="text-xs font-mono-tech text-[#E63222] font-semibold">
                {activeArticle.issueNumber} · {activeArticle.category}
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article reader"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono-tech text-[#F4F3EF] bg-[#07090E] hover:bg-[#E63222] cursor-pointer"
              >
                <span>CLOSE</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#07090E] leading-tight mb-3">
              {activeArticle.title}
            </h2>
            <p className="text-base text-[#07090E]/75 mb-6">{activeArticle.subtitle}</p>

            <div className="aspect-video w-full overflow-hidden bg-[#07090E] mb-8">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#07090E]/90 leading-relaxed mb-8">
              {activeArticle.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="bg-[#07090E] text-[#F4F3EF] p-6">
              <div className="text-xs font-mono-tech text-[#E63222] mb-3">
                KEY ARCHITECTURAL TAKEAWAYS
              </div>
              <ul className="space-y-2 text-xs font-mono-tech">
                {activeArticle.keyTakeaways.map((point) => (
                  <li key={point}>· {point}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* High-Resolution Plate Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-[#050608]/95 backdrop-blur-md flex flex-col items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Studio Photography Lightbox"
        >
          <div className="max-w-5xl w-full">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/15">
              <span className="font-mono-tech text-xs text-[#F4F3EF]">{lightboxImage.caption}</span>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono-tech text-[#F4F3EF] bg-[#E63222] cursor-pointer"
              >
                <span>CLOSE PLATE</span>
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain border border-white/15 bg-[#050608]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
