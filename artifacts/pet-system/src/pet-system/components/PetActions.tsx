import React from "react";
import { motion } from "framer-motion";
import type { PetTheme } from "../themes/petThemes";

interface ActionButtonProps {
  label: string;
  emoji?: string;
  onClick: () => void;
  theme: PetTheme;
  isKawaii: boolean;
  variant?: "primary" | "secondary";
}

function ActionButton({ label, emoji, onClick, theme, isKawaii, variant = "primary" }: ActionButtonProps) {
  const base = "px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 active:scale-95 cursor-pointer border-none outline-none";
  const primary = `${theme.button} ${theme.buttonText}`;
  const secondary = isKawaii
    ? "bg-pink-50 text-purple-600 hover:bg-pink-100 border border-pink-200"
    : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200";

  return (
    <motion.button
      whileTap={{ scale: 0.93 }}
      onClick={onClick}
      className={`${base} ${variant === "primary" ? primary : secondary}`}
    >
      {emoji && <span className="mr-1">{emoji}</span>}
      {label}
    </motion.button>
  );
}

interface PetActionsProps {
  onCompleteTask: () => void;
  onRestartTurn: () => void;
  onFeed: () => void;
  onSleep: () => void;
  theme: PetTheme;
  isKawaii: boolean;
  isSleeping: boolean;
}

export const PetActions: React.FC<PetActionsProps> = ({
  onCompleteTask, onRestartTurn, onFeed, onSleep, theme, isKawaii, isSleeping,
}) => {
  return (
    <div className="flex flex-wrap gap-1.5 justify-center px-2">
      <ActionButton label="Complete Task" emoji="✅" onClick={onCompleteTask} theme={theme} isKawaii={isKawaii} variant="primary" />
      <ActionButton label="Restart Turn" emoji="🔄" onClick={onRestartTurn} theme={theme} isKawaii={isKawaii} variant="secondary" />
      <ActionButton label="Feed" emoji="🍭" onClick={onFeed} theme={theme} isKawaii={isKawaii} variant="secondary" />
      <ActionButton
        label={isSleeping ? "Wake Up" : "Sleep"}
        emoji={isSleeping ? "☀️" : "💤"}
        onClick={onSleep}
        theme={theme}
        isKawaii={isKawaii}
        variant="secondary"
      />
    </div>
  );
};
