import React from 'react';
import { Clock, CheckCircle2 } from 'lucide-react';
import { EraId } from '../types';
import { OrbitMascot } from './OrbitMascot';
import { soundEngine } from '../utils/sound';

interface TimeMachineSectionProps {
  currentEra: EraId;
  onSelectEra: (era: EraId) => void;
}

const ERAS: {
  id: EraId;
  year: string;
  name: string;
  tagline: string;
  description: string;
  palettePreview: string[];
  orbitNotes: string;
}[] = [
  {
    id: '1999',
    year: '1999',
    name: 'Dial-Up Vanguard',
    tagline: 'Pixelated typography · Beveled chrome · Blinking marquees',
    description:
      'Step back to late-90s experimental web terminals with tiled grid textures, sharp 0px edges, retro VGA crimson-gold-purple palettes, and an 8-bit Orbit.',
    palettePreview: ['#120c1a', '#c0c0c0', '#d4af37', '#dc2626'],
    orbitNotes: 'My eyes turn blocky and I start bragging about 56k bandwidth.',
  },
  {
    id: '2010',
    year: '2010',
    name: 'Glossy Gel Era',
    tagline: 'Specular highlights · Rounded capsules · Soft aqua sheen',
    description:
      'Experience peak Web 2.0 optimism: high-gloss pill buttons, glass reflections, soft ambient drop shadows, and a gleaming bubble-visor Orbit.',
    palettePreview: ['#221933', '#ffffff', '#e11d48', '#a855f7'],
    orbitNotes: 'Extra specular shine on my helmet. Very tactile, very shiny.',
  },
  {
    id: '2077',
    year: '2077',
    name: 'Cybernetic Obsidian',
    tagline: 'Holographic scanlines · Crimson laser edges · Augmented visor',
    description:
      'Jump forward to hyper-architectural brutalism: razor-edged holo-panels, purple-crimson laser seams, scanline atmospheres, and cybernetic Orbit.',
    palettePreview: ['#040308', '#e11d48', '#8b5cf6', '#f5c451'],
    orbitNotes: 'Laser calibration active. My halo ring switches to tactical dashed mode.',
  },
  {
    id: 'now',
    year: 'NOW',
    name: 'Chrome Mirage Signature',
    tagline: 'Liquid silver · Sovereign gold · Crimson & royal purple depth',
    description:
      'The native CHROME MIRAGE universe: sculptural liquid chrome, editorial serif luxury, dark obsidian contrast, and pearlescent reflections.',
    palettePreview: ['#060609', '#dde2ea', '#d4af37', '#8b5cf6'],
    orbitNotes: 'Pure liquid chrome perfection. Right where I belong.',
  },
];

export const TimeMachineSection: React.FC<TimeMachineSectionProps> = ({
  currentEra,
  onSelectEra,
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 font-tech-mono text-xs uppercase tracking-[0.22em] text-[#d4af37]">
            <Clock className="w-4 h-4 text-[#e11d48]" />
            <span>Drop 4 · Temporal Interface Engine</span>
          </div>
          <h1 className="font-display-serif text-4xl sm:text-6xl font-bold text-white text-balance">
            The Time Machine
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
            Select an era below to transform the entire CHROME MIRAGE universe—navigation, typography, buttons, cards, interview stage, and Orbit’s chassis. Persists automatically across visits.
          </p>
        </div>

        <div className="cm-card liquid-chrome-panel rounded-2xl px-5 py-4 flex items-center gap-4 shrink-0">
          <OrbitMascot mood="HAPPY" era={currentEra} size="sm" interactive={false} />
          <div>
            <p className="font-tech-mono text-[11px] uppercase tracking-widest text-[#a855f7]">
              Active Era
            </p>
            <p className="font-display-serif text-2xl font-bold text-[#f5c451]">
              {ERAS.find((e) => e.id === currentEra)?.year} — {ERAS.find((e) => e.id === currentEra)?.name}
            </p>
          </div>
        </div>
      </div>

      {/* 4 Era Transformation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ERAS.map((eraItem) => {
          const isSelected = currentEra === eraItem.id;
          return (
            <div
              key={eraItem.id}
              className={`cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 ${
                isSelected
                  ? 'border-[#f5c451]/70 shadow-[0_0_36px_rgba(212,175,55,0.22)]'
                  : 'hover:border-white/30'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span className="font-tech-mono text-xs uppercase tracking-[0.2em] text-[#e11d48]">
                      Era {eraItem.year}
                    </span>
                    <h2 className="font-display-serif text-3xl font-bold text-white mt-1">
                      {eraItem.name}
                    </h2>
                  </div>
                  <div className="shrink-0">
                    <OrbitMascot mood="HAPPY" era={eraItem.id} size="sm" interactive={false} trackPointer={false} />
                  </div>
                </div>

                <p className="font-tech-mono text-xs text-[#d4af37] mb-3">{eraItem.tagline}</p>
                <p className="text-sm text-[#cbd5e1] leading-relaxed mb-5">{eraItem.description}</p>

                <div className="flex items-center justify-between gap-4 py-3 border-t border-white/10 text-xs text-[#9ca3af]">
                  <span className="italic">“{eraItem.orbitNotes}”</span>
                  <div className="flex items-center gap-1.5 shrink-0" aria-label="Era color palette">
                    {eraItem.palettePreview.map((hex) => (
                      <span
                        key={hex}
                        className="w-4 h-4 rounded-full border border-white/25"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playUnlock();
                  onSelectEra(eraItem.id);
                }}
                className={`mt-5 w-full py-3 px-5 rounded-xl font-semibold text-xs uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#d4af37]/30 via-[#e11d48]/25 to-[#8b5cf6]/30 border border-[#f5c451] text-[#fef3c7]'
                    : 'chrome-cta-btn text-white'
                }`}
              >
                {isSelected ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#f5c451]" />
                    <span>Currently Active Era</span>
                  </>
                ) : (
                  <span>Engage {eraItem.year} Interface</span>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
