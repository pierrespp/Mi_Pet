import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PetSleepOverlayProps {
  sleeping: boolean;
  isKawaii: boolean;
}

export const PetSleepOverlay: React.FC<PetSleepOverlayProps> = ({ sleeping, isKawaii }) => {
  return (
    <AnimatePresence>
      {sleeping && isKawaii && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 rounded-3xl pointer-events-none flex items-start justify-end p-3"
          style={{ background: "linear-gradient(135deg, rgba(168,85,247,0.08), rgba(236,72,153,0.05))" }}
        >
          <motion.div
            animate={{ y: [-4, -12, -20], opacity: [0.8, 0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0 }}
            className="text-purple-300 text-sm font-bold absolute top-4 right-8"
          >
            z
          </motion.div>
          <motion.div
            animate={{ y: [-4, -16, -28], opacity: [0.6, 0.4, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
            className="text-purple-200 text-base font-bold absolute top-2 right-5"
          >
            z
          </motion.div>
          <motion.div
            animate={{ y: [-4, -20, -36], opacity: [0.4, 0.2, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
            className="text-purple-100 text-xs font-bold absolute top-0 right-3"
          >
            z
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
