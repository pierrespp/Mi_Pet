import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import type { PetStore, PetMood, ThemeMode } from "../types/petTypes";
import { MAX_HAPPINESS, MAX_ENERGY, XP_PER_LEVEL } from "../types/petTypes";
import { clamp, getMoodFromState } from "../utils/petUtils";
import { loadState, saveState } from "../persistence/petPersistence";

const persisted = loadState();

const DEFAULT_STATE = {
  enabled: true,
  mood: "happy" as PetMood,
  happiness: 80,
  energy: 100,
  sleep: false,
  level: 1,
  xp: 0,
  idle: false,
  lastInteraction: Date.now(),
  themeMode: "kawaii" as ThemeMode,
  minimized: false,
};

const initial = { ...DEFAULT_STATE, ...persisted };

export const usePetStore = create<PetStore>()(
  subscribeWithSelector((set, get) => ({
    ...initial,
    mood: getMoodFromState(initial),

    actions: {
      setEnabled: (enabled) => set({ enabled }),

      setMood: (mood: PetMood) => set({ mood }),

      addHappiness: (amount: number) =>
        set((s) => {
          const happiness = clamp(s.happiness + amount, 0, MAX_HAPPINESS);
          return { happiness, mood: getMoodFromState({ ...s, happiness }) };
        }),

      addEnergy: (amount: number) =>
        set((s) => {
          const energy = clamp(s.energy + amount, 0, MAX_ENERGY);
          return { energy, mood: getMoodFromState({ ...s, energy }) };
        }),

      addXp: (amount: number) =>
        set((s) => {
          let xp = s.xp + amount;
          let level = s.level;
          const needed = level * XP_PER_LEVEL;
          if (xp >= needed) {
            xp = xp - needed;
            level += 1;
          }
          return { xp, level };
        }),

      setIdle: (idle: boolean) =>
        set((s) => ({
          idle,
          mood: getMoodFromState({ ...s, idle }),
        })),

      setSleep: (sleep: boolean) =>
        set((s) => ({
          sleep,
          mood: getMoodFromState({ ...s, sleep }),
        })),

      setThemeMode: (themeMode: ThemeMode) => set({ themeMode }),

      setMinimized: (minimized: boolean) => set({ minimized }),

      setLastInteraction: (time: number) => set({ lastInteraction: time }),

      tick: () => {
        const s = get();
        if (!s.enabled || s.minimized) return;

        const now = Date.now();
        const idleMs = now - s.lastInteraction;
        const idle = idleMs > 5 * 60 * 1000;

        if (idle && !s.sleep) {
          const happiness = clamp(s.happiness - 2, 0, MAX_HAPPINESS);
          const energy = clamp(s.energy - 1, 0, MAX_ENERGY);
          set({ idle, happiness, energy, mood: getMoodFromState({ ...s, idle, happiness, energy }) });
        } else if (!idle && s.idle) {
          set({ idle: false, mood: getMoodFromState({ ...s, idle: false }) });
        }
      },

      reset: () => {
        set({ ...DEFAULT_STATE, mood: getMoodFromState(DEFAULT_STATE), lastInteraction: Date.now() });
      },
    },
  }))
);

usePetStore.subscribe(
  (state) => state,
  (state) => {
    saveState(state);
  }
);
