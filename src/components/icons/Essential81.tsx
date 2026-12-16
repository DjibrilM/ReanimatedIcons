"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential81.css";

/**
 * `Essential81`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential81 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential81(
    {
      active = false,
      replayKey = 0,
      size = 24,
      color,
      inactiveColor,
      fromColor,
      toColor,
      className,
    },
    ref
  ) {
    const { isActive, keyCount, resolvedFromColor, resolvedToColor } =
      useMotionIconControl(ref, {
        active,
        replayKey,
        fromColor: fromColor ?? inactiveColor ?? "var(--ri-from-color, #8E8E93)",
        toColor: toColor ?? color ?? "var(--ri-to-color, var(--accent, #181818))",
      });
    return (
      <span
        className={cn("ri-icon", className)}
        style={{ width: size, height: size }}
      >
        <svg
          key={`out-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedFromColor }}
          className={cn("ri-layer", isActive ? "ri-outline-drain" : "ri-visible")}
        >
        <path d="M 4 11.25 C 3.586 11.25 3.25 11.586 3.25 12 C 3.25 12.414 3.586 12.75 4 12.75 H 20 C 20.414 12.75 20.75 12.414 20.75 12 C 20.75 11.586 20.414 11.25 20 11.25 H 4 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-water-fill" : "ri-hidden")}
        >
        <path d="M 4 11.25 C 3.586 11.25 3.25 11.586 3.25 12 C 3.25 12.414 3.586 12.75 4 12.75 H 20 C 20.414 12.75 20.75 12.414 20.75 12 C 20.75 11.586 20.414 11.25 20 11.25 H 4 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential81.displayName = "Essential81";
