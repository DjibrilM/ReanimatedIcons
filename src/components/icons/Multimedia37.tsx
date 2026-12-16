"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia37.css";

/**
 * `Multimedia37`
 *
 * - Category: `Multimedia`
 * - Animation preset: `equalizer-bars`
 */
export const Multimedia37 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia37(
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
        <path d="M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 V 16 C 11.25 16.414 11.586 16.75 12 16.75 C 12.414 16.75 12.75 16.414 12.75 16 V 8 Z" />
        <path d="M 9.75 9 C 9.75 8.586 9.414 8.25 9 8.25 C 8.586 8.25 8.25 8.586 8.25 9 L 8.25 15 C 8.25 15.414 8.586 15.75 9 15.75 C 9.414 15.75 9.75 15.414 9.75 15 V 9 Z" />
        <path d="M 15.75 9 C 15.75 8.586 15.414 8.25 15 8.25 C 14.586 8.25 14.25 8.586 14.25 9 V 15 C 14.25 15.414 14.586 15.75 15 15.75 C 15.414 15.75 15.75 15.414 15.75 15 V 9 Z" />
        <path d="M 6.75 11 C 6.75 10.586 6.414 10.25 6 10.25 C 5.586 10.25 5.25 10.586 5.25 11 V 13 C 5.25 13.414 5.586 13.75 6 13.75 C 6.414 13.75 6.75 13.414 6.75 13 V 11 Z" />
        <path d="M 18.75 11 C 18.75 10.586 18.414 10.25 18 10.25 C 17.586 10.25 17.25 10.586 17.25 11 V 13 C 17.25 13.414 17.586 13.75 18 13.75 C 18.414 13.75 18.75 13.414 18.75 13 V 11 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-equalizer-bars ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 6.75 11 C 6.75 10.586 6.414 10.25 6 10.25 C 5.586 10.25 5.25 10.586 5.25 11 V 13 C 5.25 13.414 5.586 13.75 6 13.75 C 6.414 13.75 6.75 13.414 6.75 13 V 11 Z" fill="black" style={{ transformOrigin: "6px 12px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 9.75 9 C 9.75 8.586 9.414 8.25 9 8.25 C 8.586 8.25 8.25 8.586 8.25 9 L 8.25 15 C 8.25 15.414 8.586 15.75 9 15.75 C 9.414 15.75 9.75 15.414 9.75 15 V 9 Z" fill="black" style={{ transformOrigin: "9px 12px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 V 16 C 11.25 16.414 11.586 16.75 12 16.75 C 12.414 16.75 12.75 16.414 12.75 16 V 8 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-3" />
            <path d="M 15.75 9 C 15.75 8.586 15.414 8.25 15 8.25 C 14.586 8.25 14.25 8.586 14.25 9 V 15 C 14.25 15.414 14.586 15.75 15 15.75 C 15.414 15.75 15.75 15.414 15.75 15 V 9 Z" fill="black" style={{ transformOrigin: "15px 12px" }} className="ri-cutout ri-cutout-4" />
            <path d="M 18.75 11 C 18.75 10.586 18.414 10.25 18 10.25 C 17.586 10.25 17.25 10.586 17.25 11 V 13 C 17.25 13.414 17.586 13.75 18 13.75 C 18.414 13.75 18.75 13.414 18.75 13 V 11 Z" fill="black" style={{ transformOrigin: "18px 12px" }} className="ri-cutout ri-cutout-5" />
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
Multimedia37.displayName = "Multimedia37";
