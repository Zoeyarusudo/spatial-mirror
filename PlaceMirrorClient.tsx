"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CollectiveCanvasPanel } from "@/components/collective-canvas/CollectiveCanvasPanel";
import { FloatingGlassCard } from "@/components/FloatingGlassCard";
import { EmotionalTag } from "@/components/EmotionalTag";
import { AIInsightPanel } from "@/components/AIInsightPanel";
import { AuraBackground } from "@/components/AuraBackground";
import { useRestorative } from "@/components/restorative/RestorativeProvider";
import type { PlaceRecord } from "@/lib/places";
import { AMBIENT_SPATIAL_REFLECTIONS } from "@/lib/restorative";
import { loadUserPerception } from "@/lib/perception-storage";

function userTagsFromStorage(placeId: string): string[] {
  const p = loadUserPerception();
  if (!p || p.placeId !== placeId) return ["open", "listening", "unfinished"];
  const tags: string[] = [];
  if (p.calm > 66) tags.push("calm");
  if (p.energy > 66) tags.push("charged");
  if (p.nostalgia > 66) tags.push("nostalgic");
  if (tags.length === 0) tags.push("balanced", "present");
  return tags.slice(0, 4);
}

type TabId = "perception" | "reflection" | "canvas";

const TABS: { id: TabId; label: string }[] = [
  { id: "perception", label: "Perception" },
  { id: "reflection", label: "Reflection" },
  { id: "canvas", label: "Collective Canvas" },
];

function mirrorTabFromSearchParam(v: string | null): TabId | null {
  if (v === "perception" || v === "reflection" || v === "canvas") return v;
  return null;
}

export function PlaceMirrorClient({ place }: { place: PlaceRecord }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab: TabId = mirrorTabFromSearchParam(searchParams.get("tab")) ?? "perception";

  const goMirrorTab = (id: TabId) => {
    if (id === "perception") router.replace(pathname, { scroll: false });
    else router.replace(`${pathname}?tab=${id}`, { scroll: false });
  };

  const [userTags, setUserTags] = useState<string[]>([
    "open",
    "listening",
    "unfinished",
  ]);
  const { weather, weatherReady } = useRestorative();

  const ambientLine = useMemo(() => {
    let h = 0;
    for (let i = 0; i < place.id.length; i++) h += place.id.charCodeAt(i);
    return AMBIENT_SPATIAL_REFLECTIONS[h % AMBIENT_SPATIAL_REFLECTIONS.length]!;
  }, [place.id]);

  useEffect(() => {
    setUserTags(userTagsFromStorage(place.id));
  }, [place.id]);

  return (
    <div className="relative min-h-dvh overflow-hidden px-4 pb-44 pt-10 sm:px-8">
      <AuraBackground dense />
      <div
        aria-hidden
        className="absolute inset-0 -z-[1] opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(77,166,255,0.25), transparent 45%), radial-gradient(circle at 80% 30%, rgba(168,85,247,0.2), transparent 50%), radial-gradient(circle at 50% 90%, rgba(244,63,94,0.12), transparent 55%)",
        }}
      />
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
        <FloatingGlassCard glow className="w-full">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/40">
            Place mirror
          </p>
          <h1 className="mt-3 text-3xl font-medium tracking-tight text-white/95">
            {place.name}
          </h1>

          <div
            className="mt-6 flex gap-1 rounded-full border border-white/[0.08] bg-[#0B0F14]/40 p-1 backdrop-blur-xl"
            role="tablist"
            aria-label="Place mirror layers"
          >
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => goMirrorTab(t.id)}
                className={`relative flex-1 rounded-full px-2 py-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] transition-colors sm:text-xs sm:tracking-[0.18em] ${
                  tab === t.id ? "text-white/90" : "text-white/40 hover:text-white/65"
                }`}
              >
                {tab === t.id && (
                  <motion.span
                    layoutId="place-tab-glow"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-mirror-blue/25 via-mirror-purple/20 to-transparent shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            ))}
          </div>

          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            {tab === "perception" && (
              <motion.div
                className="space-y-8"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.1 } },
                }}
              >
                <motion.section
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-white/45">
                    Collective perception
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {place.collectiveTags.map((tag) => (
                      <EmotionalTag key={tag} label={tag} tone={place.collectiveTone} />
                    ))}
                  </div>
                </motion.section>
                <motion.section
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-white/45">
                    Your perception
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {userTags.map((tag) => (
                      <EmotionalTag key={tag} label={tag} tone="calm" />
                    ))}
                  </div>
                </motion.section>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <AIInsightPanel title="AI interpretation">
                    {place.aiCollective}
                  </AIInsightPanel>
                </motion.div>
              </motion.div>
            )}

            {tab === "reflection" && (
              <div className="space-y-8">
                <AIInsightPanel title="Reflective contrast">
                  {place.aiContrast}
                </AIInsightPanel>
                <section className="rounded-2xl border border-emerald-500/10 bg-gradient-to-br from-emerald-500/[0.06] to-transparent p-5">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/50">
                    Observational pause
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {weatherReady ? (
                      <>
                        Spatial comfort in the ribbon reads as:{" "}
                        <span className="text-white/80">{weather.spatialComfort}</span>
                      </>
                    ) : (
                      <span className="text-white/45">Reading shared weather…</span>
                    )}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/50">{ambientLine}</p>
                  <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.28em] text-white/30">
                    Linger if you like — no action required
                  </p>
                </section>
              </div>
            )}

            {tab === "canvas" && <CollectiveCanvasPanel place={place} />}
          </motion.div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={`/input?place=${place.id}`}
              className="inline-flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-mirror-blue/80 to-mirror-purple/70 px-5 py-2.5 text-center text-sm font-medium text-white shadow-glow transition-transform duration-500 hover:scale-[1.02] sm:flex-none"
            >
              Reflect here
            </Link>
            <Link
              href="/map"
              className="inline-flex flex-1 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] px-5 py-2.5 text-sm text-white/70 backdrop-blur-xl transition-colors hover:text-white sm:flex-none"
            >
              Return to field
            </Link>
          </div>
        </FloatingGlassCard>
      </div>
    </div>
  );
}
