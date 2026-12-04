import React, { useEffect, useState } from 'react';
import { Play, RotateCcw, Zap } from 'lucide-react';
import { Difficulty } from '../../types';
import { soundEngine } from '../../utils/sound';

interface SpeedGameProps {
  bestScore: number;
  onComplete: (points: number) => void;
}

const COLOR_PAIRS = [
  { name: 'CRIMSON', hex: '#e11d48' },
  { name: 'GOLD', hex: '#f5c451' },
  { name: 'VIOLET', hex: '#a855f7' },
  { name: 'SILVER', hex: '#e2e6ee' },
];

interface PromptCard {
  word: string;
  inkName: string;
  inkHex: string;
}

function generatePrompt(): PromptCard {
  const wordObj = COLOR_PAIRS[Math.floor(Math.random() * COLOR_PAIRS.length)];
  const inkObj = COLOR_PAIRS[Math.floor(Math.random() * COLOR_PAIRS.length)];
  return {
    word: wordObj.name,
    inkName: inkObj.name,
    inkHex: inkObj.hex,
  };
}

export const SpeedGame: React.FC<SpeedGameProps> = ({ bestScore, onComplete }) => {
  const [phase, setPhase] = useState<'menu' | 'playing' | 'result'>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [timeLeft, setTimeLeft] = useState(20);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [prompt, setPrompt] = useState<PromptCard>(() => generatePrompt());

  const roundSeconds = difficulty === 'easy' ? 28 : difficulty === 'normal' ? 22 : 16;

  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setPhase('result');
          soundEngine.playVictory();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'result') {
      onComplete(score);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const startGame = () => {
    soundEngine.playSelect();
    setScore(0);
    setStreak(0);
    setTimeLeft(roundSeconds);
    setPrompt(generatePrompt());
    setPhase('playing');
  };

  const handleSelectColor = (chosenName: string) => {
    if (phase !== 'playing') return;
    const isCorrect = chosenName === prompt.inkName;
    const mult = difficulty === 'hard' ? 1.5 : difficulty === 'normal' ? 1.2 : 1;

    if (isCorrect) {
      soundEngine.playSuccess();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setScore((s) => s + Math.round((25 + Math.min(nextStreak * 4, 24)) * mult));
    } else {
      soundEngine.playError();
      setStreak(0);
      setScore((s) => Math.max(0, s - 10));
    }
    setPrompt(generatePrompt());
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <span className="font-tech-mono text-xs uppercase tracking-[0.2em] text-[#e11d48]">
            Game 05 · Rapid Cognition
          </span>
          <h3 className="font-display-serif text-3xl font-bold text-white">Velocity Gate</h3>
        </div>
        <div className="font-tech-mono text-xs text-[#f5c451]">
          Best Score: {bestScore || '—'}
        </div>
      </div>

      {phase === 'menu' && (
        <div className="space-y-6 py-4">
          <p className="text-sm text-[#cbd5e1] leading-relaxed max-w-xl">
            Click the button matching the <strong className="text-[#f5c451]">INK COLOR</strong> of the displayed word—ignore what the word spells! Chain consecutive hits before the clock hits zero.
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
            <span>Start Velocity Clock</span>
          </button>
        </div>
      )}

      {phase === 'playing' && (
        <div className="space-y-6 py-2">
          <div className="flex items-center justify-between font-tech-mono text-xs">
            <span className="text-[#fb7185] flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              Time: {timeLeft}s
            </span>
            <span className="text-[#a855f7]">Streak: {streak}x</span>
            <span className="text-[#f5c451]">Score: {score}</span>
          </div>

          <div className="py-10 rounded-2xl bg-[#07070b] border border-white/15 text-center">
            <p className="font-tech-mono text-[11px] uppercase tracking-[0.2em] text-[#9ca3af] mb-3">
              Match the display ink color
            </p>
            <div
              className="font-display-serif text-5xl sm:text-6xl font-bold tracking-wider select-none"
              style={{ color: prompt.inkHex }}
            >
              {prompt.word}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {COLOR_PAIRS.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => handleSelectColor(c.name)}
                className="py-3.5 px-4 rounded-xl border border-white/20 bg-white/[0.04] hover:border-[#f5c451] text-xs font-tech-mono uppercase tracking-wider text-white flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform"
              >
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.hex }} />
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'result' && (
        <div className="space-y-6 py-4">
          <div className="p-5 rounded-xl bg-white/[0.04] border border-white/10 max-w-sm">
            <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Velocity Score</p>
            <p className="font-tech-mono text-4xl font-bold text-[#f5c451] mt-1">{score}</p>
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
