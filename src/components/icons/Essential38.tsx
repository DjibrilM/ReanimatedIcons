"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential38.css";

/**
 * `Essential38`
 *
 * - Category: `Essential`
 * - Animation preset: `check-draw`
 */
export const Essential38 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential38(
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
        <path d="M 17.559 9.5 C 17.835 9.192 17.809 8.718 17.5 8.441 C 17.192 8.165 16.718 8.191 16.441 8.5 L 13.072 12.263 C 12.389 13.025 11.93 13.536 11.537 13.867 C 11.162 14.181 10.942 14.25 10.75 14.25 C 10.558 14.25 10.338 14.181 9.963 13.867 C 9.57 13.536 9.111 13.025 8.428 12.263 L 7.559 11.292 C 7.282 10.983 6.808 10.957 6.5 11.234 C 6.191 11.51 6.165 11.984 6.441 12.293 L 7.348 13.305 C 7.983 14.015 8.514 14.608 8.998 15.015 C 9.511 15.446 10.064 15.75 10.75 15.75 C 11.436 15.75 11.989 15.446 12.502 15.015 C 12.986 14.608 13.517 14.015 14.152 13.305 L 17.559 9.5 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-check-draw ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 17.559 9.5 C 17.835 9.192 17.809 8.718 17.5 8.441 C 17.192 8.165 16.718 8.191 16.441 8.5 L 13.072 12.263 C 12.389 13.025 11.93 13.536 11.537 13.867 C 11.162 14.181 10.942 14.25 10.75 14.25 C 10.558 14.25 10.338 14.181 9.963 13.867 C 9.57 13.536 9.111 13.025 8.428 12.263 L 7.559 11.292 C 7.282 10.983 6.808 10.957 6.5 11.234 C 6.191 11.51 6.165 11.984 6.441 12.293 L 7.348 13.305 C 7.983 14.015 8.514 14.608 8.998 15.015 C 9.511 15.446 10.064 15.75 10.75 15.75 C 11.436 15.75 11.989 15.446 12.502 15.015 C 12.986 14.608 13.517 14.015 14.152 13.305 L 17.559 9.5 Z" fill="black" style={{ transformOrigin: "12px 11.9575px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 3.955 5.061 C 3 6.375 3 8.25 3 12 C 3 15.75 3 17.625 3.955 18.939 C 4.263 19.363 4.637 19.737 5.061 20.045 C 6.375 21 8.25 21 12 21 C 15.75 21 17.625 21 18.939 20.045 C 19.363 19.737 19.737 19.363 20.045 18.939 C 21 17.625 21 15.75 21 12 C 21 8.25 21 6.375 20.045 5.061 C 19.737 4.637 19.363 4.263 18.939 3.955 C 17.625 3 15.75 3 12 3 C 8.25 3 6.375 3 5.061 3.955 C 4.637 4.263 4.263 4.637 3.955 5.061 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Essential38.displayName = "Essential38";
