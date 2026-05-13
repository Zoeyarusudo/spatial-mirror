import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { AmbientReflectionDock } from "@/components/restorative/AmbientReflectionDock";
import { EmotionalWeatherRibbon } from "@/components/restorative/EmotionalWeatherRibbon";
import { RestorativeProvider } from "@/components/restorative/RestorativeProvider";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

/** Production / preview base URL — set in hosting (e.g. Vercel) for stable links & OG tags. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Spatial Mirror",
    template: "%s · Spatial Mirror",
  },
  description:
    "An atmospheric spatial perception system — the emotional consciousness of a city.",
  openGraph: {
    title: "Spatial Mirror",
    description:
      "An atmospheric spatial perception system — the emotional consciousness of a city.",
    type: "website",
    url: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${dmSans.variable} ${jetbrains.variable} min-h-dvh font-sans`}
      >
        <RestorativeProvider>
          <Navbar />
          <EmotionalWeatherRibbon />
          <main className="min-h-dvh pb-44 pt-44 sm:pt-48">{children}</main>
          <AmbientReflectionDock />
        </RestorativeProvider>
      </body>
    </html>
  );
}
