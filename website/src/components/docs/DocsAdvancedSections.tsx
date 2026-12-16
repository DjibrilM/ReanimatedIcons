"use client";

import React, { useState } from "react";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { AnimatedPairIcon } from "reanimated-icons/pairs";
import { useAccentColor } from "@/components/ColorContext";
import { DocsCodeBlock } from "@/components/docs/DocsCodeBlock";
import { PAIRS_EXAMPLE, REF_EXAMPLE } from "@/components/docs/docs-data";
import { ICON_PAIRS } from "@library/lib/icon-pairs";

export function DocsAdvancedSections() {
  const { accentColor } = useAccentColor();
  const [refActive, setRefActive] = useState(false);
  const [refReplay, setRefReplay] = useState(0);
  const [pairToggled, setPairToggled] = useState(false);

  const facePair = ICON_PAIRS.find((p) => p.id === "happy-sad") ?? ICON_PAIRS[0];

  const handlePlayAutoReset = () => {
    setRefActive(true);
    setRefReplay((k) => k + 1);
    window.setTimeout(() => {
      setRefActive(false);
    }, 1200);
  };

  return (
    <>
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
          so you can trigger animations from any event handler without extra
          React state.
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

        <DocsCodeBlock filename="NotifyButton.tsx" code={REF_EXAMPLE} />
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
          for icons that morph between two settings (e.g. Happy ↔ Sad, Menu ↔
          Cross, or Shield Approved ↔ Blocked).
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

        <DocsCodeBlock filename="MoodButton.tsx" code={PAIRS_EXAMPLE} />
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
    </>
  );
}
