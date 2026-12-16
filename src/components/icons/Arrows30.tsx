"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows30.css";

/**
 * `Arrows30`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-up`
 */
export const Arrows30 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows30(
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
        <path d="M 14.179 3.601 C 13.078 2.171 10.922 2.171 9.821 3.601 L 6.956 7.323 C 5.564 9.131 6.853 11.75 9.135 11.75 L 11.25 11.75 L 11.25 22 C 11.25 22.414 11.586 22.75 12 22.75 C 12.414 22.75 12.75 22.414 12.75 22 L 12.75 11.75 H 14.864 C 17.147 11.75 18.436 9.131 17.044 7.323 L 14.179 3.601 Z M 11.009 4.516 C 11.51 3.866 12.49 3.866 12.99 4.516 L 15.855 8.238 C 16.488 9.06 15.902 10.25 14.864 10.25 L 9.135 10.25 C 8.098 10.25 7.512 9.06 8.145 8.238 L 11.009 4.516 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-up" : "ri-hidden")}
        >
        <path d="M 12 22.472 C 12.414 22.472 12.75 22.136 12.75 21.722 L 12.75 11.472 H 14.865 C 17.147 11.472 18.436 8.853 17.044 7.044 L 14.179 3.323 C 13.078 1.893 10.922 1.893 9.821 3.323 L 6.956 7.044 C 5.564 8.853 6.853 11.472 9.135 11.472 H 11.25 L 11.25 21.722 C 11.25 22.136 11.586 22.472 12 22.472 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows30.displayName = "Arrows30";
