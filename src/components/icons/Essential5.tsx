"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential5.css";

/**
 * ShieldAlert (`Essential5`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 * - Aliases: ShieldWarning
 */
export const Essential5 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential5(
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
          className={cn("ri-layer", isActive ? "ri-outline-side-drain" : "ri-visible")}
        >
        <path d="M 15.799 5.264 C 13.978 2.579 10.022 2.579 8.201 5.264 L 2.972 12.974 C 1.835 14.65 1.775 16.839 2.801 18.58 C 4.849 22.055 9.934 22.018 11.876 18.459 C 11.929 18.361 12.07 18.361 12.124 18.459 C 14.065 22.018 19.151 22.055 21.199 18.58 C 22.225 16.839 22.165 14.65 21.028 12.974 L 15.799 5.264 Z M 9.442 6.106 C 10.668 4.298 13.332 4.298 14.558 6.106 L 19.786 13.816 C 20.595 15.008 20.641 16.573 19.907 17.818 C 18.44 20.307 14.815 20.259 13.441 17.741 C 12.819 16.6 11.181 16.6 10.559 17.741 C 9.185 20.259 5.56 20.307 4.093 17.818 C 3.359 16.573 3.405 15.008 4.213 13.816 L 9.442 6.106 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-rocket-launch" : "ri-hidden")}
        >
        <path d="M 8.127 5.014 C 9.948 2.329 13.905 2.329 15.726 5.014 L 20.955 12.724 C 22.091 14.4 22.151 16.589 21.126 18.33 C 19.077 21.805 13.992 21.768 12.051 18.209 C 11.997 18.111 11.856 18.111 11.803 18.209 C 9.861 21.768 4.776 21.805 2.728 18.33 C 1.702 16.589 1.762 14.4 2.899 12.724 L 8.127 5.014 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential5.displayName = "Essential5";
