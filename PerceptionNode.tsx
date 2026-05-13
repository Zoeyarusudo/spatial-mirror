"use client";

import { motion } from "framer-motion";
import type { EmotionTone } from "@/lib/places";

const toneColor: Record<EmotionTone, string> = {
  calm: "rgba(77,166,255,0.95)",
  chaotic: "rgba(244,63,94,0.95)",
  nostalgic: "rgba(168,85,247,0.95)",
  social: "rgba(168,85,247,0.75)",
};

export function PerceptionNode({
  tone,
  label,
  onSelect,
  selected,
}: {
  tone: EmotionTone;
  label: string;
  onSelect?: () => void;
  selected?: boolean;
}) {
  const core = toneColor[tone];
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex h-11 w-11 items-center justify-center outline-none"
      aria-label={label}
    >
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full blur-md"
        style={{ background: core }}
        animate={{ opacity: selected ? [0.55, 0.85, 0.55] : [0.35, 0.55, 0.38], scale: selected ? [1, 1.12, 1] : [1, 1.08, 1] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <span
        className="relative h-3.5 w-3.5 rounded-full shadow-[0_0_24px_rgba(255,255,255,0.35)] ring-1 ring-white/25"
        style={{ background: `radial-gradient(circle at 30% 25%, #fff, ${core})` }}
      />
      <motion.span
        className="pointer-events-none absolute -bottom-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-white/[0.08] bg-[#0B0F14]/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/55 backdrop-blur-md group-hover:block"
        initial={{ opacity: 0, y: 4 }}
        whileHover={{ opacity: 1, y: 0 }}
      >
        {label}
      </motion.span>
    </motion.button>
  );
}
