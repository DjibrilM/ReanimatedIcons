"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia50.css";

/**
 * `Multimedia50`
 *
 * - Category: `Multimedia`
 * - Animation preset: `equalizer-bars`
 */
export const Multimedia50 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia50(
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
        <path d="M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 L 11.25 16 C 11.25 16.414 11.586 16.75 12 16.75 C 12.414 16.75 12.75 16.414 12.75 16 L 12.75 8 Z" />
        <path d="M 9.75 9 C 9.75 8.586 9.414 8.25 9 8.25 C 8.586 8.25 8.25 8.586 8.25 9 L 8.25 15 C 8.25 15.414 8.586 15.75 9 15.75 C 9.414 15.75 9.75 15.414 9.75 15 V 9 Z" />
        <path d="M 15.75 9 C 15.75 8.586 15.414 8.25 15 8.25 C 14.586 8.25 14.25 8.586 14.25 9 V 15 C 14.25 15.414 14.586 15.75 15 15.75 C 15.414 15.75 15.75 15.414 15.75 15 V 9 Z" />
        <path d="M 6.75 11 C 6.75 10.586 6.414 10.25 6 10.25 C 5.586 10.25 5.25 10.586 5.25 11 V 13 C 5.25 13.414 5.586 13.75 6 13.75 C 6.414 13.75 6.75 13.414 6.75 13 V 11 Z" />
        <path d="M 18.75 11 C 18.75 10.586 18.414 10.25 18 10.25 C 17.586 10.25 17.25 10.586 17.25 11 V 13 C 17.25 13.414 17.586 13.75 18 13.75 C 18.414 13.75 18.75 13.414 18.75 13 V 11 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-equalizer-bars" : "ri-hidden")}
        >
        <path d="M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 L 11.25 16 C 11.25 16.414 11.586 16.75 12 16.75 C 12.414 16.75 12.75 16.414 12.75 16 L 12.75 8 Z" className="ri-part ri-part-1" />
        <path d="M 9.75 9 C 9.75 8.586 9.414 8.25 9 8.25 C 8.586 8.25 8.25 8.586 8.25 9 L 8.25 15 C 8.25 15.414 8.586 15.75 9 15.75 C 9.414 15.75 9.75 15.414 9.75 15 V 9 Z" className="ri-part ri-part-2" />
        <path d="M 15.75 9 C 15.75 8.586 15.414 8.25 15 8.25 C 14.586 8.25 14.25 8.586 14.25 9 V 15 C 14.25 15.414 14.586 15.75 15 15.75 C 15.414 15.75 15.75 15.414 15.75 15 V 9 Z" className="ri-part ri-part-3" />
        <path d="M 6.75 11 C 6.75 10.586 6.414 10.25 6 10.25 C 5.586 10.25 5.25 10.586 5.25 11 V 13 C 5.25 13.414 5.586 13.75 6 13.75 C 6.414 13.75 6.75 13.414 6.75 13 V 11 Z" className="ri-part ri-part-4" />
        <path d="M 18.75 11 C 18.75 10.586 18.414 10.25 18 10.25 C 17.586 10.25 17.25 10.586 17.25 11 V 13 C 17.25 13.414 17.586 13.75 18 13.75 C 18.414 13.75 18.75 13.414 18.75 13 V 11 Z" className="ri-part ri-part-5" />
        </svg>
      </span>
    );
  }
);
Multimedia50.displayName = "Multimedia50";
