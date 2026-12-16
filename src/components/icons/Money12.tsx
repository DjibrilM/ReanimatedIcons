"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Money12.css";

/**
 * `Money12`
 *
 * - Category: `Money`
 * - Animation preset: `percent-write`
 */
export const Money12 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Money12(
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
        <path d="M 15.187 9.873 C 15.48 9.581 15.48 9.106 15.187 8.813 C 14.894 8.52 14.419 8.52 14.126 8.813 L 8.47 14.47 C 8.177 14.763 8.177 15.237 8.47 15.53 C 8.763 15.823 9.237 15.823 9.53 15.53 L 15.187 9.873 Z" />
        <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 8 9 C 8 9.552 8.448 10 9 10 C 9.552 10 10 9.552 10 9 C 10 8.448 9.552 8 9 8 C 8.448 8 8 8.448 8 9 Z" />
        <path d="M 14 15 C 14 15.552 14.448 16 15 16 C 15.552 16 16 15.552 16 15 C 16 14.448 15.552 14 15 14 C 14.448 14 14 14.448 14 15 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-percent-write ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 9 10 C 8.448 10 8 9.552 8 9 C 8 8.448 8.448 8 9 8 C 9.552 8 10 8.448 10 9 C 10 9.552 9.552 10 9 10 Z" fill="black" style={{ transformOrigin: "9px 9px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 15.187 8.813 C 15.48 9.106 15.48 9.581 15.187 9.873 L 9.53 15.53 C 9.237 15.823 8.763 15.823 8.47 15.53 C 8.177 15.237 8.177 14.763 8.47 14.47 L 14.126 8.813 C 14.419 8.52 14.894 8.52 15.187 8.813 Z" fill="black" style={{ transformOrigin: "11.8285px 12.1715px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 15 16 C 14.448 16 14 15.552 14 15 C 14 14.448 14.448 14 15 14 C 15.552 14 16 14.448 16 15 C 16 15.552 15.552 16 15 16 Z" fill="black" style={{ transformOrigin: "15px 15px" }} className="ri-cutout ri-cutout-3" />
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
Money12.displayName = "Money12";
