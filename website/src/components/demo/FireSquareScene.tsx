"use client";

import React, { useState } from "react";
import { Fire } from "reanimated-icons";
import { useAccentColor } from "@/components/ColorContext";
import { DemoFloatingControls } from "@/components/demo/DemoFloatingControls";
import { cn } from "@/lib/cn";

export function FireSquareScene() {
  const { accentColor } = useAccentColor();
  const [active, setActive] = useState(true);
  const [replayKey, setReplayKey] = useState(1);

  return (
    <>
      <DemoFloatingControls title="Fire Controls">
        <button
          type="button"
          onClick={() => {
            setActive((v) => !v);
            setReplayKey((k) => k + 1);
          }}
          className={cn(
            "flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-colors",
            active
              ? "text-white"
              : "bg-brand-bg text-brand-text hover:bg-brand-hover-subtle"
          )}
          style={active ? { backgroundColor: accentColor } : undefined}
        >
          <span>{active ? "Active" : "Inactive"}</span>
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              active ? "bg-white" : "bg-brand-muted"
            )}
          />
        </button>

        <button
          type="button"
          onClick={() => {
            setActive(true);
            setReplayKey((k) => k + 1);
          }}
          className="cursor-pointer rounded-2xl bg-brand-bg px-3.5 py-2.5 text-xs font-bold text-brand-text transition-colors hover:bg-brand-hover-subtle"
        >
          Replay Burn
        </button>
      </DemoFloatingControls>

      <button
        type="button"
        onClick={() => {
          setActive((v) => !v);
          setReplayKey((k) => k + 1);
        }}
        aria-label="Toggle Fire animation"
        className="mx-auto flex aspect-square w-72 cursor-pointer flex-col items-center justify-center gap-4 rounded-[36px] bg-white p-6 transition-transform active:scale-[0.98] sm:w-80"
      >
        <div className="flex h-40 w-40 items-center justify-center rounded-[30px] bg-brand-bg">
          <Fire
            active={active}
            replayKey={replayKey}
            size={92}
            color={accentColor}
            inactiveColor="var(--brand-muted)"
          />
        </div>
      </button>
    </>
  );
}
