import type { Metadata } from "next";
import { DocsView } from "@/components/docs/DocsView";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Installation, usage, CSS variables, imperative ref controls, two-state pairs, and API reference for reanimated-icons.",
};

export default function DocsPage() {
  return <DocsView />;
}
