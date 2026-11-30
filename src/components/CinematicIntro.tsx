import React, { useEffect, useState, useRef } from 'react';
import { Volume2, VolumeX, FastForward } from 'lucide-react';
import { ASSETS, CONCEPT_PARTNERS } from '../data/brandConcept';
import { MonolithPrimaryLogo } from './BrandMarks';

interface CinematicIntroProps {
  onComplete: () => void;
}

const STAGES = [
  {
    step: 1,
    code: 'STAGE 01 OF 05',
    title: 'SILHOUETTE & HORIZON DATUM',
    caption: 'Orthographic Side Profile · Chassis HG-26',
    image: ASSETS.sideProfileCar,
  },
  {
    step: 2,
    code: 'STAGE 02 OF 05',
    title: 'COCKPIT TELEMETRY IGNITION',
    caption: 'Titanium Halo Arch & High-Nit Steering Interface',
    image: ASSETS.cockpitMacro,
  },
  {
    step: 3,
    code: 'STAGE 03 OF 05',
    title: 'COMPOSITE & SURFACE ARCHITECTURE',
    caption: 'Namdaemun Satin Midnight Navy · Exposed Autoclave Carbon',
    image: ASSETS.garageTopCar,
  },
  {
    step: 4,
    code: 'STAGE 04 OF 05',
    title: 'CONCEPT PARTNER ECOSYSTEM',
    caption: 'N-Line · S-Oil · Samsung · Shinsegae · SK Hynix · KB Financial',
    image: ASSETS.nightCircuitAction,
  },
  {
    step: 5,
    code: 'STAGE 05 OF 05',
    title: 'HYUNDAI GROUP FORMULA 1 TEAM',
    caption: 'Project Monolith · Independent Motorsport Concept',
    image: ASSETS.heroCar,
  },
];

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [stageIndex, setStageIndex] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStageIndex((prev) => {
        if (prev >= 4) {
          window.clearInterval(interval);
          window.setTimeout(onComplete, 950);
          return 4;
        }
        return prev + 1;
      });
    }, 1150);

    return () => {
      window.clearInterval(interval);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [onComplete]);

  const handleToggleAudio = () => {
    if (!audioEnabled) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(58, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(124, ctx.currentTime + 4.5);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        audioCtxRef.current = ctx;
        setAudioEnabled(true);
      } catch {
        setAudioEnabled(false);
      }
    } else {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      setAudioEnabled(false);
    }
  };

  const currentStage = STAGES[stageIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050608] text-[#F4F3EF] overflow-hidden select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic Car Reveal Intro Sequence"
    >
      {/* Top Bar: F1 5-Light Start Gantry & Immediate SKIP INTRO */}
      <div className="relative z-20 flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#050608]/90 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <MonolithPrimaryLogo className="w-7 h-7" />
          <div className="hidden sm:flex items-center gap-2 font-mono-tech text-xs tracking-wider text-[#94A3B8]">
            <span>HYUNDAI GROUP FORMULA 1 TEAM</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F4F3EF]">CHASSIS HG-26 LAUNCH REVEAL</span>
          </div>
        </div>

        {/* Formula 1 Five-Light Gantry Progress Indicator */}
        <div className="flex items-center gap-2" aria-label="Start sequence lights">
          {STAGES.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setStageIndex(idx)}
              aria-label={`Reveal stage ${s.step}`}
              className={`w-7 sm:w-10 h-2 transition-all cursor-pointer ${
                idx <= stageIndex
                  ? 'bg-[#E63222] shadow-[0_0_14px_#E63222]'
                  : 'bg-white/10'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleAudio}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-mono-tech text-[#94A3B8] hover:text-[#F4F3EF] border border-white/15 hover:border-white/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={audioEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
          >
            {audioEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#E63222]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">{audioEnabled ? 'SOUND ON' : 'SOUND OFF'}</span>
          </button>

          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono-tech font-semibold text-[#F4F3EF] bg-[#E63222] hover:bg-[#c9281a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>SKIP INTRO</span>
            <FastForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Full-Bleed Multi-Angle Reveal Viewport */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden bg-[#030406]">
        <img
          src={currentStage.image}
          alt={currentStage.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
          style={{
            opacity: stageIndex === 0 ? 0.55 : stageIndex === 1 ? 0.78 : 0.92,
            transform: `scale(${1.04 - stageIndex * 0.008})`,
            filter:
              stageIndex === 0
                ? 'contrast(1.4) brightness(0.65)'
                : 'contrast(1.1) brightness(0.95)',
          }}
        />

        {/* Controlled Light Sweep & Vignette Scrim */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/35 to-[#050608]/60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-light-sweep"
          aria-hidden="true"
        />

        {/* Stage 4 Partner Ecosystem Overlay Strip */}
        {stageIndex === 3 && (
          <div className="relative z-10 max-w-6xl w-full mx-auto px-6 mt-auto mb-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 border border-white/20 bg-[#050608]/90 backdrop-blur-md divide-x divide-y md:divide-y-0 divide-white/10">
              {CONCEPT_PARTNERS.map((partner) => (
                <div key={partner.id} className="p-3.5">
                  <div className="font-mono-tech text-[10px] text-[#E63222]">
                    {partner.index} · ALLIANCE
                  </div>
                  <div className="font-display text-lg font-bold text-[#F4F3EF] truncate mt-0.5">
                    {partner.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stage 5 Final Team Identity Lockup */}
        {stageIndex >= 4 && (
          <div className="relative z-10 max-w-7xl w-full mx-auto px-6 mt-auto mb-12">
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#E63222] mb-2">
              PROJECT MONOLITH · CHASSIS HG-26
            </div>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#F4F3EF] leading-[0.92]">
              HYUNDAI GROUP FORMULA 1 TEAM
            </h1>
          </div>
        )}
      </div>

      {/* Bottom Telemetry & Stage Readout */}
      <div className="relative z-20 px-6 py-4 border-t border-white/10 bg-[#050608]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-xs font-mono-tech">
            <span className="text-[#E63222] font-semibold">{currentStage.code}</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-[#F4F3EF] font-medium">{currentStage.title}</span>
          </div>
          <p className="text-xs font-mono-tech text-[#94A3B8]">{currentStage.caption}</p>
        </div>
      </div>
    </div>
  );
}
