export type SectionId =
  | 'home'
  | 'arcade'
  | 'interview'
  | 'time-machine'
  | 'feedback'
  | 'roast-form'
  | 'mascot'
  | 'profile';

export type EraId = '1999' | '2010' | '2077' | 'now';

export type OrbitMood =
  | 'HAPPY'
  | 'SMUG'
  | 'BORED'
  | 'MISSED_YOU'
  | 'ANNOYED'
  | 'NERVOUS'
  | 'PANICKING'
  | 'SCARED'
  | 'SECURITY'
  | 'NEUTRAL'
  | 'SAD';

export type Difficulty = 'easy' | 'normal' | 'hard';

export interface PlayerStats {
  totalScore: number;
  gamesPlayed: number;
  bestReflexMs: number | null;
  bestMemoryRound: number;
  bestPrecisionScore: number;
  bestPatternScore: number;
  bestSpeedScore: number;
  interviewWins: number;
  interviewLosses: number;
  interviewBestScore: number;
  bouncerClears: number;
  roastFormClears: number;
  takeoversSurvived: number;
  erasVisited: EraId[];
  orbitInteractions: number;
}

export interface UserPreferences {
  soundEnabled: boolean;
  reducedMotion: boolean;
  era: EraId;
  orbitChattiness: 'balanced' | 'expressive' | 'minimal';
}
