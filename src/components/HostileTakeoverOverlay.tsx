import React, { useEffect, useState } from 'react';
import { ShieldAlert, Sparkles, X } from 'lucide-react';
import { EraId } from '../types';
import { OrbitMascot } from './OrbitMascot';
import { NebulaMascot } from './NebulaMascot';
import { soundEngine } from '../utils/sound';

export type TakeoverStage = 'idle' | 'fracturing' | 'hijacked' | 'restoring' | 'victory';

interface HostileTakeoverOverlayProps {
  stage: TakeoverStage;
  era: EraId;
  onRescued: () => void;
  onDismiss: () => void;
}

const SECRET_WORD = 'MIRAGE';

export const HostileTakeoverOverlay: React.FC<HostileTakeoverOverlayProps> = ({
  stage,
  era,
  onRescued,
  onDismiss,
}) => {
  const [typedBuffer, setTypedBuffer] = useState('');
  const [crestClicks, setCrestClicks] = useState(0);
  const [imgError, setImgError] = useState(false);

  // Reset puzzle inputs whenever hijacked state starts
  useEffect(() => {
    if (stage === 'hijacked') {
      setTypedBuffer('');
      setCrestClicks(0);
    }
  }, [stage]);

  // Listen for secret override word "MIRAGE"
  useEffect(() => {
    if (stage !== 'hijacked') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return;
      const char = e.key.toUpperCase();
      if (!/[A-Z]/.test(char)) return;

      setTypedBuffer((prev) => {
        const next = (prev + char).slice(-SECRET_WORD.length);
        if (next === SECRET_WORD) {
          soundEngine.playVictory();
          onRescued();
        } else if (SECRET_WORD.startsWith(next)) {
          soundEngine.playTick();
        }
        return next;
      });
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, onRescued]);

  const handleHiddenCrestClick = () => {
    if (stage !== 'hijacked') return;
    const next = crestClicks + 1;
    setCrestClicks(next);
    if (next >= 3) {
      soundEngine.playVictory();
      onRescued();
    } else {
      soundEngine.playClick();
    }
  };

  if (stage === 'idle') return null;

  // Phase 1: 5-second fracture/glitch warning & crack lines over the breaking UI
  if (stage === 'fracturing') {
    return (
      <div
        className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden"
        aria-live="assertive"
      >
        {/* SVG Crack Fracture Lines */}
        <svg viewBox="0 0 1000 1000" className="absolute inset-0 w-full h-full opacity-85" preserveAspectRatio="none">
          <polyline
            points="500,0 470,220 535,410 460,640 520,1000"
            fill="none"
            stroke="#e11d48"
            strokeWidth="4"
          />
          <polyline
            points="0,340 240,390 470,220 760,310 1000,260"
            fill="none"
            stroke="#a855f7"
            strokeWidth="3"
          />
          <polyline
            points="120,1000 320,760 535,410 810,680 1000,820"
            fill="none"
            stroke="#f5c451"
            strokeWidth="2.5"
          />
        </svg>

        <div className="px-6 py-3 rounded-xl bg-black/90 border-2 border-[#e11d48] text-[#fda4af] font-tech-mono text-xs sm:text-sm uppercase tracking-[0.22em] shadow-[0_0_40px_rgba(225,29,72,0.8)]">
          ALERT: NEBULA CORP BREACH IN PROGRESS...
        </div>
      </div>
    );
  }

  // Phase 3: Reverse restoration sequence
  if (stage === 'restoring') {
    return (
      <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center bg-[#060609]/45 backdrop-blur-sm">
        <div className="px-6 py-3 rounded-full bg-black/90 border border-[#f5c451] text-[#f5c451] font-tech-mono text-xs uppercase tracking-[0.22em]">
          Reversing Nebula Breach · Restoring Liquid Chrome...
        </div>
      </div>
    );
  }

  // Phase 4: Victory Notification Banner
  if (stage === 'victory') {
    return (
      <div className="fixed inset-x-0 top-20 z-50 flex justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto max-w-xl w-full cm-card liquid-chrome-panel rounded-2xl p-6 border-2 border-[#f5c451] shadow-[0_0_55px_rgba(212,175,55,0.45)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <OrbitMascot mood="HAPPY" era={era} size="sm" interactive={false} />
            <div>
              <p className="font-tech-mono text-xs uppercase tracking-widest text-[#f5c451] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Takeover Reversed · +250 Points</span>
              </p>
              <h3 className="font-display-serif text-2xl font-bold text-white">
                CHROME MIRAGE Restored!
              </h3>
              <p className="text-xs text-[#cbd5e1]">
                Nebula Corp has been evicted. ORBIT is free and radiant once more.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss victory message"
            className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#f5c451] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // Phase 2: Hijacked Nebula Corp Interface
  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#07030a] text-white flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="takeover-title"
    >
      {/* Nebula Corp Backdrop */}
      <div className="fixed inset-0 pointer-events-none">
        {!imgError && (
          <img
            src="/src/assets/images/nebula_corp_takeover_1796371474501.jpg"
            alt="Nebula Corp corporate takeover chamber"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover opacity-40"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, rgba(220,38,38,0.22), rgba(76,29,149,0.24), rgba(5,2,8,0.92) 80%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl w-full rounded-2xl border-2 border-[#e11d48] bg-[#0c0512]/92 p-6 sm:p-10 shadow-[0_0_80px_rgba(225,29,72,0.45)] space-y-8">
        {/* Rival Header + Hidden 4-Point Fracture Glyph */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#e11d48]/40">
          <div className="flex items-center gap-3">
            {/* Hidden Rescue Glyph inside Nebula Crest */}
            <button
              type="button"
              onClick={handleHiddenCrestClick}
              title="Nebula Corp Emblem (Wait... something chrome is stuck in here)"
              aria-label="Nebula Corp Emblem with hidden chrome star"
              className="w-11 h-11 rounded-lg bg-[#1c091a] border border-[#e11d48] flex items-center justify-center hover:border-[#f5c451] transition-colors cursor-pointer group"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6">
                <polygon points="12,1 22,12 12,23 2,12" fill="none" stroke="#e11d48" strokeWidth="1.8" />
                <path
                  d="M12 4 L13.8 10.2 L20 12 L13.8 13.8 L12 20 L10.2 13.8 L4 12 L10.2 10.2 Z"
                  fill={crestClicks > 0 ? '#f5c451' : '#a855f7'}
                  className="group-hover:fill-[#f5c451] transition-colors"
                />
              </svg>
            </button>

            <div>
              <p className="font-tech-mono text-xs uppercase tracking-[0.22em] text-[#fb7185] flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Hostile Takeover Complete</span>
              </p>
              <h2 id="takeover-title" className="font-display-serif text-3xl sm:text-4xl font-bold text-white">
                NEBULA CORP EXECUTIVE CONTROL
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onDismiss}
            className="px-3.5 py-1.5 rounded-lg border border-white/20 text-xs font-tech-mono text-[#9ca3af] hover:text-white cursor-pointer"
          >
            Dismiss Event
          </button>
        </div>

        <p className="font-tech-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-[#f5c451] bg-[#e11d48]/15 border border-[#e11d48]/40 rounded-xl px-4 py-3 text-center">
          “YOUR CHROME IS NOW CORPORATE PROPERTY. CREATIVITY HAS BEEN DEPRECATED.” — VEX-9
        </p>

        {/* Stage: Smug VEX-9 + Trapped ORBIT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col items-center text-center space-y-3">
            <NebulaMascot mood="SMUG" size={185} />
            <p className="font-tech-mono text-xs uppercase tracking-widest text-[#fb7185]">
              Director VEX-9 · Supreme Overseer
            </p>
            <p className="text-xs text-[#cbd5e1] max-w-xs">
              All playful curves have been replaced with brutalist polygons. Please enjoy mandatory quarterly synergy.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-4">
            <OrbitMascot mood="SCARED" era={era} size="lg" trapped interactive={false} />

            {/* ORBIT Speech Bubble With Subtle Rescue Hint */}
            <div className="w-full rounded-xl p-4 bg-black/75 border border-[#f5c451]/60 text-left space-y-2">
              <p className="font-tech-mono text-[11px] uppercase tracking-wider text-[#f5c451]">
                ORBIT (Trapped · SCARED):
              </p>
              <p className="text-sm text-white leading-relaxed">
                “Help! They locked me inside this red-laser cube! Quick—type the secret word <strong className="text-[#f5c451]">MIRAGE</strong> on your keyboard, OR click the glowing 4-point star trapped in their crest 3 times!”
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 font-tech-mono text-[11px] text-[#a855f7]">
                <span>
                  Keyboard Override: {typedBuffer || 'waiting for MIRAGE...'}
                </span>
                <span>Crest Fracture: {crestClicks} / 3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
