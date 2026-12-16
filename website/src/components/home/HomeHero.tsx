"use client";

import React from "react";
import Link from "next/link";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { useAccentColor } from "@/components/ColorContext";
import { ColorPicker } from "@/components/ColorPicker";
import { ICON_CATALOG } from "@library/lib/icon-catalog";

export function HomeHero() {
  const { accentColor } = useAccentColor();

  return (
    <section className="rounded-[34px] bg-white p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-3xl font-extrabold tracking-tight text-brand-text sm:text-5xl">
            Animated SVG icons built for tactile interfaces.
          </h1>
          <p className="text-sm font-medium leading-relaxed text-brand-muted sm:text-base">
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
              color="var(--brand-card)"
            />
          </Link>
          <div className="md:hidden">
            <ColorPicker />
          </div>
        </div>
      </div>
    </section>
  );
}
