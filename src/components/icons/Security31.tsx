"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security31.css";

/**
 * `Security31`
 *
 * - Category: `Security`
 * - Animation preset: `scan-laser`
 */
export const Security31 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security31(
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
          className={cn("ri-layer", isActive ? "ri-outline-scan-drain" : "ri-visible")}
        >
        <path d="M 15 2.25 C 14.586 2.25 14.25 2.586 14.25 3 C 14.25 3.414 14.586 3.75 15 3.75 H 16 C 18.347 3.75 20.25 5.653 20.25 8 V 9 C 20.25 9.414 20.586 9.75 21 9.75 C 21.414 9.75 21.75 9.414 21.75 9 V 8 C 21.75 4.824 19.176 2.25 16 2.25 H 15 Z" />
        <path d="M 8 2.25 C 4.824 2.25 2.25 4.824 2.25 8 V 9 C 2.25 9.414 2.586 9.75 3 9.75 C 3.414 9.75 3.75 9.414 3.75 9 V 8 C 3.75 5.653 5.653 3.75 8 3.75 H 9 C 9.414 3.75 9.75 3.414 9.75 3 C 9.75 2.586 9.414 2.25 9 2.25 H 8 Z" />
        <path d="M 1 11.25 C 0.586 11.25 0.25 11.586 0.25 12 C 0.25 12.414 0.586 12.75 1 12.75 H 23 C 23.414 12.75 23.75 12.414 23.75 12 C 23.75 11.586 23.414 11.25 23 11.25 H 1 Z" />
        <path d="M 3.75 15 C 3.75 14.586 3.414 14.25 3 14.25 C 2.586 14.25 2.25 14.586 2.25 15 V 16 C 2.25 19.176 4.824 21.75 8 21.75 H 9 C 9.414 21.75 9.75 21.414 9.75 21 C 9.75 20.586 9.414 20.25 9 20.25 H 8 C 5.653 20.25 3.75 18.347 3.75 16 V 15 Z" />
        <path d="M 21.75 15 C 21.75 14.586 21.414 14.25 21 14.25 C 20.586 14.25 20.25 14.586 20.25 15 V 16 C 20.25 18.347 18.347 20.25 16 20.25 H 15 C 14.586 20.25 14.25 20.586 14.25 21 C 14.25 21.414 14.586 21.75 15 21.75 H 16 C 19.176 21.75 21.75 19.176 21.75 16 V 15 Z" />
        <path d="M 11.167 5 C 8.865 5 7 6.865 7 9.167 C 7 9.581 7.336 9.917 7.75 9.917 C 8.164 9.917 8.5 9.581 8.5 9.167 C 8.5 7.694 9.694 6.5 11.167 6.5 H 12.833 C 14.306 6.5 15.5 7.694 15.5 9.167 C 15.5 9.581 15.836 9.917 16.25 9.917 C 16.664 9.917 17 9.581 17 9.167 C 17 6.865 15.135 5 12.833 5 H 11.167 Z" />
        <path d="M 8.5 14.833 C 8.5 16.306 9.694 17.5 11.167 17.5 H 12.833 C 14.306 17.5 15.5 16.306 15.5 14.833 C 15.5 14.419 15.836 14.083 16.25 14.083 C 16.664 14.083 17 14.419 17 14.833 C 17 17.135 15.135 19 12.833 19 H 11.167 C 8.865 19 7 17.135 7 14.833 C 7 14.419 7.336 14.083 7.75 14.083 C 8.164 14.083 8.5 14.419 8.5 14.833 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-scan-laser" : "ri-hidden")}
        >
        <path d="M 14.25 3 C 14.25 2.586 14.586 2.25 15 2.25 H 16 C 19.176 2.25 21.75 4.824 21.75 8 V 9 C 21.75 9.414 21.414 9.75 21 9.75 C 20.586 9.75 20.25 9.414 20.25 9 V 8 C 20.25 5.653 18.347 3.75 16 3.75 H 15 C 14.586 3.75 14.25 3.414 14.25 3 Z" className="ri-part ri-part-1" />
        <path d="M 2.25 8 C 2.25 4.824 4.824 2.25 8 2.25 H 9 C 9.414 2.25 9.75 2.586 9.75 3 C 9.75 3.414 9.414 3.75 9 3.75 H 8 C 5.653 3.75 3.75 5.653 3.75 8 V 9 C 3.75 9.414 3.414 9.75 3 9.75 C 2.586 9.75 2.25 9.414 2.25 9 V 8 Z" className="ri-part ri-part-2" />
        <path d="M 0.25 12 C 0.25 11.586 0.586 11.25 1 11.25 H 23 C 23.414 11.25 23.75 11.586 23.75 12 C 23.75 12.414 23.414 12.75 23 12.75 H 1 C 0.586 12.75 0.25 12.414 0.25 12 Z" className="ri-part ri-part-3" />
        <path d="M 3 14.25 C 3.414 14.25 3.75 14.586 3.75 15 V 16 C 3.75 18.347 5.653 20.25 8 20.25 H 9 C 9.414 20.25 9.75 20.586 9.75 21 C 9.75 21.414 9.414 21.75 9 21.75 H 8 C 4.824 21.75 2.25 19.176 2.25 16 V 15 C 2.25 14.586 2.586 14.25 3 14.25 Z" className="ri-part ri-part-4" />
        <path d="M 21 14.25 C 21.414 14.25 21.75 14.586 21.75 15 V 16 C 21.75 19.176 19.176 21.75 16 21.75 H 15 C 14.586 21.75 14.25 21.414 14.25 21 C 14.25 20.586 14.586 20.25 15 20.25 H 16 C 18.347 20.25 20.25 18.347 20.25 16 V 15 C 20.25 14.586 20.586 14.25 21 14.25 Z" className="ri-part ri-part-5" />
        <path d="M 7 14.833 C 7 17.135 8.865 19 11.167 19 H 12.833 C 15.135 19 17 17.135 17 14.833 C 17 14.373 16.627 14 16.167 14 H 7.833 C 7.373 14 7 14.373 7 14.833 Z" className="ri-part ri-part-6" />
        <path d="M 11.167 5 C 8.865 5 7 6.865 7 9.167 C 7 9.627 7.373 10 7.833 10 H 16.167 C 16.627 10 17 9.627 17 9.167 C 17 6.865 15.135 5 12.833 5 H 11.167 Z" className="ri-part ri-part-7" />
        </svg>
      </span>
    );
  }
);
Security31.displayName = "Security31";
