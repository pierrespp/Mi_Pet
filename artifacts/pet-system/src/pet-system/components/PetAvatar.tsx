import React from "react";
import { motion } from "framer-motion";
import type { PetMood } from "../types/petTypes";
import type { PetTheme } from "../themes/petThemes";

interface PetAvatarProps {
  mood: PetMood;
  theme: PetTheme;
  isKawaii: boolean;
}

function EyePair({ mood, isKawaii }: { mood: PetMood; isKawaii: boolean }) {
  const eyeColor = isKawaii ? "#6b21a8" : "#475569";
  const pupilColor = isKawaii ? "#3b0764" : "#1e293b";

  if (mood === "sleeping") {
    return (
      <g>
        <path d="M 34 56 Q 41 52 48 56" stroke={eyeColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 72 56 Q 79 52 86 56" stroke={eyeColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (mood === "sad") {
    return (
      <g>
        <ellipse cx="41" cy="57" rx="6" ry="5.5" fill={eyeColor} />
        <ellipse cx="79" cy="57" rx="6" ry="5.5" fill={eyeColor} />
        <ellipse cx="40" cy="55.5" rx="2" ry="1.5" fill="white" opacity="0.8" />
        <ellipse cx="78" cy="55.5" rx="2" ry="1.5" fill="white" opacity="0.8" />
        {isKawaii && (
          <>
            <ellipse cx="37" cy="65" rx="3" ry="1.5" fill="#a5f3fc" opacity="0.6" />
            <ellipse cx="75" cy="65" rx="3" ry="1.5" fill="#a5f3fc" opacity="0.6" />
          </>
        )}
      </g>
    );
  }
  if (mood === "tired") {
    return (
      <g>
        <ellipse cx="41" cy="57" rx="6" ry="4" fill={eyeColor} />
        <ellipse cx="79" cy="57" rx="6" ry="4" fill={eyeColor} />
        <rect x="35" y="53" width="12" height="3" rx="2" fill={isKawaii ? "#f9a8d4" : "#94a3b8"} opacity="0.7" />
        <rect x="73" y="53" width="12" height="3" rx="2" fill={isKawaii ? "#f9a8d4" : "#94a3b8"} opacity="0.7" />
      </g>
    );
  }
  if (mood === "excited") {
    return (
      <g>
        <ellipse cx="41" cy="56" rx="7" ry="8" fill={eyeColor} />
        <ellipse cx="79" cy="56" rx="7" ry="8" fill={eyeColor} />
        <ellipse cx="39" cy="54" rx="2.5" ry="2.5" fill="white" opacity="0.9" />
        <ellipse cx="77" cy="54" rx="2.5" ry="2.5" fill="white" opacity="0.9" />
        <ellipse cx="44" cy="59" rx="1.2" ry="1.2" fill={pupilColor} opacity="0.5" />
        <ellipse cx="82" cy="59" rx="1.2" ry="1.2" fill={pupilColor} opacity="0.5" />
      </g>
    );
  }
  return (
    <g>
      <ellipse cx="41" cy="57" rx="6.5" ry="7" fill={eyeColor} />
      <ellipse cx="79" cy="57" rx="6.5" ry="7" fill={eyeColor} />
      <ellipse cx="39" cy="55" rx="2" ry="2" fill="white" opacity="0.9" />
      <ellipse cx="77" cy="55" rx="2" ry="2" fill="white" opacity="0.9" />
    </g>
  );
}

function Mouth({ mood, isKawaii }: { mood: PetMood; isKawaii: boolean }) {
  const color = isKawaii ? "#e879f9" : "#64748b";
  if (mood === "sleeping") return <ellipse cx="60" cy="76" rx="7" ry="4" fill={color} opacity="0.5" />;
  if (mood === "sad") return <path d="M 50 76 Q 60 70 70 76" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />;
  if (mood === "tired") return <path d="M 50 74 Q 60 76 70 74" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />;
  if (mood === "excited") return (
    <g>
      <path d="M 47 71 Q 60 86 73 71" stroke={color} strokeWidth="2.5" fill={isKawaii ? "#fdf4ff" : "none"} strokeLinecap="round" />
    </g>
  );
  return <path d="M 49 72 Q 60 82 71 72" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />;
}

function Cheeks({ mood, isKawaii }: { mood: PetMood; isKawaii: boolean }) {
  if (!isKawaii || mood === "sleeping" || mood === "sad") return null;
  const opacity = mood === "excited" ? 0.7 : 0.45;
  return (
    <>
      <ellipse cx="24" cy="68" rx="9" ry="6" fill="#fda4af" opacity={opacity} />
      <ellipse cx="96" cy="68" rx="9" ry="6" fill="#fda4af" opacity={opacity} />
    </>
  );
}

function KawaiiGlow({ mood }: { mood: PetMood }) {
  const colors: Record<PetMood, string> = {
    excited: "rgba(250,204,21,0.25)",
    happy: "rgba(244,114,182,0.2)",
    neutral: "rgba(167,139,250,0.12)",
    sad: "rgba(147,197,253,0.15)",
    tired: "rgba(167,139,250,0.1)",
    sleeping: "rgba(196,181,253,0.15)",
  };
  return (
    <ellipse cx="60" cy="60" rx="55" ry="55" fill={`url(#glowGrad-${mood})`} />
  );
}

export const PetAvatar: React.FC<PetAvatarProps> = ({ mood, theme, isKawaii }) => {
  const breathingAnimation = {
    scale: [1, 0.975, 1],
    transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
  };

  const moodMotion = mood === "excited"
    ? { rotate: [-4, 4, -4, 4, 0], transition: { duration: 0.5, repeat: Infinity, ease: "easeInOut" } }
    : mood === "sleeping" || mood === "tired"
    ? { scale: [1, 1.04, 1], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } }
    : mood === "sad"
    ? { y: [0, 3, 0], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } }
    : breathingAnimation;

  const blobFill = isKawaii
    ? "url(#kawaiiBlobGrad)"
    : "none";
  const blobStroke = isKawaii ? "none" : "#94a3b8";
  const blobStrokeWidth = isKawaii ? "0" : "2.5";

  return (
    <motion.div
      className="relative select-none cursor-pointer pointer-events-auto"
      animate={moodMotion}
      whileTap={{ scale: 0.9, transition: { duration: 0.1 } }}
    >
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: "visible" }}
      >
        <defs>
          <radialGradient id="kawaiiBlobGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor={isKawaii ? "#fce7f3" : "#f1f5f9"} />
            <stop offset="60%" stopColor={theme.petBody} />
            <stop offset="100%" stopColor={isKawaii ? "#e879f9" : "#94a3b8"} stopOpacity="0.4" />
          </radialGradient>
          <radialGradient id={`glowGrad-${mood}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          {isKawaii && (
            <filter id="softGlow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          )}
        </defs>

        {/* Ambient glow for kawaii */}
        {isKawaii && (
          <ellipse
            cx="60" cy="68"
            rx="38" ry="12"
            fill={theme.petAccent}
            opacity="0.12"
            style={{ filter: "blur(8px)" }}
          />
        )}

        {/* Ears */}
        <ellipse
          cx="28" cy="38" rx="15" ry="17"
          fill={blobFill} stroke={blobStroke} strokeWidth={blobStrokeWidth}
        />
        <ellipse
          cx="92" cy="38" rx="15" ry="17"
          fill={blobFill} stroke={blobStroke} strokeWidth={blobStrokeWidth}
        />
        {isKawaii && (
          <>
            <ellipse cx="28" cy="38" rx="8" ry="10" fill="#fce7f3" opacity="0.6" />
            <ellipse cx="92" cy="38" rx="8" ry="10" fill="#fce7f3" opacity="0.6" />
          </>
        )}

        {/* Main body — organic blob */}
        <path
          d="M 60 14 C 82 12, 104 28, 106 52 C 108 72, 96 94, 75 103 C 58 110, 38 108, 22 96 C 8 84, 10 62, 14 46 C 18 28, 40 16, 60 14 Z"
          fill={blobFill}
          stroke={blobStroke}
          strokeWidth={blobStrokeWidth}
        />

        {/* Inner face highlight — kawaii */}
        {isKawaii && (
          <path
            d="M 60 28 C 74 26, 90 38, 90 56 C 90 72, 78 84, 62 86 C 48 88, 36 78, 34 62 C 32 46, 44 30, 60 28 Z"
            fill="#fdf4ff"
            opacity="0.35"
          />
        )}

        {/* Nose */}
        <ellipse cx="60" cy="66" rx="3" ry="2" fill={isKawaii ? "#e879f9" : "#94a3b8"} opacity="0.7" />

        {/* Eyes */}
        <EyePair mood={mood} isKawaii={isKawaii} />

        {/* Mouth */}
        <Mouth mood={mood} isKawaii={isKawaii} />

        {/* Cheeks */}
        <Cheeks mood={mood} isKawaii={isKawaii} />

        {/* Sleep Zs — kawaii only */}
        {mood === "sleeping" && isKawaii && (
          <g opacity="0.7">
            <motion.text
              x="97" y="34" fontSize="11" fill="#a78bfa" fontWeight="bold"
              animate={{ y: [34, 24, 14], opacity: [0.8, 0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >z</motion.text>
            <motion.text
              x="106" y="22" fontSize="15" fill="#c4b5fd" fontWeight="bold"
              animate={{ y: [22, 10, -2], opacity: [0.6, 0.3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >z</motion.text>
          </g>
        )}

        {/* Excited sparkle burst */}
        {mood === "excited" && isKawaii && (
          <g>
            <text x="96" y="26" fontSize="13" fill="#fbbf24">★</text>
            <text x="6" y="32" fontSize="10" fill="#f472b6">✦</text>
          </g>
        )}
      </svg>
    </motion.div>
  );
};
