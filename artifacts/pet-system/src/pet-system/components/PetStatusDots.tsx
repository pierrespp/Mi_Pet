import React from "react";
import { motion } from "framer-motion";
import type { PetMood } from "../types/petTypes";

interface PetStatusDotsProps {
  happiness: number;
  energy: number;
  mood: PetMood;
  level: number;
  xpProgress: number;
  isKawaii: boolean;
}

function HappinessDot({ value, isKawaii }: { value: number; isKawaii: boolean }) {
  const full = value >= 70;
  const mid = value >= 35;
  const color = isKawaii
    ? full ? "#f472b6" : mid ? "#fb923c" : "#94a3b8"
    : full ? "#64748b" : mid ? "#94a3b8" : "#cbd5e1";
  return (
    <motion.div
      className="flex items-center gap-1"
      title={`Happiness: ${Math.round(value)}%`}
    >
      <motion.div
        animate={{ scale: full ? [1, 1.2, 1] : 1 }}
        transition={{ duration: 2, repeat: full ? Infinity : 0, ease: "easeInOut" }}
        style={{ color }}
        className="text-xs leading-none"
      >
        {full ? "♥" : mid ? "♡" : "♡"}
      </motion.div>
      {isKawaii && (
        <div className="w-10 h-1 rounded-full bg-pink-100/60 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: color }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      )}
    </motion.div>
  );
}

function EnergyDot({ value, isKawaii }: { value: number; isKawaii: boolean }) {
  const full = value >= 70;
  const mid = value >= 35;
  const color = isKawaii
    ? full ? "#facc15" : mid ? "#fb923c" : "#94a3b8"
    : full ? "#64748b" : mid ? "#94a3b8" : "#e2e8f0";
  return (
    <motion.div
      className="flex items-center gap-1"
      title={`Energy: ${Math.round(value)}%`}
    >
      <span style={{ color }} className="text-xs leading-none">
        {full ? "⚡" : mid ? "·" : "–"}
      </span>
      {isKawaii && (
        <div className="w-10 h-1 rounded-full bg-yellow-100/60 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: color }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      )}
    </motion.div>
  );
}

function LevelPill({ level, xpProgress, isKawaii }: { level: number; xpProgress: number; isKawaii: boolean }) {
  return (
    <div
      className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        isKawaii
          ? "bg-white/60 text-purple-600 border border-pink-200/60 backdrop-blur-sm"
          : "bg-white/30 text-slate-400 border border-slate-200/40 backdrop-blur-sm"
      }`}
    >
      <span>Lv.{level}</span>
      <div className={`w-12 h-1 rounded-full ${isKawaii ? "bg-pink-100/60" : "bg-slate-200/40"} overflow-hidden`}>
        <motion.div
          className={`h-full rounded-full ${isKawaii ? "bg-gradient-to-r from-pink-400 to-purple-500" : "bg-slate-400"}`}
          animate={{ width: `${xpProgress}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export const PetStatusDots: React.FC<PetStatusDotsProps> = ({
  happiness, energy, mood, level, xpProgress, isKawaii,
}) => {
  return (
    <div className="flex flex-col items-center gap-2 pointer-events-none">
      {/* Mood label — tiny */}
      {isKawaii && (
        <div className="text-xs text-purple-300/80 font-medium tracking-wide capitalize">
          {mood}
        </div>
      )}

      {/* Mini status row */}
      <div className="flex items-center gap-3">
        <HappinessDot value={happiness} isKawaii={isKawaii} />
        <EnergyDot value={energy} isKawaii={isKawaii} />
      </div>

      {/* Level pill */}
      <LevelPill level={level} xpProgress={xpProgress} isKawaii={isKawaii} />
    </div>
  );
};
