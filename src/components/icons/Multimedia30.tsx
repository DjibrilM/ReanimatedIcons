"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia30.css";

/**
 * `Multimedia30`
 *
 * - Category: `Multimedia`
 * - Animation preset: `shutter-snap`
 */
export const Multimedia30 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia30(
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
        <path d="M 12 8.25 C 9.377 8.25 7.25 10.377 7.25 13 C 7.25 15.624 9.377 17.75 12 17.75 C 14.623 17.75 16.75 15.624 16.75 13 C 16.75 10.377 14.623 8.25 12 8.25 Z M 8.75 13 C 8.75 11.205 10.205 9.75 12 9.75 C 13.795 9.75 15.25 11.205 15.25 13 C 15.25 14.795 13.795 16.25 12 16.25 C 10.205 16.25 8.75 14.795 8.75 13 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 15.65 2.241 C 13.568 0.391 10.432 0.391 8.35 2.241 L 8.134 2.433 C 7.542 2.959 6.777 3.25 5.985 3.25 C 3.37 3.25 1.25 5.37 1.25 7.985 V 13.045 C 1.25 14.882 1.25 16.322 1.374 17.464 C 1.5 18.629 1.762 19.574 2.348 20.38 C 2.703 20.868 3.132 21.297 3.62 21.652 C 4.427 22.238 5.371 22.5 6.536 22.626 C 7.679 22.75 9.118 22.75 10.955 22.75 H 13.045 C 14.882 22.75 16.321 22.75 17.464 22.626 C 18.629 22.5 19.573 22.238 20.38 21.652 C 20.868 21.297 21.297 20.868 21.652 20.38 C 22.238 19.574 22.5 18.629 22.626 17.464 C 22.75 16.322 22.75 14.882 22.75 13.046 V 7.985 C 22.75 5.37 20.63 3.25 18.015 3.25 C 17.223 3.25 16.458 2.959 15.866 2.433 L 15.65 2.241 Z M 9.346 3.362 C 10.86 2.017 13.14 2.017 14.654 3.362 L 14.869 3.554 C 15.736 4.325 16.855 4.75 18.015 4.75 C 19.802 4.75 21.25 6.199 21.25 7.985 V 13 C 21.25 14.892 21.249 16.25 21.135 17.302 C 21.023 18.34 20.807 18.99 20.438 19.498 C 20.176 19.859 19.859 20.176 19.498 20.439 C 18.99 20.808 18.34 21.023 17.302 21.135 C 16.25 21.249 14.892 21.25 13 21.25 H 11 C 9.108 21.25 7.75 21.249 6.698 21.135 C 5.66 21.023 5.01 20.808 4.502 20.439 C 4.141 20.176 3.824 19.859 3.562 19.498 C 3.193 18.99 2.977 18.34 2.865 17.302 C 2.751 16.25 2.75 14.892 2.75 13 V 7.985 C 2.75 6.199 4.198 4.75 5.985 4.75 C 7.145 4.75 8.264 4.325 9.131 3.554 L 9.346 3.362 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 17 8 C 17 8.553 17.448 9 18 9 C 18.552 9 19 8.553 19 8 C 19 7.448 18.552 7 18 7 C 17.448 7 17 7.448 17 8 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-shutter-snap ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 7.25 13 C 7.25 10.377 9.377 8.25 12 8.25 C 14.623 8.25 16.75 10.377 16.75 13 C 16.75 15.624 14.623 17.75 12 17.75 C 9.377 17.75 7.25 15.624 7.25 13 Z" fill="black" style={{ transformOrigin: "12px 13px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 18 9 C 17.448 9 17 8.553 17 8 C 17 7.448 17.448 7 18 7 C 18.552 7 19 7.448 19 8 C 19 8.553 18.552 9 18 9 Z" fill="black" style={{ transformOrigin: "18px 8px" }} className="ri-cutout ri-cutout-2" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 15.65 2.241 C 13.568 0.391 10.432 0.391 8.35 2.241 L 8.134 2.433 C 7.542 2.959 6.777 3.25 5.985 3.25 C 3.37 3.25 1.25 5.37 1.25 7.985 V 13.045 C 1.25 14.882 1.25 16.322 1.374 17.464 C 1.5 18.629 1.762 19.574 2.348 20.38 C 2.703 20.868 3.132 21.297 3.62 21.652 C 4.427 22.238 5.371 22.5 6.536 22.626 C 7.679 22.75 9.118 22.75 10.955 22.75 H 13.045 C 14.882 22.75 16.321 22.75 17.464 22.626 C 18.629 22.5 19.573 22.238 20.38 21.652 C 20.868 21.297 21.297 20.868 21.652 20.38 C 22.238 19.574 22.5 18.629 22.626 17.464 C 22.75 16.322 22.75 14.882 22.75 13.046 V 7.985 C 22.75 5.37 20.63 3.25 18.015 3.25 C 17.223 3.25 16.458 2.959 15.866 2.433 L 15.65 2.241 Z" className="ri-solid-1" />
        </g>
        <path d="M 12 9.75 C 10.205 9.75 8.75 11.205 8.75 13 C 8.75 14.795 10.205 16.25 12 16.25 C 13.795 16.25 15.25 14.795 15.25 13 C 15.25 11.205 13.795 9.75 12 9.75 Z" style={{ transformOrigin: "12px 13px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Multimedia30.displayName = "Multimedia30";
