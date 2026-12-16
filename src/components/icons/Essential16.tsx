"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential16.css";

/**
 * `Essential16`
 *
 * - Category: `Essential`
 * - Animation preset: `search-lens`
 */
export const Essential16 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential16(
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
        <path d="M 8.335 4.802 C 8.744 4.738 9.023 4.353 8.959 3.944 C 8.894 3.535 8.51 3.256 8.1 3.321 C 5.64 3.71 3.71 5.64 3.321 8.1 C 3.256 8.51 3.535 8.894 3.944 8.959 C 4.353 9.023 4.737 8.744 4.802 8.335 C 5.09 6.517 6.517 5.09 8.335 4.802 Z" />
        <path d="M 10 0.25 C 4.615 0.25 0.25 4.615 0.25 10 C 0.25 15.385 4.615 19.75 10 19.75 C 15.385 19.75 19.75 15.385 19.75 10 C 19.75 4.615 15.385 0.25 10 0.25 Z M 1.75 10 C 1.75 5.444 5.444 1.75 10 1.75 C 14.556 1.75 18.25 5.444 18.25 10 C 18.25 14.556 14.556 18.25 10 18.25 C 5.444 18.25 1.75 14.556 1.75 10 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 18.53 17.47 C 18.238 17.177 17.763 17.177 17.47 17.47 C 17.177 17.763 17.177 18.238 17.47 18.53 L 21.47 22.53 C 21.763 22.823 22.237 22.823 22.53 22.53 C 22.823 22.237 22.823 21.763 22.53 21.47 L 18.53 17.47 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-search-lens" : "ri-hidden")}
        >
        <path d="M 1 10 C 1 5.029 5.029 1 10 1 C 14.971 1 19 5.029 19 10 C 19 14.971 14.971 19 10 19 C 5.029 19 1 14.971 1 10 Z M 8.959 3.944 C 9.023 4.353 8.744 4.737 8.335 4.802 C 6.517 5.09 5.09 6.517 4.802 8.335 C 4.737 8.744 4.353 9.023 3.944 8.959 C 3.535 8.894 3.256 8.51 3.321 8.1 C 3.71 5.64 5.64 3.71 8.1 3.321 C 8.51 3.256 8.894 3.535 8.959 3.944 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        <path d="M 17.47 17.47 C 17.763 17.177 18.237 17.177 18.53 17.47 L 22.53 21.47 C 22.823 21.763 22.823 22.237 22.53 22.53 C 22.237 22.823 21.762 22.823 21.47 22.53 L 17.47 18.53 C 17.177 18.237 17.177 17.763 17.47 17.47 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Essential16.displayName = "Essential16";
