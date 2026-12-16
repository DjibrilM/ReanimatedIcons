"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia28.css";

/**
 * `Multimedia28`
 *
 * - Category: `Multimedia`
 * - Animation preset: `music-bob`
 */
export const Multimedia28 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia28(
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
        <path d="M 10.397 3.895 C 11.457 3.702 12.543 3.702 13.603 3.895 C 18.366 4.761 21.58 9.253 20.862 14.04 L 20.854 14.095 C 19.403 14.171 18.25 15.371 18.25 16.841 V 18.841 C 18.25 20.36 19.481 21.591 21 21.591 C 22.519 21.591 23.75 20.36 23.75 18.841 V 16.841 C 23.75 15.8 23.172 14.895 22.32 14.428 L 22.345 14.263 C 23.183 8.674 19.431 3.43 13.871 2.419 C 12.634 2.194 11.366 2.194 10.129 2.419 C 4.569 3.43 0.817 8.674 1.655 14.263 L 1.68 14.428 C 0.828 14.895 0.25 15.8 0.25 16.841 V 18.841 C 0.25 20.36 1.481 21.591 3 21.591 C 4.519 21.591 5.75 20.36 5.75 18.841 V 16.841 C 5.75 15.371 4.597 14.171 3.146 14.095 L 3.138 14.04 C 2.42 9.253 5.634 4.761 10.397 3.895 Z M 2.693 15.629 C 2.79 15.604 2.893 15.591 3 15.591 C 3.69 15.591 4.25 16.15 4.25 16.841 V 18.841 C 4.25 19.531 3.69 20.091 3 20.091 C 2.31 20.091 1.75 19.531 1.75 18.841 V 16.841 C 1.75 16.257 2.15 15.765 2.693 15.629 Z M 19.75 16.841 C 19.75 16.15 20.31 15.591 21 15.591 C 21.107 15.591 21.21 15.604 21.307 15.629 C 21.85 15.765 22.25 16.257 22.25 16.841 V 18.841 C 22.25 19.531 21.69 20.091 21 20.091 C 20.31 20.091 19.75 19.531 19.75 18.841 V 16.841 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-music-bob" : "ri-hidden")}
        >
        <path d="M 10.397 3.895 C 11.457 3.702 12.543 3.702 13.603 3.895 C 18.366 4.761 21.58 9.253 20.862 14.04 L 20.854 14.095 C 19.403 14.171 18.25 15.371 18.25 16.841 V 18.841 C 18.25 20.36 19.481 21.591 21 21.591 C 22.519 21.591 23.75 20.36 23.75 18.841 V 16.841 C 23.75 15.8 23.172 14.895 22.32 14.428 L 22.345 14.263 C 23.183 8.674 19.431 3.43 13.871 2.419 C 12.634 2.194 11.366 2.194 10.129 2.419 C 4.569 3.43 0.817 8.674 1.655 14.263 L 1.68 14.428 C 0.828 14.895 0.25 15.8 0.25 16.841 V 18.841 C 0.25 20.36 1.481 21.591 3 21.591 C 4.519 21.591 5.75 20.36 5.75 18.841 V 16.841 C 5.75 15.371 4.597 14.171 3.146 14.095 L 3.138 14.04 C 2.42 9.253 5.634 4.761 10.397 3.895 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Multimedia28.displayName = "Multimedia28";
