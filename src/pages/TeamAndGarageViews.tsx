import React, { useState } from 'react';
import { Wind, ArrowUpRight } from 'lucide-react';
import {
  ASSETS,
  GARAGE_HOTSPOTS,
  PageRouteId,
} from '../data/brandConcept';
import {
  RacingNumberDisplay,
  WearpackStudioShowcase,
  ChassisOrthographicBlueprint,
} from '../components/BrandMarks';

export function TeamView({ onNavigate }: { onNavigate: (page: PageRouteId) => void }) {
  const [selectedDriver, setSelectedDriver] = useState<'24' | '77'>('24');
  const [wearpackTab, setWearpackTab] = useState<'torso' | 'articulation' | 'partners'>('torso');

  return (
    <div className="bg-[#050608] text-[#F4F3EF] min-h-screen">
      {/* Editorial Header */}
      <section className="border-b border-white/15 bg-[#050608]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-center gap-3 text-xs font-mono-tech text-[#E63222] mb-4">
            <span>02 — THE TEAM</span>
            <span aria-hidden="true">·</span>
            <span>HUMAN FACTORS, LEADERSHIP & PROTECTIVE ARCHITECTURE</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1
                className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#F4F3EF] leading-[0.92]"
                style={{ textWrap: 'balance' }}
              >
                ENGINEERED AROUND THE HUMAN SILHOUETTE.
              </h1>
            </div>
            <div className="lg:col-span-4 text-sm text-[#94A3B8] leading-relaxed">
              In accordance with our concept integrity principles, driver and leadership profiles
              are presented as clearly identified fictional motorsport archetypes rather than
              invented real-world biographical claims.
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Photorealistic Wearpack Mannequin & Carbon Helmet Dual Studio Showcase */}
      <section className="border-b border-white/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10 border-x border-white/10">
          {/* Left 6 Columns: Studio Nomex Racing Suit on Architectural Mannequin */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-white/10">
                <div>
                  <div className="text-xs font-mono-tech text-[#E63222]">
                    BRAND APPLICATION 01 · FIA 8856-2018 WEARPACK
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F3EF]">
                    HG-26 NOMEX IIIA RACING SUIT
                  </h2>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-6">
                {(
                  [
                    { id: 'torso', label: '01. Quilted Thermal Core' },
                    { id: 'articulation', label: '02. Charcoal Yoke & Piping' },
                    { id: 'partners', label: '03. Partner Heat-Transfers' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setWearpackTab(tab.id)}
                    className={`px-3.5 py-2 text-xs font-mono-tech border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      wearpackTab === tab.id
                        ? 'bg-[#E63222] text-[#F4F3EF] border-[#E63222] font-semibold'
                        : 'bg-[#07090E] text-[#94A3B8] border-white/15 hover:text-[#F4F3EF]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <WearpackStudioShowcase activeZone={wearpackTab} />
            </div>
          </div>

          {/* Right 6 Columns: Studio Carbon Helmet & Cockpit Steering Wheel Macro */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-8">
            <div>
              <div className="pb-4 mb-6 border-b border-white/10">
                <div className="text-xs font-mono-tech text-[#E63222]">
                  BRAND APPLICATION 02 · FIA 8860-2018 ABP HELMET
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F3EF]">
                  AUTOCLAVE CARBON & VERMILION JOINERY
                </h2>
              </div>

              <div className="aspect-[4/3] w-full overflow-hidden bg-[#030406] border border-white/10 mb-5">
                <img
                  src={ASSETS.helmetStudio}
                  alt="HG-26 Carbon Fiber Formula 1 Racing Helmet Studio Plate"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm text-[#94A3B8] leading-relaxed">
                The helmet shell exposes raw T1100 twill carbon fiber across the crown and rear
                spoiler, bisected by architectural Hwaseong Vermilion and Baekja Porcelain lines
                that align directly with the cockpit headrest surround.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10">
              <div className="text-xs font-mono-tech text-[#E63222] mb-2">
                BRAND APPLICATION 03 · COCKPIT ENVIRONMENT
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-6 aspect-video overflow-hidden bg-[#030406] border border-white/10">
                  <img
                    src={ASSETS.cockpitMacro}
                    alt="HG-26 Cockpit Steering Wheel and Titanium Halo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-6">
                  <h3 className="font-display text-2xl font-bold text-[#F4F3EF] mb-1">
                    Cockpit Telemetry Integration
                  </h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    Custom high-nit Samsung OLED steering interface utilizing tabular JetBrains
                    Mono numerals for gear, brake migration, and delta readouts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Stark Baekja Porcelain Editorial Spread — Driver Archetypes & Engineering Directorate */}
      <section className="bg-[#F3F2EE] text-[#07090E]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8 mb-10 border-b-2 border-[#07090E]">
            <div>
              <div className="text-xs font-mono-tech text-[#E63222] mb-1">
                COCKPIT & PIT-WALL ROSTER ARCHITECTURE
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#07090E]">
                FICTIONAL DRIVER ARCHETYPES & TECHNICAL LEADERSHIP
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedDriver('24')}
                className={`px-4 py-2 text-xs font-mono-tech transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedDriver === '24'
                    ? 'bg-[#E63222] text-[#F4F3EF] font-semibold'
                    : 'bg-[#07090E] text-[#F4F3EF]/75 hover:text-[#F4F3EF]'
                }`}
              >
                CAR #24 · ARCHETYPE 01
              </button>
              <button
                type="button"
                onClick={() => setSelectedDriver('77')}
                className={`px-4 py-2 text-xs font-mono-tech transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedDriver === '77'
                    ? 'bg-[#E63222] text-[#F4F3EF] font-semibold'
                    : 'bg-[#07090E] text-[#F4F3EF]/75 hover:text-[#F4F3EF]'
                }`}
              >
                CAR #77 · ARCHETYPE 02
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Driver Archetype Specification */}
            <div className="lg:col-span-5 bg-[#07090E] text-[#F4F3EF] p-8">
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/15">
                <RacingNumberDisplay number={selectedDriver} size="md" showConstruction={true} />
                <div className="text-right font-mono-tech text-xs text-[#94A3B8]">
                  <div>CHASSIS HG-26-{selectedDriver === '24' ? '01' : '02'}</div>
                  <div className="text-[#E63222] mt-1">CONCEPT PROFILE</div>
                </div>
              </div>

              <h3 className="font-display text-3xl font-bold text-[#F4F3EF] mb-3">
                {selectedDriver === '24'
                  ? 'Lead Development & Qualifying Archetype'
                  : 'Endurance Strategy & Hybrid Energy Archetype'}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed mb-8">
                {selectedDriver === '24'
                  ? 'Configured around high-speed front-axle aerodynamic bite, late-braking stability, and wind-tunnel correlation feedback.'
                  : 'Configured around long-run tire thermal management, MGU-K electrical harvesting efficiency, and night street circuit precision.'}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/15 font-mono-tech text-xs">
                <div>
                  <div className="text-[#94A3B8]">CARBON SEAT SHELL</div>
                  <div className="text-base font-semibold text-[#F4F3EF] mt-0.5">
                    {selectedDriver === '24' ? '1.38 kg Molded' : '1.42 kg Molded'}
                  </div>
                </div>
                <div>
                  <div className="text-[#94A3B8]">BRAKE MIGRATION</div>
                  <div className="text-base font-semibold text-[#F4F3EF] mt-0.5">
                    {selectedDriver === '24' ? '58.4% Front Peak' : '56.8% Progressive'}
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Directorate List */}
            <div className="lg:col-span-7 divide-y divide-black/15 border-y border-black/15">
              {[
                {
                  index: '01',
                  role: 'Team Principal & Managing Director',
                  division: 'Executive Governance · Seoul & European Base',
                  focus:
                    'Directs technical resource allocation, FIA cost-cap compliance, and concept partner ecosystem integration.',
                },
                {
                  index: '02',
                  role: 'Chief Technical Officer (Chassis & Aerodynamics)',
                  division: 'CFD & Wind-Tunnel Correlation Directorate',
                  focus:
                    'Oversees the HG-26 ground-effect Venturi floor concept, ride-height sensitivity envelope, and composite weight targets.',
                },
                {
                  index: '03',
                  role: 'Power Unit & Thermal Systems Director',
                  division: '1.6L V6 Hybrid & E-Fuel Integration',
                  focus:
                    'Leads high-voltage energy recovery packaging and S-Oil 100% sustainable synthetic fuel thermal bench testing.',
                },
                {
                  index: '04',
                  role: 'Sporting Director & Pit-Wall Strategy',
                  division: '22-Person Sub-2.0s Pit Crew & Telemetry Wall',
                  focus:
                    'Coordinates human-factor pit stop choreography and real-time multi-channel race strategy execution.',
                },
              ].map((leader) => (
                <div key={leader.index} className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-5">
                    <div className="font-mono-tech text-xs text-[#E63222] font-semibold">
                      {leader.index} · {leader.division}
                    </div>
                    <h4 className="font-display text-2xl font-bold text-[#07090E] mt-1">
                      {leader.role}
                    </h4>
                  </div>
                  <p className="sm:col-span-7 text-sm text-[#07090E]/75 leading-relaxed">
                    {leader.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function GarageView({ onNavigate }: { onNavigate: (page: PageRouteId) => void }) {
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(GARAGE_HOTSPOTS[0].id);
  const [cameraPlate, setCameraPlate] = useState<
    'side-profile' | 'wind-tunnel' | 'overhead-aero' | 'cockpit-macro'
  >('side-profile');
  const [showAirflow, setShowAirflow] = useState<boolean>(true);
  const [liveryTrim, setLiveryTrim] = useState<'standard' | 'night' | 'raw-carbon'>('standard');

  const activeHotspot =
    GARAGE_HOTSPOTS.find((h) => h.id === selectedHotspotId) ?? GARAGE_HOTSPOTS[0];

  const CAMERA_PLATES = [
    { id: 'side-profile', label: '01. Side-Profile Livery Plate', src: ASSETS.sideProfileCar },
    { id: 'wind-tunnel', label: '02. Wind-Tunnel 3/4 Front Plate', src: ASSETS.heroCar },
    { id: 'overhead-aero', label: '03. Overhead Venturi Aero Plate', src: ASSETS.garageTopCar },
    { id: 'cockpit-macro', label: '04. Cockpit & Steering Macro', src: ASSETS.cockpitMacro },
  ] as const;

  const activePlateObj =
    CAMERA_PLATES.find((p) => p.id === cameraPlate) ?? CAMERA_PLATES[0];

  return (
    <div className="bg-[#050608] text-[#F4F3EF] min-h-screen">
      {/* Garage Top Header */}
      <section className="border-b border-white/15 bg-[#050608]">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#E63222]">
              <span>03 — THE GARAGE</span>
              <span aria-hidden="true">·</span>
              <span>CHASSIS HG-26 MULTI-ANGLE STUDIO & SUBSYSTEM INSPECTOR</span>
            </div>
            <span className="text-xs font-mono-tech text-[#94A3B8]">
              4 STUDIO CAMERA PLATES · 5 INTERACTIVE SUBSYSTEM NODES
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#F4F3EF] leading-none">
            HG-26 MONOLITH: TECHNICAL WORKBENCH
          </h1>
        </div>
      </section>

      {/* Interactive Multi-Angle Workbench */}
      <section className="border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Camera Angle Selector & Livery Trim Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              {CAMERA_PLATES.map((plate) => (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => setCameraPlate(plate.id)}
                  className={`px-4 py-2.5 text-xs font-mono-tech border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    cameraPlate === plate.id
                      ? 'bg-[#E63222] text-[#F4F3EF] border-[#E63222] font-semibold'
                      : 'bg-[#0A0E17] text-[#94A3B8] border-white/15 hover:text-[#F4F3EF]'
                  }`}
                >
                  {plate.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {cameraPlate === 'side-profile' && (
                <button
                  type="button"
                  onClick={() => setShowAirflow((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono-tech border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    showAirflow
                      ? 'bg-[#0A0E17] text-[#E63222] border-[#E63222]'
                      : 'bg-[#0A0E17] text-[#94A3B8] border-white/15'
                  }`}
                >
                  <Wind className="w-3.5 h-3.5" />
                  <span>CFD STREAMLINES: {showAirflow ? 'ON' : 'OFF'}</span>
                </button>
              )}

              {(
                [
                  { id: 'standard', label: 'Launch Livery' },
                  { id: 'night', label: 'Night Floodlight' },
                  { id: 'raw-carbon', label: 'Raw Carbon Test' },
                ] as const
              ).map((trim) => (
                <button
                  key={trim.id}
                  type="button"
                  onClick={() => setLiveryTrim(trim.id)}
                  className={`px-3 py-2 text-xs font-mono-tech border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    liveryTrim === trim.id
                      ? 'bg-white text-[#050608] border-white font-semibold'
                      : 'bg-[#050608] text-[#94A3B8] border-white/15 hover:text-[#F4F3EF]'
                  }`}
                >
                  {trim.label}
                </button>
              ))}
            </div>
          </div>

          {/* 12-Column Interactive Stage + Subsystem Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              {cameraPlate === 'side-profile' ? (
                <ChassisOrthographicBlueprint
                  activeHotspotId={selectedHotspotId}
                  showAirflow={showAirflow}
                  liveryTrim={liveryTrim}
                  onSelectHotspot={(id) => setSelectedHotspotId(id)}
                />
              ) : (
                <div className="relative bg-[#030406] border border-white/10 overflow-hidden">
                  <div className="aspect-video w-full relative">
                    <img
                      src={activePlateObj.src}
                      alt={activePlateObj.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-all duration-500"
                      style={{
                        filter:
                          liveryTrim === 'raw-carbon'
                            ? 'grayscale(0.75) contrast(1.2)'
                            : liveryTrim === 'night'
                              ? 'contrast(1.18) saturate(1.15)'
                              : 'none',
                      }}
                    />

                    {GARAGE_HOTSPOTS.map((spot, idx) => {
                      const isSelected = spot.id === selectedHotspotId;
                      return (
                        <button
                          key={spot.id}
                          type="button"
                          onClick={() => setSelectedHotspotId(spot.id)}
                          style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                          aria-label={`Inspect ${spot.title}`}
                          className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1 flex items-center gap-1.5 font-mono-tech text-xs border transition-transform cursor-pointer ${
                            isSelected
                              ? 'bg-[#E63222] text-[#F4F3EF] border-white scale-110 shadow-lg'
                              : 'bg-[#050608]/85 text-[#F4F3EF] border-white/40 hover:border-[#E63222]'
                          }`}
                        >
                          <span>0{idx + 1}</span>
                          <span className="hidden sm:inline text-[10px]">{spot.code}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 5 Subsystem Selector Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-5 border-x border-b border-white/10 divide-x divide-y sm:divide-y-0 divide-white/10 bg-[#070A10]">
                {GARAGE_HOTSPOTS.map((spot, idx) => {
                  const isSelected = spot.id === selectedHotspotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedHotspotId(spot.id)}
                      className={`p-3.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#E63222] text-[#F4F3EF]'
                          : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <div
                        className={`font-mono-tech text-[10px] ${
                          isSelected ? 'text-[#F4F3EF]' : 'text-[#E63222]'
                        }`}
                      >
                        0{idx + 1} · {spot.code}
                      </div>
                      <div className="text-xs font-semibold text-[#F4F3EF] mt-1 truncate">
                        {spot.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 4 Columns: Active Subsystem Engineering Specification */}
            <div className="lg:col-span-4 border border-white/15 bg-[#070A10] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono-tech text-[#E63222] pb-3 mb-4 border-b border-white/10">
                  <span>ACTIVE SUBSYSTEM</span>
                  <span>{activeHotspot.code}</span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F3EF] leading-tight mb-1">
                  {activeHotspot.title}
                </h2>
                <div className="text-xs font-mono-tech text-[#94A3B8] mb-5">
                  {activeHotspot.subtitle}
                </div>

                <p className="text-sm text-[#F4F3EF]/85 leading-relaxed mb-6">
                  {activeHotspot.description}
                </p>

                <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <div className="font-mono-tech text-[#94A3B8]">MATERIAL SPECIFICATION</div>
                    <div className="font-semibold text-[#F4F3EF] mt-0.5">
                      {activeHotspot.material}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[#94A3B8]">CONCEPT PARTNER ZONE</div>
                    <div className="font-semibold text-[#E63222] mt-0.5">
                      {activeHotspot.partnerIntegration}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-2.5">
                  {activeHotspot.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-center justify-between text-xs font-mono-tech"
                    >
                      <span className="text-[#94A3B8]">{m.label}</span>
                      <span className="text-[#F4F3EF] font-semibold">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onNavigate('partners')}
                  className="w-full inline-flex items-center justify-between px-4 py-3 text-xs font-mono-tech font-semibold text-[#F4F3EF] bg-[#050608] hover:bg-[#E63222] border border-white/20 transition-colors cursor-pointer"
                >
                  <span>07 — MAP ALL 6 PARTNER ZONES</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stark Baekja Porcelain Technical Data Sheet */}
      <section className="bg-[#F3F2EE] text-[#07090E]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="pb-6 mb-10 border-b-2 border-[#07090E] flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono-tech text-[#E63222] mb-1">
                HOMOLOGATION & PACKAGING MATRIX
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#07090E]">
                CHASSIS HG-26 TECHNICAL DATA SHEET
              </h2>
            </div>
            <span className="font-mono-tech text-xs text-[#07090E]/70">
              CONCEPT SPECIFICATION · 798.0 KG MINIMUM WEIGHT
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-black/15 border border-black/15">
            {[
              {
                group: '01 · Survival Cell & Chassis',
                specs: [
                  ['Monocoque', 'T1100G Autoclave Carbon & Nomex Honeycomb'],
                  ['Cockpit Protection', 'Grade 5 Titanium Halo with Carbon Fairing'],
                  ['Wheelbase', '3,600 mm Maximum Concept Geometry'],
                  ['Total Mass', '798.0 kg Including Driver & Ballast'],
                ],
              },
              {
                group: '02 · Aerodynamics & Floor',
                specs: [
                  ['Ground Effect', 'Twin Venturi Underfloor Tunnels + Triple Fences'],
                  ['Front Wing', '4-Element Carbon with Vermilion Datum Edge'],
                  ['Rear Wing', 'Single-Pylon DRS (< 140 ms Hydraulic Actuation)'],
                  ['Raw Carbon Share', '30% Unpainted Surface (-1.40 kg Mass Saved)'],
                ],
              },
              {
                group: '03 · Hybrid Propulsion',
                specs: [
                  ['Engine Concept', '1.6L 90° V6 Direct-Injection Turbo Hybrid'],
                  ['Max Engine Speed', '15,000 RPM Regulated Ceiling'],
                  ['Kinetic Recovery', '350 kW MGU-K Deployment & 4.0 MJ Harvest'],
                  ['Fuel Chemistry', 'S-Oil 100% Sustainable Synthetic E-Fuel'],
                ],
              },
              {
                group: '04 · Telemetry & Braking',
                specs: [
                  ['Steering Display', 'Samsung 1,800-Nit Sunlight-Readable OLED'],
                  ['CFD Compute', 'SK Hynix High-Bandwidth Memory Cluster'],
                  ['Brake System', 'Carbon-Carbon Discs (1,100°C Peak Operating)'],
                  ['Wheels', '18-Inch Forged Magnesium with Aero Covers'],
                ],
              },
            ].map((block) => (
              <div key={block.group} className="p-6">
                <h3 className="font-display text-2xl font-bold text-[#07090E] pb-3 mb-4 border-b border-black/15">
                  {block.group}
                </h3>
                <dl className="space-y-3 text-xs">
                  {block.specs.map(([label, val]) => (
                    <div key={label}>
                      <dt className="font-mono-tech text-[#07090E]/60 uppercase">{label}</dt>
                      <dd className="text-[#07090E] font-semibold mt-0.5">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
