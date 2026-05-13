"use client";

import { motion } from "framer-motion";

type Props = {
  slowField?: boolean;
  pace?: number;
};

export function EmotionalOverlay({ slowField = false, pace = 1 }: Props) {
  const drift = 24 * pace * (slowField ? 1.35 : 1);
  const grain = 12 * pace * (slowField ? 1.25 : 1);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[inherit]">
      <motion.div
        aria-hidden
        className="absolute -inset-[20%] mix-blend-screen"
        animate={{
          x: ["-4%", "3%", "-2%"],
          y: ["1%", "-2%", "1%"],
          opacity: slowField ? [0.28, 0.42, 0.32] : [0.4, 0.52, 0.42],
        }}
        transition={{ duration: drift, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 20% 30%, rgba(77,166,255,0.14), transparent 55%), radial-gradient(ellipse 60% 50% at 85% 65%, rgba(168,85,247,0.12), transparent 50%), radial-gradient(ellipse 50% 45% at 55% 90%, rgba(244,63,94,0.07), transparent 55%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B0F14]/10 to-[#0B0F14]/55" />
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")",
          mixBlendMode: "soft-light",
        }}
        animate={{
          opacity: slowField ? [0.06, 0.1, 0.07] : [0.08, 0.14, 0.09],
        }}
        transition={{ duration: grain, repeat: Infinity, ease: "easeInOut" }}
      />
      {slowField && (
        <motion.div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 100% 80% at 50% 100%, rgba(45,212,191,0.06), transparent 50%)",
          }}
          animate={{ opacity: [0.25, 0.38, 0.28] }}
          transition={{
            duration: 16 * pace,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
    </div>
  );
}
