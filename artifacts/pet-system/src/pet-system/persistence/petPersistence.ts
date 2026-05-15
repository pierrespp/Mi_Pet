import type { PetState } from "../types/petTypes";
import { debounce } from "../utils/petUtils";

const STORAGE_KEY = "mi-pet-system-state";

type PersistedState = Omit<PetState, "idle">;

export function loadState(): Partial<PersistedState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<PersistedState>;
  } catch {
    return {};
  }
}

function _saveState(state: PetState): void {
  try {
    const { idle: _idle, ...toSave } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // ignore storage errors
  }
}

export const saveState = debounce(_saveState as (...args: unknown[]) => void, 2000) as (state: PetState) => void;

export function clearState(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export async function saveRemote(_state: PetState): Promise<void> {
  // placeholder for future Supabase sync
}

export async function syncRemote(): Promise<Partial<PersistedState>> {
  // placeholder for future Supabase sync
  return {};
}
