"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Time5.css";

/**
 * `Time5`
 *
 * - Category: `Time`
 * - Animation preset: `alarm-clock`
 */
export const Time5 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Time5(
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
        <path d="M 5.969 1.836 C 6.292 1.577 6.344 1.105 6.086 0.782 C 5.827 0.458 5.355 0.406 5.031 0.664 L 2.531 2.664 C 2.208 2.923 2.156 3.395 2.414 3.719 C 2.673 4.042 3.145 4.094 3.469 3.836 L 5.969 1.836 Z" />
        <path d="M 18.969 0.664 C 18.645 0.406 18.173 0.458 17.914 0.782 C 17.656 1.105 17.708 1.577 18.031 1.836 L 20.531 3.836 C 20.855 4.094 21.327 4.042 21.586 3.719 C 21.844 3.395 21.792 2.923 21.469 2.664 L 18.969 0.664 Z" />
        <path d="M 12.75 8.25 C 12.75 7.836 12.414 7.5 12 7.5 C 11.586 7.5 11.25 7.836 11.25 8.25 V 12.456 C 11.25 12.775 11.128 13.081 10.91 13.313 L 9.454 14.857 C 9.17 15.158 9.184 15.633 9.486 15.917 C 9.787 16.201 10.262 16.187 10.546 15.886 L 12.001 14.342 C 12.482 13.832 12.75 13.157 12.75 12.456 V 8.25 Z" />
        <path d="M 12 1.5 C 6.063 1.5 1.25 6.313 1.25 12.25 C 1.25 18.187 6.063 23 12 23 C 17.937 23 22.75 18.187 22.75 12.25 C 22.75 6.313 17.937 1.5 12 1.5 Z M 2.75 12.25 C 2.75 7.141 6.891 3 12 3 C 17.109 3 21.25 7.141 21.25 12.25 C 21.25 17.359 17.109 21.5 12 21.5 C 6.891 21.5 2.75 17.359 2.75 12.25 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-alarm-clock ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 12.75 8.25 C 12.75 7.836 12.414 7.5 12 7.5 C 11.586 7.5 11.25 7.836 11.25 8.25 V 12.456 C 11.25 12.775 11.128 13.081 10.91 13.313 L 9.454 14.857 C 9.17 15.158 9.184 15.633 9.486 15.917 C 9.787 16.201 10.262 16.187 10.546 15.886 L 12.001 14.342 C 12.482 13.832 12.75 13.157 12.75 12.456 V 8.25 Z" fill="black" style={{ transformOrigin: "10.96px 11.8505px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 12 1.5 C 6.063 1.5 1.25 6.313 1.25 12.25 C 1.25 18.187 6.063 23 12 23 C 17.937 23 22.75 18.187 22.75 12.25 C 22.75 6.313 17.937 1.5 12 1.5 Z" className="ri-solid-1" />
        </g>
        <path d="M 5.969 1.836 C 6.292 1.577 6.344 1.105 6.086 0.782 C 5.827 0.458 5.355 0.406 5.031 0.664 L 2.531 2.664 C 2.208 2.923 2.156 3.395 2.414 3.719 C 2.673 4.042 3.145 4.094 3.469 3.836 L 5.969 1.836 Z" style={{ transformOrigin: "4.25px 2.25px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        <path d="M 18.969 0.664 C 18.645 0.406 18.173 0.458 17.914 0.782 C 17.656 1.105 17.708 1.577 18.031 1.836 L 20.531 3.836 C 20.855 4.094 21.327 4.042 21.586 3.719 C 21.844 3.395 21.792 2.923 21.469 2.664 L 18.969 0.664 Z" style={{ transformOrigin: "19.75px 2.25px" }} className="ri-standalone ri-standalone-2 ri-solid-3" />
        </svg>
      </span>
    );
  }
);
Time5.displayName = "Time5";
