"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security26.css";

/**
 * `Security26`
 *
 * - Category: `Security`
 * - Animation preset: `shutter-snap`
 */
export const Security26 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security26(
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
        <path d="M 15 2.25 C 14.586 2.25 14.25 2.586 14.25 3 C 14.25 3.414 14.586 3.75 15 3.75 H 16 C 18.347 3.75 20.25 5.653 20.25 8 V 9 C 20.25 9.414 20.586 9.75 21 9.75 C 21.414 9.75 21.75 9.414 21.75 9 V 8 C 21.75 4.824 19.176 2.25 16 2.25 H 15 Z" />
        <path d="M 8 2.25 C 4.824 2.25 2.25 4.824 2.25 8 V 9 C 2.25 9.414 2.586 9.75 3 9.75 C 3.414 9.75 3.75 9.414 3.75 9 V 8 C 3.75 5.653 5.653 3.75 8 3.75 H 9 C 9.414 3.75 9.75 3.414 9.75 3 C 9.75 2.586 9.414 2.25 9 2.25 H 8 Z" />
        <path d="M 12 9.25 C 10.481 9.25 9.25 10.481 9.25 12 C 9.25 13.519 10.481 14.75 12 14.75 C 13.519 14.75 14.75 13.519 14.75 12 C 14.75 10.481 13.519 9.25 12 9.25 Z M 10.75 12 C 10.75 11.31 11.31 10.75 12 10.75 C 12.69 10.75 13.25 11.31 13.25 12 C 13.25 12.69 12.69 13.25 12 13.25 C 11.31 13.25 10.75 12.69 10.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 3.75 15 C 3.75 14.586 3.414 14.25 3 14.25 C 2.586 14.25 2.25 14.586 2.25 15 V 16 C 2.25 19.176 4.824 21.75 8 21.75 H 9 C 9.414 21.75 9.75 21.414 9.75 21 C 9.75 20.586 9.414 20.25 9 20.25 H 8 C 5.653 20.25 3.75 18.347 3.75 16 V 15 Z" />
        <path d="M 21.75 15 C 21.75 14.586 21.414 14.25 21 14.25 C 20.586 14.25 20.25 14.586 20.25 15 V 16 C 20.25 18.347 18.347 20.25 16 20.25 H 15 C 14.586 20.25 14.25 20.586 14.25 21 C 14.25 21.414 14.586 21.75 15 21.75 H 16 C 19.176 21.75 21.75 19.176 21.75 16 V 15 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-shutter-snap" : "ri-hidden")}
        >
        <path d="M 15 2.25 C 14.586 2.25 14.25 2.586 14.25 3 C 14.25 3.414 14.586 3.75 15 3.75 H 16 C 18.347 3.75 20.25 5.653 20.25 8 V 9 C 20.25 9.414 20.586 9.75 21 9.75 C 21.414 9.75 21.75 9.414 21.75 9 V 8 C 21.75 4.824 19.176 2.25 16 2.25 H 15 Z" className="ri-part ri-part-1" />
        <path d="M 8 2.25 C 4.824 2.25 2.25 4.824 2.25 8 V 9 C 2.25 9.414 2.586 9.75 3 9.75 C 3.414 9.75 3.75 9.414 3.75 9 V 8 C 3.75 5.653 5.653 3.75 8 3.75 H 9 C 9.414 3.75 9.75 3.414 9.75 3 C 9.75 2.586 9.414 2.25 9 2.25 H 8 Z" className="ri-part ri-part-2" />
        <path d="M 12 9.25 C 10.481 9.25 9.25 10.481 9.25 12 C 9.25 13.519 10.481 14.75 12 14.75 C 13.519 14.75 14.75 13.519 14.75 12 C 14.75 10.481 13.519 9.25 12 9.25 Z" className="ri-part ri-part-3" />
        <path d="M 3.75 15 C 3.75 14.586 3.414 14.25 3 14.25 C 2.586 14.25 2.25 14.586 2.25 15 V 16 C 2.25 19.176 4.824 21.75 8 21.75 H 9 C 9.414 21.75 9.75 21.414 9.75 21 C 9.75 20.586 9.414 20.25 9 20.25 H 8 C 5.653 20.25 3.75 18.347 3.75 16 V 15 Z" className="ri-part ri-part-4" />
        <path d="M 21.75 15 C 21.75 14.586 21.414 14.25 21 14.25 C 20.586 14.25 20.25 14.586 20.25 15 V 16 C 20.25 18.347 18.347 20.25 16 20.25 H 15 C 14.586 20.25 14.25 20.586 14.25 21 C 14.25 21.414 14.586 21.75 15 21.75 H 16 C 19.176 21.75 21.75 19.176 21.75 16 V 15 Z" className="ri-part ri-part-5" />
        </svg>
      </span>
    );
  }
);
Security26.displayName = "Security26";
