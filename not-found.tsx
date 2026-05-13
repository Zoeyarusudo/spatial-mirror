import Link from "next/link";
import { AuraBackground } from "@/components/AuraBackground";

export default function NotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center px-6 pb-40 pt-10 text-center">
      <AuraBackground />
      <p className="text-[11px] uppercase tracking-[0.4em] text-white/35">
        Lost signal
      </p>
      <h1 className="mt-4 text-3xl font-medium text-white/90">This place has no mirror yet</h1>
      <Link
        href="/map"
        className="mt-10 rounded-full border border-white/[0.1] bg-white/[0.04] px-6 py-2.5 text-sm text-white/75 backdrop-blur-xl hover:text-white"
      >
        Return to the field
      </Link>
    </div>
  );
}
