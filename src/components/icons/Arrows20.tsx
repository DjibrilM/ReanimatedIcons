"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows20.css";

/**
 * `Arrows20`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export const Arrows20 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows20(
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
        <path d="M 10.528 6.467 C 10.234 6.176 9.759 6.178 9.467 6.472 C 9.176 6.766 9.178 7.241 9.472 7.533 L 11.235 9.28 C 11.951 9.989 12.441 10.477 12.773 10.891 C 13.096 11.292 13.207 11.55 13.236 11.781 C 13.255 11.927 13.255 12.073 13.236 12.219 C 13.207 12.45 13.096 12.708 12.773 13.109 C 12.441 13.523 11.951 14.011 11.235 14.72 L 9.472 16.467 C 9.178 16.759 9.176 17.234 9.467 17.528 C 9.759 17.822 10.234 17.824 10.528 17.533 L 12.323 15.754 C 12.999 15.084 13.551 14.536 13.943 14.049 C 14.35 13.541 14.645 13.026 14.724 12.408 C 14.759 12.137 14.759 11.863 14.724 11.592 C 14.645 10.974 14.35 10.459 13.943 9.951 C 13.551 9.464 12.999 8.916 12.323 8.246 L 10.528 6.467 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-right ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 10.528 6.467 C 10.234 6.176 9.759 6.178 9.467 6.472 C 9.176 6.766 9.178 7.241 9.472 7.533 L 11.235 9.28 C 11.951 9.989 12.441 10.477 12.773 10.891 C 13.096 11.292 13.207 11.55 13.236 11.781 C 13.255 11.927 13.255 12.073 13.236 12.219 C 13.207 12.45 13.096 12.708 12.773 13.109 C 12.441 13.523 11.951 14.011 11.235 14.72 L 9.472 16.467 C 9.178 16.759 9.176 17.234 9.467 17.528 C 9.759 17.822 10.234 17.824 10.528 17.533 L 12.323 15.754 C 12.999 15.084 13.551 14.536 13.943 14.049 C 14.35 13.541 14.645 13.026 14.724 12.408 C 14.759 12.137 14.759 11.863 14.724 11.592 C 14.645 10.974 14.35 10.459 13.943 9.951 C 13.551 9.464 12.999 8.916 12.323 8.246 L 10.528 6.467 Z" fill="black" style={{ transformOrigin: "11.967500000000001px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 17.523 6.477 22 12 22 C 17.523 22 22 17.523 22 12 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Arrows20.displayName = "Arrows20";
