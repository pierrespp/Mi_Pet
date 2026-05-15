import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PetSleepOverlayProps {
  sleeping: boolean;
  isKawaii: boolean;
}

export const PetSleepOverlay: React.FC<PetSleepOverlayProps> = ({ sleeping, isKawaii }) => {
  if (!isKawaii) return null;
  return (
    <AnimatePresence>
      {sleeping && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 pointer-events-none rounded-3xl overflow-hidden"
        >
          {[
            { size: 11, x: 48, delay: 0, duration: 2.2 },
            { size: 15, x: 60, delay: 0.6, duration: 2.4 },
            { size: 9, x: 54, delay: 1.2, duration: 2 },
          ].map((z, i) => (
            <motion.span
              key={i}
              className="absolute font-bold text-purple-300 pointer-events-none select-none"
              style={{ fontSize: z.size, right: z.x, bottom: 20 }}
              animate={{ y: [-4, -30], opacity: [0.7, 0] }}
              transition={{ duration: z.duration, repeat: Infinity, delay: z.delay, ease: "easeOut" }}
            >
              z
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
