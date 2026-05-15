import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { CelebrationType } from "../types/petTypes";

interface CelebrationFXProps {
  celebration: CelebrationType;
}

const PARTICLES = ["✨", "🌸", "⭐", "💖", "🎀", "🌟", "✦", "🎉"];

function makeParticles(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * 360;
    const dist = 50 + Math.random() * 50;
    const rad = (angle * Math.PI) / 180;
    return {
      id: i,
      tx: Math.round(Math.cos(rad) * dist),
      ty: Math.round(Math.sin(rad) * dist - 20),
      emoji: PARTICLES[i % PARTICLES.length],
      size: 12 + Math.floor(Math.random() * 8),
      delay: (i / count) * 0.25,
    };
  });
}

const MINI_PARTICLES = makeParticles(8);
const MEGA_PARTICLES = makeParticles(20);

export const CelebrationFX: React.FC<CelebrationFXProps> = ({ celebration }) => {
  const particles = celebration === "mega" ? MEGA_PARTICLES : MINI_PARTICLES;
  const duration = celebration === "mega" ? 1.6 : 1.0;

  return (
    <AnimatePresence>
      {celebration && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
          {particles.map((p) => (
            <motion.span
              key={`${celebration}-${p.id}`}
              className="absolute select-none"
              style={{ fontSize: p.size }}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: p.tx,
                y: p.ty,
                scale: [0, 1.2, 1, 0],
              }}
              transition={{ duration, delay: p.delay, ease: "easeOut" }}
            >
              {p.emoji}
            </motion.span>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
};
