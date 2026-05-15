import type { ThemeMode } from "../types/petTypes";

export interface PetTheme {
  bg: string;
  card: string;
  accent: string;
  text: string;
  subtext: string;
  border: string;
  glow: string;
  badge: string;
  badgeText: string;
  button: string;
  buttonText: string;
  progressBg: string;
  progressFill: string;
  petBody: string;
  petFace: string;
  petAccent: string;
}

export const KAWAII_THEME: PetTheme = {
  bg: "from-pink-100 via-purple-50 to-blue-100",
  card: "bg-white/80 backdrop-blur-sm",
  accent: "#f472b6",
  text: "#6b21a8",
  subtext: "#a855f7",
  border: "border-pink-200",
  glow: "shadow-[0_0_30px_rgba(244,114,182,0.4)]",
  badge: "bg-gradient-to-r from-pink-400 to-purple-500",
  badgeText: "text-white",
  button: "bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600",
  buttonText: "text-white",
  progressBg: "bg-pink-100",
  progressFill: "from-pink-400 to-purple-500",
  petBody: "#f9a8d4",
  petFace: "#fbcfe8",
  petAccent: "#e879f9",
};

export const CLEAN_THEME: PetTheme = {
  bg: "from-gray-50 to-slate-100",
  card: "bg-white",
  accent: "#3b82f6",
  text: "#1e293b",
  subtext: "#64748b",
  border: "border-slate-200",
  glow: "shadow-md",
  badge: "bg-slate-800",
  badgeText: "text-white",
  button: "bg-slate-800 hover:bg-slate-700",
  buttonText: "text-white",
  progressBg: "bg-slate-100",
  progressFill: "from-blue-400 to-blue-600",
  petBody: "#94a3b8",
  petFace: "#cbd5e1",
  petAccent: "#3b82f6",
};

export function getTheme(mode: ThemeMode): PetTheme {
  return mode === "kawaii" ? KAWAII_THEME : CLEAN_THEME;
}
