import React, { useState, useEffect, useRef } from "react";
import { PET_DEFINITIONS } from "../pets/petDefinitions";
import type { PetId, PetMood } from "../types/petTypes";

interface PetAvatarProps {
  petId: PetId;
  mood: PetMood;
  size?: number;
  isKawaii: boolean;
  onClick?: () => void;
}

export const PetAvatar: React.FC<PetAvatarProps> = ({ petId, mood, size = 120, isKawaii, onClick }) => {
  const def = PET_DEFINITIONS[petId] ?? PET_DEFINITIONS["mi"];
  const SVG = def.SVG;

  // Random blink behavior
  const [blinking, setBlinking] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function scheduleNextBlink() {
      const wait = 2000 + Math.random() * 4000;
      timerRef.current = setTimeout(() => {
        if (mood === "sleepy") { scheduleNextBlink(); return; }
        setBlinking(true);
        setTimeout(() => {
          setBlinking(false);
          scheduleNextBlink();
        }, 180);
      }, wait);
    }
    scheduleNextBlink();
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [mood]);

  const effectiveMood: PetMood = blinking ? "sleepy" : mood;

  return (
    <div
      className="relative select-none cursor-pointer"
      style={{ width: size, height: size }}
      onClick={onClick}
    >
      {/* Glow aura (kawaii only) */}
      {isKawaii && (
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${def.glowColor} 20%, transparent 72%)`,
            filter: "blur(12px)",
            transform: "scale(1.25)",
          }}
        />
      )}
      {/* SVG pet */}
      <div className="relative z-10 pet-breathe w-full h-full">
        <SVG mood={effectiveMood} size={size} />
      </div>
    </div>
  );
};
