export interface BouncerRiddle {
  id: string;
  question: string;
  hint: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  quickChoices: string[];
}

export const BOUNCER_RIDDLES: BouncerRiddle[] = [
  {
    id: 'riddle-orbit',
    question:
      'After that Nebula Corp stunt, I took a second job at the velvet rope. Prove you belong: I circle stars, guard this portal in shades, and panic during interviews. What is my name?',
    hint: 'Four letters? No, five. Think planetary paths.',
    acceptedAnswers: ['orbit', 'o.r.b.i.t', 'mascot orbit'],
    displayAnswer: 'ORBIT',
    quickChoices: ['ORBIT', 'VEX-9', 'NEXUS', 'QUARTZ'],
  },
  {
    id: 'riddle-chrome',
    question:
      'Security Check: I flow like liquid silver across the floor, reflect crimson, gold, and purple light, and every point inside buys zero real-world coffee. What two-word universe are you entering?',
    hint: 'Look at the marquee above the velvet rope.',
    acceptedAnswers: ['chrome mirage', 'chromemirage', 'mirage'],
    displayAnswer: 'CHROME MIRAGE',
    quickChoices: ['CHROME MIRAGE', 'NEBULA CORP', 'CASINO ROYALE', 'SILVER VAULT'],
  },
  {
    id: 'riddle-time',
    question:
      'Door Protocol: Inside my vault sit four eras—1999, 2010, 2077, and Now—yet I have no hands and never tick a single second. What feature am I?',
    hint: 'Two words. H.G. Wells would approve.',
    acceptedAnswers: ['time machine', 'the time machine', 'timemachine'],
    displayAnswer: 'TIME MACHINE',
    quickChoices: ['TIME MACHINE', 'FLUX CAPACITOR', 'FEEDBACK LEDGER', 'ARCADE FLOOR'],
  },
  {
    id: 'riddle-rival',
    question:
      'Identity Clearance: Which rival megacorp tried to cage me in glass and take over this luxury arcade?',
    hint: 'Sounds like a space cloud with a bad attitude.',
    acceptedAnswers: ['nebula', 'nebula corp', 'nebulacorp'],
    displayAnswer: 'NEBULA CORP',
    quickChoices: ['NEBULA CORP', 'CHRONOS LABS', 'APEX SYSTEMS', 'ORBITAL INC'],
  },
];

export const BOUNCER_REJECTION_LINES: string[] = [
  'Nice try, undercover Nebula intern. That answer belongs in the trash bin.',
  'Denied. My chrome sunglasses literally dimmed from secondhand embarrassment.',
  'Incorrect. Even a 1999 dial-up modem guesses faster than that.',
  'Wrong password. The velvet rope stays locked—and judging you quietly.',
  'Nope! Three strikes and I put you in a 15-second timeout outside the portal.',
];

export const BOUNCER_WELCOME_LINES: string[] = [
  'Clearance verified. Stepping aside—try not to break my liquid chrome floor.',
  'Spot on. Welcome back to CHROME MIRAGE. Keep an eye out for Nebula spies.',
  'Access granted! Velvet rope unlatched. Go win some purely fictional glory.',
];
