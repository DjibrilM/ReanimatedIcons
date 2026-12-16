"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows15.css";

/**
 * `Arrows15`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-left`
 */
export const Arrows15 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows15(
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
  const uid = useId().replace(/:/g, "");
  const maskId = `ri-m-${uid}-${keyCount}`;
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
        <path d="M 11.728 8.533 C 12.022 8.241 12.024 7.766 11.733 7.472 C 11.441 7.178 10.966 7.176 10.672 7.467 L 9.231 8.896 C 8.695 9.427 8.248 9.87 7.929 10.267 C 7.594 10.684 7.34 11.121 7.272 11.655 C 7.257 11.769 7.25 11.885 7.25 12 C 7.25 12.115 7.257 12.231 7.272 12.345 C 7.34 12.879 7.594 13.316 7.929 13.733 C 8.248 14.13 8.695 14.573 9.231 15.104 L 10.672 16.533 C 10.966 16.824 11.441 16.822 11.733 16.528 C 12.024 16.234 12.022 15.759 11.728 15.467 L 10.318 14.069 C 9.743 13.5 9.357 13.116 9.098 12.794 C 9.086 12.779 9.075 12.764 9.064 12.75 H 16 C 16.414 12.75 16.75 12.414 16.75 12 C 16.75 11.586 16.414 11.25 16 11.25 H 9.064 C 9.075 11.236 9.086 11.221 9.098 11.206 C 9.357 10.884 9.743 10.5 10.318 9.931 L 11.728 8.533 Z" />
        <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-left ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 16 11.25 C 16.414 11.25 16.75 11.586 16.75 12 C 16.75 12.414 16.414 12.75 16 12.75 L 9.064 12.75 C 9.075 12.764 9.086 12.779 9.098 12.794 C 9.357 13.116 9.743 13.5 10.318 14.069 L 11.728 15.467 C 12.022 15.759 12.024 16.234 11.733 16.528 C 11.441 16.822 10.966 16.824 10.672 16.533 L 9.231 15.104 C 8.695 14.573 8.248 14.13 7.929 13.733 C 7.594 13.316 7.34 12.879 7.272 12.345 C 7.257 12.231 7.25 12.115 7.25 12 C 7.25 11.885 7.257 11.769 7.272 11.655 C 7.34 11.121 7.594 10.684 7.929 10.267 C 8.248 9.87 8.695 9.427 9.231 8.896 L 10.672 7.467 C 10.966 7.176 11.441 7.178 11.733 7.472 C 12.024 7.766 12.022 8.241 11.728 8.533 L 10.318 9.931 C 9.743 10.5 9.357 10.884 9.098 11.206 C 9.086 11.221 9.075 11.236 9.064 11.25 L 16 11.25 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Arrows15.displayName = "Arrows15";
