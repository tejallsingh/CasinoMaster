import React, { useEffect, useState } from 'react';
import { EraId, OrbitMood } from '../types';

interface OrbitMascotProps {
  mood: OrbitMood;
  era?: EraId;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  trapped?: boolean;
  interactive?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  className?: string;
  trackPointer?: boolean;
}

const SIZE_MAP = {
  sm: 96,
  md: 148,
  lg: 220,
  xl: 290,
};

export const OrbitMascot: React.FC<OrbitMascotProps> = ({
  mood,
  era = 'now',
  size = 'lg',
  trapped = false,
  interactive = true,
  onClick,
  onMouseEnter,
  className = '',
  trackPointer = true,
}) => {
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!trackPointer) return;
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 8;
      const ny = (e.clientY / window.innerHeight - 0.5) * 6;
      setEyeOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [trackPointer]);

  const dim = SIZE_MAP[size];

  // Eye & accent palette tuned to red, gold, purple, silver theme + era transformations
  const eyeColor =
    mood === 'ANNOYED' || mood === 'PANICKING'
      ? '#fb7185' // crimson rose
      : mood === 'SCARED' || mood === 'NERVOUS' || mood === 'SMUG'
        ? '#f5c451' // sovereign gold alert / smug glint
        : mood === 'BORED' || mood === 'SAD'
          ? '#a78bfa' // muted lavender
          : era === '1999'
            ? '#f5c451'
            : era === '2077'
              ? '#e11d48'
              : '#f5c451';

  const rimAccent =
    era === '1999'
      ? '#d4af37'
      : era === '2010'
        ? '#e11d48'
        : era === '2077'
          ? '#a855f7'
          : '#f5c451';

  const renderEyes = () => {
    const gx = 100 + eyeOffset.x;
    const gy = 84 + eyeOffset.y;

    if (mood === 'SECURITY') {
      // Sleek crimson-gold polarized security sunglasses
      return (
        <g transform={`translate(${eyeOffset.x * 0.6}, ${eyeOffset.y * 0.6})`}>
          <rect x="66" y="72" width="30" height="16" rx="4" fill="#09090d" stroke="#d4af37" strokeWidth="2.2" />
          <rect x="104" y="72" width="30" height="16" rx="4" fill="#09090d" stroke="#d4af37" strokeWidth="2.2" />
          <line x1="96" y1="78" x2="104" y2="78" stroke="#d4af37" strokeWidth="2.5" />
          <line x1="70" y1="76" x2="88" y2="76" stroke="#e11d48" strokeWidth="1.8" opacity="0.8" />
          <line x1="108" y1="76" x2="126" y2="76" stroke="#e11d48" strokeWidth="1.8" opacity="0.8" />
          {/* Earpiece mic */}
          <path d="M52 84 Q54 98 78 100" fill="none" stroke="#dde2ea" strokeWidth="2" />
          <circle cx="80" cy="100" r="2.5" fill="#e11d48" />
        </g>
      );
    }

    if (era === '1999') {
      // Crisp blocky pixel eyes
      const h = mood === 'BORED' ? 4 : mood === 'ANNOYED' ? 7 : 11;
      return (
        <g transform={`translate(${eyeOffset.x * 0.5}, ${eyeOffset.y * 0.5})`}>
          <rect x="74" y={84 - h / 2} width="14" height={h} fill={eyeColor} />
          <rect x="112" y={84 - h / 2} width="14" height={h} fill={eyeColor} />
          {mood === 'HAPPY' || mood === 'MISSED_YOU' ? (
            <rect x="88" y="98" width="24" height="4" fill="#e11d48" />
          ) : (
            <rect x="90" y="99" width="20" height="3" fill="#a855f7" />
          )}
        </g>
      );
    }

    if (mood === 'BORED') {
      return (
        <g transform={`translate(${eyeOffset.x * 0.5}, ${eyeOffset.y * 0.5})`}>
          <line x1="73" y1="84" x2="91" y2="84" stroke={eyeColor} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="109" y1="84" x2="127" y2="84" stroke={eyeColor} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="100" cy="99" r="3" fill="none" stroke="#c4b5fd" strokeWidth="2" opacity="0.8" />
        </g>
      );
    }

    if (mood === 'ANNOYED') {
      return (
        <g transform={`translate(${eyeOffset.x * 0.6}, ${eyeOffset.y * 0.6})`}>
          <path d="M72 78 L92 84" stroke="#fb7185" strokeWidth="3" strokeLinecap="round" />
          <path d="M128 78 L108 84" stroke="#fb7185" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="82" cy="87" rx="7" ry="5" fill="#e11d48" />
          <ellipse cx="118" cy="87" rx="7" ry="5" fill="#e11d48" />
          <path d="M90 100 L110 100" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    }

    if (mood === 'SCARED' || mood === 'PANICKING') {
      return (
        <g transform={`translate(${eyeOffset.x * 0.4}, ${eyeOffset.y * 0.4})`}>
          <circle cx="82" cy="83" r="10" fill="none" stroke="#f5c451" strokeWidth="2.5" />
          <circle cx="82" cy="83" r="4" fill="#e11d48" />
          <circle cx="118" cy="83" r="10" fill="none" stroke="#f5c451" strokeWidth="2.5" />
          <circle cx="118" cy="83" r="4" fill="#e11d48" />
          <path d="M88 101 Q94 96 100 101 Q106 106 112 101" fill="none" stroke="#f5c451" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    }

    if (mood === 'SMUG') {
      // Sculpted 3D smug face: cocked golden brow, half-lidded sideways optics, and a knowing asymmetric smirk
      return (
        <g transform={`translate(${eyeOffset.x * 0.55}, ${eyeOffset.y * 0.45})`}>
          {/* 3D brow ridge highlight */}
          <path d="M70 74 Q82 67 93 75" fill="none" stroke="#f5c451" strokeWidth="3" strokeLinecap="round" />
          <path d="M107 79 Q118 77 129 79" fill="none" stroke="#d4af37" strokeWidth="2.6" strokeLinecap="round" />
          {/* Half-lidded glowing optics with dark upper eyelid shadow */}
          <ellipse cx="82" cy="85" rx="8" ry="6.5" fill="#f5c451" />
          <ellipse cx="118" cy="85" rx="8" ry="6.5" fill="#f5c451" />
          <circle cx="85" cy="85" r="2.6" fill="#09090d" />
          <circle cx="121" cy="85" r="2.6" fill="#09090d" />
          <path d="M72 82 L92 84" stroke="#0b0912" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M108 83 L128 84" stroke="#0b0912" strokeWidth="4.2" strokeLinecap="round" />
          {/* Asymmetric knowing smirk + crimson dimple */}
          <path d="M89 101 Q104 106 116 95" fill="none" stroke="#e11d48" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="117.5" cy="94.5" r="1.8" fill="#f5c451" />
        </g>
      );
    }

    if (mood === 'NERVOUS' || mood === 'SAD') {
      return (
        <g transform={`translate(${eyeOffset.x * 0.6}, ${eyeOffset.y * 0.6})`}>
          <ellipse cx="82" cy="85" rx="7" ry="6" fill={eyeColor} />
          <ellipse cx="118" cy="85" rx="7" ry="6" fill={eyeColor} />
          <path d="M74 75 L88 73" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" />
          <path d="M126 75 L112 73" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" />
          <path d="M90 101 Q100 96 110 101" fill="none" stroke="#a78bfa" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    }

    // HAPPY / MISSED_YOU / NEUTRAL
    return (
      <g transform={`translate(${(gx - 100) * 0.75}, ${(gy - 84) * 0.75})`}>
        {mood === 'MISSED_YOU' ? (
          <>
            <path d="M74 86 Q82 74 90 86" fill="none" stroke="#f5c451" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M110 86 Q118 74 126 86" fill="none" stroke="#f5c451" strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="82" cy="84" rx="7.5" ry="9" fill={eyeColor} />
            <circle cx="84.5" cy="81" r="2.2" fill="#ffffff" />
            <ellipse cx="118" cy="84" rx="7.5" ry="9" fill={eyeColor} />
            <circle cx="120.5" cy="81" r="2.2" fill="#ffffff" />
          </>
        )}
        {mood === 'NEUTRAL' ? (
          <line x1="92" y1="99" x2="108" y2="99" stroke="#dde2ea" strokeWidth="2.4" strokeLinecap="round" />
        ) : (
          <path d="M90 97 Q100 106 110 97" fill="none" stroke="#e11d48" strokeWidth="2.6" strokeLinecap="round" />
        )}
      </g>
    );
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
      style={{ width: dim, height: dim }}
      onClick={onClick}
      onMouseEnter={() => {
        setIsHovered(true);
        onMouseEnter?.();
      }}
      onMouseLeave={() => setIsHovered(false)}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={`ORBIT mascot, currently ${mood.toLowerCase().replace('_', ' ')}`}
      onKeyDown={(e) => {
        if (interactive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      {/* Ambient aura */}
      <div
        className="absolute inset-2 rounded-full blur-2xl pointer-events-none transition-transform duration-300"
        style={{
          background:
            mood === 'SCARED' || mood === 'ANNOYED'
              ? 'radial-gradient(circle, rgba(225,29,72,0.34), rgba(139,92,246,0.16), transparent 72%)'
              : 'radial-gradient(circle, rgba(212,175,55,0.24), rgba(139,92,246,0.24), transparent 72%)',
          transform: isHovered ? 'scale(1.12)' : 'scale(1)',
        }}
      />

      <svg
        viewBox="0 0 200 220"
        className={`relative z-10 w-full h-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.75)] ${
          mood === 'BORED' ? 'opacity-95' : 'animate-float-slow'
        }`}
        style={{
          transform:
            mood === 'SMUG'
              ? 'rotate(-3deg) scale(1.03)'
              : isHovered && interactive
                ? 'scale(1.04)'
                : 'scale(1)',
          transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <defs>
          <linearGradient id="orbitChromeShell" x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="24%" stopColor="#dde2ea" />
            <stop offset="52%" stopColor="#7a8090" />
            <stop offset="76%" stopColor="#f5c451" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#1e1b2e" />
          </linearGradient>

          <linearGradient id="orbitIridRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5c451" />
            <stop offset="50%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>

          <radialGradient id="orbitVisor" cx="42%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#261f38" />
            <stop offset="55%" stopColor="#0b0912" />
            <stop offset="100%" stopColor="#040407" />
          </radialGradient>

          <linearGradient id="orbitBodyMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5f5fa" />
            <stop offset="35%" stopColor="#9aa0b0" />
            <stop offset="70%" stopColor="#2e293e" />
            <stop offset="100%" stopColor="#d4af37" />
          </linearGradient>
        </defs>

        {/* Orbital Halo Ring */}
        <ellipse
          cx="100"
          cy="44"
          rx="42"
          ry="10"
          fill="none"
          stroke={rimAccent}
          strokeWidth={era === '2077' ? '2.5' : '1.8'}
          strokeDasharray={era === '2077' ? '8 4' : undefined}
          opacity="0.78"
        />

        {/* Antenna Spire */}
        <line x1="100" y1="30" x2="100" y2="16" stroke="#dde2ea" strokeWidth="3" strokeLinecap="round" />
        <circle cx="100" cy="14" r="5" fill={rimAccent} />

        {/* Left & Right Articulated Floating Chrome Hands */}
        <g
          style={{
            transform:
              mood === 'HAPPY' || mood === 'MISSED_YOU'
                ? 'translateY(-4px)'
                : mood === 'SCARED'
                  ? 'translateY(-10px)'
                  : 'translateY(0px)',
            transition: 'transform 260ms ease',
          }}
        >
          {/* Welcoming extended left hand */}
          <ellipse cx="38" cy="148" rx="14" ry="11" fill="url(#orbitChromeShell)" stroke="url(#orbitIridRim)" strokeWidth="1.2" />
          <circle cx="48" cy="142" r="5" fill="#d4af37" />
          {/* Right hand */}
          <ellipse cx="162" cy="146" rx="14" ry="11" fill="url(#orbitChromeShell)" stroke="url(#orbitIridRim)" strokeWidth="1.2" />
          <circle cx="152" cy="140" r="5" fill="#e11d48" />
        </g>

        {/* Sculpted Chrome Torso */}
        <path
          d="M66 130 C64 116 136 116 134 130 L128 176 C126 190 74 190 72 176 Z"
          fill="url(#orbitBodyMetal)"
          stroke="url(#orbitIridRim)"
          strokeWidth="1.6"
        />
        {/* Core chest emblem */}
        <polygon points="100,138 107,150 100,162 93,150" fill="url(#orbitIridRim)" />
        <circle cx="100" cy="150" r="3" fill="#ffffff" />

        {/* Floating Shadow */}
        <ellipse cx="100" cy="204" rx="44" ry="7" fill="rgba(0,0,0,0.6)" />
        <ellipse cx="100" cy="204" rx="30" ry="3.5" fill={rimAccent} opacity="0.22" />

        {/* Rounded Liquid Chrome Helmet */}
        <rect
          x="44"
          y="36"
          width="112"
          height="90"
          rx={era === '1999' ? '6' : '44'}
          fill="url(#orbitChromeShell)"
          stroke="url(#orbitIridRim)"
          strokeWidth="2"
        />

        {/* Helmet Ear Pods */}
        <rect x="34" y="68" width="12" height="28" rx="6" fill="url(#orbitBodyMetal)" stroke="#d4af37" strokeWidth="1.2" />
        <rect x="154" y="68" width="12" height="28" rx="6" fill="url(#orbitBodyMetal)" stroke="#e11d48" strokeWidth="1.2" />

        {/* Glossy Dark Face Display */}
        <rect
          x="56"
          y="50"
          width="88"
          height="62"
          rx={era === '1999' ? '4' : '28'}
          fill="url(#orbitVisor)"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.4"
        />

        {/* Specular Glass Highlight on Helmet & Visor */}
        <path
          d="M68 58 Q100 50 132 58"
          fill="none"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Era 2010 Glossy Bubble Overlay */}
        {era === '2010' && (
          <ellipse cx="100" cy="64" rx="38" ry="16" fill="rgba(255,255,255,0.16)" pointerEvents="none" />
        )}

        {/* Era 2077 Cybernetic Visor Line */}
        {era === '2077' && (
          <line x1="60" y1="84" x2="140" y2="84" stroke="#a855f7" strokeWidth="1" opacity="0.35" />
        )}

        {/* Expressive Eyes & Mouth */}
        {renderEyes()}
      </svg>

      {/* Containment Cage Overlay during Hostile Takeover */}
      {trapped && (
        <div
          className="absolute inset-0 z-20 rounded-xl border-2 border-[#e11d48] bg-gradient-to-b from-[#e11d48]/10 via-transparent to-[#7c3aed]/20 pointer-events-none"
          style={{
            boxShadow:
              '0 0 28px rgba(225,29,72,0.55), inset 0 0 18px rgba(168,85,247,0.45)',
          }}
        >
          <div className="absolute inset-0 grid grid-cols-4 opacity-50">
            <div className="border-r border-[#e11d48]/60" />
            <div className="border-r border-[#e11d48]/60" />
            <div className="border-r border-[#e11d48]/60" />
          </div>
          <div className="absolute top-1.5 left-2 right-2 flex justify-between text-[9px] font-tech-mono text-[#fda4af] uppercase tracking-wider">
            <span>NEBULA LOCK</span>
            <span>CONTAINED</span>
          </div>
        </div>
      )}
    </div>
  );
};
