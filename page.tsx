"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Orbit } from "lucide-react";
import { AuraBackground } from "@/components/AuraBackground";

export default function HomePage() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 pb-32 pt-10">
      <AuraBackground />
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-[18%] h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-b from-mirror-blue/25 via-mirror-purple/10 to-transparent blur-3xl"
        animate={{ opacity: [0.35, 0.55, 0.4], scale: [0.96, 1.02, 0.98] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl text-center"
      >
        <motion.div
          className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] shadow-glow"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <Orbit className="h-8 w-8 text-mirror-blue" aria-hidden />
        </motion.div>
        <motion.h1
          className="text-balance bg-gradient-to-br from-white via-white to-white/60 bg-clip-text text-5xl font-medium tracking-tight text-transparent sm:text-6xl md:text-7xl"
          initial={{ opacity: 0, letterSpacing: "0.35em" }}
          animate={{ opacity: 1, letterSpacing: "-0.04em" }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Spatial Mirror
        </motion.h1>
        <motion.p
          className="mx-auto mt-6 max-w-xl text-pretty text-base text-white/55 sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 1.1 }}
        >
          See how places are felt.
        </motion.p>
        <motion.p
          className="mx-auto mt-4 max-w-lg text-pretty text-sm leading-relaxed text-white/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 1.1 }}
        >
          A spatial perception operating system — not navigation, not recommendations — a
          breathing emotional field of collective atmosphere.
        </motion.p>
        <motion.div
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/map"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-3 text-sm font-medium text-white shadow-glow transition-transform duration-500 hover:scale-[1.02]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-mirror-blue/90 via-mirror-purple/80 to-mirror-rose/70 opacity-90" />
            <span className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="absolute inset-0 bg-gradient-to-r from-mirror-rose/70 via-mirror-purple/80 to-mirror-blue/90" />
            </span>
            <span className="relative">Enter Spatial Map</span>
            <ArrowRight className="relative h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/compare"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-7 py-3 text-sm font-medium text-white/75 backdrop-blur-xl transition-colors hover:border-white/[0.18] hover:text-white"
          >
            Explore Collective Perception
          </Link>
        </motion.div>
      </motion.div>
      <motion.footer
        className="absolute bottom-8 text-[11px] tracking-[0.35em] text-white/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        EMOTIONAL CONSCIOUSNESS OF SPACE
      </motion.footer>
    </div>
  );
}
