import React from 'react';
import { Award, Shield, Zap, RotateCcw, Volume2, EyeOff } from 'lucide-react';
import { PlayerStats, UserPreferences } from '../types';
import { soundEngine } from '../utils/sound';

interface ProfileSectionProps {
  stats: PlayerStats;
  prefs: UserPreferences;
  onUpdatePrefs: (patch: Partial<UserPreferences>) => void;
  onEngageBouncer: () => void;
  onTriggerTakeover: () => void;
  onResetAll: () => void;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  stats,
  prefs,
  onUpdatePrefs,
  onEngageBouncer,
  onTriggerTakeover,
  onResetAll,
}) => {
  const achievements = [
    {
      id: 'gatekeeper',
      title: 'Gatekeeper Cleared',
      desc: 'Solved Officer ORBIT’s velvet-rope security riddle.',
      unlocked: stats.bouncerClears > 0,
    },
    {
      id: 'arcade',
      title: 'Arcade Virtuoso',
      desc: 'Completed at least 3 skill-based arcade rounds.',
      unlocked: stats.gamesPlayed >= 3,
    },
    {
      id: 'interview',
      title: 'Boardroom Conqueror',
      desc: 'Defeated Director VEX-9 in the Hire or Fire Showdown.',
      unlocked: stats.interviewWins > 0,
    },
    {
      id: 'timetraveler',
      title: 'Chrono Explorer',
      desc: 'Visited at least 3 distinct eras in The Time Machine.',
      unlocked: stats.erasVisited.length >= 3,
    },
    {
      id: 'liberator',
      title: 'Mirage Liberator',
      desc: 'Rescued ORBIT from Nebula Corp’s Hostile Takeover.',
      unlocked: stats.takeoversSurvived > 0,
    },
    {
      id: 'reflex',
      title: 'Sub-400ms Precision',
      desc: 'Achieved an average Reflex Pulse reaction under 400 ms.',
      unlocked: stats.bestReflexMs !== null && stats.bestReflexMs < 400,
    },
    {
      id: 'roast-survivor',
      title: 'Roast Survivor',
      desc: 'Passed ORBIT’s VIP Lounge form inspection without a single error.',
      unlocked: stats.roastFormClears > 0,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-tech-mono text-xs uppercase tracking-[0.22em] text-[#d4af37]">
            Local Player Dossier
          </p>
          <h1 className="font-display-serif text-4xl sm:text-5xl font-bold text-white mt-1">
            Profile & Achievements
          </h1>
        </div>
        <p className="text-xs font-tech-mono text-[#9ca3af]">
          All scores are non-monetary fictional skill points stored in localStorage.
        </p>
      </div>

      {/* Stat Telemetry Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="cm-card liquid-chrome-panel rounded-2xl p-5">
          <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Total Skill Score</p>
          <p className="font-tech-mono text-3xl font-bold text-[#f5c451] mt-1">
            {stats.totalScore.toLocaleString()}
          </p>
        </div>
        <div className="cm-card liquid-chrome-panel rounded-2xl p-5">
          <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Arcade Runs</p>
          <p className="font-tech-mono text-3xl font-bold text-white mt-1">{stats.gamesPlayed}</p>
        </div>
        <div className="cm-card liquid-chrome-panel rounded-2xl p-5">
          <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Interview Record</p>
          <p className="font-tech-mono text-3xl font-bold text-[#a855f7] mt-1">
            {stats.interviewWins}W / {stats.interviewLosses}L
          </p>
        </div>
        <div className="cm-card liquid-chrome-panel rounded-2xl p-5">
          <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Takeovers Thwarted</p>
          <p className="font-tech-mono text-3xl font-bold text-[#fb7185] mt-1">
            {stats.takeoversSurvived}
          </p>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 font-tech-mono text-xs uppercase tracking-[0.2em] text-[#e11d48]">
          <Award className="w-4 h-4" />
          <span>Skill Badges</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`cm-card liquid-chrome-panel rounded-2xl p-5 border transition-colors ${
                ach.unlocked
                  ? 'border-[#f5c451]/60 bg-gradient-to-br from-[#d4af37]/10 to-transparent'
                  : 'opacity-55 border-white/10'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-base font-semibold text-white">{ach.title}</h2>
                <span
                  className={`font-tech-mono text-[10px] uppercase ${
                    ach.unlocked ? 'text-[#f5c451]' : 'text-[#6b7280]'
                  }`}
                >
                  {ach.unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>
              <p className="text-xs text-[#cbd5e1] leading-relaxed">{ach.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Preferences & Simulation Controls */}
      <div className="cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-8 space-y-5">
        <h2 className="font-display-serif text-2xl font-bold text-white">
          Preferences & Event Replay
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => onUpdatePrefs({ soundEnabled: !prefs.soundEnabled })}
            className="p-4 rounded-xl border border-white/15 bg-white/[0.03] hover:border-[#f5c451] text-left cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-[#f5c451] mb-2" />
            <p className="text-sm font-semibold text-white">
              Sound: {prefs.soundEnabled ? 'On' : 'Muted'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onUpdatePrefs({ reducedMotion: !prefs.reducedMotion });
            }}
            className="p-4 rounded-xl border border-white/15 bg-white/[0.03] hover:border-[#a855f7] text-left cursor-pointer"
          >
            <EyeOff className="w-4 h-4 text-[#a855f7] mb-2" />
            <p className="text-sm font-semibold text-white">
              Motion: {prefs.reducedMotion ? 'Reduced' : 'Full'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onEngageBouncer();
            }}
            className="p-4 rounded-xl border border-[#d4af37]/40 bg-[#d4af37]/10 hover:bg-[#d4af37]/20 text-left cursor-pointer"
          >
            <Shield className="w-4 h-4 text-[#f5c451] mb-2" />
            <p className="text-sm font-semibold text-white">Re-Test Bouncer</p>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTakeoverAlarm();
              onTriggerTakeover();
            }}
            className="p-4 rounded-xl border border-[#e11d48]/40 bg-[#e11d48]/10 hover:bg-[#e11d48]/20 text-left cursor-pointer"
          >
            <Zap className="w-4 h-4 text-[#fb7185] mb-2" />
            <p className="text-sm font-semibold text-white">Replay Takeover</p>
          </button>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playError();
              onResetAll();
            }}
            className="px-4 py-2 rounded-xl border border-white/15 text-xs font-tech-mono uppercase text-[#9ca3af] hover:text-[#fb7185] hover:border-[#e11d48]/50 inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Local Records</span>
          </button>
        </div>
      </div>
    </section>
  );
};
