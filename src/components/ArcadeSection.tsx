import React, { useState } from 'react';
import { Crosshair, Cpu, Lock, Grid, Zap } from 'lucide-react';
import { PlayerStats } from '../types';
import { ReflexGame } from './games/ReflexGame';
import { MemoryGame } from './games/MemoryGame';
import { PrecisionGame } from './games/PrecisionGame';
import { PatternGame } from './games/PatternGame';
import { SpeedGame } from './games/SpeedGame';
import { soundEngine } from '../utils/sound';

type GameKey = 'reflex' | 'memory' | 'precision' | 'pattern' | 'speed';

interface ArcadeSectionProps {
  stats: PlayerStats;
  onRecordGameResult: (
    game: GameKey,
    points: number,
    meta?: { avgMs?: number; roundReached?: number }
  ) => void;
}

const GAME_CATALOG: {
  id: GameKey;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}[] = [
  { id: 'reflex', title: 'Reflex Pulse', subtitle: 'Reaction Speed', icon: <Crosshair className="w-4 h-4" /> },
  { id: 'memory', title: 'Chrome Echo', subtitle: 'Sequence Recall', icon: <Cpu className="w-4 h-4" /> },
  { id: 'precision', title: 'Apex Lock', subtitle: 'Kinetic Timing', icon: <Lock className="w-4 h-4" /> },
  { id: 'pattern', title: 'Mirage Matrix', subtitle: 'Visual Logic', icon: <Grid className="w-4 h-4" /> },
  { id: 'speed', title: 'Velocity Gate', subtitle: 'Rapid Cognition', icon: <Zap className="w-4 h-4" /> },
];

export const ArcadeSection: React.FC<ArcadeSectionProps> = ({ stats, onRecordGameResult }) => {
  const [activeGame, setActiveGame] = useState<GameKey>('reflex');
  const [bannerImgError, setBannerImgError] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-8">
      {/* Luxury Arcade Hall Header Banner */}
      <div className="relative rounded-2xl overflow-hidden liquid-chrome-panel cm-card border border-[#dde2ea]/20">
        {!bannerImgError && (
          <img
            src="/src/assets/images/arcade_lounge_hall_1796371474450.jpg"
            alt="CHROME MIRAGE futuristic arcade floor"
            referrerPolicy="no-referrer"
            onError={() => setBannerImgError(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div
          className="relative z-10 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,6,9,0.92) 0%, rgba(16,10,24,0.78) 65%, rgba(6,6,9,0.88) 100%)',
          }}
        >
          <div className="space-y-2">
            <p className="font-tech-mono text-xs uppercase tracking-[0.22em] text-[#d4af37]">
              Pure Skill · Zero Wagering
            </p>
            <h1 className="font-display-serif text-4xl sm:text-5xl font-bold text-white">
              The Chrome Arcade Floor
            </h1>
            <p className="max-w-xl text-sm text-[#cbd5e1] leading-relaxed">
              Five bespoke trials engineered around human reflexes, recall, and precision. Every point earned is non-monetary arcade prestige.
            </p>
          </div>
          <div className="flex items-center gap-6 font-tech-mono text-xs text-[#dde2ea] shrink-0">
            <div>
              <span className="block text-[#9ca3af] text-[10px] uppercase">Games Cleared</span>
              <span className="text-xl font-bold text-[#f5c451]">{stats.gamesPlayed}</span>
            </div>
            <div className="h-8 w-px bg-white/15" />
            <div>
              <span className="block text-[#9ca3af] text-[10px] uppercase">Total Arcade Score</span>
              <span className="text-xl font-bold text-white">{stats.totalScore.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floor Layout: Game Selector + Active Game Cabinet */}
      <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6 items-start">
        <aside className="cm-card liquid-chrome-panel rounded-2xl p-3 space-y-1.5">
          {GAME_CATALOG.map((g) => {
            const isSelected = activeGame === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  soundEngine.playSelect();
                  setActiveGame(g.id);
                }}
                className={`w-full text-left px-4 py-3.5 rounded-xl flex items-center gap-3.5 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#dc2626]/25 via-[#8b5cf6]/20 to-[#d4af37]/20 border border-[#f5c451]/60 text-white'
                    : 'text-[#b4bac6] hover:text-white hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-[#f5c451]/20 text-[#f5c451]' : 'bg-white/[0.05] text-[#9ca3af]'
                  }`}
                >
                  {g.icon}
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight">{g.title}</p>
                  <p className="font-tech-mono text-[11px] text-[#9ca3af]">{g.subtitle}</p>
                </div>
              </button>
            );
          })}
        </aside>

        <div className="cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-8 min-h-[460px]">
          {activeGame === 'reflex' && (
            <ReflexGame
              bestMs={stats.bestReflexMs}
              onComplete={(points, avgMs) => onRecordGameResult('reflex', points, { avgMs })}
            />
          )}
          {activeGame === 'memory' && (
            <MemoryGame
              bestRound={stats.bestMemoryRound}
              onComplete={(points, roundReached) =>
                onRecordGameResult('memory', points, { roundReached })
              }
            />
          )}
          {activeGame === 'precision' && (
            <PrecisionGame
              bestScore={stats.bestPrecisionScore}
              onComplete={(points) => onRecordGameResult('precision', points)}
            />
          )}
          {activeGame === 'pattern' && (
            <PatternGame
              bestScore={stats.bestPatternScore}
              onComplete={(points) => onRecordGameResult('pattern', points)}
            />
          )}
          {activeGame === 'speed' && (
            <SpeedGame
              bestScore={stats.bestSpeedScore}
              onComplete={(points) => onRecordGameResult('speed', points)}
            />
          )}
        </div>
      </div>
    </section>
  );
};
