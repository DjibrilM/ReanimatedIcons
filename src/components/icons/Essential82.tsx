"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential82.css";

/**
 * `Essential82`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-spin-pop`
 */
export const Essential82 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential82(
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
        <path d="M 12.75 4 C 12.75 3.586 12.414 3.25 12 3.25 C 11.586 3.25 11.25 3.586 11.25 4 L 11.25 11.25 H 4 C 3.586 11.25 3.25 11.586 3.25 12 C 3.25 12.414 3.586 12.75 4 12.75 H 11.25 V 20 C 11.25 20.414 11.586 20.75 12 20.75 C 12.414 20.75 12.75 20.414 12.75 20 V 12.75 H 20 C 20.414 12.75 20.75 12.414 20.75 12 C 20.75 11.586 20.414 11.25 20 11.25 H 12.75 L 12.75 4 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-spin-pop" : "ri-hidden")}
        >
        <path d="M 12.75 4 C 12.75 3.586 12.414 3.25 12 3.25 C 11.586 3.25 11.25 3.586 11.25 4 L 11.25 11.25 H 4 C 3.586 11.25 3.25 11.586 3.25 12 C 3.25 12.414 3.586 12.75 4 12.75 H 11.25 V 20 C 11.25 20.414 11.586 20.75 12 20.75 C 12.414 20.75 12.75 20.414 12.75 20 V 12.75 H 20 C 20.414 12.75 20.75 12.414 20.75 12 C 20.75 11.586 20.414 11.25 20 11.25 H 12.75 L 12.75 4 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential82.displayName = "Essential82";
