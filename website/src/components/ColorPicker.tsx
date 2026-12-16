"use client";

import React from "react";
import { COLOR_SWATCHES, useAccentColor } from "@/components/ColorContext";
import { cn } from "@/lib/cn";

export function ColorPicker({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { accentColor, setAccentColor } = useAccentColor();

  return (
    <div
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl bg-brand-bg p-1.5 sm:rounded-full",
        className
      )}
    >
      {COLOR_SWATCHES.map((swatch) => {
        const selected =
          accentColor.toLowerCase() === swatch.hex.toLowerCase();
        return (
          <button
            key={swatch.hex}
            type="button"
            onClick={() => setAccentColor(swatch.hex)}
            title={`${swatch.name} (${swatch.hex})`}
            aria-label={`Select ${swatch.name}`}
            className={cn(
              "relative flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-200 cursor-pointer",
              selected ? "scale-110 bg-white" : "hover:scale-105"
            )}
          >
            <span
              className="h-4 w-4 rounded-full"
              style={{ backgroundColor: swatch.hex }}
            />
          </button>
        );
      })}

      {/* Custom Color Picker */}
      <label
        title="Pick custom color"
        className="relative flex h-7 cursor-pointer items-center gap-1.5 rounded-full bg-white px-2.5 text-xs font-bold text-brand-text transition-colors hover:bg-brand-hover"
      >
        <span
          className="h-3.5 w-3.5 rounded-full"
          style={{ backgroundColor: accentColor }}
        />
        {!compact && (
          <span className="font-mono text-[11px] uppercase tracking-tight">
            {accentColor}
          </span>
        )}
        <input
          type="color"
          value={accentColor}
          onChange={(e) => setAccentColor(e.target.value)}
          className="sr-only"
          aria-label="Custom accent color"
        />
      </label>
    </div>
  );
}
