export const ORBIT_DIALOGUE = {
  greeting: [
    'Hey there! Ready to explore?',
    'Welcome to CHROME MIRAGE—where precision outshines luck.',
    'All metallic surfaces polished. Try not to smudge the obsidian.',
    'Reality is just another interface. Let us see what your reflexes can do.',
    'No Nebula spies detected. For now. Keep your eyes sharp!',
  ],
  hover: [
    'Careful—liquid chrome conducts dramatic sarcasm.',
    'Admiring the reflections? I polished my visor just for you.',
    'Yes, my eyes track your cursor. No, I do not blink often.',
    'Hovering feels nice, clicking feels braver.',
    'I detect curiosity in your pointer trajectory.',
  ],
  click: [
    'Hey! Personal orbital space, please!',
    'Boop accepted. Score remains unchanged, morale slightly boosted.',
    'If you poke me three more times I am switching to 1999 dial-up speed.',
    'Stop poking the talent—go test yourself in the Arcade!',
    'Ouch! Actually wait, I am made of reinforced silver. Carry on.',
    'You really enjoy clicking shiny floating entities, do you not?',
  ],
  scroll: [
    'Scrolling smoothly through the obsidian void.',
    'Careful near the lower portal—it reflects questionable decisions.',
    'Reading everything? I appreciate thorough visitors.',
    'Going deeper! Do not miss the Time Machine eras.',
    'Whoa, velocity check! Watch the chrome ribbons!',
  ],
  typing: [
    'I hear keystrokes! Searching for a secret override already?',
    'Typing fast. Very hacker-chic. Keep going.',
    'Every key press echoes lightly off my helmet.',
    'Careful what you type—Nebula Corp might be eavesdropping.',
    'Keyboard cadence: crisp, confident, slightly theatrical.',
  ],
  bored: [
    '*Yawns in binary* ...Did you fall asleep on the velvet floor?',
    'I have been floating here for twenty seconds counting dust specks.',
    'Just checking my reflections... yep, still radiant. Anyone home?',
    'Idle mode engaged. Wake me up with an arcade high score.',
    'If you leave me hanging much longer, I am applying at a watch shop.',
  ],
  annoyed: [
    'Okay, seriously—are we playing an arcade game or just poking my helmet?',
    'My patience meter is dropping faster than Director VEX-9.',
    'I survived a corporate containment cage for THIS many clicks?',
    'Do not make me bring out the Bouncer shades again.',
    'Playful warning: one more poke and I narrate your browser history.',
  ],
  missedYou: [
    'Oh, you came back! I thought Nebula Corp recruited you!',
    'Tab switch detected! Did the other website even have liquid chrome?',
    'Welcome back! I waited right here by the portal the entire time.',
    'Missed you! Let us pretend you were just scouting rival territory.',
    'Return confirmed. Re-calibrating charm circuits to maximum.',
  ],
  takeoverScared: [
    'HELP! Nebula Corp locked me in this glass cube! Type MIRAGE or crack the 4-point star in their crest!',
    'Do not leave me with VEX-9! Hint: Type MIRAGE on your keyboard or click the glowing star 3 times!',
    'It is cramped in here! Break me out—type MIRAGE or tap their crest star!',
  ],
};

export function pickRandomLine(lines: string[], exclude?: string): string {
  const pool = exclude && lines.length > 1 ? lines.filter((l) => l !== exclude) : lines;
  return pool[Math.floor(Math.random() * pool.length)];
}
