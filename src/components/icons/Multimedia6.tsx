"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia6.css";

/**
 * VolumeMute (`Multimedia6`)
 *
 * - Category: `Multimedia`
 * - Animation preset: `gear-spin`
 */
export const Multimedia6 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia6(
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
        <path d="M 11.812 1.25 C 5.979 1.25 1.25 5.979 1.25 11.812 V 12.196 C 1.25 17.078 4.741 21.261 9.544 22.134 C 11.666 22.52 13.52 20.666 13.134 18.544 L 12.738 16.366 C 12.348 14.221 14.221 12.348 16.366 12.738 L 18.544 13.134 C 20.666 13.52 22.52 11.666 22.134 9.544 C 21.261 4.741 17.078 1.25 12.196 1.25 H 11.812 Z M 2.75 11.812 C 2.75 6.807 6.807 2.75 11.812 2.75 H 12.196 C 16.353 2.75 19.915 5.723 20.658 9.812 C 20.856 10.903 19.903 11.856 18.812 11.658 L 16.634 11.262 C 13.459 10.685 10.685 13.459 11.262 16.634 L 11.658 18.812 C 11.856 19.903 10.903 20.856 9.812 20.658 C 5.723 19.915 2.75 16.353 2.75 12.196 V 11.812 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 14 8 C 14 8.552 13.552 9 13 9 C 12.448 9 12 8.552 12 8 C 12 7.448 12.448 7 13 7 C 13.552 7 14 7.448 14 8 Z" />
        <path d="M 10 7 C 10 7.552 9.552 8 9 8 C 8.448 8 8 7.552 8 7 C 8 6.448 8.448 6 9 6 C 9.552 6 10 6.448 10 7 Z" />
        <path d="M 8 10 C 8 10.552 7.552 11 7 11 C 6.448 11 6 10.552 6 10 C 6 9.448 6.448 9 7 9 C 7.552 9 8 9.448 8 10 Z" />
        <path d="M 9 14 C 9 14.552 8.552 15 8 15 C 7.448 15 7 14.552 7 14 C 7 13.448 7.448 13 8 13 C 8.552 13 9 13.448 9 14 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-gear-spin" : "ri-hidden")}
        >
        <path d="M 11.812 2 H 12.196 C 16.715 2 20.588 5.232 21.396 9.678 C 21.688 11.285 20.285 12.688 18.678 12.396 L 16.5 12 C 13.84 11.516 11.516 13.84 12 16.5 L 12.396 18.678 C 12.688 20.285 11.285 21.688 9.678 21.396 C 5.232 20.588 2 16.715 2 12.196 V 11.812 C 2 6.393 6.393 2 11.812 2 Z M 9 8 C 9.552 8 10 7.552 10 7 C 10 6.448 9.552 6 9 6 C 8.448 6 8 6.448 8 7 C 8 7.552 8.448 8 9 8 Z M 13 9 C 13.552 9 14 8.552 14 8 C 14 7.448 13.552 7 13 7 C 12.448 7 12 7.448 12 8 C 12 8.552 12.448 9 13 9 Z M 8 10 C 8 10.552 7.552 11 7 11 C 6.448 11 6 10.552 6 10 C 6 9.448 6.448 9 7 9 C 7.552 9 8 9.448 8 10 Z M 8 15 C 8.552 15 9 14.552 9 14 C 9 13.448 8.552 13 8 13 C 7.448 13 7 13.448 7 14 C 7 14.552 7.448 15 8 15 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Multimedia6.displayName = "Multimedia6";
