"use client";

import { motion } from "framer-motion";

const EMOJIS = ["🌫️", "🌊", "🔥", "🌙", "✨", "🫧", "🕯️", "🜁"];

export function EmotionSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {EMOJIS.map((e) => {
        const active = value === e;
        return (
          <motion.button
            key={e}
            type="button"
            onClick={() => onChange(e)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            className={`relative flex h-12 w-12 items-center justify-center rounded-2xl text-xl transition-colors ${
              active
                ? "bg-white/[0.08] text-white"
                : "bg-white/[0.03] text-white/50 hover:bg-white/[0.06] hover:text-white/80"
            }`}
            aria-pressed={active}
          >
            {active && (
              <motion.span
                layoutId="emoji-ring"
                className="absolute inset-0 rounded-2xl ring-1 ring-mirror-blue/50 shadow-glow"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{e}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
