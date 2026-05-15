import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { PetMood } from "../types/petTypes";

interface PetBubbleProps {
  mood: PetMood;
  isKawaii: boolean;
  level: number;
}

const MESSAGES: Record<PetMood, string[]> = {
  happy: ["Let's go! ✨", "You're amazing~", "Keep it up!"],
  excited: ["WOW!! 🎉", "Let's crush it!!", "So pumped!!"],
  neutral: ["Hmm~", "Ready!", "What's next?"],
  sad: ["I miss you... 🥺", "Please interact~", "Feeling lonely"],
  tired: ["*yawn* 😴", "Need rest~", "Low energy..."],
  sleeping: ["Zzz 💤", "~dreaming~", "...zzz..."],
};

function getMsg(mood: PetMood): string {
  const list = MESSAGES[mood];
  return list[Math.floor(Math.random() * list.length)];
}

export const PetBubble: React.FC<PetBubbleProps> = ({ mood, isKawaii }) => {
  const [visible, setVisible] = React.useState(true);
  const [msg, setMsg] = React.useState(() => getMsg(mood));
  const [key, setKey] = React.useState(0);

  React.useEffect(() => {
    setMsg(getMsg(mood));
    setVisible(true);
    setKey((k) => k + 1);

    const hideTimer = setTimeout(() => setVisible(false), 4000);
    return () => clearTimeout(hideTimer);
  }, [mood]);

  if (!isKawaii) {
    return (
      <AnimatePresence>
        {visible && (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3 }}
            className="text-xs text-slate-400/70 text-center pointer-events-none"
          >
            {msg}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={key}
          initial={{ opacity: 0, scale: 0.75, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -6 }}
          transition={{ type: "spring", stiffness: 380, damping: 22 }}
          className="relative pointer-events-none"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-sm border border-pink-100/60 text-center max-w-[180px]">
            <p className="text-xs text-purple-600 font-medium leading-snug">{msg}</p>
          </div>
          {/* Tail */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
            <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-white/80" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
