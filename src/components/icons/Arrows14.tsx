"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows14.css";

/**
 * `Arrows14`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-up`
 */
export const Arrows14 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows14(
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
        <path d="M 12.794 9.098 C 12.779 9.086 12.764 9.075 12.75 9.064 V 16 C 12.75 16.414 12.414 16.75 12 16.75 C 11.586 16.75 11.25 16.414 11.25 16 V 9.064 C 11.236 9.075 11.221 9.086 11.206 9.098 C 10.884 9.357 10.5 9.743 9.931 10.318 L 8.533 11.728 C 8.241 12.022 7.766 12.024 7.472 11.733 C 7.178 11.441 7.176 10.966 7.467 10.672 L 8.896 9.231 C 9.427 8.695 9.87 8.248 10.267 7.929 C 10.684 7.594 11.121 7.34 11.655 7.272 C 11.884 7.243 12.116 7.243 12.345 7.272 C 12.879 7.34 13.316 7.594 13.733 7.929 C 14.13 8.248 14.573 8.695 15.104 9.231 L 16.533 10.672 C 16.824 10.966 16.822 11.441 16.528 11.733 C 16.234 12.024 15.759 12.022 15.467 11.728 L 14.069 10.318 C 13.5 9.743 13.116 9.357 12.794 9.098 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-up ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 12.75 16 C 12.75 16.414 12.414 16.75 12 16.75 C 11.586 16.75 11.25 16.414 11.25 16 V 9.064 C 11.236 9.075 11.221 9.086 11.206 9.098 C 10.884 9.357 10.5 9.743 9.931 10.318 L 8.533 11.728 C 8.241 12.022 7.766 12.024 7.472 11.733 C 7.178 11.441 7.176 10.966 7.467 10.672 L 8.896 9.231 C 9.427 8.695 9.87 8.248 10.267 7.929 C 10.684 7.594 11.121 7.34 11.655 7.272 C 11.769 7.257 11.885 7.25 12 7.25 C 12.115 7.25 12.231 7.257 12.345 7.272 C 12.879 7.34 13.316 7.594 13.733 7.929 C 14.13 8.248 14.573 8.695 15.104 9.231 L 16.533 10.672 C 16.824 10.966 16.822 11.441 16.528 11.733 C 16.234 12.024 15.759 12.022 15.467 11.728 L 14.069 10.318 C 13.5 9.743 13.116 9.357 12.794 9.098 C 12.779 9.086 12.764 9.075 12.75 9.064 V 16 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 12 2 C 17.523 2 22 6.477 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Arrows14.displayName = "Arrows14";
