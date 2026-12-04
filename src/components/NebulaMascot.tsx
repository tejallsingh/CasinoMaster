import React from 'react';

export type NebulaMood = 'SMUG' | 'IRRITATED' | 'SHOCKED' | 'DEFEATED';

interface NebulaMascotProps {
  mood?: NebulaMood;
  size?: number;
  className?: string;
}

export const NebulaMascot: React.FC<NebulaMascotProps> = ({
  mood = 'SMUG',
  size = 160,
  className = '',
}) => {
  const eyeColor =
    mood === 'DEFEATED'
      ? '#6b7280'
      : mood === 'SHOCKED'
        ? '#f5c451'
        : mood === 'IRRITATED'
          ? '#ef4444'
          : '#a855f7';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-label={`Nebula Corp Interviewer VEX-9, mood ${mood.toLowerCase()}`}
    >
      <div
        className="absolute inset-2 rounded-full blur-2xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(220,38,38,0.34), rgba(124,58,237,0.28), transparent 72%)',
        }}
      />
      <svg viewBox="0 0 200 200" className="relative z-10 w-full h-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]">
        <defs>
          <linearGradient id="nebulaObsidian" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3f3f46" />
            <stop offset="45%" stopColor="#14131c" />
            <stop offset="100%" stopColor="#050507" />
          </linearGradient>
          <linearGradient id="nebulaLaser" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="50%" stopColor="#9333ea" />
            <stop offset="100%" stopColor="#d4af37" />
          </linearGradient>
        </defs>

        {/* Angular Monolith Wings */}
        <polygon points="32,68 58,48 58,128 32,108" fill="url(#nebulaObsidian)" stroke="#dc2626" strokeWidth="1.8" />
        <polygon points="168,68 142,48 142,128 168,108" fill="url(#nebulaObsidian)" stroke="#9333ea" strokeWidth="1.8" />

        {/* Hexagonal Executive Head */}
        <polygon
          points="100,22 152,52 146,126 100,150 54,126 48,52"
          fill="url(#nebulaObsidian)"
          stroke="url(#nebulaLaser)"
          strokeWidth="2.4"
        />

        {/* Collar / Suit Shoulders */}
        <polygon points="62,154 138,154 156,190 44,190" fill="#0d0b14" stroke="#dc2626" strokeWidth="1.6" />
        <polygon points="100,154 108,178 100,188 92,178" fill="#dc2626" />

        {/* Visor Slit */}
        <polygon points="64,74 136,74 128,96 72,96" fill="#050507" stroke="#6b21a8" strokeWidth="1.4" />

        {/* Reactive Optics */}
        {mood === 'DEFEATED' ? (
          <>
            <line x1="74" y1="80" x2="90" y2="90" stroke="#9ca3af" strokeWidth="3" />
            <line x1="90" y1="80" x2="74" y2="90" stroke="#9ca3af" strokeWidth="3" />
            <line x1="110" y1="80" x2="126" y2="90" stroke="#9ca3af" strokeWidth="3" />
            <line x1="126" y1="80" x2="110" y2="90" stroke="#9ca3af" strokeWidth="3" />
          </>
        ) : mood === 'SHOCKED' ? (
          <>
            <circle cx="82" cy="85" r="8" fill={eyeColor} />
            <circle cx="118" cy="85" r="8" fill={eyeColor} />
          </>
        ) : mood === 'IRRITATED' ? (
          <>
            <polygon points="72,79 92,86 74,90" fill={eyeColor} />
            <polygon points="128,79 108,86 126,90" fill={eyeColor} />
          </>
        ) : (
          <>
            <rect x="74" y="81" width="16" height="7" rx="2" fill={eyeColor} />
            <rect x="110" y="81" width="16" height="7" rx="2" fill={eyeColor} />
          </>
        )}

        {/* Mouth Bar */}
        <line
          x1="84"
          y1="116"
          x2="116"
          y2={mood === 'SMUG' ? '113' : mood === 'SHOCKED' ? '119' : '116'}
          stroke={mood === 'IRRITATED' ? '#dc2626' : '#a855f7'}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
