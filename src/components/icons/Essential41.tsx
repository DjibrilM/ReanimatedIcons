"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential41.css";

/**
 * `Essential41`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-pop`
 */
export const Essential41 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential41(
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
        <path d="M 13 16 C 13 16.552 12.552 17 12 17 C 11.448 17 11 16.552 11 16 C 11 15.448 11.448 15 12 15 C 12.552 15 13 15.448 13 16 Z" />
        <path d="M 12.75 7 C 12.75 6.586 12.414 6.25 12 6.25 C 11.586 6.25 11.25 6.586 11.25 7 V 13 C 11.25 13.414 11.586 13.75 12 13.75 C 12.414 13.75 12.75 13.414 12.75 13 V 7 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-pop ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 12 6.25 C 12.414 6.25 12.75 6.586 12.75 7 V 13 C 12.75 13.414 12.414 13.75 12 13.75 C 11.586 13.75 11.25 13.414 11.25 13 V 7 C 11.25 6.586 11.586 6.25 12 6.25 Z" fill="black" style={{ transformOrigin: "12px 10px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 12 17 C 12.552 17 13 16.552 13 16 C 13 15.448 12.552 15 12 15 C 11.448 15 11 15.448 11 16 C 11 16.552 11.448 17 12 17 Z" fill="black" style={{ transformOrigin: "12px 16px" }} className="ri-cutout ri-cutout-2" />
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
Essential41.displayName = "Essential41";
