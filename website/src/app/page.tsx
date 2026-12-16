"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MorphingNavPreview } from "@/components/MorphingNavPreview";
import { InstallGuide } from "@/components/InstallGuide";
import { YoutubeLikeDemo } from "@/components/YoutubeLikeDemo";
import { ColorPicker } from "@/components/ColorPicker";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { useAccentColor } from "@/components/ColorContext";
import { ICON_CATALOG, ICON_CATEGORIES } from "@library/lib/icon-catalog";
import { ANIMATION_PRESETS, type IconAnimationPreset } from "@library/lib/animations";

export default function HomePage() {
  const { accentColor } = useAccentColor();
  const [selectedDemo, setSelectedDemo] = useState<{
    icon: string;
    animation: IconAnimationPreset;
  }>({ icon: "Essential11", animation: "home-door" });

  return (
    <div className="space-y-6">
      {/* Hero Bento Card */}
      <section className="rounded-[34px] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#181818] sm:text-5xl">
              High-end animated icons built for tactile interfaces.
            </h1>
            <p className="text-sm font-medium leading-relaxed text-[#8E8E93] sm:text-base">
              Every icon ships as a matched Outline and Fill pair with
              context-aware micro-animations — from bottom-to-top sloshing water
              fills to hinged doors, snapping envelopes, and expanding sparkles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/explorer"
              className="inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-sm font-bold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: accentColor }}
            >
              <span>Explore All {ICON_CATALOG.length} Icons</span>
              <AnimatedIcon
                name="Arrows24"
                active
                animation="inner-right"
                size={16}
                color="#FFFFFF"
              />
            </Link>
            <div className="md:hidden">
              <ColorPicker />
            </div>
          </div>
        </div>
      </section>

      {/* Morphing Desktop Sidebar <-> Phone Bottom Nav Preview */}
      <MorphingNavPreview
        onSelectDemoIcon={(icon, animation) =>
          setSelectedDemo({ icon, animation })
        }
      />

      {/* Like & Dislike Interactive Showcase */}
      <YoutubeLikeDemo />

      {/* Bento Stats Strip */}
      <section className="rounded-[34px] bg-white p-2.5">
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {[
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
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-between rounded-[24px] bg-[#F8F8F8] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E8E93]">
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
                <p className="text-2xl font-extrabold tracking-tight text-[#181818]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#8E8E93]">
                  {stat.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Installation & Usage Guide */}
      <InstallGuide
        demoIcon={selectedDemo.icon}
        demoAnimation={selectedDemo.animation}
      />
    </div>
  );
}
