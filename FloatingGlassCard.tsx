"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  glow?: boolean;
};

export function FloatingGlassCard({ children, className = "", glow }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-[1.35rem] border border-white/[0.07] bg-white/[0.035] p-6 shadow-card backdrop-blur-2xl sm:p-8 ${className}`}
    >
      {glow && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-[40%] opacity-60"
          animate={{ opacity: [0.35, 0.55, 0.38] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(circle at 30% 20%, rgba(77,166,255,0.2), transparent 42%), radial-gradient(circle at 70% 80%, rgba(168,85,247,0.18), transparent 45%), radial-gradient(circle at 50% 120%, rgba(244,63,94,0.12), transparent 40%)",
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
