"use client";

import React from "react";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { ICON_CATALOG, ICON_CATEGORIES } from "@library/lib/icon-catalog";
import { ANIMATION_PRESETS, type IconAnimationPreset } from "@library/lib/animations";

const STATS = [
  {
    label: "Unique Icons",
    value: String(ICON_CATALOG.length),
    sub: "Matched outline + fill pairs",
    icon: "Essential24",
    anim: "seal-pop" as IconAnimationPreset,
  },
  {
    label: "Icon Variants",
    value: (ICON_CATALOG.length * 2).toLocaleString(),
    sub: "Outline & animated fill sets",
    icon: "FilesContent14",
    anim: "doc-flip" as IconAnimationPreset,
  },
  {
    label: "Motion Presets",
    value: String(ANIMATION_PRESETS.length),
    sub: "Water fill, door, flap, sparkle & more",
    icon: "Location1",
    anim: "pin-sparkle" as IconAnimationPreset,
  },
  {
    label: "Categories",
    value: String(ICON_CATEGORIES.length),
    sub: "Context-mapped animations",
    icon: "Menu1",
    anim: "menu-morph" as IconAnimationPreset,
  },
];

export function HomeStatsStrip() {
  return (
    <section className="rounded-[34px] bg-white p-2.5">
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col justify-between rounded-[24px] bg-brand-bg p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                {stat.label}
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-[14px] bg-white">
                <AnimatedIcon
                  name={stat.icon}
                  active
                  animation={stat.anim}
                  size={18}
                />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-extrabold tracking-tight text-brand-text">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-brand-muted">
                {stat.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
