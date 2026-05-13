"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EmotionalTag } from "@/components/EmotionalTag";

export function CompareCard({
  title,
  subtitle,
  tags,
  tone,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  tags: string[];
  tone: "calm" | "chaotic" | "nostalgic" | "social" | "default";
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="group relative flex min-h-[320px] flex-col overflow-hidden rounded-[1.25rem] border border-white/[0.07] bg-white/[0.03] p-5 shadow-card backdrop-blur-2xl sm:p-6"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
        <div className="absolute -inset-[40%] bg-gradient-to-br from-mirror-blue/10 via-mirror-purple/10 to-mirror-rose/10 blur-3xl" />
      </div>
      <header className="relative z-10 mb-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/40">
          {title}
        </p>
        <h3 className="mt-1 text-lg font-medium tracking-tight text-white/90">
          {subtitle}
        </h3>
      </header>
      <div className="relative z-10 mb-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <EmotionalTag key={t} label={t} tone={tone} />
        ))}
      </div>
      <div className="relative z-10 flex-1 text-sm leading-relaxed text-white/70">
        {children}
      </div>
      {footer && (
        <div className="relative z-10 mt-4 border-t border-white/[0.06] pt-4 text-xs text-white/45">
          {footer}
        </div>
      )}
    </motion.article>
  );
}
