import type { IconAnimationPreset } from "@library/lib/animations";

export const DOC_SECTIONS: Array<{
  id: string;
  label: string;
  icon: string;
  animation: IconAnimationPreset;
}> = [
  { id: "install", label: "Installation", icon: "Arrows3", animation: "inner-down" },
  { id: "basic", label: "Basic Usage", icon: "Essential11", animation: "home-door" },
  { id: "colors", label: "Colors & CSS Vars", icon: "Multimedia6", animation: "water-fill" },
  { id: "refs", label: "Imperative Refs", icon: "Essential12", animation: "bell" },
  { id: "pairs", label: "Two-State Pairs", icon: "Arrows2", animation: "swap-vertical" },
  { id: "api", label: "API Reference", icon: "FilesContent14", animation: "doc-flip" },
];

export const DEMO_SWATCHES = [
  "#181818",
  "#EE3B41",
  "#10B981",
  "#2563EB",
  "#7C3AED",
  "#F59E0B",
];

export const PKG_MANAGERS = [
  { id: "pnpm", label: "pnpm", cmd: "pnpm add reanimated-icons" },
  { id: "npm", label: "npm", cmd: "npm install reanimated-icons" },
  { id: "yarn", label: "yarn", cmd: "yarn add reanimated-icons" },
  { id: "bun", label: "bun", cmd: "bun add reanimated-icons" },
] as const;

export const ROOT_CSS_IMPORT = `// app/layout.tsx or main.tsx
import "reanimated-icons/styles.css";`;

export const BASIC_NAV_EXAMPLE = `import { useState } from "react";
import { Essential11, Essential12, LikeSupport5 } from "reanimated-icons";

export function BottomNav() {
  const [tab, setTab] = useState<"home" | "alerts" | "likes">("home");

  return (
    <nav className="flex gap-4">
      <button onClick={() => setTab("home")}>
        <Essential11 active={tab === "home"} size={24} />
      </button>
      <button onClick={() => setTab("alerts")}>
        <Essential12 active={tab === "alerts"} size={24} />
      </button>
      <button onClick={() => setTab("likes")}>
        <LikeSupport5 active={tab === "likes"} size={24} />
      </button>
    </nav>
  );
}`;

export const REF_EXAMPLE = `import { useRef } from "react";
import { Essential12, type MotionIconHandle } from "reanimated-icons";

export function NotifyButton() {
  const bellRef = useRef<MotionIconHandle>(null);

  return (
    <button
      onClick={() =>
        bellRef.current?.play({
          resetAfterMs: 1200,
          toColor: "#EE3B41",
        })
      }
    >
      <Essential12 ref={bellRef} size={24} />
      <span>Send Alert</span>
    </button>
  );
}`;

export const PAIRS_EXAMPLE = `import { useRef, useState } from "react";
import {
  AnimatedPairIcon,
  type PairIconHandle,
} from "reanimated-icons/pairs";

export function MoodButton({ pair }) {
  const pairRef = useRef<PairIconHandle>(null);
  const [toggled, setToggled] = useState(false);

  return (
    <button
      onClick={() => {
        setToggled((v) => !v);
        pairRef.current?.toggle();
      }}
    >
      <AnimatedPairIcon
        ref={pairRef}
        pair={pair}
        toggled={toggled}
        fromColor="#181818"
        toColor="var(--primary)"
        size={28}
      />
    </button>
  );
}`;
