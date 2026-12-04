import React from 'react';
import { Sparkles, MessageSquare, MousePointerClick } from 'lucide-react';
import { EraId, OrbitMood, PlayerStats, UserPreferences } from '../types';
import { OrbitMascot } from './OrbitMascot';
import { ORBIT_DIALOGUE } from '../data/orbitDialogue';
import { soundEngine } from '../utils/sound';

interface MascotSectionProps {
  era: EraId;
  orbitMood: OrbitMood;
  orbitLine: string;
  stats: PlayerStats;
  prefs: UserPreferences;
  onSetMood: (mood: OrbitMood, line: string) => void;
  onOrbitPoke: () => void;
  onUpdatePrefs: (patch: Partial<UserPreferences>) => void;
}

const MOOD_TESTS: { mood: OrbitMood; label: string; sample: string }[] = [
  {
    mood: 'HAPPY',
    label: 'Happy',
    sample: 'All liquid chrome joints calibrated. Ready for an arcade sweep!',
  },
  {
    mood: 'SMUG',
    label: 'Smug',
    sample: "That's not an email, that's a cry for help. Try name@example.com.",
  },
  {
    mood: 'BORED',
    label: 'Bored',
    sample: '*Yawns in binary* ...Let me know when something shiny happens.',
  },
  {
    mood: 'MISSED_YOU',
    label: 'Missed You',
    sample: 'You returned from another tab! My orbital sensors missed your cursor.',
  },
  {
    mood: 'ANNOYED',
    label: 'Annoyed',
    sample: 'Playful warning: poke my helmet one more time and I charge fictional rent.',
  },
];

export const MascotSection: React.FC<MascotSectionProps> = ({
  era,
  orbitMood,
  orbitLine,
  stats,
  prefs,
  onSetMood,
  onOrbitPoke,
  onUpdatePrefs,
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-10">
      <div className="space-y-2">
        <p className="font-tech-mono text-xs uppercase tracking-[0.22em] text-[#a855f7]">
          Interactive Companion Architecture
        </p>
        <h1 className="font-display-serif text-4xl sm:text-5xl font-bold text-white">
          Meet ORBIT
        </h1>
        <p className="max-w-2xl text-sm text-[#cbd5e1] leading-relaxed">
          Sarcastic, theatrical, and fiercely loyal to CHROME MIRAGE. ORBIT tracks pointer trajectory, reacts to clicks, scrolls, typing bursts, idle pauses, and tab switches—and moonlights as our security bouncer.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Stage */}
        <div className="lg:col-span-5 cm-card liquid-chrome-panel rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-5">
          <OrbitMascot mood={orbitMood} era={era} size="xl" onClick={onOrbitPoke} />

          <div className="w-full p-4 rounded-xl bg-black/55 border border-[#f5c451]/35">
            <p className="text-sm text-white leading-relaxed" aria-live="polite">
              “{orbitLine}”
            </p>
            <p className="mt-2 font-tech-mono text-[10px] uppercase tracking-widest text-[#d4af37]">
              Current State: {orbitMood.replace('_', ' ')} · Interactions: {stats.orbitInteractions}
            </p>
          </div>

          <button
            type="button"
            onClick={onOrbitPoke}
            className="chrome-cta-btn px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] text-white inline-flex items-center gap-2 cursor-pointer"
          >
            <MousePointerClick className="w-4 h-4 text-[#f5c451]" />
            <span>Interact With ORBIT</span>
          </button>
        </div>

        {/* Emotional State Trigger Lab + Dialogue Bank + Preferences */}
        <div className="lg:col-span-7 space-y-6">
          <div className="cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-tech-mono uppercase tracking-wider text-[#f5c451]">
              <Sparkles className="w-4 h-4" />
              <span>Test Emotional States</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {MOOD_TESTS.map((item) => {
                const active = orbitMood === item.mood;
                return (
                  <button
                    key={item.mood}
                    type="button"
                    onClick={() => {
                      soundEngine.playSelect();
                      onSetMood(item.mood, item.sample);
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs font-tech-mono uppercase border transition-colors cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#dc2626]/30 to-[#8b5cf6]/30 border-[#f5c451] text-white'
                        : 'bg-white/[0.03] border-white/15 text-[#cbd5e1] hover:border-white/35'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Local Chattiness Preference */}
          <div className="cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-white">Reaction Frequency</h2>
                <p className="text-xs text-[#9ca3af]">
                  Stored locally in your browser preferences.
                </p>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-black/50 border border-white/15 gap-1">
                {(['minimal', 'balanced', 'expressive'] as UserPreferences['orbitChattiness'][]).map(
                  (mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onUpdatePrefs({ orbitChattiness: mode });
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-tech-mono uppercase cursor-pointer ${
                        prefs.orbitChattiness === mode
                          ? 'bg-[#d4af37]/25 border border-[#f5c451]/60 text-white'
                          : 'text-[#9ca3af] hover:text-white'
                      }`}
                    >
                      {mode}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Dialogue Categories Sample */}
          <div className="cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-tech-mono uppercase tracking-wider text-[#e11d48]">
              <MessageSquare className="w-4 h-4" />
              <span>Contextual Triggers</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#cbd5e1]">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <p className="font-tech-mono text-[#f5c451] uppercase mb-1">Tab Return</p>
                <p>“{ORBIT_DIALOGUE.missedYou[0]}”</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <p className="font-tech-mono text-[#a855f7] uppercase mb-1">Typing Burst</p>
                <p>“{ORBIT_DIALOGUE.typing[0]}”</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <p className="font-tech-mono text-[#dde2ea] uppercase mb-1">Scroll Drift</p>
                <p>“{ORBIT_DIALOGUE.scroll[0]}”</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <p className="font-tech-mono text-[#fb7185] uppercase mb-1">Idle Boredom</p>
                <p>“{ORBIT_DIALOGUE.bored[0]}”</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
