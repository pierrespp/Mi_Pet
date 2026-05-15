import { usePetStore } from "../store/petStore";
import type { ThemeMode } from "../types/petTypes";

function store() { return usePetStore.getState(); }
function act() { return store().actions; }

const TASK_MSGS    = ["Arrasou! 🎉", "Isso! Mais uma! ⭐", "Você conseguiu! ✨", "Perfeito! 💖"];
const ALL_DONE_MSGS= ["Você é incrível!! Todas as tarefas! 💖", "UAAAU!! Zerou tudo!! 🌟", "Hoje você foi demais!! 🎊"];
const OVERDUE_MSGS = ["Ei... essa ficou pra trás 🥺", "Tá atrasada... me preocupo! 😟"];
const MORNING_MSGS = ["Bom dia! Que dia lindo! ☀️", "Acordou! Vamos nessa! 🌅"];
const NIGHT_MSGS   = ["Trabalhando de noite? Descanse logo! 🌙", "De madrugada? Cuide-se! 🌛"];

function rnd<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

/* ── Speech cooldowns ─────────────────────────────────────────────── */

const COOLDOWN_KEY = "mi-pet-cooldowns-v1";
const COOLDOWNS: Record<string, number> = {
  morning_greeting: 8 * 60 * 60 * 1000,
  night_greeting:   8 * 60 * 60 * 1000,
  idle_message:     2 * 60 * 60 * 1000,
  streak_message:   24 * 60 * 60 * 1000,
  task_overdue:     30 * 60 * 1000,
};

function isOnCooldown(type: string): boolean {
  try {
    const data = JSON.parse(localStorage.getItem(COOLDOWN_KEY) ?? "{}") as Record<string, number>;
    return Date.now() - (data[type] ?? 0) < (COOLDOWNS[type] ?? 0);
  } catch { return false; }
}

function setCooldown(type: string): void {
  try {
    const data = JSON.parse(localStorage.getItem(COOLDOWN_KEY) ?? "{}") as Record<string, number>;
    data[type] = Date.now();
    localStorage.setItem(COOLDOWN_KEY, JSON.stringify(data));
  } catch {}
}

/* ── Auto-expand for high-impact events (then auto-collapse) ──────── */

let _autoCollapseTimer: ReturnType<typeof setTimeout> | null = null;

function autoExpand(durationMs = 5000): void {
  act().setIsCompact(false);
  if (_autoCollapseTimer) clearTimeout(_autoCollapseTimer);
  _autoCollapseTimer = setTimeout(() => {
    act().setIsCompact(true);
    _autoCollapseTimer = null;
  }, durationMs);
}

/* ── Adapter ─────────────────────────────────────────────────────── */

export const petAdapter = {
  onTaskCompleted(): void {
    const a = act();
    a.addHappiness(15);
    a.addXp(20);
    a.addEnergy(5);
    a.setIdle(false);
    a.setLastInteraction(Date.now());
    a.enqueueReaction(rnd(TASK_MSGS), "happy", 2500);
    // Micro-celebration only: 1 star emoji, no particle spread
    a.setCelebration("micro");
  },

  onAllTasksCompleted(): void {
    const a = act();
    a.addHappiness(50);
    a.addXp(100);
    a.addEnergy(20);
    a.setIdle(false);
    a.setLastInteraction(Date.now());
    a.enqueueReaction(rnd(ALL_DONE_MSGS), "celebration", 5000);
    a.setCelebration("mega");
    autoExpand(5500);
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
    if (!isOnCooldown("task_overdue")) {
      setCooldown("task_overdue");
      a.enqueueReaction(rnd(OVERDUE_MSGS), "worried", 3500);
    }
  },

  onTaskAdded(_taskName?: string): void {
    // Silently enqueue only — no cooldown needed for user-triggered actions
    act().enqueueReaction("Nova missão! Bora! 💪", "happy", 2000);
  },

  onTaskDeleted(): void {
    act().enqueueReaction("Ah, removeu... tudo bem! 🌸", "sad", 2000);
  },

  onThemeChanged(mode: ThemeMode): void {
    act().setThemeMode(mode);
  },

  onWorkspaceIdle(): void {
    act().setIdle(true);
    if (!isOnCooldown("idle_message")) {
      setCooldown("idle_message");
      act().enqueueReaction("Tô com saudades... 🥺", "sad", 3000);
    }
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
    const alreadyGreetedThisSession = sessionStorage.getItem("pet_greeted");
    act().setLastInteraction(Date.now());
    if (alreadyGreetedThisSession) return;
    sessionStorage.setItem("pet_greeted", "true");
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12 && !isOnCooldown("morning_greeting")) {
      setCooldown("morning_greeting");
      act().enqueueReaction(rnd(MORNING_MSGS), "excited", 3000);
    } else if ((hour >= 22 || hour < 6) && !isOnCooldown("night_greeting")) {
      setCooldown("night_greeting");
      act().enqueueReaction(rnd(NIGHT_MSGS), "worried", 3000);
    }
  },

  onDailyStreak(days: number): void {
    act().addHappiness(20);
    act().addXp(50);
    if (!isOnCooldown("streak_message")) {
      setCooldown("streak_message");
      act().enqueueReaction(`${days} dias seguidos!! Uau! 🔥`, "excited", 3500);
      autoExpand(5000);
    }
  },
};
