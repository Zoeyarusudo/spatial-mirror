"use client";

import { motion } from "framer-motion";

const toneStyles: Record<
  string,
  { from: string; to: string; ring: string }
> = {
  default: {
    from: "from-white/15",
    to: "to-white/5",
    ring: "ring-white/10",
  },
  calm: {
    from: "from-mirror-blue/35",
    to: "to-mirror-blue/5",
    ring: "ring-mirror-blue/25",
  },
  chaotic: {
    from: "from-mirror-rose/35",
    to: "to-mirror-rose/5",
    ring: "ring-mirror-rose/25",
  },
  nostalgic: {
    from: "from-mirror-purple/35",
    to: "to-mirror-purple/5",
    ring: "ring-mirror-purple/25",
  },
  social: {
    from: "from-mirror-purple/25",
    to: "to-mirror-blue/10",
    ring: "ring-mirror-purple/20",
  },
};

export function EmotionalTag({
  label,
  tone = "default",
}: {
  label: string;
  tone?: keyof typeof toneStyles;
}) {
  const s = toneStyles[tone] ?? toneStyles.default;
  return (
    <motion.span
      layout
      whileHover={{ scale: 1.02, y: -1 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={`inline-flex items-center rounded-full bg-gradient-to-br ${s.from} ${s.to} px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white/80 ring-1 ${s.ring} backdrop-blur-md`}
    >
      {label}
    </motion.span>
  );
}
