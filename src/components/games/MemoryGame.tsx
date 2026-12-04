import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Difficulty } from '../../types';
import { soundEngine } from '../../utils/sound';

interface MemoryGameProps {
  bestRound: number;
  onComplete: (points: number, roundReached: number) => void;
}

const PADS = [
  { id: 0, label: 'Crimson', color: '#e11d48', glow: 'rgba(225,29,72,0.85)' },
  { id: 1, label: 'Sovereign Gold', color: '#f5c451', glow: 'rgba(245,196,81,0.85)' },
  { id: 2, label: 'Royal Violet', color: '#8b5cf6', glow: 'rgba(139,92,246,0.85)' },
  { id: 3, label: 'Liquid Silver', color: '#e2e6ee', glow: 'rgba(226,230,238,0.85)' },
];

export const MemoryGame: React.FC<MemoryGameProps> = ({ bestRound, onComplete }) => {
  const [phase, setPhase] = useState<'menu' | 'showing' | 'input' | 'result'>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [sequence, setSequence] = useState<number[]>([]);
  const [userStep, setUserStep] = useState(0);
  const [litPad, setLitPad] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);

  const timersRef = useRef<number[]>([]);
  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const stepDuration = difficulty === 'easy' ? 620 : difficulty === 'normal' ? 460 : 310;

  const playSequence = (seq: number[]) => {
    clearTimers();
    setPhase('showing');
    setUserStep(0);
    seq.forEach((padId, index) => {
      const startAt = 400 + index * (stepDuration + 150);
      const t1 = window.setTimeout(() => {
        setLitPad(padId);
        soundEngine.playTick();
      }, startAt);
      const t2 = window.setTimeout(() => {
        setLitPad(null);
      }, startAt + stepDuration);
      timersRef.current.push(t1, t2);
    });
    const endAt = 400 + seq.length * (stepDuration + 150);
    const tEnd = window.setTimeout(() => {
      setPhase('input');
    }, endAt);
    timersRef.current.push(tEnd);
  };

  const startGame = () => {
    soundEngine.playSelect();
    const initialLen = difficulty === 'hard' ? 3 : 2;
    const firstSeq = Array.from({ length: initialLen }, () => Math.floor(Math.random() * 4));
    setSequence(firstSeq);
    setRound(1);
    setScore(0);
    playSequence(firstSeq);
  };

  const handlePadClick = (padId: number) => {
    if (phase !== 'input') return;
    setLitPad(padId);
    window.setTimeout(() => setLitPad(null), 180);

    if (sequence[userStep] === padId) {
      soundEngine.playClick();
      const nextStep = userStep + 1;
      if (nextStep === sequence.length) {
        const mult = difficulty === 'hard' ? 1.5 : difficulty === 'normal' ? 1.2 : 1;
        const roundPts = Math.round(sequence.length * 35 * mult);
        const nextScore = score + roundPts;
        setScore(nextScore);
        soundEngine.playSuccess();

        const nextRound = round + 1;
        setRound(nextRound);
        const nextSeq = [...sequence, Math.floor(Math.random() * 4)];
        setSequence(nextSeq);
        const tNext = window.setTimeout(() => playSequence(nextSeq), 600);
        timersRef.current.push(tNext);
      } else {
        setUserStep(nextStep);
      }
    } else {
      soundEngine.playError();
      setPhase('result');
      onComplete(score, round);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <span className="font-tech-mono text-xs uppercase tracking-[0.2em] text-[#f5c451]">
            Game 02 · Sequential Recall
          </span>
          <h3 className="font-display-serif text-3xl font-bold text-white">Chrome Echo</h3>
        </div>
        <div className="font-tech-mono text-xs text-[#f5c451]">
          Best Round: {bestRound || '—'}
        </div>
      </div>

      {phase === 'menu' && (
        <div className="space-y-6 py-4">
          <p className="text-sm text-[#cbd5e1] leading-relaxed max-w-xl">
            Watch the sequence of illuminated metallic nodes, then reproduce it from memory. Each cleared wave appends another node to the sequence.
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
            <span>Begin Sequence</span>
          </button>
        </div>
      )}

      {(phase === 'showing' || phase === 'input') && (
        <div className="space-y-5">
          <div className="flex items-center justify-between font-tech-mono text-xs">
            <span className="text-[#dde2ea]">
              Round {round} · Sequence Length: {sequence.length}
            </span>
            <span className={phase === 'showing' ? 'text-[#a855f7]' : 'text-[#f5c451]'}>
              {phase === 'showing' ? 'OBSERVE SEQUENCE' : `YOUR TURN (${userStep}/${sequence.length})`}
            </span>
            <span className="text-[#f5c451]">Score: {score}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto py-2">
            {PADS.map((pad) => {
              const isLit = litPad === pad.id;
              return (
                <button
                  key={pad.id}
                  type="button"
                  disabled={phase !== 'input'}
                  onClick={() => handlePadClick(pad.id)}
                  className="h-32 rounded-2xl border transition-all duration-150 flex flex-col items-center justify-center gap-2 cursor-pointer disabled:cursor-default"
                  style={{
                    backgroundColor: isLit ? pad.color : 'rgba(18, 18, 26, 0.9)',
                    borderColor: isLit ? '#ffffff' : `${pad.color}66`,
                    boxShadow: isLit ? `0 0 36px ${pad.glow}` : 'inset 0 1px 0 rgba(255,255,255,0.08)',
                    transform: isLit ? 'scale(1.03)' : 'scale(1)',
                  }}
                >
                  <span
                    className="w-5 h-5 rounded-full border border-white/40"
                    style={{ backgroundColor: pad.color }}
                  />
                  <span
                    className={`font-tech-mono text-xs uppercase tracking-wider ${
                      isLit ? 'text-black font-bold' : 'text-[#dde2ea]'
                    }`}
                  >
                    {pad.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {phase === 'result' && (
        <div className="space-y-6 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
              <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Points Earned</p>
              <p className="font-tech-mono text-3xl font-bold text-[#f5c451] mt-1">{score}</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
              <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Round Reached</p>
              <p className="font-tech-mono text-3xl font-bold text-white mt-1">{round}</p>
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
