import React, { useMemo, useState } from 'react';
import { Sparkles, CheckCircle2, AlertTriangle, RotateCcw } from 'lucide-react';
import { EraId, OrbitMood } from '../types';
import { OrbitMascot } from './OrbitMascot';
import { soundEngine } from '../utils/sound';

interface RoastFormSectionProps {
  era: EraId;
  roastClears: number;
  onOrbitFeedback: (mood: OrbitMood, message: string) => void;
  onFormPassed: (points: number) => void;
}

interface FormValues {
  callsign: string;
  email: string;
  phone: string;
  skillLevel: string;
  visitDate: string;
}

interface ValidationIssue {
  field: keyof FormValues;
  roast: string;
}

const COMPLIMENTS = [
  'Immaculate form discipline. Zero typos, future-proof date, crisp digits—welcome to the VIP Chrome Lounge!',
  'I tried to find a flaw and my sarcasm module came up empty. Approved with full chrome honors!',
  'Rare sight: someone who actually reads format instructions. Enjoy your VIP pass!',
];

function getTodayIsoLocal(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function validateRoastForm(values: FormValues): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  // 1. Callsign: empty, too short, too long
  const handle = values.callsign.trim();
  if (!handle) {
    issues.push({
      field: 'callsign',
      roast:
        'A blank callsign? Stealth mode works better when you actually have a name. Type at least 3 characters.',
    });
  } else if (handle.length < 3) {
    issues.push({
      field: 'callsign',
      roast:
        'Two characters or fewer is barely a sneeze, let alone a legend. Stretch your callsign to at least 3 characters.',
    });
  } else if (handle.length > 18) {
    issues.push({
      field: 'callsign',
      roast:
        'Whoa, that callsign needs its own postal code. Trim it down to 18 characters or fewer.',
    });
  }

  // 2. Email: empty & wrong format
  const email = values.email.trim();
  if (!email) {
    issues.push({
      field: 'email',
      roast:
        'An empty email box cannot receive high-score dispatches. Enter an address like name@example.com.',
    });
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    issues.push({
      field: 'email',
      roast:
        "That's not an email, that's a cry for help. Try a real format like name@example.com.",
    });
  }

  // 3. Phone: empty & wrong format
  const phone = values.phone.trim();
  const digitsOnly = phone.replace(/\D/g, '');
  if (!phone) {
    issues.push({
      field: 'phone',
      roast:
        'Zero phone digits? Carrier pigeons are banned in the chrome vault. Enter a 10-digit number like 9876543210.',
    });
  } else if (!/^[+\d\s()-]+$/.test(phone) || digitsOnly.length < 10 || digitsOnly.length > 15) {
    issues.push({
      field: 'phone',
      roast:
        'That phone number looks like a haunted Wi-Fi password. Enter 10 to 15 clean digits like 9876543210.',
    });
  }

  // 4. Skill Level: empty & number out of range
  const rawSkill = values.skillLevel.trim();
  const parsedSkill = Number(rawSkill);
  if (!rawSkill || Number.isNaN(parsedSkill)) {
    issues.push({
      field: 'skillLevel',
      roast:
        'Leaving your skill rating blank is suspiciously mysterious. Enter a number between 1 and 100.',
    });
  } else if (parsedSkill < 1) {
    issues.push({
      field: 'skillLevel',
      roast:
        'Zero or negative skill? Even Nebula Corp interns start at 1. Enter a number from 1 to 100.',
    });
  } else if (parsedSkill > 100) {
    issues.push({
      field: 'skillLevel',
      roast:
        'Rating yourself above 100? Calm down, grandmaster—dial it back inside the 1 to 100 range.',
    });
  }

  // 5. Reservation Date: empty & date in the past
  const dateStr = values.visitDate.trim();
  const todayIso = getTodayIsoLocal();
  if (!dateStr) {
    issues.push({
      field: 'visitDate',
      roast:
        'No visit date selected—are you arriving outside linear time? Pick today or a future date.',
    });
  } else if (dateStr < todayIso) {
    issues.push({
      field: 'visitDate',
      roast:
        "Booking yesterday's reservation? Even our Time Machine refuses retroactive VIP passes. Pick today or a future date.",
    });
  }

  return issues;
}

