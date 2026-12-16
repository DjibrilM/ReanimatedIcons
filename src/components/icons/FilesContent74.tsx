"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/FilesContent74.css";

/**
 * `FilesContent74`
 *
 * - Category: `FilesContent`
 * - Animation preset: `inner-spin-pop`
 */
export const FilesContent74 = forwardRef<MotionIconHandle, MotionIconProps>(
  function FilesContent74(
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
        <path d="M 12.75 11 C 12.75 10.586 12.414 10.25 12 10.25 C 11.586 10.25 11.25 10.586 11.25 11 V 13.25 H 9 C 8.586 13.25 8.25 13.586 8.25 14 C 8.25 14.414 8.586 14.75 9 14.75 H 11.25 V 17 C 11.25 17.414 11.586 17.75 12 17.75 C 12.414 17.75 12.75 17.414 12.75 17 V 14.75 H 15 C 15.414 14.75 15.75 14.414 15.75 14 C 15.75 13.586 15.414 13.25 15 13.25 H 12.75 V 11 Z" />
        <path d="M 11.838 1.25 C 10.132 1.25 9.091 1.25 8.223 1.531 C 6.473 2.1 5.1 3.473 4.531 5.223 C 4.505 5.304 4.481 5.386 4.46 5.469 C 4.038 5.799 3.663 6.186 3.348 6.62 C 2.762 7.427 2.5 8.371 2.374 9.537 C 2.25 10.679 2.25 12.118 2.25 13.955 V 14.045 C 2.25 15.882 2.25 17.321 2.374 18.464 C 2.5 19.629 2.762 20.573 3.348 21.38 C 3.703 21.868 4.132 22.297 4.62 22.652 C 5.427 23.238 6.371 23.5 7.536 23.626 C 8.679 23.75 10.118 23.75 11.955 23.75 H 12.045 C 13.882 23.75 15.321 23.75 16.464 23.626 C 17.629 23.5 18.573 23.238 19.38 22.652 C 19.868 22.297 20.297 21.868 20.652 21.38 C 21.238 20.573 21.5 19.629 21.626 18.464 C 21.75 17.321 21.75 15.882 21.75 14.045 V 13.955 C 21.75 12.118 21.75 10.679 21.626 9.537 C 21.5 8.371 21.238 7.427 20.652 6.62 C 20.337 6.186 19.962 5.799 19.54 5.469 C 19.519 5.386 19.495 5.304 19.469 5.223 C 18.9 3.473 17.527 2.1 15.777 1.531 C 14.909 1.25 13.868 1.25 12.162 1.25 H 11.838 Z M 7.598 4.367 C 7.224 4.406 6.873 4.458 6.542 4.53 C 7.064 3.799 7.811 3.243 8.687 2.958 C 9.298 2.759 10.08 2.75 12 2.75 C 13.92 2.75 14.702 2.759 15.313 2.958 C 16.189 3.243 16.936 3.799 17.459 4.53 C 17.127 4.458 16.776 4.406 16.402 4.367 C 15.27 4.25 13.849 4.25 12.043 4.25 H 11.957 C 10.151 4.25 8.73 4.25 7.598 4.367 Z M 5.557 6.523 C 6.065 6.172 6.719 5.966 7.753 5.859 C 8.798 5.751 10.142 5.75 12 5.75 C 13.858 5.75 15.202 5.751 16.247 5.859 C 17.281 5.966 17.935 6.172 18.443 6.523 C 18.445 6.524 18.448 6.526 18.45 6.528 C 18.466 6.539 18.482 6.55 18.498 6.562 C 18.859 6.824 19.176 7.141 19.438 7.502 C 19.807 8.01 20.023 8.66 20.135 9.698 C 20.249 10.75 20.25 12.108 20.25 14 C 20.25 15.892 20.249 17.25 20.135 18.302 C 20.023 19.34 19.807 19.99 19.438 20.498 C 19.176 20.859 18.859 21.176 18.498 21.438 C 17.99 21.807 17.34 22.023 16.302 22.135 C 15.25 22.249 13.892 22.25 12 22.25 C 10.108 22.25 8.75 22.249 7.698 22.135 C 6.66 22.023 6.01 21.807 5.502 21.438 C 5.141 21.176 4.824 20.859 4.562 20.498 C 4.193 19.99 3.977 19.34 3.865 18.302 C 3.751 17.25 3.75 15.892 3.75 14 C 3.75 12.108 3.751 10.75 3.865 9.698 C 3.977 8.66 4.193 8.01 4.562 7.502 C 4.824 7.141 5.141 6.824 5.502 6.562 C 5.52 6.548 5.538 6.535 5.557 6.523 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-spin-pop ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 12.75 11 C 12.75 10.586 12.414 10.25 12 10.25 C 11.586 10.25 11.25 10.586 11.25 11 V 13.25 H 9 C 8.586 13.25 8.25 13.586 8.25 14 C 8.25 14.414 8.586 14.75 9 14.75 H 11.25 V 17 C 11.25 17.414 11.586 17.75 12 17.75 C 12.414 17.75 12.75 17.414 12.75 17 V 14.75 H 15 C 15.414 14.75 15.75 14.414 15.75 14 C 15.75 13.586 15.414 13.25 15 13.25 H 12.75 V 11 Z" fill="black" style={{ transformOrigin: "12px 14px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 3.955 7.061 C 3 8.375 3 10.25 3 14 C 3 17.75 3 19.625 3.955 20.939 C 4.263 21.363 4.637 21.737 5.061 22.045 C 6.375 23 8.25 23 12 23 C 15.75 23 17.625 23 18.939 22.045 C 19.363 21.737 19.737 21.363 20.045 20.939 C 21 19.625 21 17.75 21 14 C 21 10.25 21 8.375 20.045 7.061 C 19.737 6.637 19.363 6.263 18.939 5.955 C 18.916 5.938 18.893 5.922 18.869 5.906 C 17.558 5 15.684 5 12 5 C 8.316 5 6.442 5 5.131 5.906 C 5.107 5.922 5.084 5.938 5.061 5.955 C 4.637 6.263 4.263 6.637 3.955 7.061 Z" className="ri-solid-1" />
        </g>
        <path d="M 12 2 C 13.861 2 14.792 2 15.545 2.245 C 16.863 2.673 17.935 3.625 18.519 4.861 C 17.899 4.595 17.202 4.45 16.402 4.367 C 15.27 4.25 13.849 4.25 12.043 4.25 H 11.957 C 10.151 4.25 8.73 4.25 7.598 4.367 C 6.798 4.45 6.101 4.595 5.48 4.861 C 6.065 3.625 7.137 2.673 8.455 2.245 C 9.208 2 10.139 2 12 2 Z" style={{ transformOrigin: "11.9995px 3.4305px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
FilesContent74.displayName = "FilesContent74";
