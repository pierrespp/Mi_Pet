import React from "react";
import { motion } from "framer-motion";
import { PetWidget } from "../components/PetWidget";
import { petAdapter } from "../adapters/petAdapter";
import { usePetStore } from "../store/petStore";
import { usePetTheme, usePetLevel, usePetHappiness, usePetEnergy } from "../hooks/usePetState";
import { getTheme } from "../themes/petThemes";
import { clearState } from "../persistence/petPersistence";

const DEMO_ACTIONS = [
  {
    id: "complete",
    label: "Complete Task",
    emoji: "✅",
    desc: "+15 happiness, +20 XP",
    action: () => petAdapter.onTaskCompleted(),
  },
  {
    id: "restart",
    label: "Restart Turn",
    emoji: "🔄",
    desc: "+10 happiness, +50 energy",
    action: () => petAdapter.onTurnRestart(),
  },
  {
    id: "feed",
    label: "Feed Pet",
    emoji: "🍭",
    desc: "+20 happiness, +30 energy",
    action: () => petAdapter.onFeedPet(),
  },
  {
    id: "sleep",
    label: "Sleep",
    emoji: "💤",
    desc: "Rest the pet",
    action: () => petAdapter.onSleep(),
  },
  {
    id: "idle",
    label: "Simulate Idle",
    emoji: "⏳",
    desc: "Pet becomes lonely",
    action: () => petAdapter.onWorkspaceIdle(),
  },
  {
    id: "theme",
    label: "Toggle Theme",
    emoji: "🎨",
    desc: "Kawaii ↔ Clean",
    action: () => {
      const current = usePetStore.getState().themeMode;
      petAdapter.onThemeChanged(current === "kawaii" ? "clean" : "kawaii");
    },
  },
];

export function PetDemo() {
  const themeMode = usePetTheme();
  const level = usePetLevel();
  const happiness = usePetHappiness();
  const energy = usePetEnergy();
  const theme = getTheme(themeMode);
  const isKawaii = themeMode === "kawaii";

  const handleReset = () => {
    clearState();
    usePetStore.getState().actions.reset();
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.bg} flex flex-col items-center justify-start py-10 px-4 gap-8`}>
      {/* Header */}
      <div className="text-center">
        <h1 className={`text-3xl font-bold ${isKawaii ? "text-purple-700" : "text-slate-800"}`}>
          {isKawaii ? "✨ Mi Pet System ✨" : "Mi Pet System"}
        </h1>
        <p className={`text-sm mt-1 ${isKawaii ? "text-purple-400" : "text-slate-500"}`}>
          Virtual mascot module for Mi To Do List
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start justify-center w-full max-w-4xl">
        {/* Pet Widget */}
        <div className="flex flex-col items-center gap-4">
          <PetWidget />
          <button
            onClick={handleReset}
            className="text-xs text-slate-400 hover:text-slate-600 underline cursor-pointer transition-colors"
          >
            Reset pet state
          </button>
        </div>

        {/* Demo Controls + Info */}
        <div className="flex flex-col gap-5 w-full max-w-sm">
          {/* Demo Actions */}
          <div className={`p-5 rounded-2xl border ${theme.border} ${theme.card}`}>
            <h2 className={`text-sm font-bold mb-3 ${isKawaii ? "text-purple-700" : "text-slate-700"}`}>
              Demo Controls
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACTIONS.map((action) => (
                <motion.button
                  key={action.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={action.action}
                  className={`flex flex-col items-start gap-0.5 px-3 py-2.5 rounded-xl border cursor-pointer transition-all text-left ${
                    isKawaii
                      ? "border-pink-200 bg-pink-50/50 hover:bg-pink-100/70 text-purple-700"
                      : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
                  }`}
                >
                  <span className="text-base">{action.emoji}</span>
                  <span className="text-xs font-semibold leading-tight">{action.label}</span>
                  <span className={`text-xs leading-tight ${isKawaii ? "text-purple-400" : "text-slate-400"}`}>
                    {action.desc}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Adapter Info */}
          <div className={`p-5 rounded-2xl border ${theme.border} ${theme.card}`}>
            <h2 className={`text-sm font-bold mb-3 ${isKawaii ? "text-purple-700" : "text-slate-700"}`}>
              Adapter API
            </h2>
            <div className={`font-mono text-xs space-y-1 ${isKawaii ? "text-purple-600" : "text-slate-600"}`}>
              {[
                "petAdapter.onTaskCompleted()",
                "petAdapter.onTurnRestart()",
                "petAdapter.onThemeChanged(mode)",
                "petAdapter.onWorkspaceIdle()",
                "petAdapter.onFeedPet()",
                "petAdapter.onSleep()",
                "petAdapter.onWakeUp()",
              ].map((line) => (
                <div key={line} className={`px-2 py-1 rounded-lg ${isKawaii ? "bg-purple-50" : "bg-slate-50"}`}>
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* Live Stats */}
          <div className={`p-5 rounded-2xl border ${theme.border} ${theme.card}`}>
            <h2 className={`text-sm font-bold mb-3 ${isKawaii ? "text-purple-700" : "text-slate-700"}`}>
              Live State
            </h2>
            <div className={`text-xs space-y-1.5 font-mono ${isKawaii ? "text-purple-600" : "text-slate-600"}`}>
              <div>level: {level}</div>
              <div>happiness: {Math.round(happiness)}/100</div>
              <div>energy: {Math.round(energy)}/100</div>
              <div>theme: "{themeMode}"</div>
            </div>
          </div>
        </div>
      </div>

      {/* Architecture Info */}
      <div className={`w-full max-w-4xl p-5 rounded-2xl border ${theme.border} ${theme.card}`}>
        <h2 className={`text-sm font-bold mb-3 ${isKawaii ? "text-purple-700" : "text-slate-700"}`}>
          Architecture Overview
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          {[
            { title: "Store", desc: "Zustand petStore — single source of truth", icon: "🗃️" },
            { title: "Engine", desc: "Single 10s tick — no multiple timers", icon: "⚙️" },
            { title: "Adapter", desc: "Only entry point for external events", icon: "🔌" },
            { title: "Persistence", desc: "localStorage with 2s debounce", icon: "💾" },
          ].map((item) => (
            <div
              key={item.title}
              className={`p-3 rounded-xl ${isKawaii ? "bg-purple-50 text-purple-700" : "bg-slate-50 text-slate-700"}`}
            >
              <div className="text-lg mb-1">{item.icon}</div>
              <div className="font-semibold">{item.title}</div>
              <div className={`text-xs mt-0.5 ${isKawaii ? "text-purple-400" : "text-slate-400"}`}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
