"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";

export function AIInsightPanel({
  title,
  children,
  icon,
}: {
  title: string;
  children: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-5 shadow-[0_0_0_1px_rgba(77,166,255,0.06)_inset] backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-mirror-blue/20 blur-3xl" />
      <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
        {icon ?? <Sparkles className="h-3.5 w-3.5 text-mirror-blue" aria-hidden />}
        {title}
      </div>
      <p className="relative z-10 text-sm leading-relaxed text-white/75 sm:text-[15px]">
        {children}
      </p>
    </motion.div>
  );
}
