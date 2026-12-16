"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Menu11.css";

/**
 * `Menu11`
 *
 * - Category: `Menu`
 * - Animation preset: `dots-wave`
 */
export const Menu11 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Menu11(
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
        <path d="M 4 1.25 C 2.481 1.25 1.25 2.481 1.25 4 C 1.25 5.519 2.481 6.75 4 6.75 C 5.519 6.75 6.75 5.519 6.75 4 C 6.75 2.481 5.519 1.25 4 1.25 Z M 2.75 4 C 2.75 3.31 3.31 2.75 4 2.75 C 4.69 2.75 5.25 3.31 5.25 4 C 5.25 4.69 4.69 5.25 4 5.25 C 3.31 5.25 2.75 4.69 2.75 4 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 1.25 C 10.481 1.25 9.25 2.481 9.25 4 C 9.25 5.519 10.481 6.75 12 6.75 C 13.519 6.75 14.75 5.519 14.75 4 C 14.75 2.481 13.519 1.25 12 1.25 Z M 10.75 4 C 10.75 3.31 11.31 2.75 12 2.75 C 12.69 2.75 13.25 3.31 13.25 4 C 13.25 4.69 12.69 5.25 12 5.25 C 11.31 5.25 10.75 4.69 10.75 4 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 20 1.25 C 18.481 1.25 17.25 2.481 17.25 4 C 17.25 5.519 18.481 6.75 20 6.75 C 21.519 6.75 22.75 5.519 22.75 4 C 22.75 2.481 21.519 1.25 20 1.25 Z M 18.75 4 C 18.75 3.31 19.31 2.75 20 2.75 C 20.69 2.75 21.25 3.31 21.25 4 C 21.25 4.69 20.69 5.25 20 5.25 C 19.31 5.25 18.75 4.69 18.75 4 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 4 9.25 C 2.481 9.25 1.25 10.481 1.25 12 C 1.25 13.519 2.481 14.75 4 14.75 C 5.519 14.75 6.75 13.519 6.75 12 C 6.75 10.481 5.519 9.25 4 9.25 Z M 2.75 12 C 2.75 11.31 3.31 10.75 4 10.75 C 4.69 10.75 5.25 11.31 5.25 12 C 5.25 12.69 4.69 13.25 4 13.25 C 3.31 13.25 2.75 12.69 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 9.25 C 10.481 9.25 9.25 10.481 9.25 12 C 9.25 13.519 10.481 14.75 12 14.75 C 13.519 14.75 14.75 13.519 14.75 12 C 14.75 10.481 13.519 9.25 12 9.25 Z M 10.75 12 C 10.75 11.31 11.31 10.75 12 10.75 C 12.69 10.75 13.25 11.31 13.25 12 C 13.25 12.69 12.69 13.25 12 13.25 C 11.31 13.25 10.75 12.69 10.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 20 9.25 C 18.481 9.25 17.25 10.481 17.25 12 C 17.25 13.519 18.481 14.75 20 14.75 C 21.519 14.75 22.75 13.519 22.75 12 C 22.75 10.481 21.519 9.25 20 9.25 Z M 18.75 12 C 18.75 11.31 19.31 10.75 20 10.75 C 20.69 10.75 21.25 11.31 21.25 12 C 21.25 12.69 20.69 13.25 20 13.25 C 19.31 13.25 18.75 12.69 18.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 4 17.25 C 2.481 17.25 1.25 18.481 1.25 20 C 1.25 21.519 2.481 22.75 4 22.75 C 5.519 22.75 6.75 21.519 6.75 20 C 6.75 18.481 5.519 17.25 4 17.25 Z M 2.75 20 C 2.75 19.31 3.31 18.75 4 18.75 C 4.69 18.75 5.25 19.31 5.25 20 C 5.25 20.69 4.69 21.25 4 21.25 C 3.31 21.25 2.75 20.69 2.75 20 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 17.25 C 10.481 17.25 9.25 18.481 9.25 20 C 9.25 21.519 10.481 22.75 12 22.75 C 13.519 22.75 14.75 21.519 14.75 20 C 14.75 18.481 13.519 17.25 12 17.25 Z M 10.75 20 C 10.75 19.31 11.31 18.75 12 18.75 C 12.69 18.75 13.25 19.31 13.25 20 C 13.25 20.69 12.69 21.25 12 21.25 C 11.31 21.25 10.75 20.69 10.75 20 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 20 17.25 C 18.481 17.25 17.25 18.481 17.25 20 C 17.25 21.519 18.481 22.75 20 22.75 C 21.519 22.75 22.75 21.519 22.75 20 C 22.75 18.481 21.519 17.25 20 17.25 Z M 18.75 20 C 18.75 19.31 19.31 18.75 20 18.75 C 20.69 18.75 21.25 19.31 21.25 20 C 21.25 20.69 20.69 21.25 20 21.25 C 19.31 21.25 18.75 20.69 18.75 20 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-dots-wave" : "ri-hidden")}
        >
        <path d="M 6 12 C 6 13.105 5.105 14 4 14 C 2.895 14 2 13.105 2 12 C 2 10.895 2.895 10 4 10 C 5.105 10 6 10.895 6 12 Z" className="ri-part ri-part-1" />
        <path d="M 14 12 C 14 13.105 13.105 14 12 14 C 10.895 14 10 13.105 10 12 C 10 10.895 10.895 10 12 10 C 13.105 10 14 10.895 14 12 Z" className="ri-part ri-part-2" />
        <path d="M 22 12 C 22 13.105 21.105 14 20 14 C 18.895 14 18 13.105 18 12 C 18 10.895 18.895 10 20 10 C 21.105 10 22 10.895 22 12 Z" className="ri-part ri-part-3" />
        <path d="M 6 4 C 6 5.105 5.105 6 4 6 C 2.895 6 2 5.105 2 4 C 2 2.895 2.895 2 4 2 C 5.105 2 6 2.895 6 4 Z" className="ri-part ri-part-4" />
        <path d="M 14 4 C 14 5.105 13.105 6 12 6 C 10.895 6 10 5.105 10 4 C 10 2.895 10.895 2 12 2 C 13.105 2 14 2.895 14 4 Z" className="ri-part ri-part-5" />
        <path d="M 22 4 C 22 5.105 21.105 6 20 6 C 18.895 6 18 5.105 18 4 C 18 2.895 18.895 2 20 2 C 21.105 2 22 2.895 22 4 Z" className="ri-part ri-part-6" />
        <path d="M 6 20 C 6 21.105 5.105 22 4 22 C 2.895 22 2 21.105 2 20 C 2 18.895 2.895 18 4 18 C 5.105 18 6 18.895 6 20 Z" className="ri-part ri-part-7" />
        <path d="M 14 20 C 14 21.105 13.105 22 12 22 C 10.895 22 10 21.105 10 20 C 10 18.895 10.895 18 12 18 C 13.105 18 14 18.895 14 20 Z" className="ri-part ri-part-8" />
        <path d="M 22 20 C 22 21.105 21.105 22 20 22 C 18.895 22 18 21.105 18 20 C 18 18.895 18.895 18 20 18 C 21.105 18 22 18.895 22 20 Z" className="ri-part ri-part-9" />
        </svg>
      </span>
    );
  }
);
Menu11.displayName = "Menu11";
