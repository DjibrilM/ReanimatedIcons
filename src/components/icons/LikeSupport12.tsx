"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/LikeSupport12.css";

/**
 * `LikeSupport12`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `inner-pop`
 */
export const LikeSupport12 = forwardRef<MotionIconHandle, MotionIconProps>(
  function LikeSupport12(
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
        <path d="M 7.666 13.655 C 7.475 13.287 7.022 13.144 6.655 13.334 C 6.287 13.525 6.144 13.978 6.334 14.345 C 6.732 15.112 7.472 15.952 8.428 16.602 C 9.391 17.257 10.619 17.75 12 17.75 C 13.381 17.75 14.609 17.257 15.572 16.602 C 16.528 15.952 17.268 15.112 17.666 14.345 C 17.856 13.978 17.713 13.525 17.345 13.334 C 16.978 13.144 16.525 13.287 16.334 13.655 C 16.065 14.174 15.505 14.834 14.728 15.362 C 13.958 15.886 13.019 16.25 12 16.25 C 10.981 16.25 10.042 15.886 9.272 15.362 C 8.495 14.834 7.935 14.174 7.666 13.655 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-pop ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 9 9 C 9.552 9 10 8.552 10 8 C 10 7.448 9.552 7 9 7 C 8.448 7 8 7.448 8 8 C 8 8.552 8.448 9 9 9 Z" fill="black" style={{ transformOrigin: "9px 8px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 6.655 13.334 C 7.022 13.144 7.475 13.287 7.666 13.655 C 7.935 14.174 8.495 14.834 9.272 15.362 C 10.042 15.886 10.981 16.25 12 16.25 C 13.019 16.25 13.958 15.886 14.728 15.362 C 15.505 14.834 16.065 14.174 16.334 13.655 C 16.525 13.287 16.978 13.144 17.345 13.334 C 17.713 13.525 17.856 13.978 17.666 14.345 C 17.268 15.112 16.528 15.952 15.572 16.602 C 14.609 17.257 13.381 17.75 12 17.75 C 10.619 17.75 9.391 17.257 8.428 16.602 C 7.472 15.952 6.732 15.112 6.334 14.345 C 6.144 13.978 6.287 13.525 6.655 13.334 Z" fill="black" style={{ transformOrigin: "12px 15.447px" }} className="ri-cutout ri-cutout-2" />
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
LikeSupport12.displayName = "LikeSupport12";
