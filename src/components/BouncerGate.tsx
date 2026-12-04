import React, { useEffect, useMemo, useState } from 'react';
import { Lock, ShieldAlert, ShieldCheck, HelpCircle, ArrowRight } from 'lucide-react';
import {
  BOUNCER_REJECTION_LINES,
  BOUNCER_RIDDLES,
  BOUNCER_WELCOME_LINES,
} from '../data/bouncerData';
import { OrbitMascot } from './OrbitMascot';
import { soundEngine } from '../utils/sound';
import { EraId } from '../types';

interface BouncerGateProps {
  era: EraId;
  onUnlock: (bonusPoints: number) => void;
}

const LOCKOUT_SECONDS = 15;
const MAX_ATTEMPTS = 3;

export const BouncerGate: React.FC<BouncerGateProps> = ({ era, onUnlock }) => {
  const [riddleIndex, setRiddleIndex] = useState(() =>
    Math.floor(Math.random() * BOUNCER_RIDDLES.length)
  );
  const [inputValue, setInputValue] = useState('');
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [lockoutRemaining, setLockoutRemaining] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string>(
    'Halt! Security detail since the Nebula Corp incident. Solve my platform riddle to pass the velvet rope.'
  );
  const [statusKind, setStatusKind] = useState<'neutral' | 'error' | 'locked' | 'success'>('neutral');
  const [showHint, setShowHint] = useState(false);
  const [unlocking, setUnlocking] = useState(false);

  const activeRiddle = useMemo(() => BOUNCER_RIDDLES[riddleIndex], [riddleIndex]);

  // Countdown interval when locked out for 15 seconds after 3 wrong attempts
  useEffect(() => {
    if (lockoutRemaining <= 0) return;

    const timer = window.setInterval(() => {
      setLockoutRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setWrongAttempts(0);
          setStatusKind('neutral');
          setStatusMessage(
            'Timeout expired. Do not waste my polished chrome optics again—answer carefully.'
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [lockoutRemaining]);

  const handleSubmit = (submittedRaw?: string) => {
    if (lockoutRemaining > 0 || unlocking) return;
    const candidate = (submittedRaw ?? inputValue).trim().toLowerCase();
    if (!candidate) return;

    const isCorrect = activeRiddle.acceptedAnswers.some(
      (ans) => candidate === ans || candidate.includes(ans)
    );

    if (isCorrect) {
      soundEngine.playUnlock();
      setUnlocking(true);
      setStatusKind('success');
      const welcome =
        BOUNCER_WELCOME_LINES[Math.floor(Math.random() * BOUNCER_WELCOME_LINES.length)];
      setStatusMessage(welcome);
      window.setTimeout(() => {
        onUnlock(10);
      }, 1150);
      return;
    }

    const nextAttempts = wrongAttempts + 1;
    setWrongAttempts(nextAttempts);
    setInputValue('');

    if (nextAttempts >= MAX_ATTEMPTS) {
      soundEngine.playBouncerLock();
      setStatusKind('locked');
      setLockoutRemaining(LOCKOUT_SECONDS);
      setStatusMessage(
        `Three wrong answers! Velvet rope sealed for ${LOCKOUT_SECONDS} seconds. Cool off outside the portal.`
      );
    } else {
      soundEngine.playError();
      setStatusKind('error');
      const line =
        BOUNCER_REJECTION_LINES[(nextAttempts - 1 + riddleIndex) % BOUNCER_REJECTION_LINES.length];
      setStatusMessage(`${line} (${MAX_ATTEMPTS - nextAttempts} attempts left)`);
    }
  };

  const rotateRiddle = () => {
    if (lockoutRemaining > 0 || unlocking) return;
    soundEngine.playClick();
    setRiddleIndex((prev) => (prev + 1) % BOUNCER_RIDDLES.length);
    setShowHint(false);
    setInputValue('');
  };

  const isLocked = lockoutRemaining > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#050508]/95 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bouncer-title"
    >
      {/* Ambient red/gold/purple rim backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(220,38,38,0.28), transparent 48%), radial-gradient(circle at 80% 25%, rgba(139,92,246,0.28), transparent 48%), radial-gradient(circle at 50% 85%, rgba(212,175,55,0.18), transparent 50%)',
        }}
      />

      <div className="relative z-10 w-full max-w-3xl liquid-chrome-panel cm-card rounded-2xl p-6 sm:p-10 border border-[#dde2ea]/20">
        {/* Top Velvet Rope Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#dc2626]/20 border border-[#dc2626]/50 text-[#f5c451]">
              {unlocking ? (
                <ShieldCheck className="w-4 h-4" />
              ) : isLocked ? (
                <Lock className="w-4 h-4 text-[#fb7185]" />
              ) : (
                <ShieldAlert className="w-4 h-4" />
              )}
            </span>
            <div>
              <p className="font-tech-mono text-xs uppercase tracking-[0.2em] text-[#d4af37]">
                Security Checkpoint · Up to 10 Points
              </p>
              <h1 id="bouncer-title" className="font-display-serif text-2xl sm:text-3xl font-semibold text-white">
                The Bouncer — Door Clearance
              </h1>
            </div>
          </div>

          <div className="font-tech-mono text-xs text-[#9ca3af] flex items-center gap-3">
            <span>Strikes: {wrongAttempts} / {MAX_ATTEMPTS}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={rotateRiddle}
              disabled={isLocked || unlocking}
              className="text-[#f5c451] hover:text-white underline underline-offset-4 disabled:opacity-40 cursor-pointer"
            >
              Switch Riddle
            </button>
          </div>
        </div>

        {/* Main Split Body */}
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8 items-center pt-7">
          {/* Mascot Side */}
          <div className="flex flex-col items-center text-center">
            <OrbitMascot
              mood={unlocking ? 'HAPPY' : isLocked ? 'ANNOYED' : 'SECURITY'}
              era={era}
              size="lg"
              interactive={false}
            />
            <div className="mt-2 font-tech-mono text-xs uppercase tracking-widest text-[#dde2ea]">
              Officer ORBIT
            </div>
            <p className="text-xs text-[#9ca3af] mt-1">
              Second job since the Nebula Takeover
            </p>
          </div>

          {/* Riddle & Interaction Side */}
          <div className="space-y-5">
            {/* Speech Response */}
            <div
              className={`rounded-xl p-4 border text-sm leading-relaxed transition-colors ${
                statusKind === 'success'
                  ? 'bg-[#d4af37]/15 border-[#f5c451]/60 text-[#fef3c7]'
                  : statusKind === 'locked' || statusKind === 'error'
                    ? 'bg-[#dc2626]/15 border-[#e11d48]/55 text-[#fecdd3]'
                    : 'bg-white/[0.04] border-white/15 text-[#e5e7eb]'
              }`}
              aria-live="polite"
            >
              <p className="font-medium">{statusMessage}</p>
            </div>

            {/* Lockout 15-Second Countdown Banner */}
            {isLocked && (
              <div className="rounded-xl p-4 bg-[#1a0b12] border border-[#e11d48]/60 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-tech-mono uppercase tracking-wider text-[#fda4af]">
                  <span>Door Locked — Security Timeout</span>
                  <span className="text-base font-bold text-[#f5c451]">
                    {lockoutRemaining}s
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-black/70 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#dc2626] via-[#a855f7] to-[#f5c451] transition-all duration-700"
                    style={{ width: `${(lockoutRemaining / LOCKOUT_SECONDS) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Riddle Prompt */}
            <div className="space-y-2">
              <p className="text-xs font-tech-mono uppercase tracking-[0.18em] text-[#a855f7]">
                Platform Verification Riddle
              </p>
              <p className="text-base sm:text-lg text-white font-medium leading-relaxed">
                “{activeRiddle.question}”
              </p>
            </div>

            {/* Quick Choice Answers + Manual Input */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {activeRiddle.quickChoices.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    disabled={isLocked || unlocking}
                    onClick={() => handleSubmit(choice)}
                    className="px-3.5 py-2 rounded-lg text-xs font-tech-mono tracking-wide border border-[#dde2ea]/25 bg-white/[0.04] text-[#f5f5fa] hover:border-[#f5c451] hover:bg-[#d4af37]/15 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {choice}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmit();
                }}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLocked || unlocking}
                  placeholder="Or type your answer..."
                  aria-label="Type your riddle answer"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-black/60 border border-white/20 text-sm text-white placeholder:text-[#6b7280] focus:outline-none focus:border-[#f5c451] disabled:opacity-40"
                />
                <button
                  type="submit"
                  disabled={isLocked || unlocking || !inputValue.trim()}
                  className="chrome-cta-btn px-6 py-2.5 rounded-xl text-sm font-semibold text-white inline-flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer whitespace-nowrap"
                >
                  <span>{unlocking ? 'Opening Portal' : 'Verify Pass'}</span>
                  <ArrowRight className="w-4 h-4 text-[#f5c451]" />
                </button>
              </form>
            </div>

            {/* Optional Hint Toggle */}
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowHint((h) => !h);
                }}
                className="inline-flex items-center gap-1.5 text-xs text-[#9ca3af] hover:text-[#f5c451] cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showHint ? 'Hide Clue' : 'Need a Clue?'}</span>
              </button>
              {showHint && (
                <span className="text-xs text-[#f5c451] font-medium">
                  Clue: {activeRiddle.hint}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
