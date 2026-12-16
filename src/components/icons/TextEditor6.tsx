"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/TextEditor6.css";

/**
 * `TextEditor6`
 *
 * - Category: `TextEditor`
 * - Animation preset: `menu-morph`
 */
export const TextEditor6 = forwardRef<MotionIconHandle, MotionIconProps>(
  function TextEditor6(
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
        <path d="M 5 5.25 C 4.586 5.25 4.25 5.586 4.25 6 C 4.25 6.414 4.586 6.75 5 6.75 H 19 C 19.414 6.75 19.75 6.414 19.75 6 C 19.75 5.586 19.414 5.25 19 5.25 H 5 Z" />
        <path d="M 9 9.25 C 8.586 9.25 8.25 9.586 8.25 10 C 8.25 10.414 8.586 10.75 9 10.75 H 15 C 15.414 10.75 15.75 10.414 15.75 10 C 15.75 9.586 15.414 9.25 15 9.25 H 9 Z" />
        <path d="M 5 13.25 C 4.586 13.25 4.25 13.586 4.25 14 C 4.25 14.414 4.586 14.75 5 14.75 H 19 C 19.414 14.75 19.75 14.414 19.75 14 C 19.75 13.586 19.414 13.25 19 13.25 H 5 Z" />
        <path d="M 9 17.25 C 8.586 17.25 8.25 17.586 8.25 18 C 8.25 18.414 8.586 18.75 9 18.75 H 15 C 15.414 18.75 15.75 18.414 15.75 18 C 15.75 17.586 15.414 17.25 15 17.25 H 9 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-menu-morph" : "ri-hidden")}
        >
        <path d="M 5 5.25 C 4.586 5.25 4.25 5.586 4.25 6 C 4.25 6.414 4.586 6.75 5 6.75 H 19 C 19.414 6.75 19.75 6.414 19.75 6 C 19.75 5.586 19.414 5.25 19 5.25 H 5 Z" className="ri-part ri-part-1" />
        <path d="M 9 9.25 C 8.586 9.25 8.25 9.586 8.25 10 C 8.25 10.414 8.586 10.75 9 10.75 H 15 C 15.414 10.75 15.75 10.414 15.75 10 C 15.75 9.586 15.414 9.25 15 9.25 H 9 Z" className="ri-part ri-part-2" />
        <path d="M 5 13.25 C 4.586 13.25 4.25 13.586 4.25 14 C 4.25 14.414 4.586 14.75 5 14.75 H 19 C 19.414 14.75 19.75 14.414 19.75 14 C 19.75 13.586 19.414 13.25 19 13.25 H 5 Z" className="ri-part ri-part-3" />
        <path d="M 9 17.25 C 8.586 17.25 8.25 17.586 8.25 18 C 8.25 18.414 8.586 18.75 9 18.75 H 15 C 15.414 18.75 15.75 18.414 15.75 18 C 15.75 17.586 15.414 17.25 15 17.25 H 9 Z" className="ri-part ri-part-4" />
        </svg>
      </span>
    );
  }
);
TextEditor6.displayName = "TextEditor6";
