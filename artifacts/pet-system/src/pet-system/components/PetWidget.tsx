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
import { getTheme } from "../themes/petThemes";
import { PetAvatar } from "./PetAvatar";
import { PetBubble } from "./PetBubble";
import { PetStatusDots } from "./PetStatusDots";
import { PetSleepOverlay } from "./PetSleepOverlay";
import { PetSparkle } from "./PetSparkle";

interface PetWidgetProps {
  onCompleteTask?: () => void;
  onRestartTurn?: () => void;
  onFeed?: () => void;
  onSleep?: () => void;
  sparkleTrigger?: number;
  sparkleLabel?: string;
}

export const PetWidget: React.FC<PetWidgetProps> = ({
  onCompleteTask,
  onRestartTurn,
  onFeed,
  onSleep,
  sparkleTrigger = 0,
  sparkleLabel,
}) => {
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

  const theme = getTheme(themeMode);
  const isKawaii = themeMode === "kawaii";

  const floatAnimation = {
    y: [0, -8, 0],
    transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
  };

  return (
    <AnimatePresence mode="wait">
      {!minimized ? (
        <motion.div
          key="expanded"
          initial={{ opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 16 }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
          className="relative flex flex-col items-center gap-3 pointer-events-none"
          style={{ minWidth: 180 }}
        >
          {/* Sleep overlay sits behind everything */}
          <PetSleepOverlay sleeping={sleeping} isKawaii={isKawaii} />

          {/* Minimize button — barely visible, top-right */}
          <button
            onClick={() => setMinimized(true)}
            className={`absolute -top-2 -right-2 z-10 pointer-events-auto w-6 h-6 rounded-full flex items-center justify-center text-xs transition-all cursor-pointer ${
              isKawaii
                ? "bg-white/40 hover:bg-white/70 text-purple-300 hover:text-purple-500 backdrop-blur-sm border border-pink-200/30"
                : "bg-white/10 hover:bg-white/20 text-slate-400 hover:text-slate-300 backdrop-blur-sm border border-white/10"
            }`}
          >
            −
          </button>

          {/* Speech bubble — floats above avatar, auto-fades */}
          <div className="h-12 flex items-end justify-center">
            <PetBubble mood={mood} isKawaii={isKawaii} level={level} />
          </div>

          {/* Floating avatar */}
          <motion.div
            animate={floatAnimation}
            className="relative flex items-center justify-center"
          >
            <PetAvatar mood={mood} theme={theme} isKawaii={isKawaii} />
            <PetSparkle trigger={sparkleTrigger} isKawaii={isKawaii} label={sparkleLabel} />
          </motion.div>

          {/* Idle indicator — subtle */}
          <AnimatePresence>
            {idle && !sleeping && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`text-xs pointer-events-none ${
                  isKawaii ? "text-pink-300/80" : "text-slate-500/60"
                }`}
              >
                {isKawaii ? "🥺 lonely..." : "idle"}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Status dots — minimalist indicators */}
          <PetStatusDots
            happiness={happiness}
            energy={energy}
            mood={mood}
            level={level}
            xpProgress={xpProgress}
            isKawaii={isKawaii}
          />
        </motion.div>
      ) : (
        <motion.button
          key="minimized"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.4 }}
          transition={{ type: "spring", stiffness: 350, damping: 22 }}
          onClick={() => setMinimized(false)}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.92 }}
          className={`pointer-events-auto w-14 h-14 rounded-full flex items-center justify-center cursor-pointer ${
            isKawaii
              ? "bg-white/30 backdrop-blur-md border border-pink-200/40 shadow-[0_0_24px_rgba(244,114,182,0.3)]"
              : "bg-white/10 backdrop-blur-md border border-white/15 shadow-md"
          }`}
        >
          <motion.span
            className="text-2xl select-none"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            {mood === "sleeping" ? "💤"
              : mood === "excited" ? "✨"
              : mood === "sad" ? "🥺"
              : mood === "tired" ? "😴"
              : isKawaii ? "🐱" : "○"}
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
