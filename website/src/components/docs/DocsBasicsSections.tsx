"use client";

import React, { useReducer } from "react";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { useAccentColor } from "@/components/ColorContext";
import { CopyButton } from "@/components/CopyButton";
import { HighlightedCode } from "@/components/HighlightedCode";
import { DocsCodeBlock } from "@/components/docs/DocsCodeBlock";
import {
  BASIC_NAV_EXAMPLE,
  DEMO_SWATCHES,
  PKG_MANAGERS,
  ROOT_CSS_IMPORT,
} from "@/components/docs/docs-data";
import { cn } from "@/lib/cn";

interface DocsBasicsState {
  pkg: (typeof PKG_MANAGERS)[number]["id"];
  navTab: "home" | "alerts" | "likes";
  colorDemoActive: boolean;
  demoFromColor: string;
  demoToColor: string;
}

export function DocsBasicsSections() {
  const { accentColor } = useAccentColor();
  const [{ pkg, navTab, colorDemoActive, demoFromColor, demoToColor }, dispatch] =
    useReducer(
      (prev: DocsBasicsState, next: Partial<DocsBasicsState>) => ({
        ...prev,
        ...next,
      }),
      {
        pkg: "pnpm",
        navTab: "home",
        colorDemoActive: false,
        demoFromColor: "#181818",
        demoToColor: "#EE3B41",
      }
    );
  const activePkg = PKG_MANAGERS.find((p) => p.id === pkg) ?? PKG_MANAGERS[0];

  return (
    <>
      {/* 1. Installation */}
      <section id="install" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-extrabold tracking-tight text-brand-text">
          1. Installation
        </h2>
        <p className="text-sm font-medium leading-relaxed text-brand-muted">
          Install{" "}
          <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
            reanimated-icons
          </code>{" "}
          and import{" "}
          <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
            reanimated-icons/styles.css
          </code>{" "}
          once in your root layout or entry file.
        </p>
        <div className="space-y-3 rounded-[22px] bg-brand-bg p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1 rounded-full bg-white p-1">
              {PKG_MANAGERS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => dispatch({ pkg: m.id })}
                  className={cn(
                    "cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-colors",
                    pkg === m.id
                      ? "bg-brand-bg text-brand-text"
                      : "text-brand-muted hover:text-brand-text"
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

          <pre className="overflow-x-auto rounded-[16px] bg-brand-text px-4 py-3 font-mono text-[13px] font-medium text-white">
            <HighlightedCode code={activePkg.cmd} language="bash" />
          </pre>
        </div>
        <DocsCodeBlock filename="app/layout.tsx" code={ROOT_CSS_IMPORT} />
      </section>

      {/* 2. Basic Usage */}
      <section id="basic" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-extrabold tracking-tight text-brand-text">
          2. Basic Usage
        </h2>
        <p className="text-sm font-medium leading-relaxed text-brand-muted">
          Import any icon component from{" "}
          <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
            reanimated-icons
          </code>{" "}
          and toggle its{" "}
          <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
            active
          </code>{" "}
          prop. When{" "}
          <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
            false
          </code>
          , it renders the outline state; when{" "}
          <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
            true
          </code>
          , it animates into the filled state.
        </p>

        <div className="flex items-center justify-around rounded-[22px] bg-brand-bg p-4">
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
              onClick={() => dispatch({ navTab: item.id })}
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
                  navTab === item.id ? "text-brand-text" : "text-brand-muted"
                )}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>

        <DocsCodeBlock filename="BottomNav.tsx" code={BASIC_NAV_EXAMPLE} />
      </section>

      {/* 3. Colors & CSS Variables */}
      <section id="colors" className="scroll-mt-24 space-y-4">
        <h2 className="text-xl font-extrabold tracking-tight text-brand-text">
          3. Colors &amp; CSS Variables
        </h2>
        <p className="text-sm font-medium leading-relaxed text-brand-muted">
          Pass custom colors to animate from an initial color (
          <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
            fromColor
          </code>
          ) to a destination color (
          <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
            toColor
          </code>
          ). Both props accept hex codes, RGB values, or your app&apos;s CSS
          variables like{" "}
          <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
            var(--primary)
          </code>
          .
        </p>

        <div className="space-y-3 rounded-[22px] bg-brand-bg p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => dispatch({ colorDemoActive: !colorDemoActive })}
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
                <p className="text-xs font-bold text-brand-text">
                  {colorDemoActive
                    ? `Active (${demoToColor})`
                    : `Idle (${demoFromColor})`}
                </p>
                <p className="text-[11px] font-medium text-brand-muted">
                  Click the icon or button to animate between colors
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => dispatch({ colorDemoActive: !colorDemoActive })}
              className="cursor-pointer rounded-full px-4 py-1.5 text-[11px] font-bold text-white transition-colors"
              style={{
                backgroundColor: colorDemoActive ? demoToColor : demoFromColor,
              }}
            >
              {colorDemoActive ? "Reset to From" : "Animate to To"}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-5 border-t border-black/5 pt-3">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-brand-muted">
                fromColor
              </span>
              {DEMO_SWATCHES.map((hex) => (
                <button
                  key={`from-${hex}`}
                  type="button"
                  aria-label={`Set fromColor ${hex}`}
                  onClick={() => dispatch({ demoFromColor: hex })}
                  className={cn(
                    "h-5 w-5 cursor-pointer rounded-full border-2 transition-transform hover:scale-110",
                    demoFromColor === hex
                      ? "scale-110 border-brand-text"
                      : "border-transparent"
                  )}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-brand-muted">
                toColor
              </span>
              {DEMO_SWATCHES.map((hex) => (
                <button
                  key={`to-${hex}`}
                  type="button"
                  aria-label={`Set toColor ${hex}`}
                  onClick={() => dispatch({ demoToColor: hex })}
                  className={cn(
                    "h-5 w-5 cursor-pointer rounded-full border-2 transition-transform hover:scale-110",
                    demoToColor === hex
                      ? "scale-110 border-brand-text"
                      : "border-transparent"
                  )}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
        </div>

        <DocsCodeBlock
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
    </>
  );
}
