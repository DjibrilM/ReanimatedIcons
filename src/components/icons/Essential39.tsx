"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential39.css";

/**
 * `Essential39`
 *
 * - Category: `Essential`
 * - Animation preset: `check-draw`
 */
export const Essential39 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential39(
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
        <path d="M 17.559 9.5 C 17.835 9.192 17.809 8.718 17.5 8.441 C 17.192 8.165 16.718 8.191 16.441 8.5 L 13.072 12.263 C 12.389 13.025 11.93 13.536 11.537 13.867 C 11.162 14.181 10.942 14.25 10.75 14.25 C 10.558 14.25 10.338 14.181 9.963 13.867 C 9.57 13.536 9.111 13.025 8.428 12.263 L 7.559 11.292 C 7.282 10.983 6.808 10.957 6.5 11.234 C 6.191 11.51 6.165 11.984 6.441 12.293 L 7.348 13.305 C 7.983 14.015 8.514 14.608 8.998 15.015 C 9.511 15.446 10.064 15.75 10.75 15.75 C 11.436 15.75 11.989 15.446 12.502 15.015 C 12.986 14.608 13.517 14.015 14.152 13.305 L 17.559 9.5 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-check-draw ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 17.559 9.5 C 17.835 9.192 17.809 8.718 17.5 8.441 C 17.192 8.165 16.718 8.191 16.441 8.5 L 13.072 12.263 C 12.389 13.025 11.93 13.536 11.537 13.867 C 11.162 14.181 10.942 14.25 10.75 14.25 C 10.558 14.25 10.338 14.181 9.963 13.867 C 9.57 13.536 9.111 13.025 8.428 12.263 L 7.559 11.292 C 7.282 10.983 6.808 10.957 6.5 11.234 C 6.191 11.51 6.165 11.984 6.441 12.293 L 7.348 13.305 C 7.983 14.015 8.514 14.608 8.998 15.015 C 9.511 15.446 10.064 15.75 10.75 15.75 C 11.436 15.75 11.989 15.446 12.502 15.015 C 12.986 14.608 13.517 14.015 14.152 13.305 L 17.559 9.5 Z" fill="black" style={{ transformOrigin: "12px 11.9575px" }} className="ri-cutout ri-cutout-1" />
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
Essential39.displayName = "Essential39";
