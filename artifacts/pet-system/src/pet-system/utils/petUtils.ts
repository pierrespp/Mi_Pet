import type { PetMood, PetState } from "../types/petTypes";
import { XP_PER_LEVEL } from "../types/petTypes";

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function xpForNextLevel(level: number): number {
  return level * XP_PER_LEVEL;
}

export function getMoodFromState(state: Pick<PetState, "happiness" | "energy" | "sleep" | "idle">): PetMood {
  if (state.sleep) return "sleeping";
  if (state.idle) return "sad";
  if (state.energy < 20) return "tired";
  if (state.happiness >= 80) return "excited";
  if (state.happiness >= 50) return "happy";
  if (state.happiness >= 30) return "neutral";
  return "sad";
}

export function debounce<T extends (...args: unknown[]) => void>(fn: T, delay: number): T {
  let timer: ReturnType<typeof setTimeout> | null = null;
  return ((...args: unknown[]) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  }) as T;
}
