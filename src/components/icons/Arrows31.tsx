"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows31.css";

/**
 * `Arrows31`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-left`
 */
export const Arrows31 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows31(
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
        <path d="M 7.323 6.956 C 9.131 5.564 11.75 6.853 11.75 9.135 V 11.25 L 22 11.25 C 22.414 11.25 22.75 11.586 22.75 12 C 22.75 12.414 22.414 12.75 22 12.75 L 11.75 12.75 V 14.865 C 11.75 17.147 9.131 18.436 7.323 17.044 L 3.601 14.179 C 2.171 13.078 2.171 10.922 3.601 9.821 L 7.323 6.956 Z M 8.238 8.145 C 9.06 7.512 10.25 8.098 10.25 9.135 L 10.25 12 L 10.25 14.865 C 10.25 15.902 9.06 16.488 8.238 15.855 L 4.516 12.991 C 3.866 12.49 3.866 11.51 4.516 11.01 L 8.238 8.145 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-left" : "ri-hidden")}
        >
        <path d="M 22 11.62 C 22 11.205 21.664 10.87 21.25 10.87 L 11 10.87 L 11 8.755 C 11 6.473 8.381 5.184 6.573 6.576 L 2.851 9.44 C 1.421 10.541 1.421 12.698 2.851 13.799 L 6.573 16.663 C 8.381 18.055 11 16.766 11 14.484 L 11 12.37 L 21.25 12.37 C 21.664 12.37 22 12.034 22 11.62 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows31.displayName = "Arrows31";
