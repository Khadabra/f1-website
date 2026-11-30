import React from 'react';
import { ASSETS, CONCEPT_PARTNERS, GARAGE_HOTSPOTS } from '../data/brandConcept';
import { formatRacingNumber } from '../utils/navigationLogic';

export function MonolithPrimaryLogo({
  className = 'w-12 h-12',
  showGrid = false,
  darkOnLight = false,
}: {
  className?: string;
  showGrid?: boolean;
  darkOnLight?: boolean;
}) {
  const pillarFill = darkOnLight ? '#07090E' : '#F4F3EF';
  const strokeCut = darkOnLight ? '#F4F3EF' : '#07090E';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Hyundai Group Formula 1 Team Monolith Primary Mark"
    >
      {showGrid && (
        <g stroke="#94A3B8" strokeOpacity="0.28" strokeWidth="0.75" strokeDasharray="2 2">
          <rect x="8" y="8" width="104" height="104" />
          <line x1="60" y1="0" x2="60" y2="120" />
          <line x1="0" y1="60" x2="120" y2="60" />
          <line x1="0" y1="120" x2="120" y2="0" />
          <circle cx="60" cy="60" r="44" />
        </g>
      )}
      <path d="M18 16H42L36 104H12L18 16Z" fill={pillarFill} />
      <path d="M84 16H108L102 104H78L84 16Z" fill={pillarFill} />
      <path d="M32 54L96 42L93 64L29 76L32 54Z" fill="#E63222" />
      <path d="M42 59L84 51" stroke={strokeCut} strokeWidth="2.5" />
    </svg>
  );
}

export function SecondaryMonogram({
  className = 'w-10 h-10',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="HG-F1 Secondary Monogram"
    >
      <rect x="3" y="3" width="74" height="74" stroke="#F4F3EF" strokeOpacity="0.25" strokeWidth="1.5" />
      <path d="M16 18H28L24 62H12L16 18Z" fill="#F4F3EF" />
      <path d="M40 18H66L64 30H49L46 62H34L40 18Z" fill="#F4F3EF" />
      <path d="M22 38L65 38L63 46L20 46L22 38Z" fill="#E63222" />
    </svg>
  );
}

