import { usePetStore } from "../store/petStore";
import type { ThemeMode } from "../types/petTypes";

function store() { return usePetStore.getState(); }
function act() { return store().actions; }

const TASK_MSGS = ["Arrasou! 🎉", "Isso! Mais uma! ⭐", "Você conseguiu! ✨", "Perfeito! 💖"];
const ALL_DONE_MSGS = ["Você é incrível!! Todas as tarefas! 💖", "UAAAU!! Zerou tudo!! 🌟", "Hoje você foi demais!! 🎊"];
const OVERDUE_MSGS = ["Ei... essa ficou pra trás 🥺", "Tá atrasada... me preocupo! 😟"];
const ADDED_MSGS = ["Nova missão! Bora! 💪", "Mais uma tarefa? Você aguenta! 🌸"];
const DELETED_MSGS = ["Ah, removeu... tudo bem! 🌸", "Ok, menos uma! 🤍"];
const MORNING_MSGS = ["Bom dia! Que dia lindo! ☀️", "Acordou! Vamos nessa! 🌅"];
const NIGHT_MSGS = ["Trabalhando de noite? Descanse logo! 🌙", "De madrugada? Cuide-se! 🌛"];

function rnd<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

export const petAdapter = {
  onTaskCompleted(): void {
    const a = act();
    a.addHappiness(15);
    a.addXp(20);
    a.addEnergy(5);
    a.setIdle(false);
    a.setLastInteraction(Date.now());
    a.enqueueReaction(rnd(TASK_MSGS), "happy", 3000);
    usePetStore.getState().actions.setCelebration("mini");
    store().actions.setLastInteraction(Date.now());
  },

  onAllTasksCompleted(): void {
    const a = act();
    a.addHappiness(50);
    a.addXp(100);
    a.addEnergy(20);
    a.setIdle(false);
    a.setLastInteraction(Date.now());
    a.enqueueReaction(rnd(ALL_DONE_MSGS), "celebration", 5000);
    usePetStore.getState().actions.setCelebration("mega");
  },

  onTurnRestart(): void {
    const a = act();
    a.setSleep(false);
    a.addHappiness(10);
    a.addEnergy(50);
    a.setIdle(false);
    a.setLastInteraction(Date.now());
    a.enqueueReaction("Novo turno! Bora lá! 🔄", "excited", 2800);
  },

  onTaskOverdue(_taskName?: string): void {
    const a = act();
    a.addHappiness(-10);
    a.enqueueReaction(rnd(OVERDUE_MSGS), "worried", 3500);
  },

  onTaskAdded(_taskName?: string): void {
    act().enqueueReaction(rnd(ADDED_MSGS), "happy", 2500);
  },

  onTaskDeleted(): void {
    act().enqueueReaction(rnd(DELETED_MSGS), "sad", 2500);
  },

  onThemeChanged(mode: ThemeMode): void {
    act().setThemeMode(mode);
  },

  onWorkspaceIdle(): void {
    act().setIdle(true);
    act().enqueueReaction("Tô com saudades... 🥺", "sad", 3000);
  },

  onFeedPet(): void {
    const a = act();
    a.addHappiness(20);
    a.addEnergy(30);
    a.setSleep(false);
    a.setIdle(false);
    a.setLastInteraction(Date.now());
    a.enqueueReaction("Que delícia! 🍡", "happy", 2500);
  },

  onSleep(): void {
    const a = act();
    a.setSleep(true);
    a.addEnergy(50);
    a.setLastInteraction(Date.now());
  },

  onWakeUp(): void {
    const a = act();
    a.setSleep(false);
    a.setLastInteraction(Date.now());
    a.enqueueReaction("Descansamos bem! ☀️", "happy", 2500);
  },

  onAppOpen(): void {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) {
      act().enqueueReaction(rnd(MORNING_MSGS), "excited", 3000);
    } else if (hour >= 22 || hour < 6) {
      act().enqueueReaction(rnd(NIGHT_MSGS), "worried", 3000);
    }
    act().setLastInteraction(Date.now());
  },

  onDailyStreak(days: number): void {
    act().enqueueReaction(`${days} dias seguidos!! Uau! 🔥`, "excited", 3500);
    act().addHappiness(20);
    act().addXp(50);
  },
};
