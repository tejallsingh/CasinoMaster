CHROME MIRAGE
"Reality is just another interface."
CHROME MIRAGE is a futuristic, luxury skill-based interactive arcade and multi-era web experience built with React, TypeScript, Vite, and Tailwind CSS. Styled in obsidian black, liquid chrome silver, crimson red, sovereign gold, and royal purple, it combines playable reflex and logic trials, an expressive interactive mascot (ORBIT), a corporate interview showdown, a four-era interface time machine, live-decoded feedback archives, and dynamic site-wide interactive events.
Disclaimer: CHROME MIRAGE is a 100% fictional, skill-based arcade. All scores and points are non-monetary prestige telemetry—there is no real-money wagering, gambling, deposits, or cash prizes.
Key Features
1. The Bouncer Gate (BouncerGate.tsx)
Door Security Clearance: Before entering the arcade, Officer ORBIT guards the velvet rope and asks a rotating riddle about the CHROME MIRAGE universe.
Strike & Timeout System: Wrong answers trigger randomized humorous rejections. Three incorrect attempts lock the portal for 15 seconds with a live countdown timer (setInterval).
Clearance Reward: Answering correctly unlocks the site and awards +10 points.
2. Liquid Chrome Hero & Living Mascot (HomeSection.tsx, OrbitMascot.tsx, FloatingOrbitDock.tsx)
Asymmetric Hero Showcase: Features a sculpted liquid-chrome portal backdrop, floating metallic spheres, pointer-driven parallax (respecting prefers-reduced-motion), and editorial serif typography.
ORBIT Personality Engine: ORBIT tracks pointer movement and reacts to clicks, hovers, scrolling, typing bursts, 20-second idle boredom, and browser tab switches (visibilitychange return greetings).
Dynamic Emotional States: HAPPY, SMUG, BORED, MISSED_YOU, ANNOYED, NERVOUS, PANICKING, SCARED, SECURITY, NEUTRAL, and SAD.
3. The Skill Arcade (ArcadeSection.tsx & src/components/games/)
Five playable skill-based mini-games, each featuring a start screen, instructions, Easy / Normal / Hard difficulty tiers, local high-score persistence, and Web Audio API sound effects:
Reflex Pulse (ReflexGame.tsx): Strike decaying targets as fast as possible with sub-millisecond reaction tracking.
Chrome Echo (MemoryGame.tsx): Memorize and reproduce lengthening sequences across four metallic nodes.
Apex Lock (PrecisionGame.tsx): Stop a high-speed oscillating needle inside the golden target zone.
Mirage Matrix (PatternGame.tsx): Deduce the missing fifth glyph across rotating shapes, spectral colors, and pip counts.
Velocity Gate (SpeedGame.tsx): Timed Stroop-style rapid cognition challenge—match ink color, not the spelled word.
4. Hire or Fire Interview Showdown (InterviewSection.tsx)
ORBIT vs. Director VEX-9 (Nebula Corp): Defend CHROME MIRAGE under a live countdown timer with typewriter-animated questions.
Dual Animated Meters: Balance Candidate Confidence against Interviewer Patience across randomized questions and answer options (WITTY, SAFE, CRINGE, plus timeout penalties).
Combos & Counter-Questions: Chain 3 witty answers for a 2x score bonus, or unlock a Counter-Question after 2 witty responses to turn the tables on VEX-9.
Win / Loss Endings: Drain VEX-9's patience to zero for "YOU'RE HIRED!" or lose confidence for "WE'LL GET BACK TO YOU...", complete with rematch support and localStorage win/loss tracking.
5. The Time Machine (TimeMachineSection.tsx)
Instantly restyle the entire application—navigation, typography, borders, buttons, cards, and ORBIT's chassis—across four persistent eras:
1999: Retro VGA pixel grid, sharp 0px beveled borders, blinking Netscape marquee, and blocky 8-bit ORBIT.
2010: Glossy Web 2.0 gel gradients, specular glass highlights, capsule buttons, and bubble-visor ORBIT.
2077: Cybernetic obsidian panels, scanlines, crimson/violet laser edges, and tactical visor ORBIT.
NOW: Native CHROME MIRAGE liquid-chrome luxury aesthetic.
6. The Feedback Ledger (FeedbackSection.tsx & src/data/feedbackData.ts)
An editorial archive that decodes raw feedback records live in JavaScript:
Converts Roman numerals (I–V) into numeric star ratings.
Formats Unix timestamps (seconds) into readable Indian Standard Time (IST) dates.
Decodes Base64-encoded image payloads into profile portraits.
Automatically detects and reverses a mirror-written backwards comment.
Sorts newest first, computes a live average rating meter, adjusts ORBIT's overall mood (HAPPY, NEUTRAL, SAD), and generates individual review reactions.
7. Roast My Form (RoastFormSection.tsx)
VIP Lounge Entry Validation: Evaluates five fields (callsign length, email format, phone digits, 1–100 skill rating range, and today-or-future reservation date).
Friendly Roasts + Fixes: Every failed rule triggers a playful roast paired with an actionable fix inside ORBIT's speech bubble while switching ORBIT into its sculpted 3D SMUG expression.
Clean Submit Reward: Submitting with zero errors switches ORBIT back to HAPPY with a compliment, awards +10 points, and unlocks the Roast Survivor badge.
8. Hostile Takeover Event (HostileTakeoverOverlay.tsx)
Randomized Breach: Automatically triggers 30–60 seconds after entering the site (and can be replayed anytime from Settings or Profile).
Fracture & Hijack: Four interface elements shake, tilt, crack, and drift away over ~5 seconds as Nebula Corp seizes the screen and locks ORBIT (SCARED) inside a containment cage.
Rescue & Reverse Restoration: Type MIRAGE on your keyboard or click the 4-point chrome star hidden inside Nebula Corp's crest 3 times to trigger a reverse restoration animation, free ORBIT, and earn +250 points.
9. Profile & Settings (ProfileSection.tsx, SettingsModal.tsx)
Tracks total score, game high scores, interview record, achievements, sound synthesis toggle (sound.ts), reduced-motion preference, event replay triggers, and local data reset.
Tech Stack
Framework: React 19 + TypeScript
Build Tool: Vite 8
Styling: Tailwind CSS v4 + custom CSS Era & Keyframe Architecture (src/index.css)
Icons: Lucide React + custom inline SVGs
Audio: Browser-native Web Audio API synthesizer (src/utils/sound.ts)
Persistence: localStorage for scores, high scores, achievements, era selection, and preferences
Project Structure
Text
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── types.ts
    ├── assets/
    │   └── images/
    ├── data/
    │   ├── bouncerData.ts
    │   ├── feedbackData.ts
    │   ├── interviewData.ts
    │   └── orbitDialogue.ts
    ├── utils/
    │   └── sound.ts
    └── components/
        ├── ArcadeSection.tsx
        ├── BouncerGate.tsx
        ├── FeedbackSection.tsx
        ├── FloatingOrbitDock.tsx
        ├── HomeSection.tsx
        ├── HostileTakeoverOverlay.tsx
        ├── InterviewSection.tsx
        ├── MascotSection.tsx
        ├── Navbar.tsx
        ├── NebulaMascot.tsx
        ├── OrbitMascot.tsx
        ├── ProfileSection.tsx
        ├── RoastFormSection.tsx
        ├── SettingsModal.tsx
        ├── TimeMachineSection.tsx
        └── games/
            ├── MemoryGame.tsx
            ├── PatternGame.tsx
            ├── PrecisionGame.tsx
            ├── ReflexGame.tsx
            └── SpeedGame.tsx
Getting Started
Prerequisites
Node.js 18+ and npm
Installation & Local Development
Bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs on http://localhost:3000)
npm run dev
Available Scripts
Command	Description
npm run dev	Starts Vite development server on port 3000
npm run build	Builds the production bundle into dist/
npm run preview	Previews the production build locally
npm run lint	Runs TypeScript type checking (tsc --noEmit)
npm run clean	Removes build artifacts (dist/)
Interactive Easter Eggs & Tips
Secret Takeover Rescue: When Nebula Corp hijacks the screen, type MIRAGE directly on your keyboard or click the 4-point star embedded in the top-left Nebula Corp emblem 3 times.
Inspect Raw Ledger Payloads: Visit the Feedback tab and click Inspect Raw Encoded Data to compare the original Roman numerals, Unix timestamps, Base64 headers, and backwards text against the decoded output.
Replay Any Event: Open Settings (gear icon in the top navigation bar) or Profile at any time to re-test The Bouncer gate or replay the Hostile Takeover.
