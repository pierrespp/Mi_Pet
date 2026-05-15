import { usePetStore } from "../store/petStore";
import { TICK_RATE_MS } from "../types/petTypes";

let _timerId: ReturnType<typeof setInterval> | null = null;

export function startEngine(): void {
  if (_timerId !== null) return;
  _timerId = setInterval(() => {
    usePetStore.getState().actions.tick();
  }, TICK_RATE_MS);
}

export function stopEngine(): void {
  if (_timerId === null) return;
  clearInterval(_timerId);
  _timerId = null;
}

export function isEngineRunning(): boolean {
  return _timerId !== null;
}
