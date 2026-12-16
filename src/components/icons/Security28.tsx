"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security28.css";

/**
 * `Security28`
 *
 * - Category: `Security`
 * - Animation preset: `shutter-snap`
 */
export const Security28 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security28(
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
        <path d="M 12 7.25 C 9.377 7.25 7.25 9.377 7.25 12 C 7.25 14.623 9.377 16.75 12 16.75 C 14.623 16.75 16.75 14.623 16.75 12 C 16.75 9.377 14.623 7.25 12 7.25 Z M 8.75 12 C 8.75 10.205 10.205 8.75 12 8.75 C 13.795 8.75 15.25 10.205 15.25 12 C 15.25 13.795 13.795 15.25 12 15.25 C 10.205 15.25 8.75 13.795 8.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 12 7.25 C 9.377 7.25 7.25 9.377 7.25 12 C 7.25 14.623 9.377 16.75 12 16.75 C 14.623 16.75 16.75 14.623 16.75 12 C 16.75 9.377 14.623 7.25 12 7.25 Z" className="ri-part ri-part-3" />
        <path d="M 3.75 15 C 3.75 14.586 3.414 14.25 3 14.25 C 2.586 14.25 2.25 14.586 2.25 15 V 16 C 2.25 19.176 4.824 21.75 8 21.75 H 9 C 9.414 21.75 9.75 21.414 9.75 21 C 9.75 20.586 9.414 20.25 9 20.25 H 8 C 5.653 20.25 3.75 18.347 3.75 16 V 15 Z" className="ri-part ri-part-4" />
        <path d="M 21.75 15 C 21.75 14.586 21.414 14.25 21 14.25 C 20.586 14.25 20.25 14.586 20.25 15 V 16 C 20.25 18.347 18.347 20.25 16 20.25 H 15 C 14.586 20.25 14.25 20.586 14.25 21 C 14.25 21.414 14.586 21.75 15 21.75 H 16 C 19.176 21.75 21.75 19.176 21.75 16 V 15 Z" className="ri-part ri-part-5" />
        </svg>
      </span>
    );
  }
);
Security28.displayName = "Security28";
