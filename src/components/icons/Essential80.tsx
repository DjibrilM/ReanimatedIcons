"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential80.css";

/**
 * `Essential80`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential80 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential80(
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
        <path d="M 20.576 7.48 C 20.841 7.162 20.798 6.689 20.48 6.424 C 20.162 6.159 19.689 6.202 19.424 6.52 L 14.033 12.989 C 12.95 14.288 12.189 15.199 11.528 15.796 C 10.883 16.379 10.437 16.564 10 16.564 C 9.563 16.564 9.117 16.379 8.472 15.796 C 7.811 15.199 7.05 14.288 5.967 12.989 L 4.576 11.32 C 4.311 11.002 3.838 10.959 3.52 11.224 C 3.202 11.489 3.159 11.962 3.424 12.28 L 4.853 13.995 C 5.888 15.238 6.717 16.233 7.467 16.909 C 8.241 17.608 9.032 18.064 10 18.064 C 10.968 18.064 11.759 17.608 12.533 16.909 C 13.283 16.233 14.112 15.238 15.147 13.995 L 20.576 7.48 Z" />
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
        <path d="M 20.576 7.48 C 20.841 7.162 20.798 6.689 20.48 6.424 C 20.162 6.159 19.689 6.202 19.424 6.52 L 14.033 12.989 C 12.95 14.288 12.189 15.199 11.528 15.796 C 10.883 16.379 10.437 16.564 10 16.564 C 9.563 16.564 9.117 16.379 8.472 15.796 C 7.811 15.199 7.05 14.288 5.967 12.989 L 4.576 11.32 C 4.311 11.002 3.838 10.959 3.52 11.224 C 3.202 11.489 3.159 11.962 3.424 12.28 L 4.853 13.995 C 5.888 15.238 6.717 16.233 7.467 16.909 C 8.241 17.608 9.032 18.064 10 18.064 C 10.968 18.064 11.759 17.608 12.533 16.909 C 13.283 16.233 14.112 15.238 15.147 13.995 L 20.576 7.48 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential80.displayName = "Essential80";
