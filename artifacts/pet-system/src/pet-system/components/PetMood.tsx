import React from "react";
import type { PetMood } from "../types/petTypes";
import type { PetTheme } from "../themes/petThemes";

interface PetMoodProps {
  mood: PetMood;
  happiness: number;
  energy: number;
  theme: PetTheme;
  isKawaii: boolean;
}

const MOOD_LABELS: Record<PetMood, string> = {
  happy: "Happy",
  excited: "Excited!",
  neutral: "Neutral",
  sad: "Sad",
  tired: "Tired",
  sleeping: "Sleeping",
};

const MOOD_EMOJIS: Record<PetMood, string> = {
  happy: "😊",
  excited: "🎉",
  neutral: "😐",
  sad: "😢",
  tired: "😴",
  sleeping: "💤",
};

function StatBar({ label, value, fill, bg, isKawaii }: {
  label: string;
  value: number;
  fill: string;
  bg: string;
  isKawaii: boolean;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex justify-between items-center">
        <span className={`text-xs font-medium ${isKawaii ? "text-purple-600" : "text-slate-600"}`}>{label}</span>
        <span className={`text-xs ${isKawaii ? "text-purple-400" : "text-slate-400"}`}>{Math.round(value)}%</span>
      </div>
      <div className={`w-full h-2 rounded-full ${bg}`}>
        <div
          className={`h-2 rounded-full bg-gradient-to-r ${fill} transition-all duration-700`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export const PetMood: React.FC<PetMoodProps> = ({ mood, happiness, energy, theme, isKawaii }) => {
  return (
    <div className="flex flex-col gap-2 w-full px-2">
      <div className="flex items-center justify-center gap-2">
        <span className="text-base">{MOOD_EMOJIS[mood]}</span>
        <span className={`text-sm font-semibold ${isKawaii ? "text-purple-700" : "text-slate-700"}`}>
          {MOOD_LABELS[mood]}
        </span>
      </div>
      <StatBar
        label="Happiness"
        value={happiness}
        fill={theme.progressFill}
        bg={theme.progressBg}
        isKawaii={isKawaii}
      />
      <StatBar
        label="Energy"
        value={energy}
        fill={isKawaii ? "from-yellow-300 to-orange-400" : "from-blue-400 to-cyan-500"}
        bg={theme.progressBg}
        isKawaii={isKawaii}
      />
    </div>
  );
};
