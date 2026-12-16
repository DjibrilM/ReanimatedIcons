"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows32.css";

/**
 * `Arrows32`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export const Arrows32 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows32(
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
        <path d="M 16.677 17.044 C 14.869 18.436 12.25 17.147 12.25 14.865 V 12.75 L 2 12.75 C 1.586 12.75 1.25 12.414 1.25 12 C 1.25 11.586 1.586 11.25 2 11.25 L 12.25 11.25 V 9.135 C 12.25 6.853 14.869 5.564 16.677 6.956 L 20.399 9.821 C 21.829 10.922 21.829 13.078 20.399 14.179 L 16.677 17.044 Z M 13.75 9.135 C 13.75 8.098 14.941 7.512 15.762 8.145 L 19.484 11.01 C 20.134 11.51 20.134 12.49 19.484 12.991 L 15.762 15.855 C 14.941 16.488 13.75 15.902 13.75 14.865 L 13.75 12 L 13.75 9.135 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-right" : "ri-hidden")}
        >
        <path d="M 2 11.62 C 2 11.205 2.336 10.87 2.75 10.87 L 13 10.87 L 13 8.755 C 13 6.473 15.619 5.184 17.427 6.576 L 21.149 9.44 C 22.579 10.541 22.579 12.698 21.149 13.799 L 17.427 16.663 C 15.619 18.055 13 16.766 13 14.484 L 13 12.37 L 2.75 12.37 C 2.336 12.37 2 12.034 2 11.62 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows32.displayName = "Arrows32";
