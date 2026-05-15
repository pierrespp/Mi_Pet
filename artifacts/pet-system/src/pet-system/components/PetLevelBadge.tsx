import React from "react";
import { motion } from "framer-motion";
import { popIn } from "../animations/petAnimations";
import type { PetTheme } from "../themes/petThemes";

interface PetLevelBadgeProps {
  level: number;
  xpProgress: number;
  theme: PetTheme;
  isKawaii: boolean;
}

export const PetLevelBadge: React.FC<PetLevelBadgeProps> = ({ level, xpProgress, theme, isKawaii }) => {
  return (
    <div className="flex flex-col items-center gap-1 w-full px-2">
      <div className="flex items-center gap-2">
        <motion.div
          key={level}
          {...popIn}
          className={`${theme.badge} ${theme.badgeText} text-xs font-bold px-3 py-1 rounded-full`}
        >
          Lv. {level}
        </motion.div>
        {isKawaii && level >= 10 && <span className="text-sm">🌟</span>}
      </div>
      <div className={`w-full h-1.5 rounded-full ${theme.progressBg}`}>
        <motion.div
          className={`h-1.5 rounded-full bg-gradient-to-r ${isKawaii ? "from-yellow-400 to-pink-500" : "from-slate-400 to-slate-600"}`}
          animate={{ width: `${xpProgress}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
      <span className={`text-xs ${isKawaii ? "text-purple-400" : "text-slate-400"}`}>
        XP: {Math.round(xpProgress)}%
      </span>
    </div>
  );
};