export const RoastFormSection: React.FC<RoastFormSectionProps> = ({
  era,
  roastClears,
  onOrbitFeedback,
  onFormPassed,
}) => {
  const [values, setValues] = useState<FormValues>({
    callsign: '',
    email: '',
    phone: '',
    skillLevel: '',
    visitDate: '',
  });
  const [hasInteracted, setHasInteracted] = useState(false);
  const [submittedPass, setSubmittedPass] = useState<FormValues | null>(null);
  const [localMood, setLocalMood] = useState<OrbitMood>('HAPPY');
  const [speechText, setSpeechText] = useState<string>(
    'Go ahead—fill out your VIP Chrome Pass. Make one mistake and watch my smug circuits light up.'
  );

  const issues = useMemo(() => validateRoastForm(values), [values]);
  const issueByField = useMemo(() => {
    const map: Partial<Record<keyof FormValues, string>> = {};
    for (const issue of issues) {
      if (!map[issue.field]) map[issue.field] = issue.roast;
    }
    return map;
  }, [issues]);

  const applyLiveCheck = (nextValues: FormValues, forceShow = false) => {
    const nextIssues = validateRoastForm(nextValues);
    if (nextIssues.length > 0 && (hasInteracted || forceShow)) {
      const firstRoast = nextIssues[0].roast;
      setLocalMood('SMUG');
      setSpeechText(firstRoast);
      onOrbitFeedback('SMUG', firstRoast);
    } else if (nextIssues.length === 0 && (hasInteracted || forceShow)) {
      const readyLine = 'Looking sharp so far! Hit Verify Pass to make it official.';
      setLocalMood('HAPPY');
      setSpeechText(readyLine);
      onOrbitFeedback('HAPPY', readyLine);
    }
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (submittedPass) setSubmittedPass(null);
    if (hasInteracted) {
      applyLiveCheck(nextValues);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasInteracted(true);
    const currentIssues = validateRoastForm(values);

    if (currentIssues.length > 0) {
      soundEngine.playError();
      const firstRoast = currentIssues[0].roast;
      setLocalMood('SMUG');
      setSpeechText(firstRoast);
      onOrbitFeedback('SMUG', firstRoast);
      setSubmittedPass(null);
      return;
    }

    soundEngine.playVictory();
    const compliment = COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)];
    setLocalMood('HAPPY');
    setSpeechText(compliment);
    onOrbitFeedback('HAPPY', compliment);
    setSubmittedPass(values);
    onFormPassed(roastClears === 0 ? 10 : 0);
  };

  const handleReset = () => {
    soundEngine.playClick();
    setValues({
      callsign: '',
      email: '',
      phone: '',
      skillLevel: '',
      visitDate: '',
    });
    setHasInteracted(false);
    setSubmittedPass(null);
    setLocalMood('HAPPY');
    const resetLine = 'Clean slate. Let us see if your next draft survives my inspection.';
    setSpeechText(resetLine);
    onOrbitFeedback('HAPPY', resetLine);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="font-tech-mono text-xs uppercase tracking-[0.22em] text-[#e11d48]">
            Final Drop · Worth Up to 10 Points
          </p>
          <h1 className="font-display-serif text-4xl sm:text-5xl font-bold text-white">
            Roast My Form
          </h1>
          <p className="max-w-2xl text-sm text-[#cbd5e1] leading-relaxed">
            Apply for your VIP Chrome Lounge pass below. Every validation slip triggers ORBIT’s 3D smug critique—with a clear fix—until every field passes cleanly.
          </p>
        </div>

        <div className="font-tech-mono text-xs text-[#f5c451]">
          {roastClears > 0 ? 'VIP Clearance Awarded (+10 pts)' : 'Reward Available: +10 pts'}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: ORBIT Live Speech Bubble & 3D SMUG / HAPPY Mascot */}
        <div className="lg:col-span-5 cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center space-y-5 lg:sticky lg:top-24">
          <OrbitMascot mood={localMood} era={era} size="xl" interactive={false} />

          <div
            className={`w-full rounded-2xl p-5 border text-left transition-colors ${
              localMood === 'SMUG'
                ? 'bg-[#dc2626]/15 border-[#e11d48]/60 text-[#ffe4e6]'
                : submittedPass
                  ? 'bg-[#d4af37]/15 border-[#f5c451]/70 text-[#fef3c7]'
                  : 'bg-black/55 border-white/15 text-[#f5f5fa]'
            }`}
            aria-live="polite"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-tech-mono text-[11px] uppercase tracking-[0.2em] text-[#f5c451]">
                ORBIT · Mood: {localMood}
              </span>
              {localMood === 'SMUG' && hasInteracted && (
                <span className="font-tech-mono text-[11px] text-[#fb7185]">
                  {issues.length} {issues.length === 1 ? 'error' : 'errors'}
                </span>
              )}
            </div>
            <p className="text-sm sm:text-base leading-relaxed font-medium">“{speechText}”</p>
          </div>

          {submittedPass && (
            <div className="w-full rounded-xl p-4 bg-gradient-to-br from-[#d4af37]/20 via-[#8b5cf6]/15 to-black/60 border border-[#f5c451]/50 text-left space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-tech-mono uppercase tracking-wider text-[#f5c451]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified VIP Pass</span>
              </div>
              <p className="text-sm font-semibold text-white">{submittedPass.callsign}</p>
              <p className="text-xs text-[#cbd5e1] font-tech-mono">
                {submittedPass.email} · {submittedPass.phone}
              </p>
              <p className="text-xs text-[#a855f7] font-tech-mono">
                Skill Tier {submittedPass.skillLevel}/100 · Arrival {submittedPass.visitDate}
              </p>
            </div>
          )}
        </div>

        {/* RIGHT: Multi-Check Validation Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 cm-card liquid-chrome-panel rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h2 className="font-display-serif text-2xl sm:text-3xl font-semibold text-white">
              VIP Lounge Entry Form
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-tech-mono uppercase tracking-wider text-[#9ca3af] hover:text-[#f5c451] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>

          {/* Field 1: Callsign */}
          <div className="space-y-1.5">
            <label htmlFor="roast-callsign" className="block text-xs font-tech-mono uppercase tracking-wider text-[#dde2ea]">
              1. Arcade Callsign (3–18 characters)
            </label>
            <input
              id="roast-callsign"
              type="text"
              value={values.callsign}
              onChange={(e) => handleFieldChange('callsign', e.target.value)}
              placeholder="e.g. ChromeValkyrie"
              className={`w-full px-4 py-3 rounded-xl bg-black/60 border text-sm text-white placeholder:text-[#6b7280] focus:outline-none transition-colors ${
                hasInteracted && issueByField.callsign
                  ? 'border-[#e11d48]'
                  : 'border-white/20 focus:border-[#f5c451]'
              }`}
            />
            {hasInteracted && issueByField.callsign && (
              <p className="text-xs text-[#fda4af] flex items-start gap-1.5 pt-0.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#e11d48]" />
                <span>{issueByField.callsign}</span>
              </p>
            )}
          </div>

          {/* Field 2: Email */}
          <div className="space-y-1.5">
            <label htmlFor="roast-email" className="block text-xs font-tech-mono uppercase tracking-wider text-[#dde2ea]">
              2. Dispatch Email
            </label>
            <input
              id="roast-email"
              type="email"
              value={values.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              placeholder="e.g. name@example.com"
              className={`w-full px-4 py-3 rounded-xl bg-black/60 border text-sm text-white placeholder:text-[#6b7280] focus:outline-none transition-colors ${
                hasInteracted && issueByField.email
                  ? 'border-[#e11d48]'
                  : 'border-white/20 focus:border-[#f5c451]'
              }`}
            />
            {hasInteracted && issueByField.email && (
              <p className="text-xs text-[#fda4af] flex items-start gap-1.5 pt-0.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#e11d48]" />
                <span>{issueByField.email}</span>
              </p>
            )}
          </div>

          {/* Field 3: Phone */}
          <div className="space-y-1.5">
            <label htmlFor="roast-phone" className="block text-xs font-tech-mono uppercase tracking-wider text-[#dde2ea]">
              3. Comms Phone (10–15 digits)
            </label>
            <input
              id="roast-phone"
              type="tel"
              value={values.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
              placeholder="e.g. 9876543210"
              className={`w-full px-4 py-3 rounded-xl bg-black/60 border text-sm text-white placeholder:text-[#6b7280] focus:outline-none transition-colors ${
                hasInteracted && issueByField.phone
                  ? 'border-[#e11d48]'
                  : 'border-white/20 focus:border-[#f5c451]'
              }`}
            />
            {hasInteracted && issueByField.phone && (
              <p className="text-xs text-[#fda4af] flex items-start gap-1.5 pt-0.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#e11d48]" />
                <span>{issueByField.phone}</span>
              </p>
            )}
          </div>

          {/* Fields 4 & 5: Skill Range & Future Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="roast-skill" className="block text-xs font-tech-mono uppercase tracking-wider text-[#dde2ea]">
                4. Skill Rating (1–100)
              </label>
              <input
                id="roast-skill"
                type="number"
                value={values.skillLevel}
                onChange={(e) => handleFieldChange('skillLevel', e.target.value)}
                placeholder="e.g. 85"
                className={`w-full px-4 py-3 rounded-xl bg-black/60 border text-sm text-white placeholder:text-[#6b7280] focus:outline-none transition-colors ${
                  hasInteracted && issueByField.skillLevel
                    ? 'border-[#e11d48]'
                    : 'border-white/20 focus:border-[#f5c451]'
                }`}
              />
              {hasInteracted && issueByField.skillLevel && (
                <p className="text-xs text-[#fda4af] flex items-start gap-1.5 pt-0.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#e11d48]" />
                  <span>{issueByField.skillLevel}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="roast-date" className="block text-xs font-tech-mono uppercase tracking-wider text-[#dde2ea]">
                5. Visit Date (Today or Future)
              </label>
              <input
                id="roast-date"
                type="date"
                value={values.visitDate}
                onChange={(e) => handleFieldChange('visitDate', e.target.value)}
                className={`w-full px-4 py-3 rounded-xl bg-black/60 border text-sm text-white focus:outline-none transition-colors ${
                  hasInteracted && issueByField.visitDate
                    ? 'border-[#e11d48]'
                    : 'border-white/20 focus:border-[#f5c451]'
                }`}
              />
              {hasInteracted && issueByField.visitDate && (
                <p className="text-xs text-[#fda4af] flex items-start gap-1.5 pt-0.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#e11d48]" />
                  <span>{issueByField.visitDate}</span>
                </p>
              )}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              className="chrome-cta-btn px-7 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-[0.16em] text-white inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#f5c451]" />
              <span>Verify VIP Pass</span>
            </button>

            <span className="text-xs font-tech-mono text-[#9ca3af]">
              5 checks active · Roast + fix mode
            </span>
          </div>
        </form>
      </div>
    </section>
  );
};
