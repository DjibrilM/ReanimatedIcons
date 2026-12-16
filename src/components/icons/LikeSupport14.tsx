"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/LikeSupport14.css";

/**
 * `LikeSupport14`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `head-shake`
 */
export const LikeSupport14 = forwardRef<MotionIconHandle, MotionIconProps>(
  function LikeSupport14(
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
        <path d="M 10 9 C 10 9.552 9.552 10 9 10 C 8.448 10 8 9.552 8 9 C 8 8.448 8.448 8 9 8 C 9.552 8 10 8.448 10 9 Z" />
        <path d="M 16 9 C 16 9.552 15.552 10 15 10 C 14.448 10 14 9.552 14 9 C 14 8.448 14.448 8 15 8 C 15.552 8 16 8.448 16 9 Z" />
        <path d="M 8 15.25 C 7.586 15.25 7.25 15.586 7.25 16 C 7.25 16.414 7.586 16.75 8 16.75 H 16 C 16.414 16.75 16.75 16.414 16.75 16 C 16.75 15.586 16.414 15.25 16 15.25 H 8 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-head-shake ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 9 10 C 9.552 10 10 9.552 10 9 C 10 8.448 9.552 8 9 8 C 8.448 8 8 8.448 8 9 C 8 9.552 8.448 10 9 10 Z" fill="black" style={{ transformOrigin: "9px 9px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 7.25 16 C 7.25 15.586 7.586 15.25 8 15.25 H 16 C 16.414 15.25 16.75 15.586 16.75 16 C 16.75 16.414 16.414 16.75 16 16.75 H 8 C 7.586 16.75 7.25 16.414 7.25 16 Z" fill="black" style={{ transformOrigin: "12px 16px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 15 10 C 15.552 10 16 9.552 16 9 C 16 8.448 15.552 8 15 8 C 14.448 8 14 8.448 14 9 C 14 9.552 14.448 10 15 10 Z" fill="black" style={{ transformOrigin: "15px 9px" }} className="ri-cutout ri-cutout-3" />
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
LikeSupport14.displayName = "LikeSupport14";
