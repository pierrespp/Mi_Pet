import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PetSparkleProps {
  trigger: number;
  isKawaii: boolean;
  label?: string;
}

const POSITIONS = [
  { x: -30, y: -20 },
  { x: 30, y: -25 },
  { x: -20, y: -40 },
  { x: 20, y: -45 },
  { x: 0, y: -50 },
];

export const PetSparkle: React.FC<PetSparkleProps> = ({ trigger, isKawaii, label }) => {
  if (!isKawaii) return null;

  return (
    <AnimatePresence>
      {trigger > 0 && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {POSITIONS.map((pos, i) => (
            <motion.span
              key={`${trigger}-${i}`}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 1, 0], x: pos.x, y: pos.y, scale: [0, 1.2, 1, 0] }}
              transition={{ duration: 1.0, delay: i * 0.07, ease: "easeOut" }}
              className="absolute text-sm select-none"
            >
              {i % 2 === 0 ? "✨" : "⭐"}
            </motion.span>
          ))}
          {label && (
            <motion.div
              initial={{ opacity: 0, y: 0, scale: 0.7 }}
              animate={{ opacity: [0, 1, 1, 0], y: -60, scale: [0.7, 1.1, 1, 0.8] }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute bg-white/90 text-purple-700 text-xs font-bold rounded-full px-3 py-1 shadow-md border border-pink-200"
            >
              {label}
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
};
