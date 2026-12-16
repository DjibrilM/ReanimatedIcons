"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows29.css";

/**
 * `Arrows29`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export const Arrows29 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows29(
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
        <path d="M 12.75 2 C 12.75 1.586 12.414 1.25 12 1.25 C 11.586 1.25 11.25 1.586 11.25 2 L 11.25 12.25 H 9.135 C 6.853 12.25 5.564 14.869 6.956 16.677 L 9.821 20.399 C 10.922 21.829 13.078 21.829 14.179 20.399 L 17.044 16.677 C 18.436 14.869 17.147 12.25 14.865 12.25 H 12.75 L 12.75 2 Z M 8.145 15.762 C 7.512 14.941 8.098 13.75 9.135 13.75 H 11.995 L 12 13.75 L 12.005 13.75 H 14.865 C 15.902 13.75 16.488 14.941 15.855 15.762 L 12.99 19.484 C 12.49 20.134 11.51 20.134 11.009 19.484 L 8.145 15.762 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-down" : "ri-hidden")}
        >
        <path d="M 12 1.25 C 12.414 1.25 12.75 1.586 12.75 2 L 12.75 12.25 H 14.865 C 17.147 12.25 18.436 14.869 17.044 16.677 L 14.179 20.399 C 13.078 21.829 10.922 21.829 9.821 20.399 L 6.956 16.677 C 5.564 14.869 6.853 12.25 9.135 12.25 H 11.25 L 11.25 2 C 11.25 1.586 11.586 1.25 12 1.25 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows29.displayName = "Arrows29";