export function RacingNumberDisplay({
  number = '24',
  size = 'lg',
  showConstruction = false,
}: {
  number?: string | number;
  size?: 'sm' | 'md' | 'lg';
  showConstruction?: boolean;
}) {
  const formatted = formatRacingNumber(number);
  const dimensions =
    size === 'sm' ? 'w-20 h-14' : size === 'md' ? 'w-32 h-22' : 'w-48 h-32';

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${dimensions}`}>
      <svg viewBox="0 0 220 140" className="w-full h-full" fill="none">
        {showConstruction && (
          <g stroke="#94A3B8" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 3">
            <line x1="0" y1="20" x2="220" y2="20" />
            <line x1="0" y1="120" x2="220" y2="120" />
            <line x1="35" y1="0" x2="15" y2="140" />
            <line x1="115" y1="0" x2="95" y2="140" />
            <line x1="195" y1="0" x2="175" y2="140" />
          </g>
        )}
        <path
          d="M18 14H208L194 126H4L18 14Z"
          fill="#090D16"
          stroke="#F4F3EF"
          strokeOpacity="0.2"
          strokeWidth="1.5"
        />
        <path d="M18 14H26L12 126H4L18 14Z" fill="#E63222" />
        <text
          x="114"
          y="104"
          textAnchor="middle"
          fill="#F4F3EF"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 700,
            fontStyle: 'italic',
            fontSize: '96px',
            letterSpacing: '-0.04em',
          }}
        >
          {formatted}
        </text>
        <line x1="25" y1="70" x2="195" y2="70" stroke="#090D16" strokeWidth="3.5" />
        <line x1="172" y1="26" x2="200" y2="26" stroke="#E63222" strokeWidth="3" />
      </svg>
    </div>
  );
}

/**
 * Photorealistic Side-Profile Studio Livery & Technical Workbench
 * Uses the real 8K orthographic side-profile studio photograph of the HG-26
 * with razor-sharp architectural datum overlays, partner placement callouts,
 * and interactive engineering hotspots.
 */
export function ChassisOrthographicBlueprint({
  activePartnerId,
  activeHotspotId,
  showAirflow = false,
  liveryTrim = 'standard',
  onSelectHotspot,
  onSelectPartner,
}: {
  activePartnerId?: string | null;
  activeHotspotId?: string | null;
  showAirflow?: boolean;
  liveryTrim?: 'standard' | 'night' | 'raw-carbon';
  onSelectHotspot?: (id: string) => void;
  onSelectPartner?: (id: string) => void;
}) {
  const imageFilter =
    liveryTrim === 'night'
      ? 'contrast(1.18) brightness(0.95) saturate(1.15)'
      : liveryTrim === 'raw-carbon'
        ? 'grayscale(0.75) contrast(1.22) brightness(0.92)'
        : 'contrast(1.06) brightness(1)';

  return (
    <div className="relative w-full bg-[#050608] border border-white/10 overflow-hidden">
      {/* Upper Technical Telemetry Ruler */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-b border-white/10 text-[11px] font-mono-tech text-[#94A3B8] bg-[#07090E]">
        <div className="flex items-center gap-3">
          <span className="text-[#F4F3EF] font-medium">HG-26 STUDIO SIDE-PROFILE PLATE</span>
          <span aria-hidden="true">·</span>
          <span>WHEELBASE 3,600 MM</span>
        </div>
        <div className="flex items-center gap-4">
          <span>60% SATIN NAVY</span>
          <span aria-hidden="true">·</span>
          <span>30% EXPOSED CARBON</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#E63222]">10% VERMILION DATUM</span>
        </div>
      </div>

      {/* Main Photorealistic Side-Profile Viewport */}
      <div className="relative aspect-[16/9] w-full bg-[#030406] overflow-hidden select-none">
        <img
          src={ASSETS.sideProfileCar}
          alt="HG-26 Formula 1 Car Side Profile Studio Plate"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-all duration-500"
          style={{ filter: imageFilter }}
        />

        {/* Subtle Architectural Measurement Grid & CFD Streamlines SVG Overlay */}
        <svg
          viewBox="0 0 1000 562"
          fill="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          {/* Vertical Axle Centerlines & Ground Plane */}
          <g stroke="#F4F3EF" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="3 5">
            <line x1="235" y1="40" x2="235" y2="510" />
            <line x1="848" y1="40" x2="848" y2="510" />
            <line x1="40" y1="432" x2="960" y2="432" stroke="#E63222" strokeOpacity="0.35" />
          </g>

          {/* Wheelbase Dimension Callout */}
          <g fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="10" opacity="0.75">
            <text x="242" y="62">FRONT AXLE DATUM 0.00</text>
            <text x="720" y="62">REAR AXLE +3,600 MM</text>
            <text x="48" y="534">RAKE ANGLE: 1.15° · FLOOR SUCTION CHANNEL ACTIVE</text>
          </g>

          {/* Optional CFD Aerodynamic Flow Streamlines */}
          {showAirflow && (
            <g>
              <path
                d="M 20 355 C 140 345, 220 265, 390 250 C 560 235, 720 190, 965 165"
                stroke="#E63222"
                strokeWidth="1.75"
                strokeDasharray="10 6"
                opacity="0.9"
              />
              <path
                d="M 20 398 C 200 398, 450 408, 720 395 C 830 385, 910 340, 975 305"
                stroke="#F4F3EF"
                strokeWidth="1.25"
                strokeDasharray="6 6"
                opacity="0.65"
              />
              <path
                d="M 110 285 C 310 210, 520 175, 680 170 C 810 165, 890 140, 965 110"
                stroke="#38BDF8"
                strokeWidth="1.5"
                strokeDasharray="8 6"
                opacity="0.8"
              />
            </g>
          )}
        </svg>

        {/* Interactive Engineering Subsystem Hotspot Pins (when onSelectHotspot is active) */}
        {onSelectHotspot &&
          GARAGE_HOTSPOTS.map((spot, idx) => {
            const isSelected = activeHotspotId === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => onSelectHotspot(spot.id)}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                aria-label={`Inspect ${spot.title}`}
                className={`-translate-x-1/2 -translate-y-1/2 absolute z-20 group flex items-center gap-2 px-2.5 py-1 font-mono-tech text-[11px] border transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#E63222] text-[#F4F3EF] border-white shadow-[0_0_24px_rgba(230,50,34,0.6)] scale-105'
                    : 'bg-[#07090E]/85 text-[#F4F3EF] border-white/35 hover:border-[#E63222]'
                }`}
              >
                <span className="font-semibold">0{idx + 1}</span>
                <span className="hidden sm:inline text-[10px] tracking-wider">
                  {spot.code}
                </span>
              </button>
            );
          })}

        {/* Interactive Concept Partner Livery Zone Pins (when activePartnerId or onSelectPartner is used) */}
        {(activePartnerId || onSelectPartner) &&
          CONCEPT_PARTNERS.map((partner) => {
            const isSelected = activePartnerId === partner.id;
            return (
              <button
                key={partner.id}
                type="button"
                onClick={() => onSelectPartner?.(partner.id)}
                style={{ left: `${partner.pinX}%`, top: `${partner.pinY}%` }}
                aria-label={`Highlight ${partner.name} livery zone`}
                className={`-translate-x-1/2 -translate-y-1/2 absolute z-20 flex items-center gap-1.5 px-2.5 py-1 font-mono-tech text-[10px] tracking-wider uppercase border transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#E63222] text-[#F4F3EF] border-white scale-110 shadow-[0_0_24px_rgba(230,50,34,0.7)] font-semibold'
                    : 'bg-[#07090E]/85 text-[#F4F3EF]/85 border-white/25 hover:border-white'
                }`}
              >
                <span>{partner.index}</span>
                <span>{partner.name}</span>
              </button>
            );
          })}
      </div>
    </div>
  );
}

/**
 * Photorealistic Fireproof Nomex Wearpack Studio Mannequin Showcase
 */
export function WearpackStudioShowcase({
  activeZone,
}: {
  activeZone: 'torso' | 'articulation' | 'partners';
}) {
  const CALLOUTS = {
    torso: {
      pinX: 50,
      pinY: 46,
      code: 'ZONE 01 · THERMAL CORE',
      label: 'Diamond-Quilted 3-Layer Nomex IIIA Torso',
      detail: '245 g/m² fireproof weave in Namdaemun Midnight Navy (#0D172A) with internal moisture-transfer channels.',
    },
    articulation: {
      pinX: 34,
      pinY: 31,
      code: 'ZONE 02 · ERGO JOINERY',
      label: 'Matte Charcoal Shoulder Yoke & Vermilion Seam Piping',
      detail: '360-degree floating sleeve gussets outlined by 3 mm Hwaseong Vermilion structural piping for zero steering bind.',
    },
    partners: {
      pinX: 56,
      pinY: 29,
      code: 'ZONE 03 · PARTNER MATRIX',
      label: 'Zero-Embroidery Heat-Transfer Chest & Sleeve Grid',
      detail: 'Monochrome Baekja Porcelain marks for Samsung, N-Line, S-Oil, Shinsegae, SK Hynix, and KB Financial.',
    },
  };

  const active = CALLOUTS[activeZone];

  return (
    <div className="relative aspect-[3/4] w-full bg-[#050608] border border-white/10 overflow-hidden">
      <img
        src={ASSETS.wearpackMannequin}
        alt="HG-26 Fireproof Nomex Racing Suit on Architectural Mannequin"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#050608] via-transparent to-transparent"
        aria-hidden="true"
      />

      {/* Interactive Pin Marker on the Studio Suit */}
      <div
        style={{ left: `${active.pinX}%`, top: `${active.pinY}%` }}
        className="-translate-x-1/2 -translate-y-1/2 absolute z-10 flex items-center gap-2"
      >
        <span className="w-4 h-4 bg-[#E63222] border-2 border-white shadow-[0_0_16px_#E63222]" />
        <span className="px-2.5 py-1 bg-[#050608]/90 border border-white/30 font-mono-tech text-[10px] text-[#F4F3EF] whitespace-nowrap">
          {active.code}
        </span>
      </div>

      {/* Bottom Caption Overlay */}
      <div className="absolute inset-x-0 bottom-0 p-5 bg-[#050608]/90 border-t border-white/10 backdrop-blur-sm">
        <div className="font-mono-tech text-[11px] text-[#E63222] mb-1">{active.code}</div>
        <div className="font-display text-xl font-bold text-[#F4F3EF] mb-1">{active.label}</div>
        <p className="text-xs text-[#94A3B8] leading-relaxed">{active.detail}</p>
      </div>
    </div>
  );
}
