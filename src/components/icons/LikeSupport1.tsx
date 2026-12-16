"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/LikeSupport1.css";

/**
 * Heart (`LikeSupport1`)
 *
 * - Category: `LikeSupport`
 * - Animation preset: `thumb-up`
 * - Aliases: Like
 */
export const LikeSupport1 = forwardRef<MotionIconHandle, MotionIconProps>(
  function LikeSupport1(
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
        <path d="M 12 21.25 C 10.537 21.25 9.229 20.589 8.358 19.549 C 7.807 20.562 6.734 21.25 5.5 21.25 C 3.705 21.25 2.25 19.795 2.25 18 V 10 C 2.25 8.205 3.705 6.75 5.5 6.75 C 6.742 6.75 7.822 7.447 8.369 8.471 C 8.458 8.324 8.554 8.168 8.658 7.999 L 10.937 4.297 C 11.337 3.646 12.046 3.25 12.81 3.25 C 14.158 3.25 15.189 4.452 14.984 5.784 L 14.741 7.364 C 14.548 8.619 15.519 9.75 16.788 9.75 H 17.478 C 20.573 9.75 22.585 13.007 21.201 15.774 L 20.053 18.071 C 19.079 20.019 17.088 21.25 14.91 21.25 H 12 Z M 12.214 5.083 C 12.341 4.876 12.567 4.75 12.81 4.75 C 13.239 4.75 13.567 5.132 13.502 5.556 L 13.259 7.136 C 12.926 9.299 14.6 11.25 16.788 11.25 H 17.478 C 19.457 11.25 20.745 13.333 19.86 15.104 L 18.711 17.401 C 17.991 18.84 16.52 19.75 14.91 19.75 H 12 C 10.205 19.75 8.75 18.295 8.75 16.5 V 13.066 C 8.75 11.891 8.754 11.418 8.856 10.97 C 8.889 10.828 8.929 10.687 8.976 10.549 C 9.123 10.114 9.368 9.709 9.984 8.708 L 12.214 5.083 Z M 5.5 8.25 C 6.466 8.25 7.25 9.034 7.25 10 V 18 C 7.25 18.966 6.466 19.75 5.5 19.75 C 4.534 19.75 3.75 18.966 3.75 18 V 10 C 3.75 9.034 4.534 8.25 5.5 8.25 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-thumb-up" : "ri-hidden")}
        >
        <g className="ri-main-shape">
          <path d="M 8.345 8.315 L 10.575 4.69 C 10.839 4.261 11.307 4 11.81 4 C 12.699 4 13.378 4.792 13.243 5.67 L 13 7.25 C 12.737 8.959 14.059 10.5 15.788 10.5 H 16.478 C 19.015 10.5 20.665 13.17 19.531 15.439 L 18.382 17.736 C 17.535 19.43 15.804 20.5 13.91 20.5 H 11 C 9.652 20.5 8.46 19.833 7.735 18.812 C 7.745 18.709 7.75 18.605 7.75 18.5 V 10.5 C 7.75 10.169 7.701 9.85 7.609 9.549 C 7.786 9.223 8.022 8.84 8.345 8.315 Z" />
          <path d="M 6.25 18.5 C 6.25 19.466 5.466 20.25 4.5 20.25 C 3.534 20.25 2.75 19.466 2.75 18.5 V 10.5 C 2.75 9.534 3.534 8.75 4.5 8.75 C 5.466 8.75 6.25 9.534 6.25 10.5 V 18.5 Z" />
        </g>
        <path d="M22 -0.5L22.8 1.7L25 2.5L22.8 3.3L22 5.5L21.2 3.3L19 2.5L21.2 1.7Z" className="ri-sparkle-1" />
        <path d="M1.5 3.3L2.1 4.9L3.7 5.5L2.1 6.1L1.5 7.7L0.9 6.1L-0.7 5.5L0.9 4.9Z" className="ri-sparkle-2" />
        <path d="M23 11L23.55 12.45L25 13L23.55 13.55L23 15L22.45 13.55L21 13L22.45 12.45Z" className="ri-sparkle-3" />
        </svg>
      </span>
    );
  }
);
LikeSupport1.displayName = "LikeSupport1";
