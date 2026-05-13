"use client";

import { motion } from "framer-motion";
import { useRestorative } from "@/components/restorative/RestorativeProvider";

type Particle = {
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
};

const PARTICLES: Particle[] = [
  { left: "12%", top: "18%", size: 120, delay: 0, duration: 18 },
  { left: "78%", top: "12%", size: 160, delay: 1.2, duration: 22 },
  { left: "64%", top: "62%", size: 200, delay: 0.4, duration: 26 },
  { left: "22%", top: "72%", size: 140, delay: 2.1, duration: 20 },
  { left: "48%", top: "38%", size: 180, delay: 0.8, duration: 24 },
];

export function AuraBackground({ dense }: { dense?: boolean }) {
  const { pace, slowField } = useRestorative();
  const list = dense ? [...PARTICLES, ...PARTICLES] : PARTICLES;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-mirror-bg">
      <div
        className={`absolute inset-0 bg-glow-radial opacity-90 ${slowField ? "animate-breathe-slow" : "animate-breathe"}`}
      />
      <div className="absolute inset-0 bg-glow-soft opacity-70 animate-fog" />
      <motion.div
        aria-hidden
        className="absolute inset-0 opacity-[0.35]"
        animate={{ rotate: [0, 1.5, 0] }}
        transition={{
          duration: 40 * pace,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background:
            "conic-gradient(from 120deg at 50% 45%, rgba(77,166,255,0.08), transparent 32%, rgba(168,85,247,0.1), transparent 58%, rgba(244,63,94,0.06), transparent 82%)",
        }}
      />
      {slowField && (
        <motion.div
          aria-hidden
          className="absolute inset-0"
          animate={{ opacity: [0.12, 0.22, 0.14] }}
          transition={{
            duration: 18 * pace,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 50% 120%, rgba(45,212,191,0.08), transparent 55%), radial-gradient(ellipse 70% 50% at 10% 20%, rgba(125,211,252,0.06), transparent 50%)",
          }}
        />
      )}
      {list.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background:
              i % 3 === 0
                ? "radial-gradient(circle, rgba(77,166,255,0.35), transparent 65%)"
                : i % 3 === 1
                  ? "radial-gradient(circle, rgba(168,85,247,0.3), transparent 65%)"
                  : "radial-gradient(circle, rgba(244,63,94,0.22), transparent 65%)",
          }}
          initial={{ opacity: 0.25, scale: 0.92 }}
          animate={{
            opacity: [0.22, 0.45, 0.28],
            y: [0, -18, 6, 0],
            x: [0, 10, -8, 0],
            scale: [0.95, 1.05, 0.98],
          }}
          transition={{
            duration: p.duration * pace,
            delay: p.delay * pace,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
