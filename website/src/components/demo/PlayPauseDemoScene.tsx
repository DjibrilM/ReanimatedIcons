"use client";

import React, { useState } from "react";
import { AnimatedPairIcon } from "reanimated-icons/pairs";
import { ICON_PAIRS } from "@library/lib/icon-pairs";
import { useAccentColor } from "@/components/ColorContext";
import { DemoFloatingControls } from "@/components/demo/DemoFloatingControls";
import { cn } from "@/lib/cn";

const PLAY_PAUSE_PAIRS = ICON_PAIRS.filter(
  (p) => p.id === "play-pause-circle" || p.id === "play-pause-hex"
);

export function PlayPauseDemoScene() {
  const { accentColor } = useAccentColor();
  const [toggled, setToggled] = useState(false);
  const [pairId, setPairId] = useState<"play-pause-circle" | "play-pause-hex">(
    "play-pause-circle"
  );
  const [iconStyle, setIconStyle] = useState<"solid" | "outline">("solid");

  const activePair =
    PLAY_PAUSE_PAIRS.find((p) => p.id === pairId) ?? PLAY_PAUSE_PAIRS[0];

  return (
    <>
      <DemoFloatingControls title="Play / Pause">
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setToggled(false)}
            className={cn(
              "flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-colors",
              !toggled
                ? "text-white"
                : "bg-brand-bg text-brand-text hover:bg-brand-hover-subtle"
            )}
            style={!toggled ? { backgroundColor: accentColor } : undefined}
          >
            <span>Play</span>
            {!toggled && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
          </button>

          <button
            type="button"
            onClick={() => setToggled(true)}
            className={cn(
              "flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-colors",
              toggled
                ? "text-white"
                : "bg-brand-bg text-brand-text hover:bg-brand-hover-subtle"
            )}
            style={toggled ? { backgroundColor: accentColor } : undefined}
          >
            <span>Pause</span>
            {toggled && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setToggled((v) => !v)}
          className="cursor-pointer rounded-2xl bg-brand-bg px-3.5 py-2.5 text-xs font-bold text-brand-text transition-colors hover:bg-brand-hover-subtle"
        >
          Toggle State
        </button>

        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-brand-bg p-1">
          <button
            type="button"
            onClick={() => setPairId("play-pause-circle")}
            className={cn(
              "cursor-pointer rounded-xl py-1.5 text-[11px] font-bold transition-colors",
              pairId === "play-pause-circle"
                ? "bg-white text-brand-text"
                : "text-brand-muted hover:text-brand-text"
            )}
          >
            Circle
          </button>
          <button
            type="button"
            onClick={() => setPairId("play-pause-hex")}
            className={cn(
              "cursor-pointer rounded-xl py-1.5 text-[11px] font-bold transition-colors",
              pairId === "play-pause-hex"
                ? "bg-white text-brand-text"
                : "text-brand-muted hover:text-brand-text"
            )}
          >
            Hex
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-brand-bg p-1">
          <button
            type="button"
            onClick={() => setIconStyle("solid")}
            className={cn(
              "cursor-pointer rounded-xl py-1.5 text-[11px] font-bold transition-colors",
              iconStyle === "solid"
                ? "bg-white text-brand-text"
                : "text-brand-muted hover:text-brand-text"
            )}
          >
            Fill
          </button>
          <button
            type="button"
            onClick={() => setIconStyle("outline")}
            className={cn(
              "cursor-pointer rounded-xl py-1.5 text-[11px] font-bold transition-colors",
              iconStyle === "outline"
                ? "bg-white text-brand-text"
                : "text-brand-muted hover:text-brand-text"
            )}
          >
            Outline
          </button>
        </div>
      </DemoFloatingControls>

      <button
        type="button"
        onClick={() => setToggled((v) => !v)}
        aria-label={toggled ? "Switch to Play" : "Switch to Pause"}
        className="mx-auto flex aspect-square w-72 cursor-pointer flex-col items-center justify-center rounded-[36px] bg-white p-6 transition-transform active:scale-[0.98] sm:w-80"
      >
        <div className="flex h-40 w-40 items-center justify-center rounded-[30px] bg-brand-bg">
          <AnimatedPairIcon
            pair={activePair}
            toggled={toggled}
            iconStyle={iconStyle}
            size={92}
            color={accentColor}
          />
        </div>
      </button>
    </>
  );
}
