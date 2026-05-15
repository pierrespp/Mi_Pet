import React from "react";
import { motion } from "framer-motion";
import type { PetMood } from "../types/petTypes";
import type { PetTheme } from "../themes/petThemes";
import {
  idleFloat,
  happyBounce,
  celebrateShake,
  sleepBreath,
  sadDroop,
  excitedWiggle,
} from "../animations/petAnimations";

interface PetAvatarProps {
  mood: PetMood;
  theme: PetTheme;
  isKawaii: boolean;
}

function getVariant(mood: PetMood) {
  switch (mood) {
    case "excited": return excitedWiggle;
    case "happy": return idleFloat;
    case "sleeping": return sleepBreath;
    case "sad": return sadDroop;
    case "tired": return sadDroop;
    default: return idleFloat;
  }
}

function EyeExpression({ mood, isKawaii }: { mood: PetMood; isKawaii: boolean }) {
  const eyeColor = isKawaii ? "#6b21a8" : "#1e293b";
  if (mood === "sleeping") {
    return (
      <>
        <path d="M 38 52 Q 44 48 50 52" stroke={eyeColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 70 52 Q 76 48 82 52" stroke={eyeColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    );
  }
  if (mood === "sad" || mood === "tired") {
    return (
      <>
        <ellipse cx="44" cy="54" rx="6" ry="5" fill={eyeColor} />
        <ellipse cx="76" cy="54" rx="6" ry="5" fill={eyeColor} />
        <ellipse cx="43" cy="52" rx="2" ry="1.5" fill="white" />
        <ellipse cx="75" cy="52" rx="2" ry="1.5" fill="white" />
      </>
    );
  }
  if (mood === "excited") {
    return (
      <>
        <ellipse cx="44" cy="53" rx="7" ry="8" fill={eyeColor} />
        <ellipse cx="76" cy="53" rx="7" ry="8" fill={eyeColor} />
        <ellipse cx="42" cy="51" rx="2.5" ry="2.5" fill="white" />
        <ellipse cx="74" cy="51" rx="2.5" ry="2.5" fill="white" />
      </>
    );
  }
  return (
    <>
      <ellipse cx="44" cy="54" rx="6.5" ry="7" fill={eyeColor} />
      <ellipse cx="76" cy="54" rx="6.5" ry="7" fill={eyeColor} />
      <ellipse cx="42" cy="52" rx="2" ry="2" fill="white" />
      <ellipse cx="74" cy="52" rx="2" ry="2" fill="white" />
    </>
  );
}

function MouthExpression({ mood }: { mood: PetMood }) {
  const color = "#e879f9";
  if (mood === "sleeping") {
    return <ellipse cx="60" cy="74" rx="8" ry="5" fill={color} opacity="0.6" />;
  }
  if (mood === "sad" || mood === "tired") {
    return <path d="M 48 75 Q 60 68 72 75" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />;
  }
  if (mood === "excited") {
    return (
      <>
        <path d="M 46 70 Q 60 84 74 70" stroke={color} strokeWidth="2.5" fill={color} fillOpacity="0.3" strokeLinecap="round" />
      </>
    );
  }
  return (
    <path d="M 48 70 Q 60 80 72 70" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
  );
}

function Cheeks({ mood, isKawaii }: { mood: PetMood; isKawaii: boolean }) {
  if (!isKawaii || (mood === "sleeping" || mood === "sad")) return null;
  return (
    <>
      <ellipse cx="30" cy="66" rx="8" ry="5" fill="#f9a8d4" opacity="0.6" />
      <ellipse cx="90" cy="66" rx="8" ry="5" fill="#f9a8d4" opacity="0.6" />
    </>
  );
}

function SleepZs({ isKawaii }: { isKawaii: boolean }) {
  if (!isKawaii) return null;
  return (
    <g opacity="0.7">
      <text x="92" y="30" fontSize="12" fill="#a855f7" fontWeight="bold">z</text>
      <text x="100" y="18" fontSize="16" fill="#c084fc" fontWeight="bold">z</text>
      <text x="110" y="8" fontSize="10" fill="#d8b4fe" fontWeight="bold">z</text>
    </g>
  );
}

export const PetAvatar: React.FC<PetAvatarProps> = ({ mood, theme, isKawaii }) => {
  const variant = getVariant(mood);

  return (
    <motion.div
      className="relative flex items-center justify-center select-none cursor-pointer"
      variants={variant}
      animate="animate"
      whileTap={{ scale: 0.92 }}
    >
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Glow */}
        {isKawaii && (
          <ellipse cx="60" cy="105" rx="30" ry="6" fill={theme.petAccent} opacity="0.2" />
        )}

        {/* Ears */}
        <ellipse cx="28" cy="42" rx="16" ry="18" fill={theme.petBody} />
        <ellipse cx="92" cy="42" rx="16" ry="18" fill={theme.petBody} />
        {isKawaii && (
          <>
            <ellipse cx="28" cy="42" rx="9" ry="11" fill="#f9a8d4" opacity="0.5" />
            <ellipse cx="92" cy="42" rx="9" ry="11" fill="#f9a8d4" opacity="0.5" />
          </>
        )}

        {/* Body */}
        <ellipse cx="60" cy="72" rx="38" ry="36" fill={theme.petBody} />
        {isKawaii && (
          <ellipse cx="60" cy="72" rx="24" ry="20" fill={theme.petFace} opacity="0.4" />
        )}

        {/* Face */}
        <EyeExpression mood={mood} isKawaii={isKawaii} />
        <MouthExpression mood={mood} />
        <Cheeks mood={mood} isKawaii={isKawaii} />

        {/* Nose */}
        <ellipse cx="60" cy="64" rx="3" ry="2" fill={isKawaii ? "#e879f9" : "#64748b"} opacity="0.7" />

        {/* Sleep Zs */}
        {mood === "sleeping" && <SleepZs isKawaii={isKawaii} />}

        {/* Stars for excited */}
        {mood === "excited" && isKawaii && (
          <>
            <text x="8" y="28" fontSize="14" fill="#fbbf24">★</text>
            <text x="98" y="28" fontSize="10" fill="#f472b6">✦</text>
          </>
        )}
      </svg>
    </motion.div>
  );
};
