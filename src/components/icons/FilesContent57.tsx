"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/FilesContent57.css";

/**
 * `FilesContent57`
 *
 * - Category: `FilesContent`
 * - Animation preset: `inner-spin-pop`
 */
export const FilesContent57 = forwardRef<MotionIconHandle, MotionIconProps>(
  function FilesContent57(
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
        <path d="M 13.75 10 C 13.75 9.586 13.414 9.25 13 9.25 C 12.586 9.25 12.25 9.586 12.25 10 V 12.25 H 10 C 9.586 12.25 9.25 12.586 9.25 13 C 9.25 13.414 9.586 13.75 10 13.75 H 12.25 V 16 C 12.25 16.414 12.586 16.75 13 16.75 C 13.414 16.75 13.75 16.414 13.75 16 V 13.75 H 16 C 16.414 13.75 16.75 13.414 16.75 13 C 16.75 12.586 16.414 12.25 16 12.25 H 13.75 V 10 Z" />
        <path d="M 19.38 3.348 C 18.573 2.762 17.629 2.5 16.464 2.374 C 15.321 2.25 13.882 2.25 12.045 2.25 H 11.989 C 10.829 2.25 9.832 2.25 8.974 2.279 C 7.101 2.344 5.724 2.546 4.62 3.348 C 4.132 3.703 3.703 4.132 3.348 4.62 C 2.546 5.724 2.344 7.101 2.279 8.974 C 2.25 9.832 2.25 10.829 2.25 11.989 V 12.045 C 2.25 13.882 2.25 15.321 2.374 16.464 C 2.5 17.629 2.762 18.573 3.348 19.38 C 3.703 19.868 4.132 20.297 4.62 20.652 C 5.427 21.238 6.371 21.5 7.536 21.626 C 8.679 21.75 10.118 21.75 11.955 21.75 H 12.045 C 13.882 21.75 15.321 21.75 16.464 21.626 C 17.629 21.5 18.573 21.238 19.38 20.652 C 19.868 20.297 20.297 19.868 20.652 19.38 C 21.238 18.573 21.5 17.629 21.626 16.464 C 21.75 15.321 21.75 13.882 21.75 12.045 V 11.955 C 21.75 10.118 21.75 8.679 21.626 7.536 C 21.5 6.371 21.238 5.427 20.652 4.62 C 20.297 4.132 19.868 3.703 19.38 3.348 Z M 12 3.75 C 13.892 3.75 15.25 3.751 16.302 3.865 C 17.34 3.977 17.99 4.193 18.498 4.562 C 18.859 4.824 19.176 5.141 19.438 5.502 C 19.807 6.01 20.023 6.66 20.135 7.698 C 20.249 8.75 20.25 10.108 20.25 12 C 20.25 13.892 20.249 15.25 20.135 16.302 C 20.023 17.34 19.807 17.99 19.438 18.498 C 19.176 18.859 18.859 19.176 18.498 19.438 C 17.99 19.807 17.34 20.023 16.302 20.135 C 15.25 20.249 13.892 20.25 12 20.25 C 10.108 20.25 8.75 20.249 7.698 20.135 C 6.66 20.023 6.01 19.807 5.502 19.438 C 5.141 19.176 4.824 18.859 4.562 18.498 C 4.193 17.99 3.977 17.34 3.865 16.302 C 3.751 15.25 3.75 13.892 3.75 12 C 3.75 11.152 3.75 10.408 3.761 9.748 C 4.235 9.744 4.585 9.729 4.899 9.679 C 7.36 9.29 9.29 7.36 9.679 4.899 C 9.729 4.585 9.744 4.235 9.748 3.761 C 10.408 3.75 11.152 3.75 12 3.75 Z M 4.665 8.198 C 4.46 8.23 4.222 8.243 3.817 8.247 C 3.911 6.887 4.126 6.101 4.562 5.502 C 4.824 5.141 5.141 4.824 5.502 4.562 C 6.101 4.126 6.887 3.911 8.247 3.817 C 8.243 4.222 8.23 4.46 8.198 4.665 C 7.91 6.483 6.483 7.91 4.665 8.198 Z" fillRule="evenodd" clipRule="evenodd" />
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
            <path d="M 12.25 10 C 12.25 9.586 12.586 9.25 13 9.25 C 13.414 9.25 13.75 9.586 13.75 10 L 13.75 12.25 H 16 C 16.414 12.25 16.75 12.586 16.75 13 C 16.75 13.414 16.414 13.75 16 13.75 H 13.75 V 16 C 13.75 16.414 13.414 16.75 13 16.75 C 12.586 16.75 12.25 16.414 12.25 16 V 13.75 H 10 C 9.586 13.75 9.25 13.414 9.25 13 C 9.25 12.586 9.586 12.25 10 12.25 H 12.25 V 10 Z" fill="black" style={{ transformOrigin: "13px 13px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 21 12 C 21 8.25 21 6.375 20.045 5.061 C 19.737 4.637 19.363 4.263 18.939 3.955 C 17.625 3 15.75 3 12 3 C 11.161 3 10.416 3 9.75 3.011 L 9.75 3.081 C 9.75 3.933 9.75 4.452 9.679 4.899 C 9.29 7.36 7.36 9.29 4.899 9.679 C 4.452 9.75 3.933 9.75 3.081 9.75 L 3.011 9.75 C 3 10.416 3 11.161 3 12 C 3 15.75 3 17.625 3.955 18.939 C 4.263 19.363 4.637 19.737 5.061 20.045 C 6.375 21 8.25 21 12 21 C 15.75 21 17.625 21 18.939 20.045 C 19.363 19.737 19.737 19.363 20.045 18.939 C 21 17.625 21 15.75 21 12 Z" className="ri-solid-1" />
        </g>
        <path d="M 8.198 4.665 C 8.247 4.356 8.25 3.976 8.25 3.065 C 6.81 3.16 5.838 3.391 5.061 3.955 C 4.637 4.263 4.263 4.637 3.955 5.061 C 3.391 5.838 3.16 6.81 3.065 8.25 C 3.976 8.25 4.356 8.247 4.665 8.198 C 6.483 7.91 7.91 6.483 8.198 4.665 Z" style={{ transformOrigin: "5.6575px 5.6575px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
FilesContent57.displayName = "FilesContent57";
