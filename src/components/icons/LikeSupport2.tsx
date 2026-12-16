"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/LikeSupport2.css";

/**
 * Dislike (`LikeSupport2`)
 *
 * - Category: `LikeSupport`
 * - Animation preset: `thumb-down`
 */
export const LikeSupport2 = forwardRef<MotionIconHandle, MotionIconProps>(
  function LikeSupport2(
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
        <path d="M 5.5 3.25 C 3.705 3.25 2.25 4.705 2.25 6.5 V 14.5 C 2.25 16.295 3.705 17.75 5.5 17.75 C 6.742 17.75 7.822 17.053 8.369 16.029 C 8.458 16.176 8.554 16.332 8.658 16.501 L 10.937 20.203 C 11.337 20.854 12.046 21.25 12.81 21.25 C 14.158 21.25 15.189 20.048 14.984 18.716 L 14.741 17.136 C 14.548 15.881 15.519 14.75 16.788 14.75 H 17.478 C 20.573 14.75 22.585 11.493 21.201 8.726 L 20.053 6.429 C 19.079 4.481 17.088 3.25 14.91 3.25 H 12 C 10.537 3.25 9.229 3.911 8.358 4.951 C 7.807 3.938 6.734 3.25 5.5 3.25 Z M 7.25 6.5 C 7.25 5.534 6.466 4.75 5.5 4.75 C 4.534 4.75 3.75 5.534 3.75 6.5 V 14.5 C 3.75 15.466 4.534 16.25 5.5 16.25 C 6.466 16.25 7.25 15.466 7.25 14.5 V 6.5 Z M 8.856 13.53 C 8.754 13.082 8.75 12.609 8.75 11.434 V 8 C 8.75 6.205 10.205 4.75 12 4.75 H 14.91 C 16.52 4.75 17.991 5.66 18.711 7.099 L 19.86 9.396 C 20.745 11.167 19.457 13.25 17.478 13.25 H 16.788 C 14.6 13.25 12.926 15.201 13.259 17.364 L 13.502 18.944 C 13.567 19.368 13.239 19.75 12.81 19.75 C 12.567 19.75 12.342 19.624 12.214 19.417 L 9.984 15.792 C 9.368 14.791 9.123 14.386 8.976 13.951 C 8.929 13.813 8.889 13.672 8.856 13.53 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-thumb-down" : "ri-hidden")}
        >
        <path d="M 8.345 16.185 L 10.575 19.81 C 10.839 20.239 11.307 20.5 11.81 20.5 C 12.699 20.5 13.378 19.708 13.243 18.83 L 13 17.25 C 12.737 15.541 14.059 14 15.788 14 H 16.478 C 19.015 14 20.665 11.33 19.53 9.061 L 18.382 6.764 C 17.535 5.07 15.804 4 13.91 4 H 11 C 9.652 4 8.46 4.667 7.735 5.688 C 7.745 5.791 7.75 5.895 7.75 6 V 14 C 7.75 14.331 7.701 14.65 7.609 14.951 C 7.786 15.277 8.022 15.66 8.345 16.185 Z" className="ri-part ri-part-1" />
        <path d="M 6.25 6 C 6.25 5.034 5.466 4.25 4.5 4.25 C 3.534 4.25 2.75 5.034 2.75 6 V 14 C 2.75 14.966 3.534 15.75 4.5 15.75 C 5.466 15.75 6.25 14.966 6.25 14 V 6 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
LikeSupport2.displayName = "LikeSupport2";
