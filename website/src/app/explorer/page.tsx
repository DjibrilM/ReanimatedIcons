import type { Metadata } from "next";
import { ExplorerView } from "@/components/explorer/ExplorerView";

export const metadata: Metadata = {
  title: "Icon Explorer",
  description:
    "Browse, search, customize colors, preview micro-animations, and copy React TSX or SVG markup for every reanimated-icons icon.",
};

export default function ExplorerPage() {
  return <ExplorerView />;
}
