import type { Metadata } from "next";
import { PairsView } from "@/components/pairs/PairsView";

export const metadata: Metadata = {
  title: "Two-State Icon Pairs",
  description:
    "Explore interactive two-state animated icon pairs for toggles, playback controls, locks, visibility, and notifications.",
};

export default function PairsPage() {
  return <PairsView />;
}
