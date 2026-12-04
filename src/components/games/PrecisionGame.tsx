import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Lock } from 'lucide-react';
import { Difficulty } from '../../types';
import { soundEngine } from '../../utils/sound';

interface PrecisionGameProps {
  bestScore: number;
  onComplete: (points: number) => void;
}

const ROUNDS = 5;

export const PrecisionGame: React.FC<PrecisionGameProps> = ({ bestScore, onComplete }) => {
  const [phase, setPhase] = useState<'menu' | 'playing' | 'result'>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [round, setRound] = useState(1);
  const [cursorPos, setCursorPos] = useState(0);
  const [targetCenter, setTargetCenter] = useState(50);
  const [totalScore, setTotalScore] = useState(0);
  const [lastFeedback, setLastFeedback] = useState<string>('Press LOCK when the beam aligns with gold.');
  const [roundStopped, setRoundStopped] = useState(false);

  const rafRef = useRef<number | null>(null);
  const posRef = useRef(0);
  const dirRef = useRef(1);
  const lastTimeRef = useRef<number>(0);

  const zoneWidth = difficulty === 'easy' ? 18 : difficulty === 'normal' ? 12 : 7;
  const speed = difficulty === 'easy' ? 75 : difficulty === 'normal' ? 115 : 165;

  useEffect(() => {
    if (phase !== 'playing' || roundStopped) return;

    lastTimeRef.current = performance.now();
    const tick = (now: number) => {
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      let next = posRef.current + dirRef.current * speed * dt;
      if (next >= 100) {
        next = 100;
        dirRef.current = -1;
      } else if (next <= 0) {
        next = 0;
        dirRef.current = 1;
      }
      posRef.current = next;
      setCursorPos(next);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [phase, roundStopped, speed]);

  const startGame = () => {
    soundEngine.playSelect();
    posRef.current = 10;
    dirRef.current = 1;
    setCursorPos(10);
    setTargetCenter(30 + Math.random() * 40);
    setRound(1);
    setTotalScore(0);
    setRoundStopped(false);
    setLastFeedback('Press LOCK when the silver needle crosses the gold target.');
    setPhase('playing');
  };

  const handleLock = () => {
    if (phase !== 'playing' || roundStopped) return;
    setRoundStopped(true);

    const distance = Math.abs(posRef.current - targetCenter);
    const halfZone = zoneWidth / 2;
    let earned = 0;

    if (distance <= 1.8) {
      earned = 120;
      setLastFeedback('Dead-center apex lock! +120 pts');
      soundEngine.playVictory();
    } else if (distance <= halfZone) {
      earned = 80;
      setLastFeedback('Inside golden tolerance! +80 pts');
      soundEngine.playSuccess();
    } else if (distance <= halfZone * 2.2) {
      earned = 35;
      setLastFeedback('Grazed outer rim. +35 pts');
      soundEngine.playClick();
    } else {
      earned = 0;
      setLastFeedback('Missed target zone! +0 pts');
      soundEngine.playError();
    }

    const mult = difficulty === 'hard' ? 1.5 : difficulty === 'normal' ? 1.2 : 1;
    const adjusted = Math.round(earned * mult);
    const nextTotal = totalScore + adjusted;
    setTotalScore(nextTotal);

    window.setTimeout(() => {
      if (round >= ROUNDS) {
        setPhase('result');
        onComplete(nextTotal);
      } else {
        setRound((r) => r + 1);
        setTargetCenter(22 + Math.random() * 56);
        setRoundStopped(false);
      }
    }, 850);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <span className="font-tech-mono text-xs uppercase tracking-[0.2em] text-[#a855f7]">
            Game 03 · Kinetic Timing
          </span>
          <h3 className="font-display-serif text-3xl font-bold text-white">Apex Lock</h3>
        </div>
        <div className="font-tech-mono text-xs text-[#f5c451]">
          Best Score: {bestScore || '—'}
        </div>
      </div>

      {phase === 'menu' && (
        <div className="space-y-6 py-4">
          <p className="text-sm text-[#cbd5e1] leading-relaxed max-w-xl">
            Stop the oscillating chrome indicator inside the sovereign gold zone across {ROUNDS} rounds. Higher difficulties narrow the sweet spot and accelerate the sweep.
          </p>

          <div className="space-y-2">
            <p className="font-tech-mono text-xs uppercase tracking-wider text-[#9ca3af]">
              Select Difficulty
            </p>
            <div className="inline-flex p-1 rounded-xl bg-black/50 border border-white/15 gap-1">
              {(['easy', 'normal', 'hard'] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setDifficulty(d);
                  }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-tech-mono uppercase cursor-pointer transition-colors ${
                    difficulty === d
                      ? 'bg-gradient-to-r from-[#dc2626]/40 to-[#8b5cf6]/40 text-white border border-[#f5c451]/60'
                      : 'text-[#9ca3af] hover:text-white'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={startGame}
            className="chrome-cta-btn px-7 py-3 rounded-xl text-xs font-semibold uppercase tracking-[0.16em] text-white inline-flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 text-[#f5c451]" />
            <span>Engage Rail</span>
          </button>
        </div>
      )}

      {phase === 'playing' && (
        <div className="space-y-6 py-4">
          <div className="flex items-center justify-between font-tech-mono text-xs">
            <span className="text-[#dde2ea]">
              Attempt {round} / {ROUNDS}
            </span>
            <span className="text-[#f5c451]">Score: {totalScore}</span>
          </div>

          {/* Precision Track */}
          <div className="relative h-16 rounded-2xl bg-[#07070b] border border-[#dde2ea]/25 overflow-hidden px-2 flex items-center">
            {/* Target Gold Zone */}
            <div
              className="absolute top-2 bottom-2 rounded-lg bg-gradient-to-r from-[#d4af37]/30 via-[#f5c451]/55 to-[#d4af37]/30 border border-[#f5c451]"
              style={{
                left: `${targetCenter - zoneWidth / 2}%`,
                width: `${zoneWidth}%`,
              }}
            />
            {/* Exact Center Hairline */}
            <div
              className="absolute top-1 bottom-1 w-0.5 bg-white"
              style={{ left: `${targetCenter}%` }}
            />

            {/* Moving Silver Indicator */}
            <div
              className="absolute top-1 bottom-1 w-2.5 -ml-1.25 rounded-full bg-gradient-to-b from-white via-[#e11d48] to-[#8b5cf6] shadow-[0_0_20px_rgba(245,196,81,0.9)]"
              style={{ left: `${cursorPos}%` }}
            />
          </div>

          <p className="text-center text-sm text-[#dde2ea] font-medium" aria-live="polite">
            {lastFeedback}
          </p>

          <div className="flex justify-center">
            <button
              type="button"
              disabled={roundStopped}
              onClick={handleLock}
              className="chrome-cta-btn px-10 py-3.5 rounded-full text-sm font-bold uppercase tracking-[0.18em] text-white inline-flex items-center gap-2.5 cursor-pointer disabled:opacity-50"
            >
              <Lock className="w-4 h-4 text-[#f5c451]" />
              <span>Lock Needle</span>
            </button>
          </div>
        </div>
      )}

      {phase === 'result' && (
        <div className="space-y-6 py-4">
          <div className="p-5 rounded-xl bg-white/[0.04] border border-white/10 max-w-sm">
            <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Total Precision Score</p>
            <p className="font-tech-mono text-4xl font-bold text-[#f5c451] mt-1">{totalScore}</p>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="chrome-cta-btn px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-[0.16em] text-white inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#f5c451]" />
            <span>Play Again</span>
          </button>
        </div>
      )}
    </div>
  );
};
