import React, { useMemo, useState } from 'react';
import { Star, Code2, RefreshCw } from 'lucide-react';
import {
  computeAverageRating,
  getDecodedFeedbackLedger,
  getOrbitMoodFromRating,
} from '../data/feedbackData';
import { EraId } from '../types';
import { OrbitMascot } from './OrbitMascot';
import { soundEngine } from '../utils/sound';

interface FeedbackSectionProps {
  era: EraId;
}

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({ era }) => {
  const [showRawEncoding, setShowRawEncoding] = useState(false);

  const records = useMemo(() => getDecodedFeedbackLedger(), []);
  const averageRating = useMemo(() => computeAverageRating(records), [records]);
  const orbitMood = useMemo(() => getOrbitMoodFromRating(averageRating), [averageRating]);

  const moodCaption =
    orbitMood === 'HAPPY'
      ? 'Average >= 4.0 — ORBIT is beaming with chrome pride.'
      : orbitMood === 'NEUTRAL'
        ? 'Average between 3.0 and 4.0 — ORBIT is calmly analyzing notes.'
        : 'Average below 3.0 — ORBIT is pouting in low-luster mode.';

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-10">
      {/* Editorial Archive Header + Dynamic Rating Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-9 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="font-tech-mono text-xs uppercase tracking-[0.22em] text-[#d4af37]">
              Drop 5 · Decoded Editorial Archive
            </p>
            <h1 className="font-display-serif text-4xl sm:text-5xl font-bold text-white">
              The Feedback Ledger
            </h1>
            <p className="max-w-2xl text-sm text-[#cbd5e1] leading-relaxed">
              Every dispatch in this archive is decoded live in JavaScript from Roman numeral ratings, Unix seconds converted to Indian Standard Time, Base64 portrait payloads, and mirror-reversed commentary—sorted newest first.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-4">
              <div>
                <p className="font-tech-mono text-[11px] uppercase text-[#9ca3af]">
                  Dynamic Average Rating
                </p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="font-tech-mono text-3xl font-bold text-[#f5c451]">
                    {averageRating.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-1" aria-label={`Average ${averageRating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`w-4 h-4 ${
                          n <= Math.round(averageRating)
                            ? 'text-[#f5c451] fill-[#f5c451]'
                            : 'text-[#4b5563]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="hidden sm:block w-36">
                <div className="h-2 rounded-full bg-black/60 border border-white/15 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#e11d48] via-[#a855f7] to-[#f5c451]"
                    style={{ width: `${(averageRating / 5) * 100}%` }}
                  />
                </div>
                <p className="font-tech-mono text-[10px] text-[#9ca3af] mt-1">
                  {records.length} verified records
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowRawEncoding((v) => !v);
              }}
              className="px-4 py-2 rounded-xl border border-white/20 bg-white/[0.04] hover:border-[#f5c451] text-xs font-tech-mono uppercase tracking-wider text-[#dde2ea] inline-flex items-center gap-2 cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5 text-[#a855f7]" />
              <span>{showRawEncoding ? 'Hide Raw Payloads' : 'Inspect Raw Encoded Data'}</span>
            </button>
          </div>
        </div>

        {/* Dynamic Mascot Sentiment Card */}
        <div className="lg:col-span-4 cm-card liquid-chrome-panel rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3">
          <OrbitMascot mood={orbitMood} era={era} size="md" interactive={false} />
          <div>
            <p className="font-tech-mono text-[11px] uppercase tracking-[0.2em] text-[#a855f7]">
              ORBIT Ledger Mood: {orbitMood}
            </p>
            <p className="text-xs text-[#cbd5e1] mt-1 leading-relaxed">{moodCaption}</p>
          </div>
        </div>
      </div>

      {/* Decoded Review Cards (Newest First) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {records.map((rec) => (
          <article
            key={rec.id}
            className="cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              {/* Author + Base64 Decoded Photo + IST Timestamp */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-[#f5c451]/45 bg-[#120d1d] shrink-0">
                    {rec.photoDataUrl ? (
                      <img
                        src={rec.photoDataUrl}
                        alt={`${rec.author} decoded Base64 portrait`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-display-serif text-sm text-white">
                        {rec.author.slice(0, 2)}
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-white">{rec.author}</h2>
                    <p className="text-xs text-[#9ca3af]">
                      {rec.role} · {rec.formattedIST}
                    </p>
                  </div>
                </div>

                {/* Star Rating + Decoded Roman Numeral */}
                <div className="text-right shrink-0">
                  <div className="flex items-center gap-0.5 justify-end">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= rec.numericRating
                            ? 'text-[#f5c451] fill-[#f5c451]'
                            : 'text-[#4b5563]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="font-tech-mono text-[10px] text-[#9ca3af] mt-1">
                    {rec.romanRating} ({rec.numericRating}/5)
                  </p>
                </div>
              </div>

              {/* Reversed Detection Notice */}
              {rec.wasReversed && (
                <div className="inline-flex items-center gap-1.5 text-[11px] font-tech-mono text-[#a855f7]">
                  <RefreshCw className="w-3 h-3" />
                  <span>Backwards comment detected and automatically reversed</span>
                </div>
              )}

              {/* Decoded Prose */}
              <p className="text-sm sm:text-base text-[#f5f5fa] leading-relaxed">
                “{rec.decodedComment}”
              </p>

              {/* Optional Raw Encoded Inspection */}
              {showRawEncoding && (
                <div className="p-3 rounded-xl bg-black/60 border border-white/10 font-tech-mono text-[11px] text-[#9ca3af] space-y-1 break-all">
                  <div>Roman: {rec.romanRating} · Unix: {rec.unixSeconds}</div>
                  <div>Base64 Header: {rec.photoDataUrl.slice(0, 46)}...</div>
                  <div>Raw Text: {rec.rawComment}</div>
                </div>
              )}
            </div>

            {/* Individual ORBIT Reaction */}
            <div className="pt-4 border-t border-white/10 flex items-start gap-2.5 text-xs text-[#cbd5e1]">
              <span className="font-tech-mono uppercase tracking-wider text-[#d4af37] shrink-0">
                ORBIT:
              </span>
              <span className="italic">{rec.orbitReaction}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
