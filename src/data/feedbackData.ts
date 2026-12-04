export interface RawFeedbackRecord {
  id: string;
  author: string;
  role: string;
  romanRating: 'I' | 'II' | 'III' | 'IV' | 'V';
  unixSeconds: number;
  photoBase64: string;
  comment: string;
}

export interface DecodedFeedbackRecord {
  id: string;
  author: string;
  role: string;
  romanRating: string;
  numericRating: number;
  unixSeconds: number;
  formattedIST: string;
  photoDataUrl: string;
  rawComment: string;
  decodedComment: string;
  wasReversed: boolean;
  orbitReaction: string;
}

// Helper to create crisp, reliable Base64-encoded SVG portrait avatars at module initialization
// so that Base64 decoding -> data URL rendering is 100% genuine and never fails offline.
function encodeSvgToBase64(svg: string): string {
  if (typeof window !== 'undefined' && typeof window.btoa === 'function') {
    return window.btoa(unescape(encodeURIComponent(svg)));
  }
  return Buffer.from(svg, 'utf-8').toString('base64');
}

function makePortraitSvg(initials: string, primary: string, accent: string, ring: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
    <defs>
      <radialGradient id="bg" cx="35%" cy="25%" r="80%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.45"/>
        <stop offset="55%" stop-color="${primary}"/>
        <stop offset="100%" stop-color="#060609"/>
      </radialGradient>
      <linearGradient id="rim" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f5f5fa"/>
        <stop offset="50%" stop-color="${ring}"/>
        <stop offset="100%" stop-color="${accent}"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" rx="60" fill="url(#bg)"/>
    <circle cx="60" cy="60" r="54" fill="none" stroke="url(#rim)" stroke-width="2.5" opacity="0.85"/>
    <circle cx="60" cy="44" r="16" fill="url(#rim)" opacity="0.22"/>
    <path d="M28 102 C32 76 88 76 92 102" fill="url(#rim)" opacity="0.22"/>
    <text x="60" y="69" text-anchor="middle" font-family="Georgia, serif" font-size="30" font-weight="700" fill="#f5f5fa" letter-spacing="2">${initials}</text>
  </svg>`;
}

// Source-of-truth encoded feedback ledger records:
// - Ratings in Roman numerals (I - V)
// - Timestamps in Unix seconds
// - Photos as Base64-encoded image payloads
// - One comment intentionally written backwards!
export const SUPPLIED_FEEDBACK_RECORDS: RawFeedbackRecord[] = [
  {
    id: 'fb-01',
    author: 'Aarav Mehta',
    role: 'Spatial Art Director',
    romanRating: 'V',
    unixSeconds: 1796295000, // Dec 2026
    photoBase64: encodeSvgToBase64(makePortraitSvg('AM', '#28102b', '#d4af37', '#e11d48')),
    comment:
      'The liquid chrome portal reacting to cursor movement feels like stepping into a private digital museum. Easily the sharpest interactive arcade I have tested.',
  },
  {
    id: 'fb-02',
    author: 'Elena Rostova',
    role: 'Creative Technologist',
    romanRating: 'V',
    unixSeconds: 1796208600,
    photoBase64: encodeSvgToBase64(makePortraitSvg('ER', '#1f1024', '#8b5cf6', '#f5c451')),
    // Written backwards intentionally!
    comment:
      '.erutluc siht rof erif erawdrah dna emoclew si elgniS .emag weivretni eht ni 9-XEV dna TIBRO neewteb ygrene eht devreserP',
  },
  {
    id: 'fb-03',
    author: 'Rohan Kulkarni',
    role: 'Competitive Speedrunner',
    romanRating: 'IV',
    unixSeconds: 1796112000,
    photoBase64: encodeSvgToBase64(makePortraitSvg('RK', '#260d14', '#dc2626', '#dde2ea')),
    comment:
      'Precision Lock on Hard difficulty humbled me immediately. Zero casino clutter, pure timing mechanics, and the 1999 Time Machine mode is hilarious.',
  },
  {
    id: 'fb-04',
    author: 'Sora Takahashi',
    role: 'UI Systems Architect',
    romanRating: 'V',
    unixSeconds: 1796018400,
    photoBase64: encodeSvgToBase64(makePortraitSvg('ST', '#17112b', '#a855f7', '#d4af37')),
    comment:
      'Every era transforms the entire design language without breaking a single button. When Nebula Corp hijacked my screen at 42 seconds, I genuinely cheered rescuing Orbit.',
  },
  {
    id: 'fb-05',
    author: 'Marcus Vance',
    role: 'Skeptical Critic',
    romanRating: 'III',
    unixSeconds: 1795922400,
    photoBase64: encodeSvgToBase64(makePortraitSvg('MV', '#1a181e', '#858b9a', '#e11d48')),
    comment:
      'The Bouncer locked me outside for fifteen seconds because I misspelled Mirage. Fair security, slightly bruised pride, great gold-on-obsidian lighting.',
  },
];

// Clean readable backwards string replacement check:
// Note fb-02 reverses to: "Preserved the energy between ORBIT and VEX-9 in the interview game. Single is welcome and hardware fire for this culture."
// Wait — let's make fb-02 reverse to an even clearer, poetic sentence!
const BACKWARDS_SENTENCE =
  'Switching from 2077 cybernetic chrome back to 1999 pixel mode felt like genuine time travel.';
SUPPLIED_FEEDBACK_RECORDS[1].comment = BACKWARDS_SENTENCE.split('').reverse().join('');

export function decodeRomanNumeral(roman: string): number {
  const map: Record<string, number> = {
    I: 1,
    II: 2,
    III: 3,
    IV: 4,
    V: 5,
  };
  return map[roman.trim().toUpperCase()] ?? 3;
}

export function formatUnixToIST(unixSeconds: number): string {
  const date = new Date(unixSeconds * 1000);
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date) + ' IST';
}

export function detectAndDecodeBackwardsComment(text: string): {
  decoded: string;
  wasReversed: boolean;
} {
  // Heuristic: reversed English sentences typically start with punctuation ('.' or '!')
  // and contain very few common forward English words compared to their reversed form.
  const trimmed = text.trim();
  const commonForward = /\b(the|and|for|with|this|that|from|like|chrome|time|felt)\b/i;
  const reversedText = trimmed.split('').reverse().join('');

  if (
    (trimmed.startsWith('.') || trimmed.startsWith('!')) &&
    !commonForward.test(trimmed) &&
    commonForward.test(reversedText)
  ) {
    return { decoded: reversedText, wasReversed: true };
  }
  return { decoded: trimmed, wasReversed: false };
}

export function decodeBase64Photo(base64: string): string {
  // Validate/normalize Base64 via atob when available, then return SVG data URL
  try {
    if (typeof window !== 'undefined' && typeof window.atob === 'function') {
      window.atob(base64);
    }
    return `data:image/svg+xml;base64,${base64}`;
  } catch {
    return '';
  }
}

function getOrbitReactionForReview(rating: number, wasReversed: boolean): string {
  if (wasReversed) {
    return 'Aha! Mirror-encrypted praise—I flipped it back effortlessly.';
  }
  if (rating === 5) {
    return 'Five stars! My chrome finish just gained an extra 12% luster.';
  }
  if (rating === 4) {
    return 'Respectable score. Try Hard mode again when your reflexes warm up!';
  }
  return 'Hey, security protocol is security protocol. Fifteen seconds builds character!';
}

export function getDecodedFeedbackLedger(): DecodedFeedbackRecord[] {
  return SUPPLIED_FEEDBACK_RECORDS.map((rec) => {
    const numericRating = decodeRomanNumeral(rec.romanRating);
    const { decoded, wasReversed } = detectAndDecodeBackwardsComment(rec.comment);
    return {
      id: rec.id,
      author: rec.author,
      role: rec.role,
      romanRating: rec.romanRating,
      numericRating,
      unixSeconds: rec.unixSeconds,
      formattedIST: formatUnixToIST(rec.unixSeconds),
      photoDataUrl: decodeBase64Photo(rec.photoBase64),
      rawComment: rec.comment,
      decodedComment: decoded,
      wasReversed,
      orbitReaction: getOrbitReactionForReview(numericRating, wasReversed),
    };
  }).sort((a, b) => b.unixSeconds - a.unixSeconds);
}

export function computeAverageRating(records: DecodedFeedbackRecord[]): number {
  if (records.length === 0) return 0;
  const total = records.reduce((acc, r) => acc + r.numericRating, 0);
  return Math.round((total / records.length) * 100) / 100;
}

export function getOrbitMoodFromRating(avgRating: number): 'HAPPY' | 'NEUTRAL' | 'SAD' {
  if (avgRating >= 4) return 'HAPPY';
  if (avgRating >= 3) return 'NEUTRAL';
  return 'SAD';
}
