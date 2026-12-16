"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows42.css";

/**
 * `Arrows42`
 *
 * - Category: `Arrows`
 * - Animation preset: `swap-vertical`
 */
export const Arrows42 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows42(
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
        <path d="M 16.276 4.064 C 15.673 4.003 15.25 4.498 15.25 5 V 19 C 15.25 19.414 15.586 19.75 16 19.75 C 16.414 19.75 16.75 19.414 16.75 19 L 16.75 5.864 C 16.764 5.875 16.779 5.886 16.793 5.898 C 17.116 6.157 17.5 6.542 18.069 7.117 L 19.467 8.528 C 19.759 8.822 20.234 8.824 20.528 8.532 C 20.822 8.241 20.824 7.766 20.533 7.472 L 19.104 6.031 C 18.573 5.495 18.13 5.047 17.733 4.728 C 17.316 4.394 16.879 4.14 16.345 4.072 C 16.322 4.069 16.299 4.066 16.276 4.064 Z" />
        <path d="M 8.75 5 C 8.75 4.586 8.414 4.25 8 4.25 C 7.586 4.25 7.25 4.586 7.25 5 L 7.25 17.936 C 7.236 17.925 7.221 17.914 7.206 17.902 C 6.884 17.643 6.5 17.258 5.93 16.683 L 4.533 15.272 C 4.241 14.978 3.766 14.976 3.472 15.268 C 3.178 15.559 3.176 16.034 3.467 16.328 L 4.896 17.769 C 5.427 18.305 5.87 18.753 6.267 19.072 C 6.684 19.406 7.121 19.66 7.654 19.728 C 8.305 19.811 8.75 19.272 8.75 18.749 L 8.75 5 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-swap-vertical" : "ri-hidden")}
        >
        <path d="M 16.276 4.064 C 15.673 4.003 15.25 4.498 15.25 5 V 19 C 15.25 19.414 15.586 19.75 16 19.75 C 16.414 19.75 16.75 19.414 16.75 19 L 16.75 5.864 C 16.764 5.875 16.779 5.886 16.793 5.898 C 17.116 6.157 17.5 6.542 18.069 7.117 L 19.467 8.528 C 19.759 8.822 20.234 8.824 20.528 8.532 C 20.822 8.241 20.824 7.766 20.533 7.472 L 19.104 6.031 C 18.573 5.495 18.13 5.047 17.733 4.728 C 17.316 4.394 16.879 4.14 16.345 4.072 C 16.322 4.069 16.299 4.066 16.276 4.064 Z" className="ri-part ri-part-1" />
        <path d="M 8.75 5 C 8.75 4.586 8.414 4.25 8 4.25 C 7.586 4.25 7.25 4.586 7.25 5 L 7.25 17.936 C 7.236 17.925 7.221 17.914 7.206 17.902 C 6.884 17.643 6.5 17.258 5.93 16.683 L 4.533 15.272 C 4.241 14.978 3.766 14.976 3.472 15.268 C 3.178 15.559 3.176 16.034 3.467 16.328 L 4.896 17.769 C 5.427 18.305 5.87 18.753 6.267 19.072 C 6.684 19.406 7.121 19.66 7.654 19.728 C 8.305 19.811 8.75 19.272 8.75 18.749 L 8.75 5 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Arrows42.displayName = "Arrows42";
