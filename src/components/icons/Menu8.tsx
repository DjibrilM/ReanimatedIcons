"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Menu8.css";

/**
 * `Menu8`
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 */
export const Menu8 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Menu8(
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
        <path d="M 13 5.25 C 12.586 5.25 12.25 5.586 12.25 6 C 12.25 6.414 12.586 6.75 13 6.75 L 19 6.75 C 19.414 6.75 19.75 6.414 19.75 6 C 19.75 5.586 19.414 5.25 19 5.25 H 13 Z" />
        <path d="M 5 11.25 C 4.586 11.25 4.25 11.586 4.25 12 C 4.25 12.414 4.586 12.75 5 12.75 H 19 C 19.414 12.75 19.75 12.414 19.75 12 C 19.75 11.586 19.414 11.25 19 11.25 H 5 Z" />
        <path d="M 9 17.25 C 8.586 17.25 8.25 17.586 8.25 18 C 8.25 18.414 8.586 18.75 9 18.75 L 19 18.75 C 19.414 18.75 19.75 18.414 19.75 18 C 19.75 17.586 19.414 17.25 19 17.25 L 9 17.25 Z" />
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
        <path d="M 13 5.25 C 12.586 5.25 12.25 5.586 12.25 6 C 12.25 6.414 12.586 6.75 13 6.75 L 19 6.75 C 19.414 6.75 19.75 6.414 19.75 6 C 19.75 5.586 19.414 5.25 19 5.25 H 13 Z" className="ri-part ri-part-1" />
        <path d="M 5 11.25 C 4.586 11.25 4.25 11.586 4.25 12 C 4.25 12.414 4.586 12.75 5 12.75 H 19 C 19.414 12.75 19.75 12.414 19.75 12 C 19.75 11.586 19.414 11.25 19 11.25 H 5 Z" className="ri-part ri-part-2" />
        <path d="M 9 17.25 C 8.586 17.25 8.25 17.586 8.25 18 C 8.25 18.414 8.586 18.75 9 18.75 L 19 18.75 C 19.414 18.75 19.75 18.414 19.75 18 C 19.75 17.586 19.414 17.25 19 17.25 L 9 17.25 Z" className="ri-part ri-part-3" />
        </svg>
      </span>
    );
  }
);
Menu8.displayName = "Menu8";
