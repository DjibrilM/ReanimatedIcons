"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/FilesContent51.css";

/**
 * `FilesContent51`
 *
 * - Category: `FilesContent`
 * - Animation preset: `inner-spin-pop`
 */
export const FilesContent51 = forwardRef<MotionIconHandle, MotionIconProps>(
  function FilesContent51(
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
        <path d="M 14.652 11.652 C 14.945 11.359 14.945 10.884 14.652 10.591 C 14.359 10.298 13.884 10.298 13.591 10.591 L 12 12.182 L 10.409 10.591 C 10.116 10.298 9.641 10.298 9.348 10.591 C 9.055 10.884 9.055 11.359 9.348 11.652 L 10.939 13.243 L 9.348 14.834 C 9.055 15.127 9.055 15.601 9.348 15.894 C 9.641 16.187 10.116 16.187 10.409 15.894 L 12 14.303 L 13.591 15.894 C 13.884 16.187 14.359 16.187 14.652 15.894 C 14.945 15.601 14.945 15.127 14.652 14.834 L 13.061 13.243 L 14.652 11.652 Z" />
        <path d="M 15.026 1.279 C 14.168 1.25 13.171 1.25 12.011 1.25 H 11.955 C 10.118 1.25 8.679 1.25 7.536 1.374 C 6.371 1.5 5.427 1.762 4.62 2.348 C 4.132 2.703 3.703 3.132 3.348 3.62 C 2.762 4.427 2.5 5.371 2.374 6.536 C 2.25 7.679 2.25 9.118 2.25 10.955 V 13.045 C 2.25 14.882 2.25 16.321 2.374 17.464 C 2.5 18.629 2.762 19.573 3.348 20.38 C 3.703 20.868 4.132 21.297 4.62 21.652 C 5.427 22.238 6.371 22.5 7.536 22.626 C 8.679 22.75 10.118 22.75 11.955 22.75 H 12.045 C 13.882 22.75 15.321 22.75 16.464 22.626 C 17.629 22.5 18.573 22.238 19.38 21.652 C 19.868 21.297 20.297 20.868 20.652 20.38 C 21.238 19.573 21.5 18.629 21.626 17.464 C 21.75 16.321 21.75 14.882 21.75 13.045 V 10.989 C 21.75 9.829 21.75 8.832 21.721 7.974 C 21.656 6.101 21.454 4.724 20.652 3.62 C 20.297 3.132 19.868 2.703 19.38 2.348 C 18.276 1.546 16.899 1.344 15.026 1.279 Z M 5.502 3.562 C 6.01 3.193 6.66 2.977 7.698 2.865 C 8.75 2.751 10.108 2.75 12 2.75 C 12.848 2.75 13.592 2.75 14.252 2.761 C 14.256 3.235 14.271 3.585 14.321 3.899 C 14.71 6.36 16.64 8.29 19.101 8.679 C 19.415 8.729 19.765 8.744 20.239 8.748 C 20.25 9.408 20.25 10.152 20.25 11 V 13 C 20.25 14.892 20.249 16.25 20.135 17.302 C 20.023 18.34 19.807 18.99 19.438 19.498 C 19.176 19.859 18.859 20.176 18.498 20.438 C 17.99 20.807 17.34 21.023 16.302 21.135 C 15.25 21.249 13.892 21.25 12 21.25 C 10.108 21.25 8.75 21.249 7.698 21.135 C 6.66 21.023 6.01 20.807 5.502 20.438 C 5.141 20.176 4.824 19.859 4.562 19.498 C 4.193 18.99 3.977 18.34 3.865 17.302 C 3.751 16.25 3.75 14.892 3.75 13 V 11 C 3.75 9.108 3.751 7.75 3.865 6.698 C 3.977 5.66 4.193 5.01 4.562 4.502 C 4.824 4.141 5.141 3.824 5.502 3.562 Z M 15.802 3.665 C 15.77 3.46 15.757 3.222 15.753 2.817 C 17.113 2.911 17.899 3.126 18.498 3.562 C 18.859 3.824 19.176 4.141 19.438 4.502 C 19.874 5.101 20.089 5.887 20.183 7.247 C 19.778 7.243 19.54 7.23 19.335 7.198 C 17.517 6.91 16.09 5.483 15.802 3.665 Z" fillRule="evenodd" clipRule="evenodd" />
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
            <path d="M 14.652 11.652 C 14.945 11.359 14.945 10.884 14.652 10.591 C 14.359 10.298 13.884 10.298 13.591 10.591 L 12 12.182 L 10.409 10.591 C 10.116 10.298 9.641 10.298 9.349 10.591 C 9.056 10.884 9.056 11.359 9.349 11.652 L 10.94 13.243 L 9.349 14.834 C 9.056 15.127 9.056 15.601 9.349 15.894 C 9.641 16.187 10.116 16.187 10.409 15.894 L 12 14.303 L 13.591 15.894 C 13.884 16.187 14.359 16.187 14.652 15.894 C 14.945 15.601 14.945 15.127 14.652 14.834 L 13.061 13.243 L 14.652 11.652 Z" fill="black" style={{ transformOrigin: "12.000499999999999px 13.2425px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 3 13 C 3 16.75 3 18.625 3.955 19.939 C 4.263 20.363 4.637 20.737 5.061 21.045 C 6.375 22 8.25 22 12 22 C 15.75 22 17.625 22 18.939 21.045 C 19.363 20.737 19.737 20.363 20.045 19.939 C 21 18.625 21 16.75 21 13 V 11 C 21 10.161 21 9.416 20.989 8.75 L 20.919 8.75 C 20.067 8.75 19.548 8.75 19.101 8.679 C 16.64 8.29 14.71 6.36 14.321 3.899 C 14.25 3.452 14.25 2.933 14.25 2.081 L 14.25 2.011 C 13.584 2 12.839 2 12 2 C 8.25 2 6.375 2 5.061 2.955 C 4.637 3.263 4.263 3.637 3.955 4.061 C 3 5.375 3 7.25 3 11 V 13 Z" className="ri-solid-1" />
        </g>
        <path d="M 19.335 7.198 C 19.644 7.247 20.024 7.25 20.935 7.25 C 20.84 5.81 20.609 4.838 20.045 4.061 C 19.737 3.637 19.363 3.263 18.939 2.955 C 18.162 2.391 17.19 2.16 15.75 2.065 C 15.75 2.976 15.753 3.356 15.802 3.665 C 16.09 5.483 17.517 6.91 19.335 7.198 Z" style={{ transformOrigin: "18.3425px 4.6575px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
FilesContent51.displayName = "FilesContent51";
