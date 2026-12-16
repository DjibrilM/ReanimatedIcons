"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential64.css";

/**
 * `Essential64`
 *
 * - Category: `Essential`
 * - Animation preset: `menu-morph`
 */
export const Essential64 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential64(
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
        <path d="M 6 2.25 C 4.481 2.25 3.25 3.481 3.25 5 C 3.25 6.519 4.481 7.75 6 7.75 C 7.519 7.75 8.75 6.519 8.75 5 C 8.75 3.481 7.519 2.25 6 2.25 Z M 4.75 5 C 4.75 4.31 5.31 3.75 6 3.75 C 6.69 3.75 7.25 4.31 7.25 5 C 7.25 5.69 6.69 6.25 6 6.25 C 5.31 6.25 4.75 5.69 4.75 5 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 4.25 C 11.586 4.25 11.25 4.586 11.25 5 C 11.25 5.414 11.586 5.75 12 5.75 L 20 5.75 C 20.414 5.75 20.75 5.414 20.75 5 C 20.75 4.586 20.414 4.25 20 4.25 L 12 4.25 Z" />
        <path d="M 18 9.25 C 16.481 9.25 15.25 10.481 15.25 12 C 15.25 13.519 16.481 14.75 18 14.75 C 19.519 14.75 20.75 13.519 20.75 12 C 20.75 10.481 19.519 9.25 18 9.25 Z M 16.75 12 C 16.75 11.31 17.31 10.75 18 10.75 C 18.69 10.75 19.25 11.31 19.25 12 C 19.25 12.69 18.69 13.25 18 13.25 C 17.31 13.25 16.75 12.69 16.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 4 11.25 C 3.586 11.25 3.25 11.586 3.25 12 C 3.25 12.414 3.586 12.75 4 12.75 L 12 12.75 C 12.414 12.75 12.75 12.414 12.75 12 C 12.75 11.586 12.414 11.25 12 11.25 L 4 11.25 Z" />
        <path d="M 6 16.25 C 4.481 16.25 3.25 17.481 3.25 19 C 3.25 20.519 4.481 21.75 6 21.75 C 7.519 21.75 8.75 20.519 8.75 19 C 8.75 17.481 7.519 16.25 6 16.25 Z M 4.75 19 C 4.75 18.31 5.31 17.75 6 17.75 C 6.69 17.75 7.25 18.31 7.25 19 C 7.25 19.69 6.69 20.25 6 20.25 C 5.31 20.25 4.75 19.69 4.75 19 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 18.25 C 11.586 18.25 11.25 18.586 11.25 19 C 11.25 19.414 11.586 19.75 12 19.75 H 20 C 20.414 19.75 20.75 19.414 20.75 19 C 20.75 18.586 20.414 18.25 20 18.25 H 12 Z" />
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
        <path d="M 3.25 5 C 3.25 3.481 4.481 2.25 6 2.25 C 7.519 2.25 8.75 3.481 8.75 5 C 8.75 6.519 7.519 7.75 6 7.75 C 4.481 7.75 3.25 6.519 3.25 5 Z" className="ri-part ri-part-1" />
        <path d="M 11.25 5 C 11.25 4.586 11.586 4.25 12 4.25 L 20 4.25 C 20.414 4.25 20.75 4.586 20.75 5 C 20.75 5.414 20.414 5.75 20 5.75 L 12 5.75 C 11.586 5.75 11.25 5.414 11.25 5 Z" className="ri-part ri-part-2" />
        <path d="M 15.25 12 C 15.25 10.481 16.481 9.25 18 9.25 C 19.519 9.25 20.75 10.481 20.75 12 C 20.75 13.519 19.519 14.75 18 14.75 C 16.481 14.75 15.25 13.519 15.25 12 Z" className="ri-part ri-part-3" />
        <path d="M 3.25 12 C 3.25 11.586 3.586 11.25 4 11.25 L 12 11.25 C 12.414 11.25 12.75 11.586 12.75 12 C 12.75 12.414 12.414 12.75 12 12.75 L 4 12.75 C 3.586 12.75 3.25 12.414 3.25 12 Z" className="ri-part ri-part-4" />
        <path d="M 3.25 19 C 3.25 17.481 4.481 16.25 6 16.25 C 7.519 16.25 8.75 17.481 8.75 19 C 8.75 20.519 7.519 21.75 6 21.75 C 4.481 21.75 3.25 20.519 3.25 19 Z" className="ri-part ri-part-5" />
        <path d="M 11.25 19 C 11.25 18.586 11.586 18.25 12 18.25 H 20 C 20.414 18.25 20.75 18.586 20.75 19 C 20.75 19.414 20.414 19.75 20 19.75 H 12 C 11.586 19.75 11.25 19.414 11.25 19 Z" className="ri-part ri-part-6" />
        </svg>
      </span>
    );
  }
);
Essential64.displayName = "Essential64";
