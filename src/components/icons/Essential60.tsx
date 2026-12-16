"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential60.css";

/**
 * `Essential60`
 *
 * - Category: `Essential`
 * - Animation preset: `menu-morph`
 */
export const Essential60 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential60(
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
          className={cn("ri-layer", isActive ? "ri-hidden" : "ri-visible")}
        >
        <path d="M 6 4.25 C 4.481 4.25 3.25 5.481 3.25 7 C 3.25 8.519 4.481 9.75 6 9.75 C 7.519 9.75 8.75 8.519 8.75 7 C 8.75 5.481 7.519 4.25 6 4.25 Z M 4.75 7 C 4.75 6.31 5.31 5.75 6 5.75 C 6.69 5.75 7.25 6.31 7.25 7 C 7.25 7.69 6.69 8.25 6 8.25 C 5.31 8.25 4.75 7.69 4.75 7 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 6.25 C 11.586 6.25 11.25 6.586 11.25 7 C 11.25 7.414 11.586 7.75 12 7.75 L 20 7.75 C 20.414 7.75 20.75 7.414 20.75 7 C 20.75 6.586 20.414 6.25 20 6.25 L 12 6.25 Z" />
        <path d="M 18 14.25 C 16.481 14.25 15.25 15.481 15.25 17 C 15.25 18.519 16.481 19.75 18 19.75 C 19.519 19.75 20.75 18.519 20.75 17 C 20.75 15.481 19.519 14.25 18 14.25 Z M 16.75 17 C 16.75 16.31 17.31 15.75 18 15.75 C 18.69 15.75 19.25 16.31 19.25 17 C 19.25 17.69 18.69 18.25 18 18.25 C 17.31 18.25 16.75 17.69 16.75 17 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 4 16.25 C 3.586 16.25 3.25 16.586 3.25 17 C 3.25 17.414 3.586 17.75 4 17.75 L 12 17.75 C 12.414 17.75 12.75 17.414 12.75 17 C 12.75 16.586 12.414 16.25 12 16.25 L 4 16.25 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-menu-morph" : "ri-hidden")}
        >
        <path d="M 3.25 7 C 3.25 5.481 4.481 4.25 6 4.25 C 7.519 4.25 8.75 5.481 8.75 7 C 8.75 8.519 7.519 9.75 6 9.75 C 4.481 9.75 3.25 8.519 3.25 7 Z" className="ri-part ri-part-1" />
        <path d="M 11.25 7 C 11.25 6.586 11.586 6.25 12 6.25 L 20 6.25 C 20.414 6.25 20.75 6.586 20.75 7 C 20.75 7.414 20.414 7.75 20 7.75 L 12 7.75 C 11.586 7.75 11.25 7.414 11.25 7 Z" className="ri-part ri-part-2" />
        <path d="M 18 14.25 C 16.481 14.25 15.25 15.481 15.25 17 C 15.25 18.519 16.481 19.75 18 19.75 C 19.519 19.75 20.75 18.519 20.75 17 C 20.75 15.481 19.519 14.25 18 14.25 Z" className="ri-part ri-part-3" />
        <path d="M 3.25 17 C 3.25 16.586 3.586 16.25 4 16.25 L 12 16.25 C 12.414 16.25 12.75 16.586 12.75 17 C 12.75 17.414 12.414 17.75 12 17.75 L 4 17.75 C 3.586 17.75 3.25 17.414 3.25 17 Z" className="ri-part ri-part-4" />
        </svg>
      </span>
    );
  }
);
Essential60.displayName = "Essential60";
