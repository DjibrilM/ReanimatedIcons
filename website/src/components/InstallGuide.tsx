"use client";

import React, { useState } from "react";
import { useAccentColor } from "@/components/ColorContext";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { CopyButton } from "@/components/CopyButton";
import { HighlightedCode } from "@/components/HighlightedCode";
import type { IconAnimationPreset } from "@library/lib/animations";
import { cn } from "@/lib/cn";

const PKG_MANAGERS = [
  { id: "pnpm", label: "pnpm", cmd: "pnpm add reanimated-icons" },
  { id: "npm", label: "npm", cmd: "npm install reanimated-icons" },
  { id: "yarn", label: "yarn", cmd: "yarn add reanimated-icons" },
  { id: "bun", label: "bun", cmd: "bun add reanimated-icons" },
] as const;

export function InstallGuide({
  demoIcon = "Essential11",
  demoAnimation = "home-door",
}: {
  demoIcon?: string;
  demoAnimation?: IconAnimationPreset;
}) {
  const { accentColor } = useAccentColor();
  const [pkg, setPkg] = useState<(typeof PKG_MANAGERS)[number]["id"]>("pnpm");

  const activePkg = PKG_MANAGERS.find((p) => p.id === pkg) ?? PKG_MANAGERS[0];

  const usageCode = `import { AnimatedIcon } from "reanimated-icons";

export function NavTab({ active }: { active: boolean }) {
  return (
    <AnimatedIcon
      name="${demoIcon}"
      active={active}
      color="${accentColor}"
      size={22}
    />
  );
}`;

  return (
    <section className="grid gap-4 lg:grid-cols-12">
      {/* Left: Installation Steps */}
      <div className="flex min-w-0 flex-col justify-between rounded-[34px] bg-white p-2.5 lg:col-span-5">
        <div className="px-3.5 pb-3 pt-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E8E93]">
            Quick Start
          </p>
          <h2 className="text-lg font-bold tracking-tight text-[#181818]">
            Install in seconds
          </h2>
          <p className="mt-1 text-xs font-medium text-[#8E8E93]">
            Zero runtime dependencies. Pure GPU-composited SVG choreography with
            matching solid, outline, and linear pairs.
          </p>
        </div>

        <div className="space-y-2.5">
          {/* Package Manager Switcher + Command Tile */}
          <div className="rounded-[24px] bg-[#F8F8F8] p-3.5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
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

          {/* 3-Step Checklist */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {[
              { n: "01", title: "Install", desc: "Add package" },
              { n: "02", title: "Import CSS", desc: "Load keyframes" },
              { n: "03", title: "Animate", desc: "Pass active prop" },
            ].map((step) => (
              <div key={step.n} className="rounded-[20px] bg-[#F8F8F8] p-3">
                <span
                  className="text-[10px] font-extrabold"
                  style={{ color: accentColor }}
                >
                  {step.n}
                </span>
                <p className="mt-1 text-xs font-bold text-[#181818]">
                  {step.title}
                </p>
                <p className="text-[11px] font-medium text-[#8E8E93]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Live Usage Code Snippet */}
      <div className="flex min-w-0 flex-col justify-between rounded-[34px] bg-white p-2.5 lg:col-span-7">
        <div className="flex items-center justify-between gap-3 px-3.5 pb-3 pt-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E8E93]">
              Drop-In Component
            </p>
            <h2 className="text-lg font-bold tracking-tight text-[#181818]">
              Live-Synced Code
            </h2>
          </div>

          <CopyButton
            text={usageCode}
            label="Copy TSX"
            copiedLabel="Copied!"
            size="md"
            variant="gray"
          />
        </div>

        <div className="min-w-0 flex-1 rounded-[24px] bg-[#181818] p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <span className="font-mono text-[11px] text-[#8E8E93]">
              NavTab.tsx
            </span>
          </div>
          <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-white/90">
            <HighlightedCode code={usageCode} language="tsx" />
          </pre>
        </div>
      </div>
    </section>
  );
}
