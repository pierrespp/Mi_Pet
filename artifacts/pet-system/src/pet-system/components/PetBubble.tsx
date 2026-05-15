import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { PetMood } from "../types/petTypes";
import { fadeInUp } from "../animations/petAnimations";

interface PetBubbleProps {
  mood: PetMood;
  isKawaii: boolean;
  level: number;
}

const MESSAGES: Record<PetMood, string[]> = {
  happy: ["Yay! Let's get things done! ✨", "I'm feeling great~", "You're doing amazing!"],
  excited: ["WOW!! Level up energy!! 🎉", "So pumped right now!!", "Let's crush those tasks!"],
  neutral: ["Hmm, what's next?", "Ready when you are.", "Just hanging out~"],
  sad: ["I miss you... 🥺", "Please don't forget me...", "I'm feeling a little lonely"],
  tired: ["*yawn* ...so sleepy", "Need a little rest...", "Running low on energy~"],
  sleeping: ["Zzz... 💤", "~dreaming~", "...zzz..."],
};

function getMessage(mood: PetMood): string {
  const list = MESSAGES[mood];
  return list[Math.floor(Math.random() * list.length)];
}

export const PetBubble: React.FC<PetBubbleProps> = ({ mood, isKawaii, level }) => {
  const [msg] = React.useState(() => getMessage(mood));
  const [currentMsg, setCurrentMsg] = React.useState(msg);
  const [key, setKey] = React.useState(0);

  React.useEffect(() => {
    setCurrentMsg(getMessage(mood));
    setKey((k) => k + 1);
  }, [mood]);

  if (!isKawaii) {
    return (
      <div className="text-xs text-slate-500 text-center px-2 h-6 flex items-center justify-center">
        <span>{currentMsg}</span>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={key}
        {...fadeInUp}
        className="relative bg-white/90 rounded-2xl px-4 py-2 shadow-sm border border-pink-100 text-center max-w-[200px]"
      >
        <p className="text-xs text-purple-700 font-medium leading-snug">{currentMsg}</p>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white/90" />
        {level >= 5 && (
          <span className="absolute -top-2 -right-2 text-xs">⭐</span>
        )}
      </motion.div>
    </AnimatePresence>
  );
};
