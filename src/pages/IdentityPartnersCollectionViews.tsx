import React, { useState } from 'react';
import { Grid, Check, Copy, ArrowUpRight, Layers, X } from 'lucide-react';
import {
  CONCEPT_PARTNERS,
  COLLECTION_ITEMS,
  CollectionItem,
  PageRouteId,
} from '../data/brandConcept';
import {
  MonolithPrimaryLogo,
  SecondaryMonogram,
  RacingNumberDisplay,
  ChassisOrthographicBlueprint,
} from '../components/BrandMarks';
import { formatRacingNumber } from '../utils/navigationLogic';

export function BrandIdentityView() {
  const [showLogoGrid, setShowLogoGrid] = useState(true);
  const [customNumber, setCustomNumber] = useState('24');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const COLOR_SYSTEM = [
    {
      name: 'Obsidian Carbon',
      koreanName: '흑요석 카본',
      hex: '#050608',
      rgb: '5, 6, 8',
      role: '60% Dominant Digital Canvas & Exposed Lower Floor Chassis Base',
      sampleClass: 'bg-[#050608] text-[#F4F3EF] border-white/25',
    },
    {
      name: 'Namdaemun Midnight Navy',
      koreanName: '남대문 미드나잇 네이비',
      hex: '#0D172A',
      rgb: '13, 23, 42',
      role: 'Primary Satin Bodywork Pigment (18 Gloss Units) & Structural Surfaces',
      sampleClass: 'bg-[#0D172A] text-[#F4F3EF] border-white/25',
    },
    {
      name: 'Hwaseong Vermilion',
      koreanName: '화성 버밀리온 레드',
      hex: '#E63222',
      rgb: '230, 50, 34',
      role: '10% High-Intent Aerodynamic Leading-Edge Datum & Interactive Focus',
      sampleClass: 'bg-[#E63222] text-[#F4F3EF] border-white/25',
    },
    {
      name: 'Baekja Porcelain Off-White',
      koreanName: '백자 포슬린 화이트',
      hex: '#F3F2EE',
      rgb: '243, 242, 238',
      role: 'Editorial Monograph Paper Spreads & Unified Monochrome Partner Marks',
      sampleClass: 'bg-[#F3F2EE] text-[#050608] border-white/25',
    },
    {
      name: 'Anodized Titanium Slate',
      koreanName: '아노다이즈드 티타늄 슬레이트',
      hex: '#94A3B8',
      rgb: '148, 163, 184',
      role: 'Technical Telemetry Annotations, CAD Hairlines & Muted Metadata',
      sampleClass: 'bg-[#94A3B8] text-[#050608] border-white/25',
    },
  ];

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1800);
  };

  return (
    <div className="bg-[#050608] text-[#F4F3EF] min-h-screen">
      {/* Header */}
      <section className="border-b border-white/15 bg-[#050608]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#E63222]">
              <span>06 — BRAND IDENTITY</span>
              <span aria-hidden="true">·</span>
              <span>INTERACTIVE DIGITAL BRAND BOOK & VISUAL SYSTEM EDITION 1.0</span>
            </div>
            <span className="text-xs font-mono-tech text-[#94A3B8]">
              CREATED FROM ZERO · ORIGINAL CONCEPT DIRECTION
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#F4F3EF] leading-none">
            PROJECT MONOLITH: VISUAL IDENTITY SYSTEM
          </h1>
        </div>
      </section>

      {/* 1. Primary Team Logo, Secondary Symbol & Wordmark */}
      <section className="border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-mono-tech text-[#E63222] mb-1">
                SECTION 01 · MARK ARCHITECTURE
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F4F3EF]">
                PRIMARY TEAM LOGO, MONOGRAM & WORDMARK
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowLogoGrid((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-mono-tech border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                showLogoGrid
                  ? 'bg-[#E63222] text-[#F4F3EF] border-[#E63222]'
                  : 'bg-[#0A0E17] text-[#94A3B8] border-white/15'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>CONSTRUCTION GRID: {showLogoGrid ? 'VISIBLE' : 'HIDDEN'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/15 bg-[#070A10]">
            {/* Primary Team Logo */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono-tech text-[#94A3B8] pb-3 mb-6 border-b border-white/10">
                  <span>01.1 PRIMARY TEAM EMBLEM</span>
                  <span className="text-[#E63222]">THE MONOLITH GATE</span>
                </div>
                <div className="aspect-square bg-[#050608] border border-white/10 flex items-center justify-center p-8 mb-6">
                  <MonolithPrimaryLogo className="w-40 h-40" showGrid={showLogoGrid} />
                </div>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Twin 8-degree inclined structural pillars inspired by Korean architectural thresholds
                and ground-effect Venturi channels, bridged by a Hwaseong Vermilion aerodynamic wing
                element.
              </p>
            </div>

            {/* Secondary Symbol / Monogram */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono-tech text-[#94A3B8] pb-3 mb-6 border-b border-white/10">
                  <span>01.2 SECONDARY MONOGRAM</span>
                  <span className="text-[#E63222]">HG-F1 INTERLOCK</span>
                </div>
                <div className="aspect-square bg-[#050608] border border-white/10 flex items-center justify-center p-8 mb-6">
                  <SecondaryMonogram className="w-36 h-36" />
                </div>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Engineered for small-scale physical applications: steering wheel center hub, titanium
                wheel nut lock, pit-wall headset hardware, and technical jacket sleeve tags.
              </p>
            </div>

            {/* Official Wordmark System */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono-tech text-[#94A3B8] pb-3 mb-6 border-b border-white/10">
                  <span>01.3 ARCHITECTURAL WORDMARK</span>
                  <span className="text-[#E63222]">LOCKUP SYSTEM</span>
                </div>
                <div className="aspect-square bg-[#050608] border border-white/10 flex flex-col items-center justify-center p-6 mb-6 text-center">
                  <MonolithPrimaryLogo className="w-16 h-16 mb-4" showGrid={showLogoGrid} />
                  <div className="font-display text-3xl font-bold tracking-wider text-[#F4F3EF] leading-none">
                    HYUNDAI GROUP
                  </div>
                  <div className="w-full h-[2px] bg-[#E63222] my-2.5" />
                  <div className="font-mono-tech text-xs tracking-[0.28em] text-[#94A3B8]">
                    FORMULA 1 TEAM
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Combines authoritative condensed uppercase letterforms with a structural vermilion
                horizon rule separating the group signifier from the Formula 1 competition division.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stark Baekja Porcelain Spread: Color Architecture & Swatches */}
      <section className="bg-[#F3F2EE] text-[#050608] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="mb-10">
            <div className="text-xs font-mono-tech text-[#E63222] font-semibold mb-1">
              SECTION 02 · COLOR ARCHITECTURE
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#050608]">
              60-30-10 PIGMENT & SURFACE CALIBRATION
            </h2>
            <p className="text-sm text-[#050608]/70 mt-1">
              Click any swatch to copy its calibrated HEX specification to your clipboard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 border border-black/20 divide-y md:divide-y-0 md:divide-x divide-black/20 bg-white">
            {COLOR_SYSTEM.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                className="group text-left transition-colors flex flex-col justify-between cursor-pointer"
              >
                <div
                  className={`h-40 w-full p-5 flex flex-col justify-between border-b border-black/15 ${swatch.sampleClass}`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-xs">
                    <span>{swatch.hex}</span>
                    {copiedHex === swatch.hex ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                    )}
                  </div>
                  <div className="font-mono-tech text-[11px] opacity-80">RGB: {swatch.rgb}</div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-mono-tech text-[#050608]/60">
                      {swatch.koreanName}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#050608] mt-0.5 mb-2">
                      {swatch.name}
                    </h3>
                  </div>
                  <p className="text-xs text-[#050608]/75 leading-relaxed">{swatch.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Typography System & Interactive Racing Number Stencil Generator */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/15 bg-[#070A10]">
          {/* Left 7 Columns: Typography Hierarchy */}
          <div className="lg:col-span-7 p-6 sm:p-10">
            <div className="text-xs font-mono-tech text-[#E63222] mb-1">
              SECTION 03 · TYPOGRAPHIC ARCHITECTURE
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F3EF] mb-6">
              DISPLAY, EDITORIAL & TELEMETRY TYPEFACES
            </h2>

            <div className="space-y-6 divide-y divide-white/10">
              <div className="pt-2">
                <div className="flex items-center justify-between text-xs font-mono-tech text-[#94A3B8] mb-2">
                  <span>01. DISPLAY & HEADLINE FACE</span>
                  <span className="text-[#E63222]">BARLOW CONDENSED (600 / 700 / ITALIC)</span>
                </div>
                <div className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#F4F3EF] leading-none">
                  FORM FOLLOWS FORCE · HG-26
                </div>
                <p className="text-xs text-[#94A3B8] mt-2">
                  Used for hero statements, chapter indices (01—08), and high-velocity racing numerals.
                </p>
              </div>

              <div className="pt-6">
                <div className="flex items-center justify-between text-xs font-mono-tech text-[#94A3B8] mb-2">
                  <span>02. EDITORIAL & BODY PROSE FACE</span>
                  <span className="text-[#E63222]">PLUS JAKARTA SANS (400 / 500 / 600)</span>
                </div>
                <div className="text-lg font-medium text-[#F4F3EF] mb-1">
                  Contemporary Korean industrial design meets Formula 1 precision engineering.
                </div>
                <p className="text-xs text-[#94A3B8]">
                  Engineered for long-form newsroom monographs, technical dossiers, and high-contrast
                  readability across both dark carbon and porcelain paper spreads.
                </p>
              </div>

              <div className="pt-6">
                <div className="flex items-center justify-between text-xs font-mono-tech text-[#94A3B8] mb-2">
                  <span>03. TECHNICAL & NUMERIC TELEMETRY FACE</span>
                  <span className="text-[#E63222]">JETBRAINS MONO (TABULAR-NUMS)</span>
                </div>
                <div className="font-mono-tech text-lg text-[#F4F3EF]">
                  WHEELBASE: 3,600 MM · MIN MASS: 798.0 KG · DRS: &lt; 140 MS
                </div>
                <p className="text-xs text-[#94A3B8] mt-2">
                  Strictly enforces tabular numerals for vertical column alignment across circuit and
                  wind-tunnel data tables.
                </p>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Interactive Racing Number System Tester */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono-tech text-[#E63222] mb-1">
                SECTION 04 · RACING NUMBER SYSTEM
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F3EF] mb-2">
                STENCIL NUMERAL GENERATOR
              </h2>
              <p className="text-xs text-[#94A3B8] mb-6">
                Test how any two-digit FIA competition number (01–99) renders in our custom mitered
                nose-cone and dorsal-spine stencil geometry.
              </p>

              <div className="bg-[#050608] border border-white/10 p-6 flex flex-col items-center justify-center mb-6">
                <RacingNumberDisplay
                  number={customNumber}
                  size="lg"
                  showConstruction={showLogoGrid}
                />
                <div className="mt-3 font-mono-tech text-xs text-[#94A3B8]">
                  ACTIVE NUMERAL: #{formatRacingNumber(customNumber)} · 8° FORWARD INCLINATION
                </div>
              </div>

              <div className="space-y-3">
                <label
                  htmlFor="racing-number-input"
                  className="block text-xs font-mono-tech text-[#94A3B8]"
                >
                  ENTER COMPETITION NUMBER (01—99) OR SELECT PRESET:
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    id="racing-number-input"
                    type="number"
                    min={1}
                    max={99}
                    value={customNumber}
                    onChange={(e) => setCustomNumber(e.target.value)}
                    className="w-20 px-3 py-2 bg-[#050608] border border-white/20 font-mono-tech text-sm text-[#F4F3EF]"
                  />
                  {['01', '24', '44', '77', '88'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCustomNumber(preset)}
                      className={`px-3 py-2 text-xs font-mono-tech border cursor-pointer ${
                        formatRacingNumber(customNumber) === preset
                          ? 'bg-[#E63222] text-[#F4F3EF] border-[#E63222]'
                          : 'bg-[#050608] text-[#94A3B8] border-white/15 hover:text-[#F4F3EF]'
                      }`}
                    >
                      #{preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs font-mono-tech text-[#94A3B8]">
              APPLIED TO: NOSE CONE UPPER DECK · REAR WING ENDPLATES · DRIVER HELMET CROWN
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PartnersView({ onNavigate }: { onNavigate: (page: PageRouteId) => void }) {
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>(CONCEPT_PARTNERS[0].id);

  const activePartner =
    CONCEPT_PARTNERS.find((p) => p.id === selectedPartnerId) ?? CONCEPT_PARTNERS[0];

  return (
    <div className="bg-[#050608] text-[#F4F3EF] min-h-screen">
      {/* Header */}
      <section className="border-b border-white/15 bg-[#050608]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#E63222]">
              <span>07 — PARTNERS</span>
              <span aria-hidden="true">·</span>
              <span>CONCEPT PARTNER ECOSYSTEM & LIVERY INTEGRATION</span>
            </div>
            <span className="text-xs font-mono-tech text-[#94A3B8]">
              FICTIONAL CONCEPT PARTNERSHIPS · NO COMMERCIAL ENDORSEMENT CLAIMED
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#F4F3EF] leading-none">
            SIX CONCEPT PARTNERS. ONE MONOCHROME SYSTEM.
          </h1>
        </div>
      </section>

      {/* Interactive Photorealistic Side-Profile Partner Livery Mapper */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-b border-white/15">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono-tech text-[#E63222] mb-1">
              INTERACTIVE STUDIO SIDE-PROFILE MAPPER
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F4F3EF]">
              SELECT A CONCEPT PARTNER TO INSPECT CHASSIS & WEARPACK ZONES
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CONCEPT_PARTNERS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPartnerId(p.id)}
                className={`px-3.5 py-2 text-xs font-mono-tech border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedPartnerId === p.id
                    ? 'bg-[#E63222] text-[#F4F3EF] border-[#E63222] font-semibold'
                    : 'bg-[#0A0E17] text-[#94A3B8] border-white/15 hover:text-[#F4F3EF]'
                }`}
              >
                {p.index} · {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <ChassisOrthographicBlueprint
              activePartnerId={selectedPartnerId}
              onSelectPartner={(id) => setSelectedPartnerId(id)}
            />
          </div>

          <div className="lg:col-span-4 bg-[#070A10] border border-white/15 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-tech text-[#E63222] pb-3 mb-4 border-b border-white/10">
                <span>CONCEPT PARTNER {activePartner.index}</span>
                <span>MONOCHROME LOCKUP</span>
              </div>

              <h3 className="font-display text-4xl font-bold text-[#F4F3EF] mb-1">
                {activePartner.name}
              </h3>
              <div className="text-xs font-mono-tech text-[#94A3B8] mb-5">
                {activePartner.tier}
              </div>

              <p className="text-sm text-[#F4F3EF]/85 leading-relaxed mb-6">
                {activePartner.rationale}
              </p>

              <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
                <div>
                  <div className="font-mono-tech text-[#94A3B8]">HG-26 CHASSIS LIVERY ZONE</div>
                  <div className="font-semibold text-[#F4F3EF] mt-0.5">
                    {activePartner.liveryZone}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tech text-[#94A3B8]">DRIVER NOMEX WEARPACK ZONE</div>
                  <div className="font-semibold text-[#F4F3EF] mt-0.5">
                    {activePartner.suitPlacement}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tech text-[#94A3B8]">PIGMENT & TYPOGRAPHIC RULE</div>
                  <div className="font-semibold text-[#E63222] mt-0.5">
                    {activePartner.colorTreatment}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => onNavigate('team')}
                className="w-full inline-flex items-center justify-between px-4 py-3 text-xs font-mono-tech font-semibold text-[#F4F3EF] bg-[#050608] hover:bg-[#E63222] border border-white/20 transition-colors cursor-pointer"
              >
                <span>02 — INSPECT WEARPACK PLACEMENT</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CollectionView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [inspectedItem, setInspectedItem] = useState<CollectionItem | null>(null);

  const CATEGORIES = [
    'ALL',
    'Technical Outerwear',
    'Headwear & Accessories',
    'Archival & Scale Objects',
  ];

  const visibleItems =
    selectedCategory === 'ALL'
      ? COLLECTION_ITEMS
      : COLLECTION_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#050608] text-[#F4F3EF] min-h-screen">
      {/* Header */}
      <section className="border-b border-white/15 bg-[#050608]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#E63222]">
              <span>08 — COLLECTION</span>
              <span aria-hidden="true">·</span>
              <span>CAPSULE 01 · SEOUL TECHNICAL APPAREL & ARCHIVAL OBJECTS</span>
            </div>
            <span className="text-xs font-mono-tech text-[#94A3B8]">
              LOOKBOOK & SPECIFICATION ARCHIVE (CONCEPT ONLY)
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#F4F3EF] leading-none">
            TECHNICAL OUTERWEAR, HARDWARE & MONOGRAPHS
          </h1>
        </div>
      </section>

      {/* Filter Bar & Photorealistic Lookbook Grid */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-mono-tech border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#E63222] text-[#F4F3EF] border-[#E63222] font-semibold'
                    : 'bg-[#0A0E17] text-[#94A3B8] border-white/15 hover:text-[#F4F3EF]'
                }`}
              >
                {cat === 'ALL' ? 'All Objects (06)' : cat}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono-tech text-[#94A3B8]">
            CO-DEVELOPED WITH SHINSEGAE INTERNATIONAL & N-LINE CONCEPT ATELIERS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/15 divide-y md:divide-x divide-white/15 bg-[#070A10]">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setInspectedItem(item)}
              className="group flex flex-col justify-between cursor-pointer hover:bg-white/[0.02] transition-colors"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#030406] border-b border-white/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: item.objectPosition ?? 'center center' }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-mono-tech text-[#94A3B8] mb-2">
                    <span className="text-[#E63222]">{item.code}</span>
                    <span>{item.category}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F3EF] group-hover:text-[#E63222] transition-colors mb-2">
                    {item.name}
                  </h2>
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <div className="text-xs font-mono-tech text-[#F4F3EF]/85 pt-3 border-t border-white/10">
                    {item.materialSpec}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] font-mono-tech text-[#94A3B8]">
                  {item.colorway.split('/')[0]}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-semibold text-[#F4F3EF] group-hover:text-[#E63222]">
                  <Layers className="w-3.5 h-3.5" />
                  <span>SPECIFICATION SHEET →</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Archival Specification Sheet Modal (No Fake Checkout) */}
      {inspectedItem && (
        <div
          className="fixed inset-0 z-50 bg-[#050608]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Specification sheet for ${inspectedItem.name}`}
        >
          <div className="bg-[#070A10] border border-white/25 max-w-2xl w-full p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/15">
              <div className="font-mono-tech text-xs text-[#E63222]">
                ARCHIVAL SPECIFICATION DOSSIER · {inspectedItem.code}
              </div>
              <button
                type="button"
                onClick={() => setInspectedItem(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono-tech text-[#F4F3EF] bg-[#E63222] cursor-pointer"
              >
                <span>CLOSE</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 aspect-square bg-[#030406] border border-white/10 overflow-hidden">
                <img
                  src={inspectedItem.image}
                  alt={inspectedItem.name}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: inspectedItem.objectPosition ?? 'center center' }}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="sm:col-span-7 space-y-3 text-xs">
                <h3 className="font-display text-3xl font-bold text-[#F4F3EF]">
                  {inspectedItem.name}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {inspectedItem.description}
                </p>

                <div className="pt-3 border-t border-white/10 space-y-2 font-mono-tech">
                  <div>
                    <span className="text-[#94A3B8]">MATERIAL ARCHITECTURE: </span>
                    <span className="text-[#F4F3EF]">{inspectedItem.materialSpec}</span>
                  </div>
                  <div>
                    <span className="text-[#94A3B8]">COLORWAY: </span>
                    <span className="text-[#F4F3EF]">{inspectedItem.colorway}</span>
                  </div>
                  <div>
                    <span className="text-[#94A3B8]">DIMENSIONS / FIT: </span>
                    <span className="text-[#F4F3EF]">{inspectedItem.dimensionsOrFit}</span>
                  </div>
                  <div>
                    <span className="text-[#94A3B8]">CONCEPT COLLABORATOR: </span>
                    <span className="text-[#E63222]">{inspectedItem.partnerCollaborator}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-[11px] font-mono-tech text-[#94A3B8]">
              DESIGN PROTOTYPE NOTE: THIS OBJECT IS PART OF THE FICTIONAL HYUNDAI GROUP FORMULA 1 TEAM
              BRAND APPLICATION STUDY AND IS NOT AVAILABLE FOR COMMERCIAL PURCHASE.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
