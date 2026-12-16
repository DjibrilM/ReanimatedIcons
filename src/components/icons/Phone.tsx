"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Phone.css";

/**
 * Phone (`Phone`)
 *
 * - Category: `Call`
 * - Animation preset: `call-ring`
 */
export const Phone = forwardRef<MotionIconHandle, MotionIconProps>(
  function Phone(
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
        {/* Outline Mobile Phone Frame */}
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
          <path
            d="M 8 1.75 H 16 C 17.519 1.75 18.75 2.981 18.75 4.5 V 19.5 C 18.75 21.019 17.519 22.25 16 22.25 H 8 C 6.481 22.25 5.25 21.019 5.25 19.5 V 4.5 C 5.25 2.981 6.481 1.75 8 1.75 Z M 6.75 4.5 V 19.5 C 6.75 20.19 7.31 20.75 8 20.75 H 16 C 16.69 20.75 17.25 20.19 17.25 19.5 V 4.5 C 17.25 3.81 16.69 3.25 16 3.25 H 8 C 7.31 3.25 6.75 3.81 6.75 4.5 Z M 10.25 4.5 C 9.836 4.5 9.5 4.836 9.5 5.25 C 9.5 5.664 9.836 6 10.25 6 H 13.75 C 14.164 6 14.5 5.664 14.5 5.25 C 14.5 4.836 14.164 4.5 13.75 4.5 H 10.25 Z M 10.5 18.25 C 10.086 18.25 9.75 18.586 9.75 19 C 9.75 19.414 10.086 19.75 10.5 19.75 H 13.5 C 13.914 19.75 14.25 19.414 14.25 19 C 14.25 18.586 13.914 18.25 13.5 18.25 H 10.5 Z"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </svg>

        {/* Solid Mobile Phone Frame with Rung-Shake */}
        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn(
            "ri-layer",
            isActive ? "ri-visible ri-anim-phone-rung-shake" : "ri-hidden"
          )}
        >
          <path
            d="M 8 1.75 H 16 C 17.519 1.75 18.75 2.981 18.75 4.5 V 19.5 C 18.75 21.019 17.519 22.25 16 22.25 H 8 C 6.481 22.25 5.25 21.019 5.25 19.5 V 4.5 C 5.25 2.981 6.481 1.75 8 1.75 Z M 10.25 4.5 C 9.836 4.5 9.5 4.836 9.5 5.25 C 9.5 5.664 9.836 6 10.25 6 H 13.75 C 14.164 6 14.5 5.664 14.5 5.25 C 14.5 4.836 14.164 4.5 13.75 4.5 H 10.25 Z M 10.5 18.25 C 10.086 18.25 9.75 18.586 9.75 19 C 9.75 19.414 10.086 19.75 10.5 19.75 H 13.5 C 13.914 19.75 14.25 19.414 14.25 19 C 14.25 18.586 13.914 18.25 13.5 18.25 H 10.5 Z"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </svg>
      </span>
    );
  }
);
Phone.displayName = "Phone";
