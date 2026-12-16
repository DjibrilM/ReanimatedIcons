"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential63.css";

/**
 * `Essential63`
 *
 * - Category: `Essential`
 * - Animation preset: `chart-bars`
 */
export const Essential63 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential63(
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
        <path d="M 15 5.25 C 13.481 5.25 12.25 6.481 12.25 8 C 12.25 9.519 13.481 10.75 15 10.75 C 16.519 10.75 17.75 9.519 17.75 8 C 17.75 6.481 16.519 5.25 15 5.25 Z M 13.75 8 C 13.75 7.31 14.31 6.75 15 6.75 C 15.69 6.75 16.25 7.31 16.25 8 C 16.25 8.69 15.69 9.25 15 9.25 C 14.31 9.25 13.75 8.69 13.75 8 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 9.75 6 C 9.75 5.586 9.414 5.25 9 5.25 C 8.586 5.25 8.25 5.586 8.25 6 V 12 C 8.25 12.414 8.586 12.75 9 12.75 C 9.414 12.75 9.75 12.414 9.75 12 V 6 Z" />
        <path d="M 15.75 12 C 15.75 11.586 15.414 11.25 15 11.25 C 14.586 11.25 14.25 11.586 14.25 12 V 18 C 14.25 18.414 14.586 18.75 15 18.75 C 15.414 18.75 15.75 18.414 15.75 18 V 12 Z" />
        <path d="M 9 13.25 C 7.481 13.25 6.25 14.481 6.25 16 C 6.25 17.519 7.481 18.75 9 18.75 C 10.519 18.75 11.75 17.519 11.75 16 C 11.75 14.481 10.519 13.25 9 13.25 Z M 7.75 16 C 7.75 15.31 8.31 14.75 9 14.75 C 9.69 14.75 10.25 15.31 10.25 16 C 10.25 16.69 9.69 17.25 9 17.25 C 8.31 17.25 7.75 16.69 7.75 16 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 16.464 2.374 C 15.321 2.25 13.882 2.25 12.045 2.25 H 11.955 C 10.118 2.25 8.679 2.25 7.536 2.374 C 6.371 2.5 5.427 2.762 4.62 3.348 C 4.132 3.703 3.703 4.132 3.348 4.62 C 2.762 5.427 2.5 6.371 2.374 7.536 C 2.25 8.679 2.25 10.118 2.25 11.955 V 12.045 C 2.25 13.882 2.25 15.321 2.374 16.464 C 2.5 17.629 2.762 18.573 3.348 19.38 C 3.703 19.868 4.132 20.297 4.62 20.652 C 5.427 21.238 6.371 21.5 7.536 21.626 C 8.679 21.75 10.118 21.75 11.955 21.75 H 12.045 C 13.882 21.75 15.321 21.75 16.464 21.626 C 17.629 21.5 18.573 21.238 19.38 20.652 C 19.868 20.297 20.297 19.868 20.652 19.38 C 21.238 18.573 21.5 17.629 21.626 16.464 C 21.75 15.321 21.75 13.882 21.75 12.045 V 11.955 C 21.75 10.118 21.75 8.679 21.626 7.536 C 21.5 6.371 21.238 5.427 20.652 4.62 C 20.297 4.132 19.868 3.703 19.38 3.348 C 18.573 2.762 17.629 2.5 16.464 2.374 Z M 5.502 4.562 C 6.01 4.193 6.66 3.977 7.698 3.865 C 8.75 3.751 10.108 3.75 12 3.75 C 13.892 3.75 15.25 3.751 16.302 3.865 C 17.34 3.977 17.99 4.193 18.498 4.562 C 18.859 4.824 19.176 5.141 19.438 5.502 C 19.807 6.01 20.023 6.66 20.135 7.698 C 20.249 8.75 20.25 10.108 20.25 12 C 20.25 13.892 20.249 15.25 20.135 16.302 C 20.023 17.34 19.807 17.99 19.438 18.498 C 19.176 18.859 18.859 19.176 18.498 19.438 C 17.99 19.807 17.34 20.023 16.302 20.135 C 15.25 20.249 13.892 20.25 12 20.25 C 10.108 20.25 8.75 20.249 7.698 20.135 C 6.66 20.023 6.01 19.807 5.502 19.438 C 5.141 19.176 4.824 18.859 4.562 18.498 C 4.193 17.99 3.977 17.34 3.865 16.302 C 3.751 15.25 3.75 13.892 3.75 12 C 3.75 10.108 3.751 8.75 3.865 7.698 C 3.977 6.66 4.193 6.01 4.562 5.502 C 4.824 5.141 5.141 4.824 5.502 4.562 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-chart-bars ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 9.75 6 C 9.75 5.586 9.414 5.25 9 5.25 C 8.586 5.25 8.25 5.586 8.25 6 L 8.25 12 C 8.25 12.414 8.586 12.75 9 12.75 C 9.414 12.75 9.75 12.414 9.75 12 L 9.75 6 Z" fill="black" style={{ transformOrigin: "9px 12.75px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 9 13.25 C 7.481 13.25 6.25 14.481 6.25 16 C 6.25 17.519 7.481 18.75 9 18.75 C 10.519 18.75 11.75 17.519 11.75 16 C 11.75 14.481 10.519 13.25 9 13.25 Z" fill="black" style={{ transformOrigin: "9px 18.75px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 15 5.25 C 13.481 5.25 12.25 6.481 12.25 8 C 12.25 9.519 13.481 10.75 15 10.75 C 16.519 10.75 17.75 9.519 17.75 8 C 17.75 6.481 16.519 5.25 15 5.25 Z" fill="black" style={{ transformOrigin: "15px 10.75px" }} className="ri-cutout ri-cutout-3" />
            <path d="M 15.75 12 C 15.75 11.586 15.414 11.25 15 11.25 C 14.586 11.25 14.25 11.586 14.25 12 V 18 C 14.25 18.414 14.586 18.75 15 18.75 C 15.414 18.75 15.75 18.414 15.75 18 V 12 Z" fill="black" style={{ transformOrigin: "15px 18.75px" }} className="ri-cutout ri-cutout-4" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 16.464 2.374 C 15.321 2.25 13.882 2.25 12.045 2.25 H 11.955 C 10.118 2.25 8.679 2.25 7.536 2.374 C 6.371 2.5 5.427 2.762 4.62 3.348 C 4.132 3.703 3.703 4.132 3.348 4.62 C 2.762 5.427 2.5 6.371 2.374 7.536 C 2.25 8.679 2.25 10.118 2.25 11.955 V 12.045 C 2.25 13.882 2.25 15.321 2.374 16.464 C 2.5 17.629 2.762 18.573 3.348 19.38 C 3.703 19.868 4.132 20.297 4.62 20.652 C 5.427 21.238 6.371 21.5 7.536 21.626 C 8.679 21.75 10.118 21.75 11.955 21.75 H 12.045 C 13.882 21.75 15.321 21.75 16.464 21.626 C 17.629 21.5 18.573 21.238 19.38 20.652 C 19.868 20.297 20.297 19.868 20.652 19.38 C 21.238 18.573 21.5 17.629 21.626 16.464 C 21.75 15.321 21.75 13.882 21.75 12.045 V 11.955 C 21.75 10.118 21.75 8.679 21.626 7.536 C 21.5 6.371 21.238 5.427 20.652 4.62 C 20.297 4.132 19.868 3.703 19.38 3.348 C 18.573 2.762 17.629 2.5 16.464 2.374 Z" className="ri-solid-1" />
        </g>
        <path d="M 13.75 8 C 13.75 7.31 14.31 6.75 15 6.75 C 15.69 6.75 16.25 7.31 16.25 8 C 16.25 8.69 15.69 9.25 15 9.25 C 14.31 9.25 13.75 8.69 13.75 8 Z" style={{ transformOrigin: "15px 8px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        <path d="M 7.75 16 C 7.75 15.31 8.31 14.75 9 14.75 C 9.69 14.75 10.25 15.31 10.25 16 C 10.25 16.69 9.69 17.25 9 17.25 C 8.31 17.25 7.75 16.69 7.75 16 Z" style={{ transformOrigin: "9px 16px" }} className="ri-standalone ri-standalone-2 ri-solid-3" />
        </svg>
      </span>
    );
  }
);
Essential63.displayName = "Essential63";
