import React, { useState } from 'react';
import { Volume2, VolumeX, Settings, Menu, X } from 'lucide-react';
import { EraId, SectionId } from '../types';
import { soundEngine } from '../utils/sound';

interface NavbarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  score: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenSettings: () => void;
  era: EraId;
  takeoverAnimClass?: string;
  scoreAnimClass?: string;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'HOME' },
  { id: 'arcade', label: 'ARCADE' },
  { id: 'interview', label: 'INTERVIEW' },
  { id: 'time-machine', label: 'TIME MACHINE' },
  { id: 'feedback', label: 'FEEDBACK' },
  { id: 'roast-form', label: 'ROAST FORM' },
  { id: 'mascot', label: 'MASCOT' },
  { id: 'profile', label: 'PROFILE' },
];

export const FourPointStar: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="starChrome" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="45%" stopColor="#f5c451" />
        <stop offset="75%" stopColor="#e11d48" />
        <stop offset="100%" stopColor="#a855f7" />
      </linearGradient>
    </defs>
    <path
      d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"
      fill="url(#starChrome)"
    />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
  score,
  soundEnabled,
  onToggleSound,
  onOpenSettings,
  era,
  takeoverAnimClass = '',
  scoreAnimClass = '',
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: SectionId) => {
    soundEngine.playSelect();
    onSelectSection(id);
    setMobileOpen(false);
  };

  return (
    <header className={`sticky top-3 z-40 px-3 sm:px-6 pointer-events-none ${takeoverAnimClass}`}>
      {/* Retro 1999 Marquee Strip */}
      {era === '1999' && (
        <div className="max-w-7xl mx-auto mb-2 px-3 py-1 bg-[#241933] border-2 border-[#d4af37] text-[#f5c451] font-tech-mono text-xs flex items-center justify-between pointer-events-auto">
          <span className="animate-blink-retro">
            *** WELCOME TO CHROME MIRAGE [1999 EDITION] — BEST VIEWED AT 1024x768 ***
          </span>
          <span className="hidden sm:inline text-[#e11d48]">[NETSCAPE READY]</span>
        </div>
      )}

      <nav
        aria-label="Primary Navigation"
        className="cm-nav-shell pointer-events-auto max-w-7xl mx-auto rounded-full px-4 sm:px-5 py-2.5 bg-[#0c0c12]/80 backdrop-blur-xl border border-[#dde2ea]/20 shadow-[0_14px_40px_rgba(0,0,0,0.75)] flex items-center justify-between gap-3"
      >
        {/* Left: Brand Lockup */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 shrink-0 whitespace-nowrap group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f5c451] rounded-full px-1"
        >
          <FourPointStar className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45" />
          <span className="font-display-serif text-base sm:text-lg font-bold tracking-[0.12em] text-[#f5f5fa]">
            CHROME MIRAGE
          </span>
        </button>

        {/* Center: Desktop Nav Links */}
        <div className="hidden xl:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap shrink-0 rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-[#dc2626]/25 via-[#8b5cf6]/25 to-[#d4af37]/25 border border-[#f5c451]/45 shadow-[0_0_18px_rgba(168,85,247,0.3)]'
                    : 'text-[#b4bac6] hover:text-white border border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Right: Persistent Score + Audio + Settings */}
        <div className={`flex items-center gap-2 sm:gap-3 shrink-0 ${scoreAnimClass}`}>
          <div
            className="px-3 py-1 rounded-full bg-white/[0.04] border border-[#d4af37]/30 flex items-center gap-2 whitespace-nowrap"
            title="Non-monetary arcade skill score"
          >
            <span className="text-[10px] font-tech-mono uppercase tracking-wider text-[#9ca3af]">
              PTS
            </span>
            <span className="font-tech-mono text-xs sm:text-sm font-bold text-[#f5c451]">
              {score.toLocaleString()}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              onToggleSound();
            }}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.04] text-[#dde2ea] hover:text-[#f5c451] hover:border-[#f5c451]/50 transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-[#fb7185]" />}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenSettings();
            }}
            aria-label="Open settings"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.04] text-[#dde2ea] hover:text-[#f5c451] hover:border-[#f5c451]/50 transition-colors cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMobileOpen((o) => !o);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden w-9 h-9 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.04] text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="xl:hidden pointer-events-auto mt-2 mx-auto max-w-md rounded-2xl liquid-chrome-panel p-3 border border-white/20 shadow-2xl">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wider text-left cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#dc2626]/30 to-[#8b5cf6]/30 border border-[#f5c451]/50 text-white'
                      : 'text-[#cbd5e1] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
