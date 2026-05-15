import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PetSparkleProps {
  trigger: number;
  isKawaii: boolean;
  label?: string;
}

const SPARKS = [
  { x: -36, y: -28, emoji: "✨", delay: 0 },
  { x: 36, y: -32, emoji: "⭐", delay: 0.06 },
  { x: -22, y: -52, emoji: "✦", delay: 0.12 },
  { x: 22, y: -56, emoji: "✨", delay: 0.08 },
  { x: 0, y: -60, emoji: "★", delay: 0.04 },
];

export const PetSparkle: React.FC<PetSparkleProps> = ({ trigger, isKawaii, label }) => {
  if (!isKawaii || trigger === 0) return null;

  return (
    <AnimatePresence>
      <div key={trigger} className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {SPARKS.map((s, i) => (
          <motion.span
            key={`${trigger}-${i}`}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: s.x,
              y: s.y,
              scale: [0, 1.3, 1, 0],
            }}
            transition={{ duration: 1.1, delay: s.delay, ease: "easeOut" }}
            className="absolute text-sm select-none"
          >
            {s.emoji}
          </motion.span>
        ))}
        {label && (
          <motion.div
            initial={{ opacity: 0, y: 0, scale: 0.7 }}
            animate={{ opacity: [0, 1, 1, 0], y: -72, scale: [0.7, 1.1, 1, 0.9] }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute bg-white/90 backdrop-blur-sm text-purple-700 text-xs font-bold rounded-full px-3 py-1 shadow-lg border border-pink-100 whitespace-nowrap"
          >
            {label}
          </motion.div>
        )}
      </div>
    </AnimatePresence>
  );
};
