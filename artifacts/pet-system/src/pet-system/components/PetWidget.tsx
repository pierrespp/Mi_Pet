import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePetEngine } from "../hooks/usePetEngine";
import { usePetReactions } from "../hooks/usePetReactions";
import {
  usePetMood, usePetHappiness, usePetEnergy,
  usePetLevel, usePetXpProgress, usePetSleep, usePetIdle,
  usePetTheme, usePetMinimized, usePetId, usePetCelebration,
} from "../hooks/usePetState";
import { usePetStore } from "../store/petStore";
import { petAdapter } from "../adapters/petAdapter";
import { PET_DEFINITIONS } from "../pets/petDefinitions";
import { AmbientOrbs } from "./AmbientOrbs";
import { CelebrationFX } from "./CelebrationFX";
import { PetAvatar } from "./PetAvatar";
import { PetBubble } from "./PetBubble";
import { StatusPills } from "./StatusPills";
import { ActionButtons } from "./ActionButtons";
import { PetSelectionModal } from "./PetSelectionModal";

export const PetWidget: React.FC = () => {
  usePetEngine();
  const { currentReaction } = usePetReactions();

  const petId      = usePetId();
  const mood       = usePetMood();
  const happiness  = usePetHappiness();
  const energy     = usePetEnergy();
  const level      = usePetLevel();
  const xpProgress = usePetXpProgress();
  const sleeping   = usePetSleep();
  const idle       = usePetIdle();
  const themeMode  = usePetTheme();
  const minimized  = usePetMinimized();
  const celebration= usePetCelebration();

  const { setMinimized, enqueueReaction, addHappiness, setLastInteraction } = usePetStore(s => s.actions);

  const isKawaii = themeMode === "kawaii";
  const def = PET_DEFINITIONS[petId];

  const [selectorOpen, setSelectorOpen] = useState(false);
  const [expanded, setExpanded] = useState(true);

  React.useEffect(() => {
    if (isKawaii) setExpanded(true);
  }, [isKawaii]);

  const handleFeed = () => petAdapter.onFeedPet();
  const handleRest = () => sleeping ? petAdapter.onWakeUp() : petAdapter.onSleep();
  const handlePet  = () => {
    addHappiness(10);
    setLastInteraction(Date.now());
    enqueueReaction("Carinho! 🥰", "happy", 2500);
  };

  // ── Minimized pill ────────────────────────────────────────────────
  if (minimized) {
    return (
      <AnimatePresence>
        <motion.button
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setMinimized(false)}
          className="w-14 h-14 rounded-full cursor-pointer flex items-center justify-center"
          style={{
            background: isKawaii ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.07)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: `1px solid ${isKawaii ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.12)"}`,
            boxShadow: isKawaii ? `0 0 20px ${def.glowColor}` : "0 2px 12px rgba(0,0,0,0.15)",
          }}
        >
          <div className="pet-float w-10 h-10">
            <def.SVG mood={mood} size={40} />
          </div>
        </motion.button>
      </AnimatePresence>
    );
  }

  // ── Clean compact mode ────────────────────────────────────────────
  if (!isKawaii && !expanded) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative flex flex-col items-center gap-1 cursor-pointer"
        onClick={() => setExpanded(true)}
        title="Clique para expandir"
      >
        <div className="pet-float w-16 h-16" style={{ opacity: 0.82 }}>
          <PetAvatar petId={petId} mood={mood} size={64} isKawaii={false} />
        </div>
        <span className="text-xs" style={{ color: "rgba(148,163,184,0.5)", fontSize: 10 }}>
          {mood === "sleepy" ? "💤" : mood === "sad" ? "🥺" : "○"}
        </span>
      </motion.div>
    );
  }

  // ── Full floating companion ───────────────────────────────────────
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="relative flex flex-col items-center"
        style={{ width: 220, gap: 10 }}
      >
        {/* Ambient background orbs */}
        <div className="absolute pointer-events-none" style={{ inset: -50, zIndex: 0 }}>
          <AmbientOrbs mood={mood} petColor={def.glowColor} isKawaii={isKawaii} />
        </div>

        <div className="relative z-10 flex flex-col items-center w-full" style={{ gap: 8 }}>

          {/* Top controls */}
          <div className="flex justify-between items-center w-full px-1" style={{ height: 24 }}>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectorOpen(true)}
              className="text-xs cursor-pointer flex items-center gap-1 px-2 py-0.5 rounded-full transition-all"
              style={{
                background: isKawaii ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.07)",
                backdropFilter: "blur(8px)",
                border: `1px solid ${isKawaii ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.1)"}`,
                color: isKawaii ? "#7c3aed" : "rgba(148,163,184,0.7)",
                fontSize: 10,
              }}
            >
              {def.name} ▾
            </motion.button>
            <div className="flex gap-1">
              {!isKawaii && (
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setExpanded(false)}
                  className="w-5 h-5 rounded-full flex items-center justify-center cursor-pointer text-xs"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(148,163,184,0.5)",
                  }}
                  title="Modo discreto"
                >
                  ◎
                </motion.button>
              )}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setMinimized(true)}
                className="w-5 h-5 rounded-full flex items-center justify-center cursor-pointer text-xs"
                style={{
                  background: isKawaii ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(8px)",
                  border: `1px solid ${isKawaii ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.1)"}`,
                  color: isKawaii ? "#a78bfa" : "rgba(148,163,184,0.5)",
                }}
              >
                −
              </motion.button>
            </div>
          </div>

          {/* Speech bubble */}
          <div className="flex items-end justify-center" style={{ minHeight: 44 }}>
            <PetBubble currentReaction={currentReaction} mood={mood} isKawaii={isKawaii} />
          </div>

          {/* Pet avatar — floating */}
          <div className="relative pet-float" style={{ width: 130, height: 130 }}>
            <PetAvatar
              petId={petId}
              mood={mood}
              size={130}
              isKawaii={isKawaii}
              onClick={handlePet}
            />
            <CelebrationFX celebration={celebration} />
          </div>

          {/* Idle note */}
          <AnimatePresence>
            {idle && !sleeping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs pointer-events-none"
                style={{ color: isKawaii ? "rgba(244,114,182,0.7)" : "rgba(148,163,184,0.5)" }}
              >
                {isKawaii ? "🥺 está com saudade..." : "idle"}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Status pills */}
          <StatusPills happiness={happiness} energy={energy} isKawaii={isKawaii} />

          {/* Action buttons */}
          <ActionButtons
            onFeed={handleFeed}
            onRest={handleRest}
            onPet={handlePet}
            isSleeping={sleeping}
            isKawaii={isKawaii}
          />

          {/* Level indicator — subtle */}
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full w-full"
            style={{
              background: isKawaii ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.05)",
              backdropFilter: "blur(8px)",
              border: `1px solid ${isKawaii ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.08)"}`,
            }}
          >
            <span
              className="text-xs font-bold whitespace-nowrap"
              style={{ color: isKawaii ? "#7c3aed" : "rgba(165,180,252,0.6)" }}
            >
              nv.{level}
            </span>
            <div
              className="flex-1 rounded-full overflow-hidden"
              style={{ height: 4, background: isKawaii ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.07)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: isKawaii
                    ? `linear-gradient(90deg, ${def.primaryColor}, #e879f9)`
                    : "rgba(165,180,252,0.4)",
                }}
                animate={{ width: `${xpProgress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
            <span
              className="text-xs whitespace-nowrap"
              style={{ color: isKawaii ? "rgba(109,40,217,0.45)" : "rgba(148,163,184,0.35)", fontSize: 9 }}
            >
              {Math.round(xpProgress)}xp
            </span>
          </div>

        </div>
      </motion.div>

      {/* Pet selection modal (portal-style outside widget) */}
      <PetSelectionModal open={selectorOpen} onClose={() => setSelectorOpen(false)} />
    </>
  );
};
