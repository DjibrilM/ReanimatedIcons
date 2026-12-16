"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/FilesContent44.css";

/**
 * `FilesContent44`
 *
 * - Category: `FilesContent`
 * - Animation preset: `inner-spin-pop`
 */
export const FilesContent44 = forwardRef<MotionIconHandle, MotionIconProps>(
  function FilesContent44(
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
        <path d="M 13.652 11.652 C 13.945 11.359 13.945 10.884 13.652 10.591 C 13.359 10.298 12.884 10.298 12.591 10.591 L 11 12.182 L 9.409 10.591 C 9.116 10.298 8.641 10.298 8.348 10.591 C 8.055 10.884 8.055 11.359 8.348 11.652 L 9.939 13.243 L 8.348 14.834 C 8.055 15.127 8.055 15.601 8.348 15.894 C 8.641 16.187 9.116 16.187 9.409 15.894 L 11 14.303 L 12.591 15.894 C 12.884 16.187 13.359 16.187 13.652 15.894 C 13.945 15.601 13.945 15.127 13.652 14.834 L 12.061 13.243 L 13.652 11.652 Z" />
        <path d="M 15.026 2.279 C 14.168 2.25 13.171 2.25 12.011 2.25 H 11.955 C 10.118 2.25 8.679 2.25 7.536 2.374 C 6.371 2.5 5.427 2.762 4.62 3.348 C 4.132 3.703 3.703 4.132 3.348 4.62 C 2.762 5.427 2.5 6.371 2.374 7.536 C 2.25 8.679 2.25 10.118 2.25 11.955 V 12.045 C 2.25 13.882 2.25 15.321 2.374 16.464 C 2.5 17.629 2.762 18.573 3.348 19.38 C 3.703 19.868 4.132 20.297 4.62 20.652 C 5.427 21.238 6.371 21.5 7.536 21.626 C 8.679 21.75 10.118 21.75 11.955 21.75 H 12.045 C 13.882 21.75 15.321 21.75 16.464 21.626 C 17.629 21.5 18.573 21.238 19.38 20.652 C 19.868 20.297 20.297 19.868 20.652 19.38 C 21.238 18.573 21.5 17.629 21.626 16.464 C 21.75 15.321 21.75 13.882 21.75 12.045 V 11.989 C 21.75 10.829 21.75 9.832 21.721 8.974 C 21.656 7.101 21.454 5.724 20.652 4.62 C 20.297 4.132 19.868 3.703 19.38 3.348 C 18.276 2.546 16.899 2.344 15.026 2.279 Z M 5.502 4.562 C 6.01 4.193 6.66 3.977 7.698 3.865 C 8.75 3.751 10.108 3.75 12 3.75 C 12.848 3.75 13.592 3.75 14.252 3.761 C 14.256 4.235 14.271 4.585 14.321 4.899 C 14.71 7.36 16.64 9.29 19.101 9.679 C 19.415 9.729 19.765 9.744 20.239 9.748 C 20.25 10.408 20.25 11.152 20.25 12 C 20.25 13.892 20.249 15.25 20.135 16.302 C 20.023 17.34 19.807 17.99 19.438 18.498 C 19.176 18.859 18.859 19.176 18.498 19.438 C 17.99 19.807 17.34 20.023 16.302 20.135 C 15.25 20.249 13.892 20.25 12 20.25 C 10.108 20.25 8.75 20.249 7.698 20.135 C 6.66 20.023 6.01 19.807 5.502 19.438 C 5.141 19.176 4.824 18.859 4.562 18.498 C 4.193 17.99 3.977 17.34 3.865 16.302 C 3.751 15.25 3.75 13.892 3.75 12 C 3.75 10.108 3.751 8.75 3.865 7.698 C 3.977 6.66 4.193 6.01 4.562 5.502 C 4.824 5.141 5.141 4.824 5.502 4.562 Z M 15.802 4.665 C 15.77 4.46 15.757 4.222 15.753 3.817 C 17.113 3.911 17.899 4.126 18.498 4.562 C 18.859 4.824 19.176 5.141 19.438 5.502 C 19.874 6.101 20.089 6.887 20.183 8.247 C 19.778 8.243 19.54 8.23 19.335 8.198 C 17.517 7.91 16.09 6.483 15.802 4.665 Z" fillRule="evenodd" clipRule="evenodd" />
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
            <path d="M 13.652 11.652 C 13.945 11.359 13.945 10.884 13.652 10.591 C 13.359 10.298 12.884 10.298 12.591 10.591 L 11 12.182 L 9.409 10.591 C 9.116 10.298 8.641 10.298 8.349 10.591 C 8.056 10.884 8.056 11.359 8.349 11.652 L 9.94 13.243 L 8.349 14.834 C 8.056 15.127 8.056 15.601 8.349 15.894 C 8.641 16.187 9.116 16.187 9.409 15.894 L 11 14.303 L 12.591 15.894 C 12.884 16.187 13.359 16.187 13.652 15.894 C 13.945 15.601 13.945 15.127 13.652 14.834 L 12.061 13.243 L 13.652 11.652 Z" fill="black" style={{ transformOrigin: "11.000499999999999px 13.2425px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 3 12 C 3 8.25 3 6.375 3.955 5.061 C 4.263 4.637 4.637 4.263 5.061 3.955 C 6.375 3 8.25 3 12 3 C 12.839 3 13.584 3 14.25 3.011 L 14.25 3.081 C 14.25 3.933 14.25 4.452 14.321 4.899 C 14.71 7.36 16.64 9.29 19.101 9.679 C 19.548 9.75 20.067 9.75 20.919 9.75 L 20.989 9.75 C 21 10.416 21 11.161 21 12 C 21 15.75 21 17.625 20.045 18.939 C 19.737 19.363 19.363 19.737 18.939 20.045 C 17.625 21 15.75 21 12 21 C 8.25 21 6.375 21 5.061 20.045 C 4.637 19.737 4.263 19.363 3.955 18.939 C 3 17.625 3 15.75 3 12 Z" className="ri-solid-1" />
        </g>
        <path d="M 15.802 4.665 C 15.753 4.356 15.75 3.976 15.75 3.065 C 17.19 3.16 18.162 3.391 18.939 3.955 C 19.363 4.263 19.737 4.637 20.045 5.061 C 20.609 5.838 20.84 6.81 20.935 8.25 C 20.024 8.25 19.644 8.247 19.335 8.198 C 17.517 7.91 16.09 6.483 15.802 4.665 Z" style={{ transformOrigin: "18.3425px 5.6575px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
FilesContent44.displayName = "FilesContent44";
