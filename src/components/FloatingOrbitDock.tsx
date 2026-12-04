import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EraId, OrbitMood } from '../types';
import { OrbitMascot } from './OrbitMascot';

interface FloatingOrbitDockProps {
  era: EraId;
  mood: OrbitMood;
  line: string;
  onPoke: () => void;
  onHover: () => void;
  takeoverAnimClass?: string;
}

export const FloatingOrbitDock: React.FC<FloatingOrbitDockProps> = ({
  era,
  mood,
  line,
  onPoke,
  onHover,
  takeoverAnimClass = '',
}) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={`fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2 max-w-[280px] pointer-events-none ${takeoverAnimClass}`}
    >
      {!collapsed && (
        <div className="pointer-events-auto cm-card liquid-chrome-panel rounded-2xl px-4 py-3 border border-[#f5c451]/35 shadow-2xl">
          <div className="flex items-center justify-between gap-3 mb-1">
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.18em] text-[#d4af37]">
              ORBIT · {mood.replace('_', ' ')}
            </span>
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Minimize ORBIT speech bubble"
              className="text-[#9ca3af] hover:text-white cursor-pointer"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-[#f5f5fa] leading-relaxed">{line}</p>
        </div>
      )}

      <div className="pointer-events-auto flex items-center gap-2">
        {collapsed && (
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            aria-label="Show ORBIT speech bubble"
            className="px-3 py-1.5 rounded-full cm-card liquid-chrome-panel border border-white/20 text-[11px] font-tech-mono text-[#f5c451] inline-flex items-center gap-1 cursor-pointer"
          >
            <ChevronUp className="w-3.5 h-3.5" />
            <span>ORBIT</span>
          </button>
        )}
        <div className="rounded-full bg-[#09090e]/85 border border-white/15 p-1 backdrop-blur-md shadow-xl">
          <OrbitMascot
            mood={mood}
            era={era}
            size="sm"
            onClick={onPoke}
            onMouseEnter={onHover}
          />
        </div>
      </div>
    </div>
  );
};
