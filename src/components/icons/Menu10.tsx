"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Menu10.css";

/**
 * `Menu10`
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 */
export const Menu10 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Menu10(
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
        <path d="M 12 1.25 C 10.481 1.25 9.25 2.481 9.25 4 C 9.25 5.519 10.481 6.75 12 6.75 C 13.519 6.75 14.75 5.519 14.75 4 C 14.75 2.481 13.519 1.25 12 1.25 Z M 10.75 4 C 10.75 3.31 11.31 2.75 12 2.75 C 12.69 2.75 13.25 3.31 13.25 4 C 13.25 4.69 12.69 5.25 12 5.25 C 11.31 5.25 10.75 4.69 10.75 4 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 9.25 C 10.481 9.25 9.25 10.481 9.25 12 C 9.25 13.519 10.481 14.75 12 14.75 C 13.519 14.75 14.75 13.519 14.75 12 C 14.75 10.481 13.519 9.25 12 9.25 Z M 10.75 12 C 10.75 11.31 11.31 10.75 12 10.75 C 12.69 10.75 13.25 11.31 13.25 12 C 13.25 12.69 12.69 13.25 12 13.25 C 11.31 13.25 10.75 12.69 10.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 17.25 C 10.481 17.25 9.25 18.481 9.25 20 C 9.25 21.519 10.481 22.75 12 22.75 C 13.519 22.75 14.75 21.519 14.75 20 C 14.75 18.481 13.519 17.25 12 17.25 Z M 10.75 20 C 10.75 19.31 11.31 18.75 12 18.75 C 12.69 18.75 13.25 19.31 13.25 20 C 13.25 20.69 12.69 21.25 12 21.25 C 11.31 21.25 10.75 20.69 10.75 20 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 14 12 C 14 13.105 13.105 14 12 14 C 10.895 14 10 13.105 10 12 C 10 10.895 10.895 10 12 10 C 13.105 10 14 10.895 14 12 Z" className="ri-part ri-part-1" />
        <path d="M 14 4 C 14 5.105 13.105 6 12 6 C 10.895 6 10 5.105 10 4 C 10 2.895 10.895 2 12 2 C 13.105 2 14 2.895 14 4 Z" className="ri-part ri-part-2" />
        <path d="M 14 20 C 14 21.105 13.105 22 12 22 C 10.895 22 10 21.105 10 20 C 10 18.895 10.895 18 12 18 C 13.105 18 14 18.895 14 20 Z" className="ri-part ri-part-3" />
        </svg>
      </span>
    );
  }
);
Menu10.displayName = "Menu10";
