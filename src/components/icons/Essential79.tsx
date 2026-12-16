"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential79.css";

/**
 * `Essential79`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential79 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential79(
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
          className={cn("ri-layer", isActive ? "ri-outline-drain" : "ri-visible")}
        >
        <path d="M 19.53 5.53 C 19.823 5.237 19.823 4.763 19.53 4.47 C 19.237 4.177 18.763 4.177 18.47 4.47 L 12 10.939 L 5.53 4.47 C 5.237 4.177 4.763 4.177 4.47 4.47 C 4.177 4.763 4.177 5.237 4.47 5.53 L 10.939 12 L 4.47 18.47 C 4.177 18.763 4.177 19.237 4.47 19.53 C 4.763 19.823 5.237 19.823 5.53 19.53 L 12 13.061 L 18.47 19.53 C 18.763 19.823 19.237 19.823 19.53 19.53 C 19.823 19.237 19.823 18.763 19.53 18.47 L 13.061 12 L 19.53 5.53 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-water-fill" : "ri-hidden")}
        >
        <path d="M 19.53 5.53 C 19.823 5.237 19.823 4.763 19.53 4.47 C 19.237 4.177 18.763 4.177 18.47 4.47 L 12 10.939 L 5.53 4.47 C 5.237 4.177 4.763 4.177 4.47 4.47 C 4.177 4.763 4.177 5.237 4.47 5.53 L 10.939 12 L 4.47 18.47 C 4.177 18.763 4.177 19.237 4.47 19.53 C 4.763 19.823 5.237 19.823 5.53 19.53 L 12 13.061 L 18.47 19.53 C 18.763 19.823 19.237 19.823 19.53 19.53 C 19.823 19.237 19.823 18.763 19.53 18.47 L 13.061 12 L 19.53 5.53 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential79.displayName = "Essential79";
