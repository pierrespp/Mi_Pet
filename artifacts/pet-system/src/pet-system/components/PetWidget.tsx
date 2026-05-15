import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePetEngine } from "../hooks/usePetEngine";
import { usePetReactions } from "../hooks/usePetReactions";
import {
  usePetMood, usePetHappiness, usePetEnergy,
  usePetLevel, usePetXpProgress, usePetSleep, usePetIdle,
  usePetTheme, usePetMinimized, usePetId, usePetCelebration,
  usePetIsCompact,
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
import type { PetMood, ReactionType } from "../types/petTypes";

/* ── Compact-mode helpers ─────────────────────────────────────────── */

const COMPACT_MOOD_DOT: Record<PetMood, string> = {
  ecstatic: "#f472b6",
  happy:    "#c084fc",
  neutral:  "#94a3b8",
  worried:  "#fbbf24",
  sad:      "#7dd3fc",
  sleepy:   "#a78bfa",
};

const COMPACT_REACTION_EMOJI: Record<ReactionType, string> = {
  excited:     "🎉",
  happy:       "✨",
  celebration: "🌟",
  sad:         "🥺",
  worried:     "😟",
};

/* ── Component ────────────────────────────────────────────────────── */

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
  const isCompact  = usePetIsCompact();

  const { setMinimized, setIsCompact, enqueueReaction, addHappiness, setLastInteraction } =
    usePetStore((s) => s.actions);

  const isKawaii = themeMode === "kawaii";
  const def = PET_DEFINITIONS[petId] ?? PET_DEFINITIONS["mi"];

  const [selectorOpen, setSelectorOpen] = useState(false);

  const handleFeed = () => petAdapter.onFeedPet();
  const handleRest = () => (sleeping ? petAdapter.onWakeUp() : petAdapter.onSleep());
  const handlePet  = () => {
    addHappiness(10);
    setLastInteraction(Date.now());
    enqueueReaction("Carinho! 🥰", "happy", 2500);
  };

  /* ── 1. Minimized pill ──────────────────────────────────────────── */
  if (minimized) {
    return (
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
    );
  }

  /* ── 2. Compact mode (default) ──────────────────────────────────── */
  if (isCompact) {
    return (
      <motion.div
        key="compact"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="relative flex flex-col items-center gap-1"
        style={{ pointerEvents: "none" }}
      >
        {/* Floating reaction emoji (no bubble — just emoji rises) */}
        <AnimatePresence>
          {currentReaction && (
            <motion.span
              key={currentReaction.id}
              className="absolute select-none pointer-events-none"
              style={{ top: -22, left: "50%", transform: "translateX(-50%)", zIndex: 10, fontSize: 15 }}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: [0, 1, 0.8, 0], y: -32 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            >
              {COMPACT_REACTION_EMOJI[currentReaction.type]}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Pet avatar — only interactive element */}
        <div
          className={`${currentReaction ? "pet-bounce" : "pet-float"}`}
          style={{ width: 64, height: 64, pointerEvents: "auto", cursor: "pointer" }}
          onClick={() => setIsCompact(false)}
          title={`${def.name} · ${mood}`}
        >
          <PetAvatar petId={petId} mood={mood} size={64} isKawaii={isKawaii} />
        </div>

        {/* Mood dot (4px) */}
        <div
          className="rounded-full"
          style={{
            width: 4,
            height: 4,
            background: COMPACT_MOOD_DOT[mood],
            opacity: 0.65,
            pointerEvents: "none",
          }}
        />
      </motion.div>
    );
  }

  /* ── 3. Full floating companion ─────────────────────────────────── */
  return (
    <>
      <motion.div
        key="full"
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="relative flex flex-col items-center"
        style={{ width: 220, gap: 10 }}
      >
        {/* Ambient orbs */}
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
              className="text-xs cursor-pointer flex items-center gap-1 px-2 py-0.5 rounded-full"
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
              {/* Compact button — both themes */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsCompact(true)}
                title="Modo compacto"
                className="w-5 h-5 rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  background: isKawaii ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(8px)",
                  border: `1px solid ${isKawaii ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.1)"}`,
                  color: isKawaii ? "#a78bfa" : "rgba(148,163,184,0.5)",
                  fontSize: 11,
                }}
              >
                ◎
              </motion.button>
              {/* Minimize button */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setMinimized(true)}
                className="w-5 h-5 rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  background: isKawaii ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(8px)",
                  border: `1px solid ${isKawaii ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.1)"}`,
                  color: isKawaii ? "#a78bfa" : "rgba(148,163,184,0.5)",
                  fontSize: 11,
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

          {/* Pet avatar — celebration animation drives CSS class */}
          <div
            className={`relative ${celebration === "mega" ? "pet-celebrate" : celebration === "micro" ? "pet-bounce" : "pet-float"}`}
            style={{ width: 130, height: 130 }}
          >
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

          {/* Level indicator */}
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

      <PetSelectionModal open={selectorOpen} onClose={() => setSelectorOpen(false)} />
    </>
  );
};
