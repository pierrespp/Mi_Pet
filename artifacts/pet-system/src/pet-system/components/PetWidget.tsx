import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePetEngine } from "../hooks/usePetEngine";
import {
  usePetMood,
  usePetHappiness,
  usePetEnergy,
  usePetLevel,
  usePetXpProgress,
  usePetSleep,
  usePetIdle,
  usePetTheme,
  usePetMinimized,
} from "../hooks/usePetState";
import { usePetStore } from "../store/petStore";
import { petAdapter } from "../adapters/petAdapter";
import { getTheme } from "../themes/petThemes";
import { PetAvatar } from "./PetAvatar";
import { PetBubble } from "./PetBubble";
import { PetMood } from "./PetMood";
import { PetLevelBadge } from "./PetLevelBadge";
import { PetSleepOverlay } from "./PetSleepOverlay";
import { PetActions } from "./PetActions";
import { PetSparkle } from "./PetSparkle";

export const PetWidget: React.FC = () => {
  usePetEngine();

  const mood = usePetMood();
  const happiness = usePetHappiness();
  const energy = usePetEnergy();
  const level = usePetLevel();
  const xpProgress = usePetXpProgress();
  const sleeping = usePetSleep();
  const idle = usePetIdle();
  const themeMode = usePetTheme();
  const minimized = usePetMinimized();
  const setMinimized = usePetStore((s) => s.actions.setMinimized);
  const setThemeMode = usePetStore((s) => s.actions.setThemeMode);

  const theme = getTheme(themeMode);
  const isKawaii = themeMode === "kawaii";

  const [sparkleTrigger, setSparkleTrigger] = React.useState(0);
  const [sparkleLabel, setSparkleLabel] = React.useState<string | undefined>();
  const [prevLevel, setPrevLevel] = React.useState(level);

  React.useEffect(() => {
    if (level > prevLevel) {
      setSparkleTrigger((t) => t + 1);
      setSparkleLabel(`Level Up! Lv.${level} 🎉`);
      setPrevLevel(level);
    }
  }, [level, prevLevel]);

  const handleCompleteTask = () => {
    petAdapter.onTaskCompleted();
    setSparkleTrigger((t) => t + 1);
    setSparkleLabel("+20 XP ✨");
  };

  const handleRestartTurn = () => {
    petAdapter.onTurnRestart();
    setSparkleTrigger((t) => t + 1);
    setSparkleLabel("Turn Restart! 🔄");
  };

  const handleFeed = () => {
    petAdapter.onFeedPet();
    setSparkleTrigger((t) => t + 1);
    setSparkleLabel("Yummy! 🍭");
  };

  const handleSleep = () => {
    if (sleeping) petAdapter.onWakeUp();
    else petAdapter.onSleep();
  };

  const toggleTheme = () => {
    setThemeMode(isKawaii ? "clean" : "kawaii");
  };

  return (
    <AnimatePresence>
      {!minimized ? (
        <motion.div
          key="expanded"
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className={`relative flex flex-col items-center gap-3 p-5 rounded-3xl border ${theme.border} ${theme.card} ${isKawaii ? theme.glow : theme.glow} w-full max-w-xs`}
        >
          <PetSleepOverlay sleeping={sleeping} isKawaii={isKawaii} />

          {/* Header controls */}
          <div className="flex justify-between items-center w-full">
            <span className={`text-xs font-bold ${isKawaii ? "text-purple-600" : "text-slate-600"}`}>
              {isKawaii ? "✨ Mi Pet" : "Mi Pet"}
            </span>
            <div className="flex gap-2">
              <button
                onClick={toggleTheme}
                className={`text-xs px-2 py-0.5 rounded-full border cursor-pointer transition-colors ${
                  isKawaii
                    ? "border-pink-200 text-purple-500 hover:bg-pink-50"
                    : "border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                {isKawaii ? "Clean" : "Kawaii"}
              </button>
              <button
                onClick={() => setMinimized(true)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer text-sm leading-none w-5 h-5 flex items-center justify-center rounded-full hover:bg-slate-100"
              >
                −
              </button>
            </div>
          </div>

          {/* Pet avatar with sparkles */}
          <div className="relative flex items-center justify-center h-28">
            <PetAvatar mood={mood} theme={theme} isKawaii={isKawaii} />
            <PetSparkle trigger={sparkleTrigger} isKawaii={isKawaii} label={sparkleLabel} />
          </div>

          {/* Speech bubble */}
          <PetBubble mood={mood} isKawaii={isKawaii} level={level} />

          {/* Stats */}
          <PetMood mood={mood} happiness={happiness} energy={energy} theme={theme} isKawaii={isKawaii} />

          {/* Level badge */}
          <PetLevelBadge level={level} xpProgress={xpProgress} theme={theme} isKawaii={isKawaii} />

          {/* Action buttons */}
          <PetActions
            onCompleteTask={handleCompleteTask}
            onRestartTurn={handleRestartTurn}
            onFeed={handleFeed}
            onSleep={handleSleep}
            theme={theme}
            isKawaii={isKawaii}
            isSleeping={sleeping}
          />

          {idle && !sleeping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-xs text-center ${isKawaii ? "text-pink-400" : "text-slate-400"}`}
            >
              {isKawaii ? "🥺 Pet is feeling lonely..." : "Idle — interact to boost mood"}
            </motion.div>
          )}
        </motion.div>
      ) : (
        <motion.button
          key="minimized"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={() => setMinimized(false)}
          className={`w-14 h-14 rounded-full border ${theme.border} ${theme.card} ${isKawaii ? theme.glow : theme.glow} flex items-center justify-center cursor-pointer hover:scale-110 transition-transform`}
        >
          <span className="text-2xl select-none">{
            mood === "sleeping" ? "💤" :
            mood === "excited" ? "🎉" :
            mood === "sad" ? "😢" :
            mood === "tired" ? "😴" : "🐱"
          }</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
