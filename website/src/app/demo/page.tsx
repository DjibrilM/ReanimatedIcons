import type { Metadata } from "next";
import { DemoStudioView } from "@/components/demo/DemoStudioView";

export const metadata: Metadata = {
  title: "Video Demo Scenes",
  description: "Temporary interactive demo scenes for video recording.",
};

export default function DemoPage() {
  return <DemoStudioView />;
}
