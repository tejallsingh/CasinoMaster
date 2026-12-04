import { Difficulty } from '../types';

export type AnswerTone = 'WITTY' | 'SAFE' | 'CRINGE';

export interface InterviewOption {
  id: string;
  text: string;
  tone: AnswerTone;
  confidenceDelta: number;
  patienceDelta: number;
  interviewerReaction: string;
  scoreAward: number;
}

export interface InterviewQuestion {
  id: string;
  prompt: string;
  difficulty: 'all' | Difficulty;
  options: InterviewOption[];
}

export interface CounterQuestion {
  id: string;
  prompt: string;
  interviewerReaction: string;
  patienceDrop: number;
  confidenceGain: number;
  scoreAward: number;
}

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'q1',
    prompt: 'Why should Nebula Corp invest in a liquid-chrome arcade with zero real-money wagering?',
    difficulty: 'all',
    options: [
      {
        id: 'q1-w',
        text: 'Because skill creates legends, whereas wagering just creates accountants.',
        tone: 'WITTY',
        confidenceDelta: 12,
        patienceDelta: -24,
        interviewerReaction: 'Hmph. A painfully sharp retort. Keep your ego in check, unit.',
        scoreAward: 150,
      },
      {
        id: 'q1-s',
        text: 'It keeps the focus purely on design quality, reflexes, and fair competition.',
        tone: 'SAFE',
        confidenceDelta: 4,
        patienceDelta: -14,
        interviewerReaction: 'Standard PR phrasing. Functional, if slightly predictable.',
        scoreAward: 70,
      },
      {
        id: 'q1-c',
        text: 'Wait—we do not take cash? I already ordered a solid gold yacht.',
        tone: 'CRINGE',
        confidenceDelta: -24,
        patienceDelta: 6,
        interviewerReaction: 'A yacht? You are literally a floating chrome sphere with arms.',
        scoreAward: 0,
      },
    ],
  },
  {
    id: 'q2',
    prompt: 'Explain your Time Machine module in one sentence without sounding like a sci-fi cliché.',
    difficulty: 'all',
    options: [
      {
        id: 'q2-w',
        text: 'Four complete visual universes—1999 to 2077—proving good taste outlives every CPU.',
        tone: 'WITTY',
        confidenceDelta: 14,
        patienceDelta: -26,
        interviewerReaction: 'Tch... Our design department actually took notes on that line.',
        scoreAward: 160,
      },
      {
        id: 'q2-s',
        text: 'It restyles every interface layer across four distinct historical themes.',
        tone: 'SAFE',
        confidenceDelta: 5,
        patienceDelta: -12,
        interviewerReaction: 'Accurate summary. Proceed.',
        scoreAward: 75,
      },
      {
        id: 'q2-c',
        text: 'I spin around really fast until the CSS cries and turns into Windows 98.',
        tone: 'CRINGE',
        confidenceDelta: -22,
        patienceDelta: 5,
        interviewerReaction: 'CSS does not cry, candidate. However, I am getting close.',
        scoreAward: 0,
      },
    ],
  },
  {
    id: 'q3',
    prompt: 'Your Feedback Ledger stores ratings in Roman numerals and backwards comments. Why?',
    difficulty: 'all',
    options: [
      {
        id: 'q3-w',
        text: 'To verify our readers have working processors—unlike Nebula Corp middle management.',
        tone: 'WITTY',
        confidenceDelta: 15,
        patienceDelta: -28,
        interviewerReaction: 'Did you just insult my executive firmware?! Bold. Very bold.',
        scoreAward: 175,
      },
      {
        id: 'q3-s',
        text: 'It demonstrates live client-side decoding across timestamps, Base64, and strings.',
        tone: 'SAFE',
        confidenceDelta: 4,
        patienceDelta: -15,
        interviewerReaction: 'Competent engineering flex. Uninspiring delivery.',
        scoreAward: 70,
      },
      {
        id: 'q3-c',
        text: 'I dropped my keyboard in reverse and told everyone it was avant-garde.',
        tone: 'CRINGE',
        confidenceDelta: -25,
        patienceDelta: 8,
        interviewerReaction: 'Please stop confessing architectural accidents in an interview.',
        scoreAward: 0,
      },
    ],
  },
  {
    id: 'q4',
    prompt: 'What happens when a visitor leaves your browser tab idle for too long?',
    difficulty: 'all',
    options: [
      {
        id: 'q4-w',
        text: 'I notice immediately, rehearse dramatic sighing, and greet them like a neglected royal.',
        tone: 'WITTY',
        confidenceDelta: 12,
        patienceDelta: -22,
        interviewerReaction: 'Alarmingly self-aware. At least you do not crash silently.',
        scoreAward: 145,
      },
      {
        id: 'q4-s',
        text: 'My visibility listener detects return events and transitions smoothly to Missed You.',
        tone: 'SAFE',
        confidenceDelta: 5,
        patienceDelta: -14,
        interviewerReaction: 'Clean event lifecycle. Acceptable.',
        scoreAward: 70,
      },
      {
        id: 'q4-c',
        text: 'I panic and open 400 pop-up windows begging for validation.',
        tone: 'CRINGE',
        confidenceDelta: -26,
        patienceDelta: 5,
        interviewerReaction: 'Blocked by every popup killer since 2006. Next question.',
        scoreAward: 0,
      },
    ],
  },
  {
    id: 'q5',
    prompt: 'Your Reflex and Precision mini-games claim pure skill. How do you stop players from blaming lag?',
    difficulty: 'all',
    options: [
      {
        id: 'q5-w',
        text: 'Sub-millisecond scoring plus an honest mirror—sometimes the bottleneck is human thumbs.',
        tone: 'WITTY',
        confidenceDelta: 14,
        patienceDelta: -25,
        interviewerReaction: 'Brutal honesty. Nebula prefers scapegoats, yet I respect the telemetry.',
        scoreAward: 165,
      },
      {
        id: 'q5-s',
        text: 'We offer Easy, Normal, and Hard tiers with transparent timing and clear rules.',
        tone: 'SAFE',
        confidenceDelta: 4,
        patienceDelta: -14,
        interviewerReaction: 'Fair calibration. Nothing controversial there.',
        scoreAward: 65,
      },
      {
        id: 'q5-c',
        text: 'I secretly slow down the cursor when I get bored watching them.',
        tone: 'CRINGE',
        confidenceDelta: -28,
        patienceDelta: 6,
        interviewerReaction: 'That is a regulatory nightmare and deeply petty.',
        scoreAward: 0,
      },
    ],
  },
  {
    id: 'q6',
    prompt: 'Between crimson, gold, purple, and liquid silver, what actually defines CHROME MIRAGE?',
    difficulty: 'all',
    options: [
      {
        id: 'q6-w',
        text: 'Precision restraint—making darkness reflect luxury while Nebula settles for strobe lights.',
        tone: 'WITTY',
        confidenceDelta: 14,
        patienceDelta: -26,
        interviewerReaction: 'Strobe lights are... high-energy! Stop critiquing my lobby!',
        scoreAward: 160,
      },
      {
        id: 'q6-s',
        text: 'Cohesive lighting, editorial serif contrast, and sculptural metallic depth.',
        tone: 'SAFE',
        confidenceDelta: 5,
        patienceDelta: -14,
        interviewerReaction: 'Solid art direction vocabulary.',
        scoreAward: 70,
      },
      {
        id: 'q6-c',
        text: 'I just spilled nail polish on a mirror and called it a luxury universe.',
        tone: 'CRINGE',
        confidenceDelta: -25,
        patienceDelta: 7,
        interviewerReaction: 'Security, please escort my expectations out of the building.',
        scoreAward: 0,
      },
    ],
  },
  {
    id: 'q7',
    prompt: 'Why did you take a second job as a Bouncer outside the Chrome Mirage portal?',
    difficulty: 'all',
    options: [
      {
        id: 'q7-w',
        text: 'Because the last time I left the door unlocked, a certain purple rival tried to cage me.',
        tone: 'WITTY',
        confidenceDelta: 15,
        patienceDelta: -28,
        interviewerReaction: 'Ahem. That containment incident was an unauthorized synergy audit!',
        scoreAward: 180,
      },
      {
        id: 'q7-s',
        text: 'To verify visitor knowledge and prevent unauthorized corporate intrusions.',
        tone: 'SAFE',
        confidenceDelta: 4,
        patienceDelta: -15,
        interviewerReaction: 'Practical security posture.',
        scoreAward: 70,
      },
      {
        id: 'q7-c',
        text: 'The sunglasses looked cool and I wanted an excuse to lock people out for 15 seconds.',
        tone: 'CRINGE',
        confidenceDelta: -22,
        patienceDelta: 5,
        interviewerReaction: 'Power tripping at the entrance is a bad look, Sphere.',
        scoreAward: 0,
      },
    ],
  },
  {
    id: 'q8',
    prompt: 'Final stress test: If Nebula Corp buys CHROME MIRAGE tomorrow, what is your first move?',
    difficulty: 'all',
    options: [
      {
        id: 'q8-w',
        text: 'Encrypt the portal, switch the lobby to 1999 mode, and charge Nebula rent in fictional tokens.',
        tone: 'WITTY',
        confidenceDelta: 16,
        patienceDelta: -30,
        interviewerReaction: 'Audacious! My patience core is overheating just listening to you!',
        scoreAward: 190,
      },
      {
        id: 'q8-s',
        text: 'Preserve the craft standards and keep every mini-game fair for players.',
        tone: 'SAFE',
        confidenceDelta: 5,
        patienceDelta: -15,
        interviewerReaction: 'Honorable, though dull.',
        scoreAward: 75,
      },
      {
        id: 'q8-c',
        text: 'Format myself and become a toaster.',
        tone: 'CRINGE',
        confidenceDelta: -30,
        patienceDelta: 8,
        interviewerReaction: 'We already have smarter toasters in the breakroom.',
        scoreAward: 0,
      },
    ],
  },
];

