"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows17.css";

/**
 * `Arrows17`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export const Arrows17 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows17(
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
        <path d="M 17.533 10.528 C 17.824 10.234 17.822 9.759 17.528 9.467 C 17.234 9.176 16.759 9.178 16.467 9.472 L 14.72 11.235 C 14.011 11.951 13.523 12.441 13.109 12.773 C 12.708 13.096 12.45 13.207 12.219 13.236 C 12.073 13.255 11.927 13.255 11.781 13.236 C 11.55 13.207 11.292 13.096 10.891 12.773 C 10.477 12.441 9.989 11.951 9.28 11.235 L 7.533 9.472 C 7.241 9.178 6.766 9.176 6.472 9.467 C 6.178 9.759 6.176 10.234 6.467 10.528 L 8.246 12.323 C 8.916 12.999 9.464 13.551 9.951 13.943 C 10.459 14.35 10.974 14.645 11.592 14.724 C 11.863 14.759 12.137 14.759 12.408 14.724 C 13.026 14.645 13.541 14.35 14.049 13.943 C 14.536 13.551 15.084 12.999 15.754 12.323 L 17.533 10.528 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-down ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 17.533 10.528 C 17.824 10.234 17.822 9.759 17.528 9.467 C 17.234 9.176 16.759 9.178 16.467 9.472 L 14.72 11.235 C 14.011 11.951 13.523 12.441 13.109 12.773 C 12.708 13.096 12.45 13.207 12.219 13.236 C 12.073 13.255 11.927 13.255 11.781 13.236 C 11.55 13.207 11.292 13.096 10.891 12.773 C 10.477 12.441 9.989 11.951 9.28 11.235 L 7.533 9.472 C 7.241 9.178 6.766 9.176 6.472 9.467 C 6.178 9.759 6.176 10.234 6.467 10.528 L 8.246 12.323 C 8.916 12.999 9.464 13.551 9.951 13.943 C 10.459 14.35 10.974 14.645 11.592 14.724 C 11.863 14.759 12.137 14.759 12.408 14.724 C 13.026 14.645 13.541 14.35 14.049 13.943 C 14.536 13.551 15.084 12.999 15.754 12.323 L 17.533 10.528 Z" fill="black" style={{ transformOrigin: "12px 11.967500000000001px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 12 22 C 17.523 22 22 17.523 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 17.523 6.477 22 12 22 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Arrows17.displayName = "Arrows17";
