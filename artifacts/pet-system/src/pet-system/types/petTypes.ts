export type PetMood = "happy" | "excited" | "neutral" | "sad" | "tired" | "sleeping";

export type ThemeMode = "kawaii" | "clean";

export interface PetState {
  enabled: boolean;
  mood: PetMood;
  happiness: number;
  energy: number;
  sleep: boolean;
  level: number;
  xp: number;
  idle: boolean;
  lastInteraction: number;
  themeMode: ThemeMode;
  minimized: boolean;
}

export interface PetActions {
  setEnabled: (enabled: boolean) => void;
  setMood: (mood: PetMood) => void;
  addHappiness: (amount: number) => void;
  addEnergy: (amount: number) => void;
  addXp: (amount: number) => void;
  setIdle: (idle: boolean) => void;
  setSleep: (sleep: boolean) => void;
  setThemeMode: (mode: ThemeMode) => void;
  setMinimized: (minimized: boolean) => void;
  setLastInteraction: (time: number) => void;
  tick: () => void;
  reset: () => void;
}

export type PetStore = PetState & { actions: PetActions };

export const XP_PER_LEVEL = 100;
export const MAX_HAPPINESS = 100;
export const MAX_ENERGY = 100;
export const IDLE_THRESHOLD_MS = 5 * 60 * 1000;
export const TICK_RATE_MS = 10_000;
