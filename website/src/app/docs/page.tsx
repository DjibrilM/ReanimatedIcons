"use client";

import React, { useEffect, useState } from "react";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { AnimatedPairIcon } from "reanimated-icons/pairs";
import { useAccentColor } from "@/components/ColorContext";
import { CopyButton } from "@/components/CopyButton";
import { HighlightedCode } from "@/components/HighlightedCode";
import type { IconAnimationPreset } from "@library/lib/animations";
import { ICON_PAIRS } from "@library/lib/icon-pairs";
import { cn } from "@/lib/cn";

const DOC_SECTIONS: Array<{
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

const DEMO_SWATCHES = [
  "#181818",
  "#EE3B41",
  "#10B981",
  "#2563EB",
  "#7C3AED",
  "#F59E0B",
];

const PKG_MANAGERS = [
  { id: "pnpm", label: "pnpm", cmd: "pnpm add reanimated-icons" },
  { id: "npm", label: "npm", cmd: "npm install reanimated-icons" },
  { id: "yarn", label: "yarn", cmd: "yarn add reanimated-icons" },
  { id: "bun", label: "bun", cmd: "bun add reanimated-icons" },
] as const;

const ROOT_CSS_IMPORT = `// app/layout.tsx or main.tsx
import "reanimated-icons/styles.css";`;

const BASIC_NAV_EXAMPLE = `import { useState } from "react";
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

const COLORS_EXAMPLE = `import { LikeSupport5 } from "reanimated-icons";

// 1. Per-icon hex or CSS variables
<LikeSupport5
  active={liked}
  fromColor="#181818"
  toColor="var(--primary)"
  size={28}
/>

// 2. Or set globally in your CSS (no color props needed)
:root {
  --ri-from-color: #8e8e93;
  --ri-to-color: var(--primary);
}`;

const REF_EXAMPLE = `import { useRef } from "react";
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

const PAIRS_EXAMPLE = `import { useRef, useState } from "react";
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

function CodeBlock({
  filename,
  code,
  language = "tsx",
}: {
  filename: string;
  code: string;
  language?: "tsx" | "bash";
}) {
  return (
    <div className="rounded-[22px] bg-[#181818] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium text-[#8E8E93]">
          {filename}
        </span>
        <CopyButton
          text={code}
          label="Copy"
          copiedLabel="Copied!"
          size="sm"
          variant="dark"
          className="bg-white/10 hover:bg-white/15"
        />
      </div>
      <pre className="overflow-x-auto font-mono text-[12px] leading-relaxed text-white/90 sm:text-[13px]">
        <HighlightedCode code={code} language={language} />
      </pre>
    </div>
  );
}

export default function DocsPage() {
  const { accentColor } = useAccentColor();
  const [activeSection, setActiveSection] = useState<string>("install");

  const [pkg, setPkg] = useState<(typeof PKG_MANAGERS)[number]["id"]>("pnpm");
  const activePkg = PKG_MANAGERS.find((p) => p.id === pkg) ?? PKG_MANAGERS[0];

  const [navTab, setNavTab] = useState<"home" | "alerts" | "likes">("home");
  const [colorDemoActive, setColorDemoActive] = useState(false);
  const [demoFromColor, setDemoFromColor] = useState("#181818");
  const [demoToColor, setDemoToColor] = useState("#EE3B41");
  const [refActive, setRefActive] = useState(false);
  const [refReplay, setRefReplay] = useState(0);
  const [pairToggled, setPairToggled] = useState(false);

  const facePair = ICON_PAIRS.find((p) => p.id === "happy-sad") ?? ICON_PAIRS[0];

  useEffect(() => {
    const elements = DOC_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -60% 0px", threshold: 0.1 }
    );

    for (const el of elements) observer.observe(el);
    const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return () => observer.disconnect();
  }, []);

  const handlePlayAutoReset = () => {
    setRefActive(true);
    setRefReplay((k) => k + 1);
    window.setTimeout(() => {
      setRefActive(false);
    }, 1200);
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">
      {/* Sticky Side Menu */}
      <aside className="hidden lg:sticky lg:top-24 lg:block">
        <nav
          aria-label="Documentation sections"
          className="space-y-1 rounded-[28px] bg-white p-2.5"
        >
          <p className="px-3 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-[#8E8E93]">
            On This Page
          </p>
          {DOC_SECTIONS.map((s) => {
            const isActive = activeSection === s.id;
            const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => scrollToSection(e, s.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-[18px] px-3 py-2 text-xs font-bold transition-colors",
                  isActive
                    ? "bg-[#F8F8F8] text-[#181818]"
                    : "text-[#8E8E93] hover:bg-[#F8F8F8]/70 hover:text-[#181818]"
                )}
              >
                <AnimatedIcon
                  name={s.icon}
                  active={isActive}
                  animation={s.animation}
                  size={15}
                  color={accentColor}
                />
                <span className="truncate">{s.label}</span>
              </a>
            );
          })}
        </nav>
      </aside>

      {/* Single Continuous Article Sheet */}
      <article className="min-w-0 rounded-[34px] bg-white p-6 sm:p-10">
        <div className="mx-auto max-w-3xl space-y-12">
          {/* Article Header */}
          <header className="space-y-4">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#181818] sm:text-4xl">
              Getting Started with reanimated-icons
            </h1>
            <p className="text-sm font-medium leading-relaxed text-[#8E8E93] sm:text-base">
              Every icon is a self-contained React component with its own SVG
              paths, CSS keyframes, and{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                forwardRef
              </code>{" "}
              controls. Import only what you use, load the stylesheet once, and
              animate via props or refs.
            </p>
            <p className="text-xs font-semibold text-[#8E8E93]">
              Website:{" "}
              <a
                href="https://reanimated-icons.jibrilm.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#181818] underline decoration-black/20 underline-offset-4 hover:decoration-black"
              >
                https://reanimated-icons.jibrilm.com/
              </a>
            </p>

            {/* Mobile Section Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1 lg:hidden">
              {DOC_SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={(e) => scrollToSection(e, s.id)}
                  className="rounded-full bg-[#F8F8F8] px-3.5 py-1.5 text-xs font-bold text-[#181818]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </header>

          {/* 1. Installation */}
          <section id="install" className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-extrabold tracking-tight text-[#181818]">
              1. Installation
            </h2>
            <p className="text-sm font-medium leading-relaxed text-[#8E8E93]">
              Install{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                reanimated-icons
              </code>{" "}
              and import{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                reanimated-icons/styles.css
              </code>{" "}
              once in your root layout or entry file.
            </p>
            <div className="rounded-[22px] bg-[#F8F8F8] p-3.5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 rounded-full bg-white p-1">
                  {PKG_MANAGERS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPkg(m.id)}
                      className={cn(
                        "cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-colors",
                        pkg === m.id
                          ? "bg-[#F8F8F8] text-[#181818]"
                          : "text-[#8E8E93] hover:text-[#181818]"
                      )}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <CopyButton
                  text={activePkg.cmd}
                  label="Copy"
                  copiedLabel="Copied!"
                  size="md"
                  variant="light"
                />
              </div>

              <pre className="overflow-x-auto rounded-[16px] bg-[#181818] px-4 py-3 font-mono text-[13px] font-medium text-white">
                <HighlightedCode code={activePkg.cmd} language="bash" />
              </pre>
            </div>
            <CodeBlock filename="app/layout.tsx" code={ROOT_CSS_IMPORT} />
          </section>

          {/* 2. Basic Usage */}
          <section id="basic" className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-extrabold tracking-tight text-[#181818]">
              2. Basic Usage
            </h2>
            <p className="text-sm font-medium leading-relaxed text-[#8E8E93]">
              Import any icon component from{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                reanimated-icons
              </code>{" "}
              and toggle its{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                active
              </code>{" "}
              prop. When{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                false
              </code>
              , it renders the outline state; when{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                true
              </code>
              , it animates into the filled state.
            </p>

            <div className="flex items-center justify-around rounded-[22px] bg-[#F8F8F8] p-4">
              {(
                [
                  { id: "home", icon: "Essential11", label: "Home" },
                  { id: "alerts", icon: "Essential12", label: "Alerts" },
                  { id: "likes", icon: "LikeSupport5", label: "Likes" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setNavTab(item.id)}
                  className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[16px] px-5 py-2 transition-colors hover:bg-white"
                >
                  <AnimatedIcon
                    name={item.icon}
                    active={navTab === item.id}
                    size={24}
                    color={accentColor}
                  />
                  <span
                    className={cn(
                      "text-[11px] font-bold",
                      navTab === item.id ? "text-[#181818]" : "text-[#8E8E93]"
                    )}
                  >
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            <CodeBlock filename="BottomNav.tsx" code={BASIC_NAV_EXAMPLE} />
          </section>

          {/* 3. Colors & CSS Variables */}
          <section id="colors" className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-extrabold tracking-tight text-[#181818]">
              3. Colors &amp; CSS Variables
            </h2>
            <p className="text-sm font-medium leading-relaxed text-[#8E8E93]">
              Pass custom colors to animate from an initial color (
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                fromColor
              </code>
              ) to a destination color (
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                toColor
              </code>
              ). Both props accept hex codes, RGB values, or your app&apos;s CSS
              variables like{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                var(--primary)
              </code>
              .
            </p>

            <div className="space-y-3 rounded-[22px] bg-[#F8F8F8] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setColorDemoActive((v) => !v)}
                    className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-[14px] bg-white transition-transform active:scale-95"
                  >
                    <AnimatedIcon
                      name="LikeSupport5"
                      active={colorDemoActive}
                      size={26}
                      inactiveColor={demoFromColor}
                      color={demoToColor}
                    />
                  </button>
                  <div>
                    <p className="text-xs font-bold text-[#181818]">
                      {colorDemoActive
                        ? `Active (${demoToColor})`
                        : `Idle (${demoFromColor})`}
                    </p>
                    <p className="text-[11px] font-medium text-[#8E8E93]">
                      Click the icon or button to animate between colors
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setColorDemoActive((v) => !v)}
                  className="cursor-pointer rounded-full px-4 py-1.5 text-[11px] font-bold text-white transition-colors"
                  style={{
                    backgroundColor: colorDemoActive
                      ? demoToColor
                      : demoFromColor,
                  }}
                >
                  {colorDemoActive ? "Reset to From" : "Animate to To"}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-black/5 pt-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-[#8E8E93]">
                    fromColor
                  </span>
                  {DEMO_SWATCHES.map((hex) => (
                    <button
                      key={`from-${hex}`}
                      type="button"
                      aria-label={`Set fromColor ${hex}`}
                      onClick={() => setDemoFromColor(hex)}
                      className={cn(
                        "h-5 w-5 cursor-pointer rounded-full border-2 transition-transform hover:scale-110",
                        demoFromColor === hex
                          ? "border-[#181818] scale-110"
                          : "border-transparent"
                      )}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-[#8E8E93]">
                    toColor
                  </span>
                  {DEMO_SWATCHES.map((hex) => (
                    <button
                      key={`to-${hex}`}
                      type="button"
                      aria-label={`Set toColor ${hex}`}
                      onClick={() => setDemoToColor(hex)}
                      className={cn(
                        "h-5 w-5 cursor-pointer rounded-full border-2 transition-transform hover:scale-110",
                        demoToColor === hex
                          ? "border-[#181818] scale-110"
                          : "border-transparent"
                      )}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <CodeBlock
              filename="Colors.tsx"
              code={`import { LikeSupport5 } from "reanimated-icons";

// Pass custom colors to animate from initial -> destination
<LikeSupport5
  active={liked}
  fromColor="${demoFromColor}"
  toColor="${demoToColor}"
  size={28}
/>

// Or bind directly to your theme's CSS variables
<LikeSupport5
  active={liked}
  fromColor="var(--muted-foreground)"
  toColor="var(--primary)"
  size={28}
/>`}
            />
          </section>

          {/* 4. Imperative Refs */}
          <section id="refs" className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-extrabold tracking-tight text-[#181818]">
              4. Imperative Ref Controls
            </h2>
            <p className="text-sm font-medium leading-relaxed text-[#8E8E93]">
              Every icon supports{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                forwardRef
              </code>{" "}
              with{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                play()
              </code>
              ,{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                toggle()
              </code>
              , and{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                reset()
              </code>{" "}
              so you can trigger animations from any event handler without
              extra React state.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] bg-[#F8F8F8] p-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white">
                <AnimatedIcon
                  name="Essential12"
                  active={refActive}
                  replayKey={refReplay}
                  size={24}
                  color={accentColor}
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={handlePlayAutoReset}
                  className="cursor-pointer rounded-full px-3.5 py-2 text-[11px] font-bold text-white"
                  style={{ backgroundColor: accentColor }}
                >
                  play({"{ resetAfterMs: 1200 }"})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRefActive((v) => !v);
                    setRefReplay((k) => k + 1);
                  }}
                  className="cursor-pointer rounded-full bg-white px-3.5 py-2 text-[11px] font-bold text-[#181818]"
                >
                  toggle()
                </button>
                <button
                  type="button"
                  onClick={() => setRefActive(false)}
                  className="cursor-pointer rounded-full bg-white px-3.5 py-2 text-[11px] font-bold text-[#8E8E93]"
                >
                  reset()
                </button>
              </div>
            </div>

            <CodeBlock filename="NotifyButton.tsx" code={REF_EXAMPLE} />
          </section>

          {/* 5. Two-State Pairs */}
          <section id="pairs" className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-extrabold tracking-tight text-[#181818]">
              5. Two-State Pairs
            </h2>
            <p className="text-sm font-medium leading-relaxed text-[#8E8E93]">
              Import{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                AnimatedPairIcon
              </code>{" "}
              from{" "}
              <code className="rounded bg-[#F8F8F8] px-1.5 py-0.5 text-xs text-[#181818]">
                reanimated-icons/pairs
              </code>{" "}
              for icons that morph between two settings (e.g. Happy ↔ Sad, Menu
              ↔ Cross, or Shield Approved ↔ Blocked).
            </p>

            <button
              type="button"
              onClick={() => setPairToggled((v) => !v)}
              className="flex w-full cursor-pointer items-center justify-between rounded-[22px] bg-[#F8F8F8] p-4 hover:bg-[#F1F1F1]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white">
                  <AnimatedPairIcon
                    pair={facePair}
                    toggled={pairToggled}
                    size={26}
                    color={pairToggled ? accentColor : "#181818"}
                  />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-[#181818]">
                    {facePair.name}
                  </p>
                  <p className="text-[11px] font-medium text-[#8E8E93]">
                    {pairToggled ? facePair.to.label : facePair.from.label}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#181818]">
                Toggle
              </span>
            </button>

            <CodeBlock filename="MoodButton.tsx" code={PAIRS_EXAMPLE} />
          </section>

          {/* 6. API Reference */}
          <section id="api" className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-extrabold tracking-tight text-[#181818]">
              6. API Reference
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2 rounded-[22px] bg-[#F8F8F8] p-4">
                <h3 className="text-sm font-bold text-[#181818]">
                  MotionIconProps
                </h3>
                {[
                  ["active", "boolean", "false — outline ↔ animated fill"],
                  ["fromColor", "string", "var(--ri-from-color, #8E8E93)"],
                  ["toColor", "string", "var(--ri-to-color, var(--accent))"],
                  ["size", "number", "24 — width & height in px"],
                  ["replayKey", "number", "0 — increment to force-replay"],
                  ["className", "string", "Merged with .ri-icon via cn()"],
                ].map(([prop, type, desc]) => (
                  <div
                    key={prop}
                    className="rounded-[14px] bg-white px-3 py-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <code className="font-mono font-bold text-[#181818]">
                        {prop}
                      </code>
                      <code className="font-mono text-[11px] text-[#8E8E93]">
                        {type}
                      </code>
                    </div>
                    <p className="mt-0.5 text-[11px] font-medium text-[#8E8E93]">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 rounded-[22px] bg-[#F8F8F8] p-4">
                <h3 className="text-sm font-bold text-[#181818]">
                  Ref Handle Methods
                </h3>
                {[
                  [
                    "play(options?)",
                    "{ active?, resetAfterMs?, fromColor?, toColor? }",
                    "Plays animation on demand with optional auto-reset",
                  ],
                  [
                    "toggle(options?)",
                    "boolean | PairToggleOptions",
                    "Flips between inactive/active or State A ↔ State B",
                  ],
                  [
                    "reset()",
                    "() => void",
                    "Resets to initial state and clears active timers",
                  ],
                  [
                    "isActive() / isToggled()",
                    "() => boolean",
                    "Returns the current imperative state",
                  ],
                ].map(([method, sig, desc]) => (
                  <div
                    key={method}
                    className="rounded-[14px] bg-white px-3 py-2 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="font-mono font-bold text-[#181818]">
                        {method}
                      </code>
                      <code className="font-mono text-[10px] text-[#8E8E93]">
                        {sig}
                      </code>
                    </div>
                    <p className="mt-0.5 text-[11px] font-medium text-[#8E8E93]">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
