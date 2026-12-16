"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/LikeSupport13.css";

/**
 * `LikeSupport13`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `head-shake`
 */
export const LikeSupport13 = forwardRef<MotionIconHandle, MotionIconProps>(
  function LikeSupport13(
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
          className={cn("ri-layer", isActive ? "ri-outline-drain ri-shake-sync" : "ri-visible")}
        >
        <path d="M 7.666 17.345 C 7.935 16.826 8.495 16.166 9.272 15.638 C 10.042 15.114 10.981 14.75 12 14.75 C 13.019 14.75 13.958 15.114 14.728 15.638 C 15.505 16.166 16.065 16.826 16.334 17.345 C 16.525 17.713 16.978 17.856 17.345 17.666 C 17.713 17.475 17.856 17.022 17.666 16.655 C 17.268 15.888 16.528 15.048 15.572 14.398 C 14.609 13.743 13.381 13.25 12 13.25 C 10.619 13.25 9.391 13.743 8.428 14.398 C 7.472 15.048 6.732 15.888 6.334 16.655 C 6.144 17.022 6.287 17.475 6.655 17.666 C 7.022 17.856 7.475 17.713 7.666 17.345 Z" />
        <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 10 8 C 10 8.552 9.552 9 9 9 C 8.448 9 8 8.552 8 8 C 8 7.448 8.448 7 9 7 C 9.552 7 10 7.448 10 8 Z" />
        <path d="M 16 8 C 16 8.552 15.552 9 15 9 C 14.448 9 14 8.552 14 8 C 14 7.448 14.448 7 15 7 C 15.552 7 16 7.448 16 8 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-head-shake ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 9 9 C 9.552 9 10 8.552 10 8 C 10 7.448 9.552 7 9 7 C 8.448 7 8 7.448 8 8 C 8 8.552 8.448 9 9 9 Z" fill="black" style={{ transformOrigin: "9px 8px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 9.272 15.638 C 8.495 16.166 7.935 16.826 7.666 17.345 C 7.475 17.713 7.022 17.856 6.655 17.666 C 6.287 17.475 6.144 17.022 6.334 16.655 C 6.732 15.888 7.472 15.048 8.428 14.398 C 9.391 13.743 10.619 13.25 12 13.25 C 13.381 13.25 14.609 13.743 15.572 14.398 C 16.528 15.048 17.268 15.888 17.666 16.655 C 17.856 17.022 17.713 17.475 17.345 17.666 C 16.978 17.856 16.525 17.713 16.334 17.345 C 16.065 16.826 15.505 16.166 14.728 15.638 C 13.958 15.114 13.019 14.75 12 14.75 C 10.981 14.75 10.042 15.114 9.272 15.638 Z" fill="black" style={{ transformOrigin: "12px 15.553px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 15 9 C 15.552 9 16 8.552 16 8 C 16 7.448 15.552 7 15 7 C 14.448 7 14 7.448 14 8 C 14 8.552 14.448 9 15 9 Z" fill="black" style={{ transformOrigin: "15px 8px" }} className="ri-cutout ri-cutout-3" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
LikeSupport13.displayName = "LikeSupport13";
