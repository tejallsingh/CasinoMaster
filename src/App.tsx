import React, { useCallback, useEffect, useRef, useState } from 'react';
import { EraId, OrbitMood, PlayerStats, SectionId, UserPreferences } from './types';
import { soundEngine } from './utils/sound';
import { ORBIT_DIALOGUE, pickRandomLine } from './data/orbitDialogue';
import { BouncerGate } from './components/BouncerGate';
import { Navbar } from './components/Navbar';
import { HomeSection } from './components/HomeSection';
import { ArcadeSection } from './components/ArcadeSection';
import { InterviewSection } from './components/InterviewSection';
import { TimeMachineSection } from './components/TimeMachineSection';
import { FeedbackSection } from './components/FeedbackSection';
import { RoastFormSection } from './components/RoastFormSection';
import { MascotSection } from './components/MascotSection';
import { ProfileSection } from './components/ProfileSection';
import { FloatingOrbitDock } from './components/FloatingOrbitDock';
import { HostileTakeoverOverlay, TakeoverStage } from './components/HostileTakeoverOverlay';
import { SettingsModal } from './components/SettingsModal';

const STATS_KEY = 'chrome_mirage_stats_v1';
const PREFS_KEY = 'chrome_mirage_prefs_v1';

const DEFAULT_STATS: PlayerStats = {
  totalScore: 0,
  gamesPlayed: 0,
  bestReflexMs: null,
  bestMemoryRound: 0,
  bestPrecisionScore: 0,
  bestPatternScore: 0,
  bestSpeedScore: 0,
  interviewWins: 0,
  interviewLosses: 0,
  interviewBestScore: 0,
  bouncerClears: 0,
  roastFormClears: 0,
  takeoversSurvived: 0,
  erasVisited: ['now'],
  orbitInteractions: 0,
};

const getInitialReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const DEFAULT_PREFS: UserPreferences = {
  soundEnabled: true,
  reducedMotion: getInitialReducedMotion(),
  era: 'now',
  orbitChattiness: 'balanced',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [bouncerUnlocked, setBouncerUnlocked] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [stats, setStats] = useState<PlayerStats>(() => loadFromStorage(STATS_KEY, DEFAULT_STATS));
  const [prefs, setPrefs] = useState<UserPreferences>(() => loadFromStorage(PREFS_KEY, DEFAULT_PREFS));
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Living ORBIT state
  const [orbitMood, setOrbitMood] = useState<OrbitMood>('HAPPY');
  const [orbitLine, setOrbitLine] = useState<string>(ORBIT_DIALOGUE.greeting[0]);
  const pokeCountRef = useRef(0);
  const lastActivityRef = useRef<number>(Date.now());
  const lastScrollReactRef = useRef<number>(0);
  const lastHoverReactRef = useRef<number>(0);
  const lastTypeReactRef = useRef<number>(0);
  const wasHiddenRef = useRef(false);

  // Drop 6 Hostile Takeover state
  const [takeoverStage, setTakeoverStage] = useState<TakeoverStage>('idle');
  const autoTakeoverScheduledRef = useRef(false);
  const takeoverTimersRef = useRef<number[]>([]);

  // Persist stats & prefs
  useEffect(() => {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch {
      // ignore storage quota errors
    }
  }, [stats]);

  useEffect(() => {
    soundEngine.setEnabled(prefs.soundEnabled);
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage quota errors
    }
  }, [prefs]);

  const updatePrefs = useCallback((patch: Partial<UserPreferences>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  // Trigger Takeover Sequence
  const triggerTakeover = useCallback(() => {
    if (takeoverStage !== 'idle' && takeoverStage !== 'victory') return;
    takeoverTimersRef.current.forEach((id) => window.clearTimeout(id));
    takeoverTimersRef.current = [];

    soundEngine.playTakeoverAlarm();
    setTakeoverStage('fracturing');
    const t = window.setTimeout(() => {
      setTakeoverStage('hijacked');
    }, 4800);
    takeoverTimersRef.current.push(t);
  }, [takeoverStage]);

  // Randomized 30-60s Hostile Takeover timer after site unlock
  useEffect(() => {
    if (!bouncerUnlocked || autoTakeoverScheduledRef.current) return;
    autoTakeoverScheduledRef.current = true;
    const randomDelay = 30000 + Math.floor(Math.random() * 30000);
    const id = window.setTimeout(() => {
      triggerTakeover();
    }, randomDelay);
    return () => window.clearTimeout(id);
  }, [bouncerUnlocked, triggerTakeover]);

  const handleTakeoverRescued = useCallback(() => {
    setTakeoverStage('restoring');
    setOrbitMood('HAPPY');
    setOrbitLine('Free at last! My liquid chrome has never felt shinier!');
    setStats((prev) => ({
      ...prev,
      totalScore: prev.totalScore + 250,
      takeoversSurvived: prev.takeoversSurvived + 1,
    }));

    const t = window.setTimeout(() => {
      setTakeoverStage('victory');
    }, 1700);
    takeoverTimersRef.current.push(t);
  }, []);

  const handleDismissTakeover = useCallback(() => {
    takeoverTimersRef.current.forEach((id) => window.clearTimeout(id));
    setTakeoverStage('idle');
    setOrbitMood('HAPPY');
  }, []);

  // Living ORBIT interaction listeners (idle, visibilitychange, scroll, typing)
  useEffect(() => {
    if (!bouncerUnlocked) return;

    const markActive = () => {
      lastActivityRef.current = Date.now();
    };

    const onScroll = () => {
      markActive();
      const now = Date.now();
      const throttleMs = prefs.orbitChattiness === 'expressive' ? 7000 : prefs.orbitChattiness === 'balanced' ? 14000 : 28000;
      if (now - lastScrollReactRef.current > throttleMs) {
        lastScrollReactRef.current = now;
        setOrbitMood('HAPPY');
        setOrbitLine((prev) => pickRandomLine(ORBIT_DIALOGUE.scroll, prev));
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      markActive();
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';
      const now = Date.now();
      if (isInput && now - lastTypeReactRef.current > 9000) {
        lastTypeReactRef.current = now;
        setOrbitLine((prev) => pickRandomLine(ORBIT_DIALOGUE.typing, prev));
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        wasHiddenRef.current = true;
      } else if (wasHiddenRef.current) {
        wasHiddenRef.current = false;
        markActive();
        setOrbitMood('MISSED_YOU');
        setOrbitLine((prev) => pickRandomLine(ORBIT_DIALOGUE.missedYou, prev));
      }
    };

    const idleInterval = window.setInterval(() => {
      if (Date.now() - lastActivityRef.current > 20000) {
        setOrbitMood('BORED');
        setOrbitLine((prev) => pickRandomLine(ORBIT_DIALOGUE.bored, prev));
        lastActivityRef.current = Date.now();
      }
    }, 5000);

    window.addEventListener('mousemove', markActive, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearInterval(idleInterval);
      window.removeEventListener('mousemove', markActive);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [bouncerUnlocked, prefs.orbitChattiness]);

  const handleOrbitPoke = useCallback(() => {
    lastActivityRef.current = Date.now();
    pokeCountRef.current += 1;
    setStats((prev) => ({ ...prev, orbitInteractions: prev.orbitInteractions + 1 }));

    if (pokeCountRef.current >= 4) {
      soundEngine.playError();
      setOrbitMood('ANNOYED');
      setOrbitLine((prev) => pickRandomLine(ORBIT_DIALOGUE.annoyed, prev));
      if (pokeCountRef.current >= 6) pokeCountRef.current = 0;
    } else {
      soundEngine.playClick();
      setOrbitMood('HAPPY');
      setOrbitLine((prev) => pickRandomLine(ORBIT_DIALOGUE.click, prev));
    }
  }, []);

  const handleOrbitHover = useCallback(() => {
    lastActivityRef.current = Date.now();
    const now = Date.now();
    if (now - lastHoverReactRef.current > 6000) {
      lastHoverReactRef.current = now;
      setOrbitLine((prev) => pickRandomLine(ORBIT_DIALOGUE.hover, prev));
    }
  }, []);

  const handleSelectEra = useCallback(
    (era: EraId) => {
      updatePrefs({ era });
      setStats((prev) => ({
        ...prev,
        erasVisited: prev.erasVisited.includes(era)
          ? prev.erasVisited
          : [...prev.erasVisited, era],
      }));
      setOrbitMood('HAPPY');
      setOrbitLine(`Time Machine calibrated to ${era.toUpperCase()} aesthetic!`);
    },
    [updatePrefs]
  );

  const handleRecordGame = useCallback(
    (
      game: 'reflex' | 'memory' | 'precision' | 'pattern' | 'speed',
      points: number,
      meta?: { avgMs?: number; roundReached?: number }
    ) => {
      setStats((prev) => ({
        ...prev,
        totalScore: prev.totalScore + points,
        gamesPlayed: prev.gamesPlayed + 1,
        bestReflexMs:
          game === 'reflex' && meta?.avgMs
            ? prev.bestReflexMs === null
              ? meta.avgMs
              : Math.min(prev.bestReflexMs, meta.avgMs)
            : prev.bestReflexMs,
        bestMemoryRound:
          game === 'memory' && meta?.roundReached
            ? Math.max(prev.bestMemoryRound, meta.roundReached)
            : prev.bestMemoryRound,
        bestPrecisionScore:
          game === 'precision'
            ? Math.max(prev.bestPrecisionScore, points)
            : prev.bestPrecisionScore,
        bestPatternScore:
          game === 'pattern' ? Math.max(prev.bestPatternScore, points) : prev.bestPatternScore,
        bestSpeedScore:
          game === 'speed' ? Math.max(prev.bestSpeedScore, points) : prev.bestSpeedScore,
      }));
    },
    []
  );

  const handleRecordInterview = useCallback((won: boolean, scoreEarned: number) => {
    setStats((prev) => ({
      ...prev,
      totalScore: prev.totalScore + scoreEarned,
      interviewWins: prev.interviewWins + (won ? 1 : 0),
      interviewLosses: prev.interviewLosses + (won ? 0 : 1),
      interviewBestScore: Math.max(prev.interviewBestScore, scoreEarned),
    }));
  }, []);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: prefs.reducedMotion ? 'auto' : 'smooth' });
  };

  // Takeover CSS classes across 4 distinct interface elements
  const navAnimClass =
    takeoverStage === 'fracturing'
      ? 'takeover-active-1'
      : takeoverStage === 'restoring'
        ? 'takeover-reverse-1'
        : '';
  const mainAnimClass =
    takeoverStage === 'fracturing'
      ? 'takeover-active-2'
      : takeoverStage === 'restoring'
        ? 'takeover-reverse-2'
        : '';
  const dockAnimClass =
    takeoverStage === 'fracturing'
      ? 'takeover-active-3'
      : takeoverStage === 'restoring'
        ? 'takeover-reverse-3'
        : '';
  const scoreAnimClass =
    takeoverStage === 'fracturing'
      ? 'takeover-active-4'
      : takeoverStage === 'restoring'
        ? 'takeover-reverse-4'
        : '';

  return (
    <div
      className={`min-h-screen flex flex-col relative era-${prefs.era} ${
        prefs.reducedMotion ? 'reduced-motion' : ''
      }`}
    >
      {/* Subtle ambient grain */}
      <div className="fixed inset-0 pointer-events-none ambient-grain opacity-35 z-0" />

      {/* DROP 7/8 — THE BOUNCER GATE */}
      {!bouncerUnlocked && (
        <BouncerGate
          era={prefs.era}
          onUnlock={(bonusPoints) => {
            setBouncerUnlocked(true);
            setStats((prev) => ({
              ...prev,
              totalScore: prev.totalScore + bonusPoints,
              bouncerClears: prev.bouncerClears + 1,
            }));
            setOrbitMood('HAPPY');
            setOrbitLine('Clearance verified! Welcome inside CHROME MIRAGE.');
          }}
        />
      )}

      {/* TOP NAVIGATION */}
      <Navbar
        activeSection={activeSection}
        onSelectSection={handleNavigate}
        score={stats.totalScore}
        soundEnabled={prefs.soundEnabled}
        onToggleSound={() => {
          const next = !prefs.soundEnabled;
          updatePrefs({ soundEnabled: next });
          if (next) soundEngine.playClick();
        }}
        onOpenSettings={() => setSettingsOpen(true)}
        era={prefs.era}
        takeoverAnimClass={navAnimClass}
        scoreAnimClass={scoreAnimClass}
      />

      {/* MAIN VIEWPORT SECTIONS */}
      <main className={`flex-1 relative z-10 ${mainAnimClass}`}>
        {activeSection === 'home' && (
          <HomeSection
            era={prefs.era}
            orbitMood={orbitMood}
            orbitLine={orbitLine}
            reducedMotion={prefs.reducedMotion}
            onOrbitPoke={handleOrbitPoke}
            onOrbitHover={handleOrbitHover}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'arcade' && (
          <ArcadeSection stats={stats} onRecordGameResult={handleRecordGame} />
        )}

        {activeSection === 'interview' && (
          <InterviewSection
            era={prefs.era}
            stats={stats}
            onRecordInterview={handleRecordInterview}
          />
        )}

        {activeSection === 'time-machine' && (
          <TimeMachineSection currentEra={prefs.era} onSelectEra={handleSelectEra} />
        )}

        {activeSection === 'feedback' && <FeedbackSection era={prefs.era} />}

        {activeSection === 'roast-form' && (
          <RoastFormSection
            era={prefs.era}
            roastClears={stats.roastFormClears}
            onOrbitFeedback={(mood, message) => {
              setOrbitMood(mood);
              setOrbitLine(message);
            }}
            onFormPassed={(pts) => {
              setStats((prev) => ({
                ...prev,
                totalScore: prev.totalScore + pts,
                roastFormClears: prev.roastFormClears + 1,
              }));
            }}
          />
        )}

        {activeSection === 'mascot' && (
          <MascotSection
            era={prefs.era}
            orbitMood={orbitMood}
            orbitLine={orbitLine}
            stats={stats}
            prefs={prefs}
            onSetMood={(mood, line) => {
              setOrbitMood(mood);
              setOrbitLine(line);
            }}
            onOrbitPoke={handleOrbitPoke}
            onUpdatePrefs={updatePrefs}
          />
        )}

        {activeSection === 'profile' && (
          <ProfileSection
            stats={stats}
            prefs={prefs}
            onUpdatePrefs={updatePrefs}
            onEngageBouncer={() => setBouncerUnlocked(false)}
            onTriggerTakeover={triggerTakeover}
            onResetAll={() => {
              setStats(DEFAULT_STATS);
              setPrefs(DEFAULT_PREFS);
            }}
          />
        )}
      </main>

      {/* QUIET ARCHITECTURAL FOOTER */}
      <footer className="relative z-10 border-t border-white/10 mt-16 py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9ca3af]">
          <p className="font-tech-mono tracking-wider uppercase">
            CHROME MIRAGE · Fictional Skill-Based Arcade (Zero Real-Money Wagering)
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('arcade')}
              className="hover:text-[#f5c451] cursor-pointer"
            >
              Arcade
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('interview')}
              className="hover:text-[#f5c451] cursor-pointer"
            >
              Interview
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('time-machine')}
              className="hover:text-[#f5c451] cursor-pointer"
            >
              Time Machine
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('feedback')}
              className="hover:text-[#f5c451] cursor-pointer"
            >
              Feedback
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('roast-form')}
              className="hover:text-[#f5c451] cursor-pointer"
            >
              Roast Form
            </button>
          </div>
        </div>
      </footer>

      {/* PERSISTENT FLOATING ORBIT DOCK (hidden on home hero so hero ORBIT remains primary focal anchor) */}
      {bouncerUnlocked && activeSection !== 'home' && activeSection !== 'mascot' && (
        <FloatingOrbitDock
          era={prefs.era}
          mood={orbitMood}
          line={orbitLine}
          onPoke={handleOrbitPoke}
          onHover={handleOrbitHover}
          takeoverAnimClass={dockAnimClass}
        />
      )}

      {/* SETTINGS MODAL */}
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        prefs={prefs}
        onUpdatePrefs={updatePrefs}
        onEngageBouncer={() => setBouncerUnlocked(false)}
        onTriggerTakeover={triggerTakeover}
        onResetAll={() => {
          setStats(DEFAULT_STATS);
          setPrefs(DEFAULT_PREFS);
        }}
      />

      {/* DROP 6 — HOSTILE TAKEOVER OVERLAY */}
      <HostileTakeoverOverlay
        stage={takeoverStage}
        era={prefs.era}
        onRescued={handleTakeoverRescued}
        onDismiss={handleDismissTakeover}
      />
    </div>
  );
}
