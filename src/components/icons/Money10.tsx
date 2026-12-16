"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Money10.css";

/**
 * `Money10`
 *
 * - Category: `Money`
 * - Animation preset: `dollar-write`
 */
export const Money10 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Money10(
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
        <path d="M 12.75 5 C 12.75 4.586 12.414 4.25 12 4.25 C 11.586 4.25 11.25 4.586 11.25 5 V 5.308 C 10.923 5.39 10.603 5.518 10.297 5.694 C 7.575 7.266 7.921 11.299 10.871 12.384 L 11.25 12.523 V 17.219 C 10.715 17.069 10.237 16.717 9.938 16.199 L 9.562 15.548 C 9.355 15.19 8.897 15.067 8.538 15.274 C 8.179 15.481 8.056 15.94 8.263 16.298 L 8.639 16.949 C 9.217 17.951 10.193 18.58 11.25 18.753 V 19 C 11.25 19.414 11.586 19.75 12 19.75 C 12.414 19.75 12.75 19.414 12.75 19 V 18.692 C 13.077 18.61 13.398 18.482 13.703 18.306 C 16.425 16.734 16.079 12.701 13.129 11.616 L 12.75 11.477 L 12.75 6.781 C 13.285 6.931 13.763 7.283 14.062 7.801 L 14.438 8.452 C 14.645 8.81 15.104 8.933 15.462 8.726 C 15.821 8.519 15.944 8.06 15.737 7.702 L 15.361 7.051 C 14.783 6.049 13.807 5.42 12.75 5.246 V 5 Z M 11.047 6.993 C 11.114 6.955 11.182 6.92 11.25 6.89 L 11.25 10.92 C 9.623 10.201 9.471 7.904 11.047 6.993 Z M 12.953 17.007 C 12.886 17.045 12.819 17.08 12.75 17.11 V 13.08 C 14.377 13.798 14.53 16.096 12.953 17.007 Z" fillRule="evenodd" clipRule="evenodd" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-dollar-write ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 14.8 8.7 C 14.6 7.4 13.4 6.6 12 6.6 C 10.4 6.6 9.3 7.4 9.3 8.8 C 9.3 10.4 10.7 11.1 12 11.5 C 13.4 11.9 14.8 12.6 14.8 14.3 C 14.8 15.8 13.5 16.8 12 16.8 C 10.5 16.8 9.4 16 9.2 14.6" fill="none" stroke="black" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="ri-dollar-s" />
            <line x1="12" y1="4.8" x2="12" y2="19.2" stroke="black" strokeWidth="1.65" strokeLinecap="round" className="ri-dollar-bar" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-dollar-coin">
          <path d="M 1.25 12 C 1.25 6.063 6.063 1.25 12 1.25 C 17.937 1.25 22.75 6.063 22.75 12 C 22.75 17.937 17.937 22.75 12 22.75 C 6.063 22.75 1.25 17.937 1.25 12 Z" />
        </g>
        </svg>
      </span>
    );
  }
);
Money10.displayName = "Money10";
