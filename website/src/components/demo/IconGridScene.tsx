"use client";

import React, { useState } from "react";
import {
  Arrows1,
  Arrows2,
  Arrows3,
  Arrows4,
  Arrows13,
  Arrows24,
  Call1,
  Essential11,
  Essential12,
  Essential16,
  Essential20,
  Essential24,
  Essential26,
  FilesContent14,
  Fire,
  LikeSupport1,
  LikeSupport2,
  LikeSupport5,
  Location1,
  Location5,
  Menu1,
  Messages33,
  Money7,
  Phone,
  Security1,
  Security7,
  Shop1,
  Time1,
  Users1,
  Users8,
} from "reanimated-icons";
import { useAccentColor } from "@/components/ColorContext";
import { DemoFloatingControls } from "@/components/demo/DemoFloatingControls";
import { cn } from "@/lib/cn";

const GRID_ICONS = [
  Essential11,
  Fire,
  Essential20,
  LikeSupport1,
  LikeSupport2,
  LikeSupport5,
  Essential12,
  Essential16,
  Essential24,
  Essential26,
  Arrows1,
  Arrows2,
  Arrows3,
  Arrows4,
  Arrows13,
  Arrows24,
  Call1,
  Phone,
  FilesContent14,
  Location1,
  Location5,
  Menu1,
  Messages33,
  Money7,
  Security1,
  Security7,
  Shop1,
  Users8,
];

export function IconGridScene() {
  const { accentColor } = useAccentColor();
  const [allActive, setAllActive] = useState(false);
  const [replay, setReplay] = useState(0);

  return (
    <>
      <DemoFloatingControls title="Grid Controls">
        <button
          type="button"
          onClick={() => {
            setAllActive((v) => !v);
            setReplay((k) => k + 1);
          }}
          className={cn(
            "flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-colors",
            allActive
              ? "text-white"
              : "bg-brand-bg text-brand-text hover:bg-brand-hover-subtle"
          )}
          style={allActive ? { backgroundColor: accentColor } : undefined}
        >
          <span>{allActive ? "Active" : "Inactive"}</span>
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              allActive ? "bg-white" : "bg-brand-muted"
            )}
          />
        </button>

        <button
          type="button"
          onClick={() => {
            setAllActive(true);
            setReplay((k) => k + 1);
          }}
          className="cursor-pointer rounded-2xl bg-brand-bg px-3.5 py-2.5 text-xs font-bold text-brand-text transition-colors hover:bg-brand-hover-subtle"
        >
          Replay All
        </button>
      </DemoFloatingControls>

      <div
        onClick={() => {
          setAllActive((v) => !v);
          setReplay((k) => k + 1);
        }}
        className="mx-auto w-[360px] max-w-full cursor-pointer overflow-hidden bg-white p-5"
      >
      <div className="grid grid-cols-4 gap-3.5">
        {GRID_ICONS.map((Icon, idx) => (
          <div
            key={idx}
            className="flex aspect-square items-center justify-center rounded-[18px] bg-brand-bg transition-transform duration-200 hover:scale-[0.96]"
          >
            <Icon
              active={allActive}
              replayKey={replay}
              size={24}
              color={accentColor}
              inactiveColor="var(--brand-text)"
            />
          </div>
        ))}
      </div>
      </div>
    </>
  );
}
