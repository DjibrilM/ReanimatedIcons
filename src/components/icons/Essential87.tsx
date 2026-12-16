"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential87.css";

/**
 * `Essential87`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-pop`
 */
export const Essential87 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential87(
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
        <path d="M 12.75 2 C 12.75 1.586 12.414 1.25 12 1.25 C 11.586 1.25 11.25 1.586 11.25 2 V 9 C 11.25 9.414 11.586 9.75 12 9.75 C 12.414 9.75 12.75 9.414 12.75 9 V 2 Z" />
        <path d="M 6.45 4.6 C 6.782 4.351 6.848 3.881 6.6 3.55 C 6.351 3.218 5.881 3.152 5.55 3.4 C 2.94 5.36 1.25 8.483 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 8.509 21.018 5.363 18.456 3.404 C 18.126 3.153 17.656 3.215 17.404 3.544 C 17.153 3.874 17.215 4.344 17.544 4.596 C 19.763 6.292 21.25 9.009 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 C 2.75 8.974 4.202 6.289 6.45 4.6 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-pop" : "ri-hidden")}
        >
        <path d="M 12.75 2 C 12.75 1.586 12.414 1.25 12 1.25 C 11.586 1.25 11.25 1.586 11.25 2 V 9 C 11.25 9.414 11.586 9.75 12 9.75 C 12.414 9.75 12.75 9.414 12.75 9 V 2 Z" className="ri-part ri-part-1" />
        <path d="M 6.45 4.6 C 6.782 4.351 6.848 3.881 6.6 3.55 C 6.351 3.218 5.881 3.152 5.55 3.4 C 2.94 5.36 1.25 8.483 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 8.509 21.018 5.363 18.456 3.404 C 18.126 3.153 17.656 3.215 17.404 3.544 C 17.153 3.874 17.215 4.344 17.544 4.596 C 19.763 6.292 21.25 9.009 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 C 2.75 8.974 4.202 6.289 6.45 4.6 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Essential87.displayName = "Essential87";
