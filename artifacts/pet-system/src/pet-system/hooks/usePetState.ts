import { usePetStore } from "../store/petStore";
import type { PetMood, ThemeMode } from "../types/petTypes";
import { XP_PER_LEVEL } from "../types/petTypes";

export function usePetMood(): PetMood {
  return usePetStore((s) => s.mood);
}

export function usePetHappiness(): number {
  return usePetStore((s) => s.happiness);
}

export function usePetEnergy(): number {
  return usePetStore((s) => s.energy);
}

export function usePetLevel(): number {
  return usePetStore((s) => s.level);
}

export function usePetXp(): number {
  return usePetStore((s) => s.xp);
}

export function usePetXpProgress(): number {
  const level = usePetStore((s) => s.level);
  const xp = usePetStore((s) => s.xp);
  return Math.min((xp / (level * XP_PER_LEVEL)) * 100, 100);
}

export function usePetSleep(): boolean {
  return usePetStore((s) => s.sleep);
}

export function usePetIdle(): boolean {
  return usePetStore((s) => s.idle);
}

export function usePetTheme(): ThemeMode {
  return usePetStore((s) => s.themeMode);
}

export function usePetMinimized(): boolean {
  return usePetStore((s) => s.minimized);
}
