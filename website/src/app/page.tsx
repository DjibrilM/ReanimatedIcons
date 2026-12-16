import type { Metadata } from "next";
import { HomeDemoProvider } from "@/components/home/HomeDemoContext";
import { HomeHero } from "@/components/home/HomeHero";
import { MorphingNavPreview } from "@/components/home/MorphingNavPreview";
import { YoutubeLikeDemo } from "@/components/home/YoutubeLikeDemo";
import { HomeStatsStrip } from "@/components/home/HomeStatsStrip";
import { InstallGuide } from "@/components/home/InstallGuide";

export const metadata: Metadata = {
  title: "reanimated-icons — Animated SVG Icons",
  description:
    "Zero-dependency self-contained animated SVG React icon components and two-state transition pairs with outline-to-solid motion presets, CSS variable theming, and forwardRef controls.",
};

export default function HomePage() {
  return (
    <HomeDemoProvider>
      <div className="space-y-6">
        <HomeHero />
        <MorphingNavPreview />
        <YoutubeLikeDemo />
        <HomeStatsStrip />
        <InstallGuide />
      </div>
    </HomeDemoProvider>
  );
}
