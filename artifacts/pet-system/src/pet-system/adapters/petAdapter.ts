import { usePetStore } from "../store/petStore";
import type { ThemeMode } from "../types/petTypes";

function getActions() {
  return usePetStore.getState().actions;
}

export const petAdapter = {
  onTaskCompleted(): void {
    const actions = getActions();
    actions.addHappiness(15);
    actions.addXp(20);
    actions.addEnergy(5);
    actions.setIdle(false);
    actions.setLastInteraction(Date.now());
  },

  onTurnRestart(): void {
    const actions = getActions();
    actions.setSleep(false);
    actions.addHappiness(10);
    actions.addEnergy(50);
    actions.setIdle(false);
    actions.setLastInteraction(Date.now());
  },

  onThemeChanged(mode: ThemeMode): void {
    usePetStore.getState().actions.setThemeMode(mode);
  },

  onWorkspaceIdle(): void {
    usePetStore.getState().actions.setIdle(true);
  },

  onFeedPet(): void {
    const actions = getActions();
    actions.addHappiness(20);
    actions.addEnergy(30);
    actions.setSleep(false);
    actions.setIdle(false);
    actions.setLastInteraction(Date.now());
  },

  onSleep(): void {
    const actions = getActions();
    actions.setSleep(true);
    actions.addEnergy(50);
    actions.setLastInteraction(Date.now());
  },

  onWakeUp(): void {
    const actions = getActions();
    actions.setSleep(false);
    actions.setLastInteraction(Date.now());
  },
};
