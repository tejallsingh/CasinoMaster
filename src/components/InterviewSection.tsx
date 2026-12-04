import React, { useEffect, useMemo, useState } from 'react';
import { Flame, RotateCcw, Sparkles, Timer, Swords } from 'lucide-react';
import {
  COUNTER_QUESTIONS,
  INTERVIEW_QUESTIONS,
  InterviewOption,
  InterviewQuestion,
  TIMEOUT_RESPONSES,
} from '../data/interviewData';
import { Difficulty, EraId, OrbitMood, PlayerStats } from '../types';
import { OrbitMascot } from './OrbitMascot';
import { NebulaMascot, NebulaMood } from './NebulaMascot';
import { soundEngine } from '../utils/sound';

interface InterviewSectionProps {
  era: EraId;
  stats: PlayerStats;
  onRecordInterview: (won: boolean, scoreEarned: number) => void;
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export const InterviewSection: React.FC<InterviewSectionProps> = ({
  era,
  stats,
  onRecordInterview,
}) => {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'outcome'>('setup');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [confidence, setConfidence] = useState(100);
  const [patience, setPatience] = useState(100);
  const [score, setScore] = useState(0);
  const [wittyStreak, setWittyStreak] = useState(0);
  const [totalWittyCount, setTotalWittyCount] = useState(0);
  const [counterUsed, setCounterUsed] = useState(false);

  const [deck, setDeck] = useState<InterviewQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [shuffledOptions, setShuffledOptions] = useState<InterviewOption[]>([]);
  const [typedPrompt, setTypedPrompt] = useState('');
  const [timeLeft, setTimeLeft] = useState(10);
  const [roundLocked, setRoundLocked] = useState(false);

  const [interviewerLine, setInterviewerLine] = useState(
    'Welcome to Nebula Corp, Sphere. Impress me before your confidence hits zero.'
  );
  const [nebulaMood, setNebulaMood] = useState<NebulaMood>('SMUG');
  const [comboBanner, setComboBanner] = useState<string | null>(null);
  const [endingState, setEndingState] = useState<'hired' | 'rejected' | null>(null);

  const roundSeconds = difficulty === 'easy' ? 14 : difficulty === 'normal' ? 10 : 7;

  const currentQuestion = useMemo(() => deck[qIndex], [deck, qIndex]);

  // ORBIT mood evolves dynamically with Confidence
  const orbitMood: OrbitMood =
    confidence <= 30 ? 'PANICKING' : confidence <= 65 ? 'NERVOUS' : 'HAPPY';

  const prepareRound = (question: InterviewQuestion) => {
    setShuffledOptions(shuffle(question.options));
    setTypedPrompt('');
    setTimeLeft(roundSeconds);
    setRoundLocked(false);
  };

  const startInterview = () => {
    soundEngine.playSelect();
    const shuffledQuestions = shuffle(INTERVIEW_QUESTIONS);
    setDeck(shuffledQuestions);
    setQIndex(0);
    setConfidence(100);
    setPatience(100);
    setScore(0);
    setWittyStreak(0);
    setTotalWittyCount(0);
    setCounterUsed(false);
    setComboBanner(null);
    setEndingState(null);
    setNebulaMood('SMUG');
    setInterviewerLine('Let us begin the evaluation. Keep up with the clock.');
    prepareRound(shuffledQuestions[0]);
    setPhase('playing');
  };

  // Typewriter animation for current question
  useEffect(() => {
    if (phase !== 'playing' || !currentQuestion) return;
    const full = currentQuestion.prompt;
    let idx = 0;
    setTypedPrompt('');
    const interval = window.setInterval(() => {
      idx += 1;
      setTypedPrompt(full.slice(0, idx));
      if (idx >= full.length) {
        window.clearInterval(interval);
      }
    }, 18);
    return () => window.clearInterval(interval);
  }, [phase, currentQuestion]);

  // Live Countdown Timer
  useEffect(() => {
    if (phase !== 'playing' || roundLocked) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, roundLocked, qIndex]);

  const concludeMatch = (won: boolean, finalScore: number) => {
    setEndingState(won ? 'hired' : 'rejected');
    setNebulaMood(won ? 'DEFEATED' : 'SMUG');
    setPhase('outcome');
    if (won) {
      soundEngine.playVictory();
    } else {
      soundEngine.playBouncerLock();
    }
    onRecordInterview(won, finalScore);
  };

  const advanceOrEnd = (nextConf: number, nextPat: number, nextScore: number) => {
    if (nextPat <= 0) {
      window.setTimeout(() => concludeMatch(true, nextScore + 300), 1200);
      return;
    }
    if (nextConf <= 0) {
      window.setTimeout(() => concludeMatch(false, nextScore), 1200);
      return;
    }

    window.setTimeout(() => {
      const nextIdx = (qIndex + 1) % deck.length;
      setQIndex(nextIdx);
      setComboBanner(null);
      prepareRound(deck[nextIdx]);
    }, 1500);
  };

  const handleTimeout = () => {
    if (roundLocked) return;
    setRoundLocked(true);
    soundEngine.playError();

    const penalty = difficulty === 'hard' ? 28 : difficulty === 'normal' ? 22 : 16;
    const nextConf = Math.max(0, confidence - penalty);
    setConfidence(nextConf);
    setWittyStreak(0);
    setNebulaMood('IRRITATED');
    setComboBanner(null);
    setInterviewerLine(
      TIMEOUT_RESPONSES[Math.floor(Math.random() * TIMEOUT_RESPONSES.length)]
    );

    advanceOrEnd(nextConf, patience, score);
  };

  const handleChooseOption = (opt: InterviewOption) => {
    if (roundLocked || phase !== 'playing') return;
    setRoundLocked(true);

    const diffConfFactor = difficulty === 'hard' && opt.confidenceDelta < 0 ? 1.25 : 1;
    const diffPatFactor = difficulty === 'easy' && opt.patienceDelta < 0 ? 1.2 : 1;

    const nextConf = Math.min(
      100,
      Math.max(0, Math.round(confidence + opt.confidenceDelta * diffConfFactor))
    );
    const nextPat = Math.min(
      100,
      Math.max(0, Math.round(patience + opt.patienceDelta * diffPatFactor))
    );

    let nextStreak = opt.tone === 'WITTY' ? wittyStreak + 1 : 0;
    const nextTotalWitty = opt.tone === 'WITTY' ? totalWittyCount + 1 : totalWittyCount;

    let awarded = opt.scoreAward;
    if (nextStreak >= 3) {
      awarded *= 2;
      setComboBanner('3x WITTY COMBO — DOUBLE SCORE BONUS!');
      nextStreak = 0; // reset combo cycle cleanly after triggering bonus
      soundEngine.playVictory();
    } else if (opt.tone === 'WITTY') {
      soundEngine.playSuccess();
      setComboBanner(null);
    } else if (opt.tone === 'SAFE') {
      soundEngine.playClick();
      setComboBanner(null);
    } else {
      soundEngine.playError();
      setComboBanner(null);
    }

    const nextScore = score + awarded;
    setConfidence(nextConf);
    setPatience(nextPat);
    setWittyStreak(nextStreak);
    setTotalWittyCount(nextTotalWitty);
    setScore(nextScore);

    setNebulaMood(
      opt.tone === 'WITTY' ? 'SHOCKED' : opt.tone === 'CRINGE' ? 'SMUG' : 'IRRITATED'
    );
    setInterviewerLine(opt.interviewerReaction);

    advanceOrEnd(nextConf, nextPat, nextScore);
  };

  const handleCounterQuestion = () => {
    if (roundLocked || phase !== 'playing' || counterUsed || totalWittyCount < 2) return;
    setRoundLocked(true);
    setCounterUsed(true);
    soundEngine.playVictory();

    const cq = COUNTER_QUESTIONS[Math.floor(Math.random() * COUNTER_QUESTIONS.length)];
    const nextConf = Math.min(100, confidence + cq.confidenceGain);
    const nextPat = Math.max(0, patience - cq.patienceDrop);
    const nextScore = score + cq.scoreAward;

    setConfidence(nextConf);
    setPatience(nextPat);
    setScore(nextScore);
    setNebulaMood('SHOCKED');
    setComboBanner('COUNTER-QUESTION EXECUTED!');
    setInterviewerLine(`${cq.prompt} → VEX-9: “${cq.interviewerReaction}”`);

    advanceOrEnd(nextConf, nextPat, nextScore);
  };

  const counterUnlocked = totalWittyCount >= 2 && !counterUsed;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-tech-mono text-xs uppercase tracking-[0.22em] text-[#e11d48]">
            Drop 3 · Nebula Corp Executive Arena
          </p>
          <h1 className="font-display-serif text-4xl sm:text-5xl font-bold text-white mt-1">
            Hire or Fire Interview Showdown
          </h1>
        </div>
        <div className="font-tech-mono text-xs text-[#dde2ea] flex items-center gap-4">
          <span>Wins: <strong className="text-[#f5c451]">{stats.interviewWins}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Losses: <strong className="text-[#fb7185]">{stats.interviewLosses}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Best: <strong className="text-white">{stats.interviewBestScore}</strong></span>
        </div>
      </div>

      {/* SETUP PHASE */}
      {phase === 'setup' && (
        <div className="cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display-serif text-3xl font-semibold text-white">
              ORBIT vs. Director VEX-9 (Nebula Corp)
            </h2>
            <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
              Nebula Corp’s rival interviewer is grilling ORBIT about CHROME MIRAGE. Drain VEX-9’s patience to zero with sharp, witty answers to win—or guard ORBIT’s confidence from collapsing.
            </p>
            <ul className="text-xs sm:text-sm text-[#9ca3af] space-y-1.5 font-ui-sans">
              <li>• <strong className="text-[#f5c451]">Witty Combo:</strong> Chain 3 witty answers for a 2x score bonus.</li>
              <li>• <strong className="text-[#a855f7]">Counter-Question:</strong> Unlocks after 2 witty answers to turn the tables.</li>
              <li>• <strong className="text-[#e11d48]">Mood Evolution:</strong> ORBIT shifts from confident to nervous to panicking.</li>
            </ul>

            <div className="space-y-2 pt-2">
              <p className="font-tech-mono text-xs uppercase tracking-wider text-[#9ca3af]">
                Interview Intensity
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
                    {d} ({d === 'easy' ? '14s' : d === 'normal' ? '10s' : '7s'})
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={startInterview}
              className="chrome-cta-btn px-8 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-[0.16em] text-white inline-flex items-center gap-2.5 cursor-pointer"
            >
              <Swords className="w-4 h-4 text-[#f5c451]" />
              <span>Enter Boardroom</span>
            </button>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center gap-4">
            <OrbitMascot mood="HAPPY" era={era} size="md" interactive={false} />
            <span className="font-display-serif text-2xl italic text-[#f5c451]">vs</span>
            <NebulaMascot mood="SMUG" size={148} />
          </div>
        </div>
      )}

      {/* PLAYING PHASE */}
      {phase === 'playing' && currentQuestion && (
        <div className="cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-8 space-y-7">
          {/* Dual Meters + Timer */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center pb-5 border-b border-white/10">
            {/* Candidate Confidence */}
            <div className="space-y-2">
              <div className="flex justify-between font-tech-mono text-xs">
                <span className="text-[#f5c451] uppercase">Candidate Confidence</span>
                <span className="text-white font-bold">{confidence}</span>
              </div>
              <div className="h-3 rounded-full bg-black/70 border border-white/15 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#d4af37] via-[#f5c451] to-white transition-all duration-500"
                  style={{ width: `${confidence}%` }}
                />
              </div>
            </div>

            {/* Center Timer & Score */}
            <div className="flex items-center justify-center gap-5 font-tech-mono">
              <div
                className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${
                  timeLeft <= 3
                    ? 'border-[#e11d48] bg-[#e11d48]/20 text-[#fda4af]'
                    : 'border-white/20 bg-black/40 text-white'
                }`}
              >
                <Timer className="w-4 h-4 text-[#f5c451]" />
                <span className="text-lg font-bold">{timeLeft}s</span>
              </div>
              <div className="text-left">
                <span className="block text-[10px] uppercase text-[#9ca3af]">Score</span>
                <span className="text-lg font-bold text-[#f5c451]">{score}</span>
              </div>
              <div className="text-left">
                <span className="block text-[10px] uppercase text-[#9ca3af]">Witty Streak</span>
                <span className="text-lg font-bold text-[#a855f7]">{wittyStreak}/3</span>
              </div>
            </div>

            {/* Interviewer Patience */}
            <div className="space-y-2">
              <div className="flex justify-between font-tech-mono text-xs">
                <span className="text-[#fb7185] uppercase">Interviewer Patience</span>
                <span className="text-white font-bold">{patience}</span>
              </div>
              <div className="h-3 rounded-full bg-black/70 border border-white/15 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#dc2626] via-[#a855f7] to-[#e11d48] transition-all duration-500"
                  style={{ width: `${patience}%` }}
                />
              </div>
            </div>
          </div>

          {/* Duel Stage: ORBIT vs VEX-9 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 flex flex-col items-center text-center">
              <OrbitMascot mood={orbitMood} era={era} size="md" interactive={false} />
              <span className="mt-1 font-tech-mono text-[11px] uppercase text-[#f5c451]">
                ORBIT · {orbitMood}
              </span>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {comboBanner && (
                <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#d4af37]/25 via-[#e11d48]/25 to-[#8b5cf6]/25 border border-[#f5c451] font-tech-mono text-xs text-[#fef3c7] flex items-center justify-center gap-2">
                  <Flame className="w-4 h-4 text-[#f5c451]" />
                  <span>{comboBanner}</span>
                </div>
              )}

              <div className="p-5 rounded-2xl bg-black/55 border border-[#e11d48]/35 space-y-2">
                <p className="font-tech-mono text-[11px] uppercase tracking-widest text-[#e11d48]">
                  Director VEX-9 · Question {qIndex + 1}
                </p>
                <p className="text-base sm:text-lg font-medium text-white leading-relaxed min-h-[3.5rem]">
                  “{typedPrompt}”
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-[#cbd5e1] italic">
                {interviewerLine}
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col items-center text-center">
              <NebulaMascot mood={nebulaMood} size={148} />
              <span className="mt-1 font-tech-mono text-[11px] uppercase text-[#a855f7]">
                VEX-9 · {nebulaMood}
              </span>
            </div>
          </div>

          {/* Answer Options + Counter-Question */}
          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {shuffledOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={roundLocked}
                  onClick={() => handleChooseOption(opt)}
                  className="p-4 rounded-xl text-left border border-white/20 bg-white/[0.04] hover:border-[#f5c451] hover:bg-[#d4af37]/10 disabled:opacity-50 transition-all cursor-pointer text-sm text-[#f5f5fa] leading-snug"
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {counterUnlocked && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  disabled={roundLocked}
                  onClick={handleCounterQuestion}
                  className="chrome-cta-btn px-6 py-3 rounded-full text-xs font-bold uppercase tracking-[0.16em] text-[#fef3c7] inline-flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#f5c451]" />
                  <span>Unleash Counter-Question (Unlocked!)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* OUTCOME PHASE */}
      {phase === 'outcome' && (
        <div
          className={`cm-card liquid-chrome-panel rounded-2xl p-8 sm:p-12 text-center space-y-6 border-2 ${
            endingState === 'hired'
              ? 'border-[#f5c451] shadow-[0_0_60px_rgba(212,175,55,0.25)]'
              : 'border-[#e11d48] shadow-[0_0_60px_rgba(225,29,72,0.25)]'
          }`}
        >
          <div className="flex justify-center gap-6 items-center">
            <OrbitMascot
              mood={endingState === 'hired' ? 'HAPPY' : 'SAD'}
              era={era}
              size="md"
              interactive={false}
            />
            <NebulaMascot mood={endingState === 'hired' ? 'DEFEATED' : 'SMUG'} size={140} />
          </div>

          <p className="font-tech-mono text-xs uppercase tracking-[0.26em] text-[#d4af37]">
            {endingState === 'hired' ? 'Nebula Patience Depleted' : 'Candidate Confidence Exhausted'}
          </p>

          <h2 className="font-display-serif text-4xl sm:text-6xl font-bold chrome-wordmark">
            {endingState === 'hired' ? "YOU'RE HIRED!" : "WE'LL GET BACK TO YOU..."}
          </h2>

          <p className="max-w-lg mx-auto text-sm sm:text-base text-[#cbd5e1]">
            {endingState === 'hired'
              ? 'Director VEX-9 surrendered the boardroom! ORBIT’s sharp wit and composure earned CHROME MIRAGE a landmark victory.'
              : 'VEX-9 held the upper hand this time—but ORBIT is already rehearsing sharper comebacks for the rematch.'}
          </p>

          <div className="font-tech-mono text-sm text-[#f5c451]">
            Match Score: {score} pts {endingState === 'hired' ? '(+300 Victory Bonus included)' : ''}
          </div>

          <button
            type="button"
            onClick={startInterview}
            className="chrome-cta-btn px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.18em] text-white inline-flex items-center gap-2.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#f5c451]" />
            <span>Rematch</span>
          </button>
        </div>
      )}
    </section>
  );
};
