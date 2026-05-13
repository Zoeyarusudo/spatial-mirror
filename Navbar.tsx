"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Orbit } from "lucide-react";
import { SlowFieldToggle } from "@/components/restorative/SlowFieldToggle";

const links = [
  { href: "/map", label: "Spatial Map" },
  { href: "/input", label: "Input" },
  { href: "/compare", label: "Compare" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-6"
    >
      <div className="pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-2 rounded-full border border-white/[0.06] bg-[#0B0F14]/55 px-3 py-2.5 shadow-card backdrop-blur-2xl sm:px-4">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2 text-sm font-medium tracking-tight text-white/90 transition-colors hover:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.04] text-mirror-blue shadow-glow transition-transform duration-700 group-hover:scale-[1.03]">
            <Orbit className="h-4 w-4" aria-hidden />
          </span>
          <span className="hidden sm:inline">Spatial Mirror</span>
        </Link>
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <SlowFieldToggle />
          <nav className="flex min-w-0 items-center gap-0.5 overflow-x-auto sm:gap-1">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`relative rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                    active
                      ? "text-white"
                      : "text-white/45 hover:text-white/80"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-mirror-blue/25 via-mirror-purple/20 to-mirror-rose/15 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{l.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </motion.header>
  );
}
