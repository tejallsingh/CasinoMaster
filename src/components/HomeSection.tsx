import React, { useEffect, useState } from 'react';
import { ArrowRight, Gamepad2, MessageSquareWarning, Clock, Archive, Flame } from 'lucide-react';
import { EraId, OrbitMood, SectionId } from '../types';
import { OrbitMascot } from './OrbitMascot';
import { FourPointStar } from './Navbar';
import { soundEngine } from '../utils/sound';

interface HomeSectionProps {
  era: EraId;
  orbitMood: OrbitMood;
  orbitLine: string;
  reducedMotion: boolean;
  onOrbitPoke: () => void;
  onOrbitHover: () => void;
  onNavigate: (section: SectionId) => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  era,
  orbitMood,
  orbitLine,
  reducedMotion,
  onOrbitPoke,
  onOrbitHover,
  onNavigate,
}) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [heroImgError, setHeroImgError] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setParallax({ x: 0, y: 0 });
      return;
    }
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      setParallax({ x, y });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion]);

  const exploreQuickCards: {
    id: SectionId;
    num: string;
    title: string;
    desc: string;
    accent: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'arcade',
      num: '01.',
      title: 'The Skill Arcade',
      desc: 'Five precision mini-games calibrated for reflex, memory, pattern logic, and split-second timing.',
      accent: 'from-[#dc2626]/20 to-transparent border-[#dc2626]/35',
      icon: <Gamepad2 className="w-4 h-4 text-[#f5c451]" />,
    },
    {
      id: 'interview',
      num: '02.',
      title: 'Hire or Fire Showdown',
      desc: 'Defend CHROME MIRAGE against Nebula Corp’s Director VEX-9 with wit, combos, and counter-questions.',
      accent: 'from-[#8b5cf6]/20 to-transparent border-[#8b5cf6]/35',
      icon: <MessageSquareWarning className="w-4 h-4 text-[#e11d48]" />,
    },
    {
      id: 'time-machine',
      num: '03.',
      title: 'The Time Machine',
      desc: 'Transform every surface across four distinct design eras: 1999, 2010, 2077, and Liquid Chrome Now.',
      accent: 'from-[#d4af37]/20 to-transparent border-[#d4af37]/35',
      icon: <Clock className="w-4 h-4 text-[#a855f7]" />,
    },
    {
      id: 'feedback',
      num: '04.',
      title: 'The Feedback Ledger',
      desc: 'Inspect encoded dispatches decoded live from Roman numerals, Unix IST timestamps, and Base64 portraits.',
      accent: 'from-[#dde2ea]/15 to-transparent border-[#dde2ea]/30',
      icon: <Archive className="w-4 h-4 text-[#dde2ea]" />,
    },
    {
      id: 'roast-form',
      num: '05.',
      title: 'Roast My Form',
      desc: 'Apply for VIP Lounge access while ORBIT switches into 3D Smug mode and roasts every validation slip.',
      accent: 'from-[#e11d48]/20 to-transparent border-[#f5c451]/35',
      icon: <Flame className="w-4 h-4 text-[#f5c451]" />,
    },
  ];

  return (
    <div className="relative">
      {/* =======================================================
          HERO VIEWPORT — ASYMMETRIC LIQUID CHROME COMPOSITION
         ======================================================= */}
      <section className="relative min-h-[calc(100vh-88px)] flex flex-col justify-between overflow-hidden px-4 sm:px-8 pt-6 pb-8">
        {/* Atmospheric Chrome Portal Backdrop Image */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {!heroImgError ? (
            <img
              src="/src/assets/images/chrome_portal_hero_1796371473755.jpg"
              alt="Sculptural liquid chrome portal and reflective silver floor"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover opacity-55 scale-105 transition-transform duration-700 ease-out"
              style={{
                transform: `translate3d(${-parallax.x * 0.45}px, ${-parallax.y * 0.45}px, 0) scale(1.06)`,
              }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#190b16] via-[#07070b] to-[#120b24]" />
          )}
          {/* Measured obsidian scrim for crystal-clear editorial contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 72% 48%, rgba(225,29,72,0.14) 0%, rgba(139,92,246,0.12) 28%, rgba(6,6,9,0.78) 62%, rgba(6,6,9,0.96) 100%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#060609] via-[#060609]/70 to-transparent" />
        </div>

        {/* Floating Metallic Chrome Spheres */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-16 left-[45%] w-10 h-10 rounded-full animate-float-sphere pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, #ffffff 0%, #c0c6d4 35%, #5b21b6 75%, #09090d 100%)',
            boxShadow: '0 0 28px rgba(168,85,247,0.35)',
          }}
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute bottom-32 left-[52%] w-14 h-14 rounded-full animate-float-sphere pointer-events-none"
          style={{
            animationDelay: '1.8s',
            background:
              'radial-gradient(circle at 32% 28%, #ffffff 0%, #f5c451 28%, #991b1b 70%, #060609 100%)',
            boxShadow: '0 0 32px rgba(220,38,38,0.3)',
          }}
        />

        {/* Hero Main 2-Column Composition */}
        <div className="relative z-10 max-w-7xl w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-6 sm:py-10">
          {/* LEFT SIDE: Typography & Primary CTA */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <p className="font-tech-mono text-xs sm:text-sm tracking-[0.26em] uppercase text-[#d4af37]">
              Reality is just another interface.
            </p>

            <h1 className="font-display-serif text-6xl sm:text-7xl xl:text-[6.2rem] font-bold leading-[0.9] tracking-[0.02em] text-balance">
              <span className="block chrome-wordmark drop-shadow-[0_12px_32px_rgba(225,29,72,0.22)]">
                CHROME
              </span>
              <span className="block chrome-wordmark drop-shadow-[0_12px_32px_rgba(168,85,247,0.25)]">
                MIRAGE
              </span>
            </h1>

            <p className="max-w-lg text-sm sm:text-base font-ui-sans tracking-[0.08em] uppercase text-[#dde2ea]/85 leading-relaxed">
              Step into a futuristic arcade where imagination wins.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSelect();
                  onNavigate('arcade');
                }}
                className="chrome-cta-btn px-7 py-3.5 rounded-full text-sm font-semibold tracking-[0.14em] uppercase text-white inline-flex items-center gap-3 cursor-pointer"
              >
                <span>Enter the Arcade</span>
                <ArrowRight className="w-4 h-4 text-[#f5c451]" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('interview');
                }}
                className="px-6 py-3.5 rounded-full text-xs font-semibold tracking-[0.14em] uppercase text-[#dde2ea] border border-white/20 bg-white/[0.04] hover:border-[#a855f7] hover:text-white transition-colors cursor-pointer"
              >
                Challenge Interview
              </button>
            </div>
          </div>

          {/* RIGHT SIDE: Luminous Portal Ring + ORBIT + Floating Speech Bubble */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center min-h-[340px] sm:min-h-[420px]">
            {/* Layered Luminous Portal Ring */}
            <div
              className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-full"
              style={{
                transform: `translate3d(${parallax.x * 0.35}px, ${parallax.y * 0.35}px, 0)`,
                background:
                  'radial-gradient(circle, rgba(225,29,72,0.22) 0%, rgba(212,175,55,0.16) 40%, rgba(139,92,246,0.22) 66%, transparent 74%)',
                boxShadow:
                  '0 0 80px -10px rgba(168,85,247,0.45), inset 0 0 50px rgba(245,196,81,0.22)',
              }}
            >
              {/* Liquid metal ring border */}
              <div
                aria-hidden="true"
                className="absolute inset-3 rounded-full border border-[#dde2ea]/40 pointer-events-none"
                style={{
                  boxShadow:
                    'inset 0 0 24px rgba(225,29,72,0.35), 0 0 24px rgba(212,175,55,0.25)',
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full border border-[#f5c451]/30 pointer-events-none"
              />

              {/* ORBIT Floating in Front of Portal */}
              <div className="relative z-20">
                <OrbitMascot
                  mood={orbitMood}
                  era={era}
                  size="xl"
                  onClick={onOrbitPoke}
                  onMouseEnter={onOrbitHover}
                />
              </div>
            </div>

            {/* Sophisticated Speech Bubble */}
            <div
              className="relative z-30 -mt-3 sm:-mt-5 max-w-xs w-full liquid-chrome-panel cm-card rounded-2xl px-5 py-3.5 border border-[#f5c451]/35 shadow-[0_18px_36px_rgba(0,0,0,0.75)] animate-float-slow"
              aria-live="polite"
            >
              <p className="text-sm text-[#f5f5fa] leading-snug">{orbitLine}</p>
              <p className="mt-1.5 font-tech-mono text-[10px] uppercase tracking-[0.2em] text-[#d4af37]">
                — ORBIT · Click me to interact
              </p>
            </div>
          </div>
        </div>

        {/* Lower Hero Edge Details */}
        <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 pt-4 text-xs text-[#9ca3af]">
          {/* Bottom-left: minimal outlined mouse icon + SCROLL TO EXPLORE */}
          <a
            href="#universe-chapters"
            className="inline-flex items-center gap-2.5 font-tech-mono text-[11px] tracking-[0.2em] uppercase text-[#cbd5e1] hover:text-[#f5c451] transition-colors"
          >
            <svg viewBox="0 0 20 30" className="w-4 h-6" fill="none" aria-hidden="true">
              <rect x="1.5" y="1.5" width="17" height="27" rx="8.5" stroke="currentColor" strokeWidth="1.5" />
              <line x1="10" y1="6" x2="10" y2="11" stroke="#f5c451" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Scroll to explore</span>
          </a>

          {/* Bottom-right: A PREMIUM SKILL-BASED ARCADE */}
          <div className="inline-flex items-center gap-2 font-tech-mono text-[11px] tracking-[0.18em] uppercase text-[#dde2ea]">
            <FourPointStar className="w-3.5 h-3.5" />
            <span>A premium skill-based arcade</span>
          </div>
        </div>
      </section>

      {/* =======================================================
          ARCHITECTURAL UNIVERSE CHAPTERS BELOW THE HERO
         ======================================================= */}
      <section
        id="universe-chapters"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-tech-mono text-xs uppercase tracking-[0.22em] text-[#e11d48] mb-2">
              Curated Experiences
            </p>
            <h2 className="font-display-serif text-3xl sm:text-5xl font-semibold text-white text-balance">
              Four wings of the liquid-chrome vault
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#9ca3af] leading-relaxed">
            Every score inside CHROME MIRAGE is purely fictional skill telemetry—zero wagering, zero cash prizes, pure interactive craft.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exploreQuickCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                soundEngine.playSelect();
                onNavigate(card.id);
              }}
              className={`group text-left cm-card liquid-chrome-panel rounded-2xl p-7 bg-gradient-to-br ${card.accent} hover:border-[#f5c451]/60 transition-all duration-200 cursor-pointer`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-tech-mono text-xs tracking-widest text-[#d4af37]">
                  {card.num}
                </span>
                <span className="w-9 h-9 rounded-full bg-white/[0.05] border border-white/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {card.icon}
                </span>
              </div>
              <h3 className="font-display-serif text-2xl sm:text-3xl font-semibold text-white mb-2 group-hover:text-[#f5c451] transition-colors">
                {card.title}
              </h3>
              <p className="text-sm text-[#cbd5e1] leading-relaxed mb-5">{card.desc}</p>
              <span className="inline-flex items-center gap-2 font-tech-mono text-xs uppercase tracking-wider text-[#f5f5fa] group-hover:translate-x-1 transition-transform">
                <span>Open Wing</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#e11d48]" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
