"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/TextEditor5.css";

/**
 * `TextEditor5`
 *
 * - Category: `TextEditor`
 * - Animation preset: `menu-morph`
 */
export const TextEditor5 = forwardRef<MotionIconHandle, MotionIconProps>(
  function TextEditor5(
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
        <path d="M 5 6.75 L 19 6.75 C 19.414 6.75 19.75 6.414 19.75 6 C 19.75 5.586 19.414 5.25 19 5.25 H 5 C 4.586 5.25 4.25 5.586 4.25 6 C 4.25 6.414 4.586 6.75 5 6.75 Z" />
        <path d="M 13 10.75 L 19 10.75 C 19.414 10.75 19.75 10.414 19.75 10 C 19.75 9.586 19.414 9.25 19 9.25 L 13 9.25 C 12.586 9.25 12.25 9.586 12.25 10 C 12.25 10.414 12.586 10.75 13 10.75 Z" />
        <path d="M 5 13.25 C 4.586 13.25 4.25 13.586 4.25 14 C 4.25 14.414 4.586 14.75 5 14.75 L 19 14.75 C 19.414 14.75 19.75 14.414 19.75 14 C 19.75 13.586 19.414 13.25 19 13.25 L 5 13.25 Z" />
        <path d="M 13 18.75 L 19 18.75 C 19.414 18.75 19.75 18.414 19.75 18 C 19.75 17.586 19.414 17.25 19 17.25 L 13 17.25 C 12.586 17.25 12.25 17.586 12.25 18 C 12.25 18.414 12.586 18.75 13 18.75 Z" />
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
        <path d="M 5 6.75 L 19 6.75 C 19.414 6.75 19.75 6.414 19.75 6 C 19.75 5.586 19.414 5.25 19 5.25 H 5 C 4.586 5.25 4.25 5.586 4.25 6 C 4.25 6.414 4.586 6.75 5 6.75 Z" className="ri-part ri-part-1" />
        <path d="M 13 10.75 L 19 10.75 C 19.414 10.75 19.75 10.414 19.75 10 C 19.75 9.586 19.414 9.25 19 9.25 L 13 9.25 C 12.586 9.25 12.25 9.586 12.25 10 C 12.25 10.414 12.586 10.75 13 10.75 Z" className="ri-part ri-part-2" />
        <path d="M 5 13.25 C 4.586 13.25 4.25 13.586 4.25 14 C 4.25 14.414 4.586 14.75 5 14.75 L 19 14.75 C 19.414 14.75 19.75 14.414 19.75 14 C 19.75 13.586 19.414 13.25 19 13.25 L 5 13.25 Z" className="ri-part ri-part-3" />
        <path d="M 13 18.75 L 19 18.75 C 19.414 18.75 19.75 18.414 19.75 18 C 19.75 17.586 19.414 17.25 19 17.25 L 13 17.25 C 12.586 17.25 12.25 17.586 12.25 18 C 12.25 18.414 12.586 18.75 13 18.75 Z" className="ri-part ri-part-4" />
        </svg>
      </span>
    );
  }
);
TextEditor5.displayName = "TextEditor5";
