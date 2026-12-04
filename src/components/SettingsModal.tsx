import React from 'react';
import { X, Volume2, EyeOff, Shield, Zap, RotateCcw } from 'lucide-react';
import { UserPreferences } from '../types';
import { soundEngine } from '../utils/sound';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  prefs: UserPreferences;
  onUpdatePrefs: (patch: Partial<UserPreferences>) => void;
  onEngageBouncer: () => void;
  onTriggerTakeover: () => void;
  onResetAll: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  prefs,
  onUpdatePrefs,
  onEngageBouncer,
  onTriggerTakeover,
  onResetAll,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="w-full max-w-lg liquid-chrome-panel cm-card rounded-2xl p-6 sm:p-8 border border-[#dde2ea]/25 space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="font-tech-mono text-[11px] uppercase tracking-[0.2em] text-[#d4af37]">
              System Controls
            </p>
            <h2 id="settings-title" className="font-display-serif text-2xl font-bold text-white">
              Preferences & Simulation Triggers
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label="Close settings"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 text-[#cbd5e1] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Sound FX Toggle */}
          <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center gap-3">
              <Volume2 className="w-4 h-4 text-[#f5c451]" />
              <div>
                <p className="text-sm font-medium text-white">Synthesized Sound FX</p>
                <p className="text-xs text-[#9ca3af]">Web Audio feedback for clicks, games, and alerts</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onUpdatePrefs({ soundEnabled: !prefs.soundEnabled })}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-tech-mono uppercase cursor-pointer border ${
                prefs.soundEnabled
                  ? 'bg-[#d4af37]/20 border-[#f5c451] text-[#fef3c7]'
                  : 'bg-white/5 border-white/15 text-[#9ca3af]'
              }`}
            >
              {prefs.soundEnabled ? 'Enabled' : 'Muted'}
            </button>
          </div>

          {/* Reduced Motion Toggle */}
          <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center gap-3">
              <EyeOff className="w-4 h-4 text-[#a855f7]" />
              <div>
                <p className="text-sm font-medium text-white">Reduced Motion</p>
                <p className="text-xs text-[#9ca3af]">Disables floating parallax and continuous shimmer</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onUpdatePrefs({ reducedMotion: !prefs.reducedMotion });
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-tech-mono uppercase cursor-pointer border ${
                prefs.reducedMotion
                  ? 'bg-[#8b5cf6]/25 border-[#a855f7] text-white'
                  : 'bg-white/5 border-white/15 text-[#9ca3af]'
              }`}
            >
              {prefs.reducedMotion ? 'On' : 'Off'}
            </button>
          </div>

          {/* Event Replays */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onClose();
                onEngageBouncer();
              }}
              className="p-3.5 rounded-xl border border-[#d4af37]/35 bg-[#d4af37]/10 hover:bg-[#d4af37]/20 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs font-tech-mono uppercase text-[#f5c451] mb-1">
                <Shield className="w-3.5 h-3.5" />
                <span>Drop 7/8</span>
              </div>
              <p className="text-sm font-semibold text-white">Test The Bouncer Gate</p>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playTakeoverAlarm();
                onClose();
                onTriggerTakeover();
              }}
              className="p-3.5 rounded-xl border border-[#e11d48]/40 bg-[#e11d48]/10 hover:bg-[#e11d48]/20 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs font-tech-mono uppercase text-[#fda4af] mb-1">
                <Zap className="w-3.5 h-3.5" />
                <span>Drop 6</span>
              </div>
              <p className="text-sm font-semibold text-white">Launch Hostile Takeover</p>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playError();
              onResetAll();
              onClose();
            }}
            className="w-full py-2.5 rounded-xl border border-white/15 text-xs font-tech-mono uppercase tracking-wider text-[#9ca3af] hover:text-[#fb7185] hover:border-[#e11d48]/50 inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Local Scores & Records</span>
          </button>
        </div>
      </div>
    </div>
  );
};
