import React from "react";
import { motion } from "framer-motion";
import { PetWidget } from "../components/PetWidget";
import { petAdapter } from "../adapters/petAdapter";
import { usePetStore } from "../store/petStore";
import { usePetTheme, usePetLevel, usePetHappiness, usePetEnergy, usePetSleep } from "../hooks/usePetState";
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
    label: "Toggle Sleep",
    emoji: "💤",
    desc: "Rest / Wake up",
    action: () => {
      const s = usePetStore.getState();
      if (s.sleep) petAdapter.onWakeUp();
      else petAdapter.onSleep();
    },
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
  const sleeping = usePetSleep();
  const isKawaii = themeMode === "kawaii";

  const [sparkleTrigger, setSparkleTrigger] = React.useState(0);
  const [sparkleLabel, setSparkleLabel] = React.useState<string | undefined>();
  const [prevLevel, setPrevLevel] = React.useState(level);
  const [log, setLog] = React.useState<string[]>([]);

  React.useEffect(() => {
    if (level > prevLevel) {
      setSparkleTrigger((t) => t + 1);
      setSparkleLabel(`Level Up! Lv.${level} 🎉`);
      setPrevLevel(level);
      addLog(`Level up! → Lv.${level}`);
    }
  }, [level, prevLevel]);

  const addLog = (msg: string) => {
    setLog((prev) => [`${new Date().toLocaleTimeString()} ${msg}`, ...prev].slice(0, 8));
  };

  const handleAction = (id: string, action: () => void) => {
    action();
    const found = DEMO_ACTIONS.find((a) => a.id === id);
    if (found) addLog(`→ petAdapter.on${found.label.replace(/\s/g, "")}()`);
    if (id === "complete") {
      setSparkleTrigger((t) => t + 1);
      setSparkleLabel("+20 XP ✨");
    } else if (id === "restart") {
      setSparkleTrigger((t) => t + 1);
      setSparkleLabel("Turn Restart! 🔄");
    } else if (id === "feed") {
      setSparkleTrigger((t) => t + 1);
      setSparkleLabel("Yummy! 🍭");
    }
  };

  const handleReset = () => {
    clearState();
    usePetStore.getState().actions.reset();
    setLog([]);
    addLog("Pet state reset");
  };

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row ${isKawaii ? "bg-[#0d0015]" : "bg-slate-950"}`}>

      {/* LEFT — Pet stage: simulates how it looks floating in the real app */}
      <div className={`flex-1 relative flex flex-col items-center justify-center min-h-[60vh] lg:min-h-screen overflow-hidden ${
        isKawaii
          ? "bg-gradient-to-br from-fuchsia-950 via-purple-950 to-indigo-950"
          : "bg-gradient-to-br from-slate-900 via-slate-800 to-zinc-900"
      }`}>

        {/* Ambient background glow — kawaii */}
        {isKawaii && (
          <>
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-20 pointer-events-none"
              style={{ background: "radial-gradient(circle, #e879f9 0%, transparent 70%)" }} />
            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full opacity-10 pointer-events-none"
              style={{ background: "radial-gradient(circle, #818cf8 0%, transparent 70%)" }} />
          </>
        )}

        {/* Simulated app skeleton — shows context */}
        <div className={`absolute inset-4 rounded-2xl border pointer-events-none ${
          isKawaii ? "border-white/5" : "border-white/5"
        }`}>
          {/* Fake task list rows */}
          <div className="p-6 flex flex-col gap-3 opacity-20">
            {[80, 60, 70, 50].map((w, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full border ${isKawaii ? "border-purple-400" : "border-slate-400"}`} />
                <div className={`h-2.5 rounded-full ${isKawaii ? "bg-purple-300" : "bg-slate-400"}`} style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
        </div>

        {/* Stage label */}
        <div className={`absolute top-5 left-5 text-xs font-mono tracking-widest uppercase ${
          isKawaii ? "text-purple-400/50" : "text-slate-500/50"
        }`}>
          App Preview
        </div>

        {/* THE PET — floating freely, as it will appear in the real app */}
        <div className="relative z-10 flex items-center justify-center">
          <PetWidget
            sparkleTrigger={sparkleTrigger}
            sparkleLabel={sparkleLabel}
          />
        </div>

        {/* Theme toggle — bottom of stage */}
        <button
          onClick={() => handleAction("theme", DEMO_ACTIONS.find((a) => a.id === "theme")!.action)}
          className={`absolute bottom-5 right-5 text-xs px-3 py-1.5 rounded-full cursor-pointer transition-all pointer-events-auto ${
            isKawaii
              ? "bg-white/10 hover:bg-white/20 text-purple-300 border border-purple-500/20 backdrop-blur-sm"
              : "bg-white/5 hover:bg-white/10 text-slate-400 border border-white/10 backdrop-blur-sm"
          }`}
        >
          {isKawaii ? "Switch to Clean →" : "Switch to Kawaii →"}
        </button>
      </div>

      {/* RIGHT — Dev Tools Panel */}
      <div className={`w-full lg:w-80 flex flex-col border-l ${
        isKawaii ? "bg-slate-950 border-purple-900/30" : "bg-zinc-950 border-white/5"
      }`}>

        {/* Panel header */}
        <div className={`px-5 py-4 border-b ${isKawaii ? "border-purple-900/30" : "border-white/5"}`}>
          <p className={`text-xs font-mono tracking-widest uppercase ${
            isKawaii ? "text-purple-400/70" : "text-slate-400/70"
          }`}>Developer Tools</p>
          <h2 className={`text-sm font-bold mt-0.5 ${isKawaii ? "text-purple-200" : "text-slate-200"}`}>
            Mi Pet System
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col gap-0">

          {/* Trigger buttons */}
          <div className={`px-5 py-4 border-b ${isKawaii ? "border-purple-900/20" : "border-white/5"}`}>
            <p className={`text-xs font-mono mb-3 ${isKawaii ? "text-purple-500/70" : "text-slate-500/70"}`}>
              — Adapter Triggers
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACTIONS.filter((a) => a.id !== "theme").map((action) => (
                <motion.button
                  key={action.id}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => handleAction(action.id, action.action)}
                  className={`flex flex-col items-start gap-0.5 px-3 py-2.5 rounded-xl cursor-pointer transition-all text-left border ${
                    isKawaii
                      ? "border-purple-800/40 bg-purple-950/50 hover:bg-purple-900/40 text-purple-200"
                      : "border-white/8 bg-white/3 hover:bg-white/7 text-slate-300"
                  }`}
                >
                  <span className="text-base leading-none">{action.emoji}</span>
                  <span className="text-xs font-semibold leading-tight mt-1">{action.label}</span>
                  <span className={`text-xs leading-tight ${isKawaii ? "text-purple-400/60" : "text-slate-500/70"}`}>
                    {action.desc}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Live state */}
          <div className={`px-5 py-4 border-b ${isKawaii ? "border-purple-900/20" : "border-white/5"}`}>
            <p className={`text-xs font-mono mb-3 ${isKawaii ? "text-purple-500/70" : "text-slate-500/70"}`}>
              — Live State (Zustand)
            </p>
            <div className={`font-mono text-xs space-y-1.5 ${isKawaii ? "text-purple-300/80" : "text-slate-400/80"}`}>
              {[
                ["level", String(level)],
                ["happiness", `${Math.round(happiness)}/100`],
                ["energy", `${Math.round(energy)}/100`],
                ["sleep", String(sleeping)],
                ["theme", `"${themeMode}"`],
              ].map(([key, val]) => (
                <div key={key} className="flex justify-between">
                  <span className={isKawaii ? "text-pink-400/60" : "text-blue-400/50"}>{key}</span>
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Adapter API reference */}
          <div className={`px-5 py-4 border-b ${isKawaii ? "border-purple-900/20" : "border-white/5"}`}>
            <p className={`text-xs font-mono mb-3 ${isKawaii ? "text-purple-500/70" : "text-slate-500/70"}`}>
              — Adapter API
            </p>
            <div className={`font-mono text-xs space-y-1 ${isKawaii ? "text-purple-400/50" : "text-slate-500/50"}`}>
              {[
                "petAdapter.onTaskCompleted()",
                "petAdapter.onTurnRestart()",
                "petAdapter.onThemeChanged(mode)",
                "petAdapter.onWorkspaceIdle()",
                "petAdapter.onFeedPet()",
                "petAdapter.onSleep()",
                "petAdapter.onWakeUp()",
              ].map((line) => (
                <div key={line} className={`px-2 py-1 rounded-md ${isKawaii ? "bg-purple-950/60" : "bg-white/3"}`}>
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* Event log */}
          <div className="px-5 py-4 flex-1">
            <p className={`text-xs font-mono mb-3 ${isKawaii ? "text-purple-500/70" : "text-slate-500/70"}`}>
              — Event Log
            </p>
            <div className="font-mono text-xs space-y-1 min-h-[80px]">
              {log.length === 0 ? (
                <span className={isKawaii ? "text-purple-800/60" : "text-slate-700/60"}>No events yet...</span>
              ) : (
                log.map((entry, i) => (
                  <motion.div
                    key={entry + i}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={isKawaii ? "text-purple-300/60" : "text-slate-500/70"}
                  >
                    {entry}
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`px-5 py-3 border-t flex justify-between items-center ${
          isKawaii ? "border-purple-900/20" : "border-white/5"
        }`}>
          <span className={`text-xs ${isKawaii ? "text-purple-600/50" : "text-slate-600/50"}`}>
            localStorage · 2s debounce
          </span>
          <button
            onClick={handleReset}
            className={`text-xs cursor-pointer transition-colors ${
              isKawaii ? "text-purple-600/60 hover:text-pink-400/80" : "text-slate-600/60 hover:text-slate-400"
            }`}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