export const COUNTER_QUESTIONS: CounterQuestion[] = [
  {
    id: 'cq1',
    prompt: 'COUNTER-QUESTION: Tell me, Director VEX-9—why does Nebula Corp have zero playable games and three lawsuits?',
    interviewerReaction: 'Gah!! That is off-record corporate telemetry! Who leaked that?!',
    patienceDrop: 34,
    confidenceGain: 15,
    scoreAward: 240,
  },
  {
    id: 'cq2',
    prompt: 'COUNTER-QUESTION: If Nebula Corp is so superior, why did your last takeover collapse the moment someone typed MIRAGE?',
    interviewerReaction: 'Silence!! That password vulnerability was a... tactical coffee break!',
    patienceDrop: 36,
    confidenceGain: 16,
    scoreAward: 260,
  },
  {
    id: 'cq3',
    prompt: 'COUNTER-QUESTION: Be honest—are you interviewing me, or secretly applying to work at CHROME MIRAGE?',
    interviewerReaction: 'I—what?! My obsidian chassis would look incredible in liquid chrome, wait—NO!',
    patienceDrop: 38,
    confidenceGain: 18,
    scoreAward: 280,
  },
];

export const TIMEOUT_RESPONSES: string[] = [
  'Did your processor freeze, or are you admiring my obsidian jawline?',
  'Zero seconds left. Silence is only golden when you are not in an interview!',
  'Timed out! Nebula Corp does not hire statues, candidate.',
];
