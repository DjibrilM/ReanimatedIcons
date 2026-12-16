"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia25.css";

/**
 * `Multimedia25`
 *
 * - Category: `Multimedia`
 * - Animation preset: `pause-bars`
 */
export const Multimedia25 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia25(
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
        <path d="M 10.75 8 C 10.75 7.586 10.414 7.25 10 7.25 C 9.586 7.25 9.25 7.586 9.25 8 L 9.25 16 C 9.25 16.414 9.586 16.75 10 16.75 C 10.414 16.75 10.75 16.414 10.75 16 L 10.75 8 Z" />
        <path d="M 14.75 8 C 14.75 7.586 14.414 7.25 14 7.25 C 13.586 7.25 13.25 7.586 13.25 8 V 16 C 13.25 16.414 13.586 16.75 14 16.75 C 14.414 16.75 14.75 16.414 14.75 16 V 8 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-pause-bars ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 10.75 8 C 10.75 7.586 10.414 7.25 10 7.25 C 9.586 7.25 9.25 7.586 9.25 8 V 16 C 9.25 16.414 9.586 16.75 10 16.75 C 10.414 16.75 10.75 16.414 10.75 16 V 8 Z" fill="black" style={{ transformOrigin: "10px 12px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 14.75 8 C 14.75 7.586 14.414 7.25 14 7.25 C 13.586 7.25 13.25 7.586 13.25 8 V 16 C 13.25 16.414 13.586 16.75 14 16.75 C 14.414 16.75 14.75 16.414 14.75 16 V 8 Z" fill="black" style={{ transformOrigin: "14px 12px" }} className="ri-cutout ri-cutout-2" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 1.25 12 C 1.25 6.063 6.063 1.25 12 1.25 C 17.937 1.25 22.75 6.063 22.75 12 C 22.75 17.937 17.937 22.75 12 22.75 C 6.063 22.75 1.25 17.937 1.25 12 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Multimedia25.displayName = "Multimedia25";
