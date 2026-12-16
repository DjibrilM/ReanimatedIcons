"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Time7.css";

/**
 * `Time7`
 *
 * - Category: `Time`
 * - Animation preset: `alarm-clock`
 */
export const Time7 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Time7(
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
        <path d="M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 L 11.25 10.725 C 11.25 11.259 11.25 11.713 11.287 12.09 C 11.327 12.492 11.412 12.864 11.618 13.22 C 11.824 13.577 12.104 13.837 12.432 14.072 C 12.739 14.293 13.133 14.52 13.595 14.787 L 14.223 15.15 C 14.582 15.357 15.041 15.234 15.248 14.875 C 15.455 14.516 15.332 14.058 14.973 13.851 L 14.375 13.505 C 13.874 13.216 13.546 13.026 13.305 12.853 C 13.078 12.69 12.979 12.578 12.917 12.47 C 12.855 12.363 12.807 12.221 12.78 11.943 C 12.751 11.648 12.75 11.269 12.75 10.691 L 12.75 8 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-alarm-clock ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 V 10.725 C 11.25 11.259 11.25 11.713 11.287 12.09 C 11.327 12.492 11.412 12.864 11.618 13.22 C 11.824 13.577 12.104 13.837 12.432 14.072 C 12.739 14.293 13.133 14.52 13.595 14.787 L 14.223 15.15 C 14.582 15.357 15.041 15.234 15.248 14.875 C 15.455 14.516 15.332 14.058 14.973 13.851 L 14.375 13.505 C 13.874 13.216 13.546 13.026 13.305 12.853 C 13.078 12.69 12.979 12.578 12.917 12.47 C 12.855 12.363 12.807 12.221 12.78 11.943 C 12.751 11.648 12.75 11.269 12.75 10.691 L 12.75 8 Z" fill="black" style={{ transformOrigin: "13.3525px 11.3035px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z" className="ri-solid-1" />
        </g>
        <path d="M 5.969 1.836 C 6.292 1.577 6.344 1.105 6.086 0.782 C 5.827 0.458 5.355 0.406 5.031 0.664 L 2.531 2.664 C 2.208 2.923 2.156 3.395 2.414 3.719 C 2.673 4.042 3.145 4.094 3.469 3.836 L 5.969 1.836 Z" style={{ transformOrigin: "4.25px 2.25px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        <path d="M 18.969 0.664 C 18.645 0.406 18.173 0.458 17.914 0.782 C 17.656 1.105 17.708 1.577 18.031 1.836 L 20.531 3.836 C 20.855 4.094 21.327 4.042 21.586 3.719 C 21.844 3.395 21.792 2.923 21.469 2.664 L 18.969 0.664 Z" style={{ transformOrigin: "19.75px 2.25px" }} className="ri-standalone ri-standalone-2 ri-solid-3" />
        </svg>
      </span>
    );
  }
);
Time7.displayName = "Time7";
