"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Menu9.css";

/**
 * `Menu9`
 *
 * - Category: `Menu`
 * - Animation preset: `water-fill`
 */
export const Menu9 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Menu9(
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
        <path d="M 4 9.25 C 2.481 9.25 1.25 10.481 1.25 12 C 1.25 13.519 2.481 14.75 4 14.75 C 5.519 14.75 6.75 13.519 6.75 12 C 6.75 10.481 5.519 9.25 4 9.25 Z M 2.75 12 C 2.75 11.31 3.31 10.75 4 10.75 C 4.69 10.75 5.25 11.31 5.25 12 C 5.25 12.69 4.69 13.25 4 13.25 C 3.31 13.25 2.75 12.69 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 9.25 C 10.481 9.25 9.25 10.481 9.25 12 C 9.25 13.519 10.481 14.75 12 14.75 C 13.519 14.75 14.75 13.519 14.75 12 C 14.75 10.481 13.519 9.25 12 9.25 Z M 10.75 12 C 10.75 11.31 11.31 10.75 12 10.75 C 12.69 10.75 13.25 11.31 13.25 12 C 13.25 12.69 12.69 13.25 12 13.25 C 11.31 13.25 10.75 12.69 10.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 20 9.25 C 18.481 9.25 17.25 10.481 17.25 12 C 17.25 13.519 18.481 14.75 20 14.75 C 21.519 14.75 22.75 13.519 22.75 12 C 22.75 10.481 21.519 9.25 20 9.25 Z M 18.75 12 C 18.75 11.31 19.31 10.75 20 10.75 C 20.69 10.75 21.25 11.31 21.25 12 C 21.25 12.69 20.69 13.25 20 13.25 C 19.31 13.25 18.75 12.69 18.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 12 10 C 13.105 10 14 10.895 14 12 C 14 13.105 13.105 14 12 14 C 10.895 14 10 13.105 10 12 C 10 10.895 10.895 10 12 10 Z" className="ri-part ri-part-1" />
        <path d="M 4 10 C 5.105 10 6 10.895 6 12 C 6 13.105 5.105 14 4 14 C 2.895 14 2 13.105 2 12 C 2 10.895 2.895 10 4 10 Z" className="ri-part ri-part-2" />
        <path d="M 20 10 C 21.105 10 22 10.895 22 12 C 22 13.105 21.105 14 20 14 C 18.895 14 18 13.105 18 12 C 18 10.895 18.895 10 20 10 Z" className="ri-part ri-part-3" />
        </svg>
      </span>
    );
  }
);
Menu9.displayName = "Menu9";
