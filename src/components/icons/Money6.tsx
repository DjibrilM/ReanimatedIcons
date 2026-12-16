"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Money6.css";

/**
 * `Money6`
 *
 * - Category: `Money`
 * - Animation preset: `percent-write`
 */
export const Money6 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Money6(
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
        <path d="M 15.187 9.873 C 15.48 9.581 15.48 9.106 15.187 8.813 C 14.894 8.52 14.419 8.52 14.127 8.813 L 8.47 14.47 C 8.177 14.763 8.177 15.237 8.47 15.53 C 8.763 15.823 9.237 15.823 9.53 15.53 L 15.187 9.873 Z" />
        <path d="M 6.444 3.25 C 3.576 3.25 1.25 5.576 1.25 8.444 C 1.25 9.276 1.727 10.034 2.477 10.394 L 2.964 10.628 C 4.115 11.181 4.115 12.819 2.964 13.372 L 2.477 13.606 C 1.727 13.966 1.25 14.724 1.25 15.556 C 1.25 18.424 3.576 20.75 6.444 20.75 H 17.556 C 20.424 20.75 22.75 18.424 22.75 15.556 C 22.75 14.724 22.273 13.966 21.523 13.606 L 21.036 13.372 C 19.885 12.819 19.885 11.181 21.036 10.628 L 21.523 10.394 C 22.273 10.034 22.75 9.276 22.75 8.444 C 22.75 5.576 20.424 3.25 17.556 3.25 H 6.444 Z M 2.75 8.444 C 2.75 6.404 4.404 4.75 6.444 4.75 H 17.556 C 19.596 4.75 21.25 6.404 21.25 8.444 C 21.25 8.699 21.104 8.932 20.874 9.042 L 20.387 9.276 C 18.101 10.373 18.101 13.627 20.387 14.724 L 20.874 14.958 C 21.104 15.068 21.25 15.301 21.25 15.556 C 21.25 17.596 19.596 19.25 17.556 19.25 H 6.444 C 4.404 19.25 2.75 17.596 2.75 15.556 C 2.75 15.301 2.896 15.068 3.126 14.958 L 3.613 14.724 C 5.899 13.627 5.899 10.373 3.613 9.276 L 3.126 9.042 C 2.896 8.932 2.75 8.699 2.75 8.444 Z" fillRule="evenodd" clipRule="evenodd" />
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
            <path d="M 15.187 8.813 C 15.48 9.106 15.48 9.581 15.187 9.873 L 9.53 15.53 C 9.237 15.823 8.763 15.823 8.47 15.53 C 8.177 15.237 8.177 14.763 8.47 14.47 L 14.127 8.813 C 14.419 8.52 14.894 8.52 15.187 8.813 Z" fill="black" style={{ transformOrigin: "11.8285px 12.1715px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 15 16 C 14.448 16 14 15.552 14 15 C 14 14.448 14.448 14 15 14 C 15.552 14 16 14.448 16 15 C 16 15.552 15.552 16 15 16 Z" fill="black" style={{ transformOrigin: "15px 15px" }} className="ri-cutout ri-cutout-3" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 6.444 3.25 C 3.576 3.25 1.25 5.576 1.25 8.444 C 1.25 9.276 1.727 10.034 2.477 10.394 L 2.964 10.628 C 4.115 11.181 4.115 12.819 2.964 13.372 L 2.477 13.606 C 1.727 13.966 1.25 14.724 1.25 15.556 C 1.25 18.424 3.576 20.75 6.444 20.75 H 17.556 C 20.424 20.75 22.75 18.424 22.75 15.556 C 22.75 14.724 22.273 13.966 21.523 13.606 L 21.036 13.372 C 19.885 12.819 19.885 11.181 21.036 10.628 L 21.523 10.394 C 22.273 10.034 22.75 9.276 22.75 8.444 C 22.75 5.576 20.424 3.25 17.556 3.25 H 6.444 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Money6.displayName = "Money6";
