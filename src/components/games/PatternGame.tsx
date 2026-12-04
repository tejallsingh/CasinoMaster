import React, { useMemo, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Difficulty } from '../../types';
import { soundEngine } from '../../utils/sound';

interface PatternGameProps {
  bestScore: number;
  onComplete: (points: number) => void;
}

interface PatternPuzzle {
  sequence: { shape: 'diamond' | 'circle' | 'hex' | 'star'; color: string; count: number }[];
  answer: { shape: 'diamond' | 'circle' | 'hex' | 'star'; color: string; count: number };
  options: { shape: 'diamond' | 'circle' | 'hex' | 'star'; color: string; count: number }[];
  ruleHint: string;
}

const COLORS = ['#e11d48', '#f5c451', '#8b5cf6', '#dde2ea'];
const SHAPES: ('diamond' | 'circle' | 'hex' | 'star')[] = ['diamond', 'circle', 'hex', 'star'];

function buildPuzzles(difficulty: Difficulty): PatternPuzzle[] {
  const count = 5;
  const list: PatternPuzzle[] = [];

  for (let i = 0; i < count; i++) {
    const startShape = i % 4;
    const startColor = (i + 1) % 4;
    const stepColor = difficulty === 'easy' ? 0 : 1;
    const stepCount = difficulty === 'hard' ? 1 : 0;

    const seq = [0, 1, 2, 3].map((idx) => ({
      shape: SHAPES[(startShape + idx) % 4],
      color: COLORS[(startColor + idx * stepColor) % 4],
      count: 1 + ((idx * stepCount) % 3),
    }));

    const answer = {
      shape: SHAPES[(startShape + 4) % 4],
      color: COLORS[(startColor + 4 * stepColor) % 4],
      count: 1 + ((4 * stepCount) % 3),
    };

    const distractors = [
      {
        shape: SHAPES[(startShape + 5) % 4],
        color: answer.color,
        count: answer.count,
      },
      {
        shape: answer.shape,
        color: COLORS[(startColor + 2) % 4],
        count: answer.count,
      },
      {
        shape: SHAPES[(startShape + 6) % 4],
        color: COLORS[(startColor + 3) % 4],
        count: difficulty === 'hard' ? ((answer.count % 3) + 1) : answer.count,
      },
    ];

    const options = [answer, ...distractors].sort(() => Math.random() - 0.5);

    list.push({
      sequence: seq,
      answer,
      options,
      ruleHint:
        difficulty === 'easy'
          ? 'Track the rotating shape order'
          : difficulty === 'normal'
            ? 'Track both shape rotation and color cycle'
            : 'Track shape, color shift, and inner pips',
    });
  }
  return list;
}

const GlyphPreview: React.FC<{ shape: 'diamond' | 'circle' | 'hex' | 'star'; color: string; count: number }> = ({
  shape,
  color,
  count,
}) => (
  <div className="flex flex-col items-center gap-1.5">
    <svg viewBox="0 0 48 48" className="w-10 h-10">
      {shape === 'diamond' && (
        <polygon points="24,4 44,24 24,44 4,24" fill="none" stroke={color} strokeWidth="3" />
      )}
      {shape === 'circle' && (
        <circle cx="24" cy="24" r="18" fill="none" stroke={color} strokeWidth="3" />
      )}
      {shape === 'hex' && (
        <polygon points="24,4 41,14 41,34 24,44 7,34 7,14" fill="none" stroke={color} strokeWidth="3" />
      )}
      {shape === 'star' && (
        <polygon
          points="24,4 28,18 44,24 28,30 24,44 20,30 4,24 20,18"
          fill="none"
          stroke={color}
          strokeWidth="2.8"
        />
      )}
    </svg>
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, idx) => (
        <span key={idx} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
      ))}
    </div>
  </div>
);

export const PatternGame: React.FC<PatternGameProps> = ({ bestScore, onComplete }) => {
  const [phase, setPhase] = useState<'menu' | 'playing' | 'result'>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [puzzles, setPuzzles] = useState<PatternPuzzle[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const startGame = () => {
    soundEngine.playSelect();
    setPuzzles(buildPuzzles(difficulty));
    setIndex(0);
    setScore(0);
    setCorrectCount(0);
    setPhase('playing');
  };

  const currentPuzzle = useMemo(() => puzzles[index], [puzzles, index]);

  const handleChoose = (opt: PatternPuzzle['answer']) => {
    if (!currentPuzzle) return;
    const isRight =
      opt.shape === currentPuzzle.answer.shape &&
      opt.color === currentPuzzle.answer.color &&
      opt.count === currentPuzzle.answer.count;

    const mult = difficulty === 'hard' ? 1.5 : difficulty === 'normal' ? 1.2 : 1;
    const nextScore = isRight ? score + Math.round(70 * mult) : score;
    const nextCorrect = isRight ? correctCount + 1 : correctCount;

    if (isRight) {
      soundEngine.playSuccess();
    } else {
      soundEngine.playError();
    }

    setScore(nextScore);
    setCorrectCount(nextCorrect);

    if (index + 1 >= puzzles.length) {
      soundEngine.playVictory();
      setPhase('result');
      onComplete(nextScore);
    } else {
      setIndex((i) => i + 1);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <span className="font-tech-mono text-xs uppercase tracking-[0.2em] text-[#dde2ea]">
            Game 04 · Visual Deduction
          </span>
          <h3 className="font-display-serif text-3xl font-bold text-white">Mirage Matrix</h3>
        </div>
        <div className="font-tech-mono text-xs text-[#f5c451]">
          Best Score: {bestScore || '—'}
        </div>
      </div>

      {phase === 'menu' && (
        <div className="space-y-6 py-4">
          <p className="text-sm text-[#cbd5e1] leading-relaxed max-w-xl">
            Decode the progression of geometric chrome forms, spectral colors, and pip counts to select the exact missing fifth glyph.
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
            <span>Analyze Matrix</span>
          </button>
        </div>
      )}

      {phase === 'playing' && currentPuzzle && (
        <div className="space-y-6 py-2">
          <div className="flex items-center justify-between font-tech-mono text-xs">
            <span className="text-[#dde2ea]">
              Matrix {index + 1} / {puzzles.length}
            </span>
            <span className="text-[#a855f7]">{currentPuzzle.ruleHint}</span>
            <span className="text-[#f5c451]">Score: {score}</span>
          </div>

          {/* Sequence Row */}
          <div className="grid grid-cols-5 gap-2 sm:gap-3 p-4 rounded-2xl bg-[#07070b] border border-white/15 items-center">
            {currentPuzzle.sequence.map((item, idx) => (
              <div
                key={idx}
                className="py-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center"
              >
                <GlyphPreview shape={item.shape} color={item.color} count={item.count} />
              </div>
            ))}
            <div className="py-5 rounded-xl border-2 border-dashed border-[#f5c451]/60 flex items-center justify-center font-tech-mono text-lg text-[#f5c451]">
              ?
            </div>
          </div>

          {/* 4 Answer Choices */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {currentPuzzle.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleChoose(opt)}
                className="p-4 rounded-xl bg-white/[0.04] border border-white/15 hover:border-[#f5c451] hover:bg-[#d4af37]/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <GlyphPreview shape={opt.shape} color={opt.color} count={opt.count} />
              </button>
            ))}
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
              <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">Accuracy</p>
              <p className="font-tech-mono text-3xl font-bold text-white mt-1">
                {correctCount} / {puzzles.length}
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
