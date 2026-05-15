import { usePetStore } from "../store/petStore";
import { TICK_RATE_MS } from "../types/petTypes";

let _timerId: ReturnType<typeof setInterval> | null = null;
let _visibilitySetup = false;

function setupVisibilityHandler(): void {
  if (_visibilitySetup || typeof document === "undefined") return;
  _visibilitySetup = true;
  document.addEventListener("visibilitychange", () => {
    const root = document.getElementById("pet-root");
    if (document.hidden) {
      if (_timerId !== null) {
        clearInterval(_timerId);
        _timerId = null;
      }
      root?.classList.add("pet-paused");
    } else {
      root?.classList.remove("pet-paused");
      const state = usePetStore.getState();
      if (state.enabled && !state.minimized && _timerId === null) {
        _timerId = setInterval(() => usePetStore.getState().actions.tick(), TICK_RATE_MS);
      }
    }
  });
}

export function startEngine(): void {
  if (_timerId !== null) return;
  _timerId = setInterval(() => {
    usePetStore.getState().actions.tick();
  }, TICK_RATE_MS);
  setupVisibilityHandler();
}

export function stopEngine(): void {
  if (_timerId === null) return;
  clearInterval(_timerId);
  _timerId = null;
}

export function isEngineRunning(): boolean {
  return _timerId !== null;
}
