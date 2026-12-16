"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential94.css";

/**
 * `Essential94`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-up`
 */
export const Essential94 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential94(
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
        <path d="M 12.75 2 C 12.75 1.586 12.414 1.25 12 1.25 C 11.586 1.25 11.25 1.586 11.25 2 V 4 C 11.25 4.414 11.586 4.75 12 4.75 C 12.414 4.75 12.75 4.414 12.75 4 V 2 Z" />
        <path d="M 4.752 3.692 C 4.459 3.399 3.984 3.399 3.691 3.692 C 3.399 3.984 3.399 4.459 3.691 4.752 L 5.106 6.166 C 5.399 6.459 5.873 6.459 6.166 6.166 C 6.459 5.873 6.459 5.399 6.166 5.106 L 4.752 3.692 Z" />
        <path d="M 20.309 4.752 C 20.601 4.459 20.601 3.984 20.309 3.692 C 20.016 3.399 19.541 3.399 19.248 3.692 L 17.834 5.106 C 17.541 5.399 17.541 5.873 17.834 6.166 C 18.127 6.459 18.601 6.459 18.894 6.166 L 20.309 4.752 Z" />
        <path d="M 7.75 12 C 7.75 9.653 9.653 7.75 12 7.75 C 14.347 7.75 16.25 9.653 16.25 12 C 16.25 12.414 16.586 12.75 17 12.75 C 17.414 12.75 17.75 12.414 17.75 12 C 17.75 8.824 15.176 6.25 12 6.25 C 8.824 6.25 6.25 8.824 6.25 12 C 6.25 12.414 6.586 12.75 7 12.75 C 7.414 12.75 7.75 12.414 7.75 12 Z" />
        <path d="M 2 11.25 C 1.586 11.25 1.25 11.586 1.25 12 C 1.25 12.414 1.586 12.75 2 12.75 H 4 C 4.414 12.75 4.75 12.414 4.75 12 C 4.75 11.586 4.414 11.25 4 11.25 H 2 Z" />
        <path d="M 20 11.25 C 19.586 11.25 19.25 11.586 19.25 12 C 19.25 12.414 19.586 12.75 20 12.75 H 22 C 22.414 12.75 22.75 12.414 22.75 12 C 22.75 11.586 22.414 11.25 22 11.25 H 20 Z" />
        <path d="M 4 14.25 C 3.586 14.25 3.25 14.586 3.25 15 C 3.25 15.414 3.586 15.75 4 15.75 H 20 C 20.414 15.75 20.75 15.414 20.75 15 C 20.75 14.586 20.414 14.25 20 14.25 H 4 Z" />
        <path d="M 7 18.25 C 6.586 18.25 6.25 18.586 6.25 19 C 6.25 19.414 6.586 19.75 7 19.75 H 17 C 17.414 19.75 17.75 19.414 17.75 19 C 17.75 18.586 17.414 18.25 17 18.25 H 7 Z" />
        <path d="M 10 22.25 C 9.586 22.25 9.25 22.586 9.25 23 C 9.25 23.414 9.586 23.75 10 23.75 H 14 C 14.414 23.75 14.75 23.414 14.75 23 C 14.75 22.586 14.414 22.25 14 22.25 H 10 Z" />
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
        <path d="M 12 1.25 C 12.414 1.25 12.75 1.586 12.75 2 V 4 C 12.75 4.414 12.414 4.75 12 4.75 C 11.586 4.75 11.25 4.414 11.25 4 V 2 C 11.25 1.586 11.586 1.25 12 1.25 Z" className="ri-part ri-part-1" />
        <path d="M 3.691 3.692 C 3.984 3.399 4.459 3.399 4.752 3.692 L 6.166 5.106 C 6.459 5.399 6.459 5.873 6.166 6.166 C 5.873 6.459 5.399 6.459 5.106 6.166 L 3.691 4.752 C 3.399 4.459 3.399 3.984 3.691 3.692 Z" className="ri-part ri-part-2" />
        <path d="M 20.309 3.692 C 20.601 3.984 20.601 4.459 20.309 4.752 L 18.894 6.166 C 18.601 6.459 18.127 6.459 17.834 6.166 C 17.541 5.873 17.541 5.399 17.834 5.106 L 19.248 3.692 C 19.541 3.399 20.016 3.399 20.309 3.692 Z" className="ri-part ri-part-3" />
        <path d="M 6.25 12.75 V 12 C 6.25 8.824 8.824 6.25 12 6.25 C 15.176 6.25 17.75 8.824 17.75 12 V 12.75 H 6.25 Z" className="ri-part ri-part-4" />
        <path d="M 1.25 12 C 1.25 11.586 1.586 11.25 2 11.25 H 4 C 4.414 11.25 4.75 11.586 4.75 12 C 4.75 12.414 4.414 12.75 4 12.75 H 2 C 1.586 12.75 1.25 12.414 1.25 12 Z" className="ri-part ri-part-5" />
        <path d="M 19.25 12 C 19.25 11.586 19.586 11.25 20 11.25 H 22 C 22.414 11.25 22.75 11.586 22.75 12 C 22.75 12.414 22.414 12.75 22 12.75 H 20 C 19.586 12.75 19.25 12.414 19.25 12 Z" className="ri-part ri-part-6" />
        <path d="M 3.25 15 C 3.25 14.586 3.586 14.25 4 14.25 H 20 C 20.414 14.25 20.75 14.586 20.75 15 C 20.75 15.414 20.414 15.75 20 15.75 H 4 C 3.586 15.75 3.25 15.414 3.25 15 Z" className="ri-part ri-part-7" />
        <path d="M 6.25 19 C 6.25 18.586 6.586 18.25 7 18.25 H 17 C 17.414 18.25 17.75 18.586 17.75 19 C 17.75 19.414 17.414 19.75 17 19.75 H 7 C 6.586 19.75 6.25 19.414 6.25 19 Z" className="ri-part ri-part-8" />
        <path d="M 9.25 23 C 9.25 22.586 9.586 22.25 10 22.25 H 14 C 14.414 22.25 14.75 22.586 14.75 23 C 14.75 23.414 14.414 23.75 14 23.75 H 10 C 9.586 23.75 9.25 23.414 9.25 23 Z" className="ri-part ri-part-9" />
        </svg>
      </span>
    );
  }
);
Essential94.displayName = "Essential94";
