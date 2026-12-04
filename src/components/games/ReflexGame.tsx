import React, { useEffect, useRef, useState } from 'react';
import { Crosshair, Play, RotateCcw } from 'lucide-react';
import { Difficulty } from '../../types';
import { soundEngine } from '../../utils/sound';

interface ReflexGameProps {
  bestMs: number | null;
  onComplete: (points: number, avgMs: number) => void;
}

const TOTAL_TARGETS = 8;

export const ReflexGame: React.FC<ReflexGameProps> = ({ bestMs, onComplete }) => {
  const [phase, setPhase] = useState<'menu' | 'playing' | 'result'>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [times, setTimes] = useState<number[]>([]);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [targetVisible, setTargetVisible] = useState(false);

  const appearedAtRef = useRef<number>(0);
  const spawnTimerRef = useRef<number | null>(null);
  const decayTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (spawnTimerRef.current) window.clearTimeout(spawnTimerRef.current);
    if (decayTimerRef.current) window.clearTimeout(decayTimerRef.current);
  };

  useEffect(() => () => clearTimers(), []);

  const targetSize = difficulty === 'easy' ? 68 : difficulty === 'normal' ? 54 : 42;
  const maxWindowMs = difficulty === 'easy' ? 2200 : difficulty === 'normal' ? 1550 : 1050;

  const scheduleNextTarget = (nextRound: number, currentScore: number, currentTimes: number[]) => {
    clearTimers();
    if (nextRound >= TOTAL_TARGETS) {
      setPhase('result');
      setTargetVisible(false);
      const valid = currentTimes.length > 0 ? currentTimes : [maxWindowMs];
      const avg = Math.round(valid.reduce((a, b) => a + b, 0) / valid.length);
      soundEngine.playVictory();
      onComplete(currentScore, avg);
      return;
    }

    const delay = 350 + Math.random() * 650;
    spawnTimerRef.current = window.setTimeout(() => {
      setPos({
        x: 12 + Math.random() * 76,
        y: 16 + Math.random() * 68,
      });
      setTargetVisible(true);
      appearedAtRef.current = performance.now();

      decayTimerRef.current = window.setTimeout(() => {
        soundEngine.playError();
        setTargetVisible(false);
        const updatedTimes = [...currentTimes, maxWindowMs];
        setTimes(updatedTimes);
        setRound(nextRound + 1);
        scheduleNextTarget(nextRound + 1, currentScore, updatedTimes);
      }, maxWindowMs);
    }, delay);
  };

  const startGame = () => {
    soundEngine.playSelect();
    setPhase('playing');
    setRound(0);
    setScore(0);
    setTimes([]);
    setTargetVisible(false);
    scheduleNextTarget(0, 0, []);
  };

  const handleHit = () => {
    if (!targetVisible || phase !== 'playing') return;
    clearTimers();
    const reaction = Math.max(80, Math.round(performance.now() - appearedAtRef.current));
    const speedBonus = Math.max(20, Math.round((maxWindowMs - reaction) / 8));
    const mult = difficulty === 'hard' ? 1.5 : difficulty === 'normal' ? 1.2 : 1;
    const pts = Math.round((50 + speedBonus) * mult);

    soundEngine.playSuccess();
    setTargetVisible(false);
    const nextScore = score + pts;
    const nextTimes = [...times, reaction];
    setScore(nextScore);
    setTimes(nextTimes);
    const nextRound = round + 1;
    setRound(nextRound);
    scheduleNextTarget(nextRound, nextScore, nextTimes);
  };

  const avgMs =
    times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <span className="font-tech-mono text-xs uppercase tracking-[0.2em] text-[#e11d48]">
            Game 01 · Reaction Calibration
          </span>
          <h3 className="font-display-serif text-3xl font-bold text-white">Reflex Pulse</h3>
        </div>
        {bestMs !== null && (
          <div className="font-tech-mono text-xs text-[#f5c451]">
            Personal Best: {bestMs} ms
          </div>
        )}
      </div>

      {phase === 'menu' && (
        <div className="space-y-6 py-4">
          <p className="text-sm text-[#cbd5e1] leading-relaxed max-w-xl">
            Crimson-gold chrome pulses appear across the arena. Strike each node before it decays. Faster clicks yield higher skill multipliers across {TOTAL_TARGETS} targets.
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
            <span>Start Reflex Test</span>
          </button>
        </div>
      )}

      {phase === 'playing' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between font-tech-mono text-xs text-[#dde2ea]">
            <span>
              Target {Math.min(round + 1, TOTAL_TARGETS)} / {TOTAL_TARGETS}
            </span>
            <span className="text-[#f5c451]">Score: {score}</span>
          </div>

          <div className="relative w-full h-80 sm:h-96 rounded-2xl bg-[#07070b] border border-[#dde2ea]/20 overflow-hidden select-none">
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.28), transparent 70%)',
              }}
            />
            {!targetVisible && (
              <div className="absolute inset-0 flex items-center justify-center font-tech-mono text-xs uppercase tracking-widest text-[#9ca3af]">
                Wait for pulse...
              </div>
            )}
            {targetVisible && (
              <button
                type="button"
                onClick={handleHit}
                aria-label="Strike reflex target"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  width: targetSize,
                  height: targetSize,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute rounded-full flex items-center justify-center cursor-crosshair bg-gradient-to-br from-[#f5c451] via-[#e11d48] to-[#7c3aed] border-2 border-white shadow-[0_0_28px_rgba(225,29,72,0.75)] hover:scale-105 active:scale-95 transition-transform"
              >
                <Crosshair className="w-5 h-5 text-white" />
              </button>
            )}
          </div>
        </div>
      )}

      {phase === 'result' && (
        <div className="space-y-6 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
              <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Points Earned</p>
              <p className="font-tech-mono text-3xl font-bold text-[#f5c451] mt-1">{score}</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
              <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Avg Reaction</p>
              <p className="font-tech-mono text-3xl font-bold text-white mt-1">{avgMs} ms</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
              <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Fastest Hit</p>
              <p className="font-tech-mono text-3xl font-bold text-[#a855f7] mt-1">
                {times.length > 0 ? `${Math.min(...times)} ms` : '—'}
              </p>
            </div>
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
