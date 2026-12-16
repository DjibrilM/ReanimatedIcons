"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/FilesContent34.css";

/**
 * `FilesContent34`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export const FilesContent34 = forwardRef<MotionIconHandle, MotionIconProps>(
  function FilesContent34(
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
          className={cn("ri-layer", isActive ? "ri-outline-drain" : "ri-visible")}
        >
        <path d="M 10 7.25 C 9.586 7.25 9.25 7.586 9.25 8 C 9.25 8.414 9.586 8.75 10 8.75 H 14 C 14.414 8.75 14.75 8.414 14.75 8 C 14.75 7.586 14.414 7.25 14 7.25 H 10 Z" />
        <path d="M 8 11.25 C 7.586 11.25 7.25 11.586 7.25 12 C 7.25 12.414 7.586 12.75 8 12.75 H 16 C 16.414 12.75 16.75 12.414 16.75 12 C 16.75 11.586 16.414 11.25 16 11.25 H 8 Z" />
        <path d="M 16.463 2.374 C 15.321 2.25 13.882 2.25 12.045 2.25 H 11.955 C 10.118 2.25 8.679 2.25 7.537 2.374 C 6.371 2.5 5.427 2.762 4.62 3.348 C 4.132 3.703 3.703 4.132 3.348 4.62 C 2.762 5.427 2.5 6.371 2.374 7.536 C 2.25 8.679 2.25 10.118 2.25 11.955 V 12.011 C 2.25 13.171 2.25 14.168 2.279 15.026 C 2.344 16.899 2.546 18.276 3.348 19.38 C 3.703 19.868 4.132 20.297 4.62 20.652 C 5.724 21.454 7.101 21.656 8.974 21.721 C 9.832 21.75 10.829 21.75 11.989 21.75 H 12.045 C 13.882 21.75 15.321 21.75 16.463 21.626 C 17.629 21.5 18.573 21.238 19.38 20.652 C 19.868 20.297 20.297 19.868 20.652 19.38 C 21.238 18.573 21.5 17.629 21.626 16.464 C 21.75 15.321 21.75 13.882 21.75 12.045 V 11.955 C 21.75 10.118 21.75 8.679 21.626 7.536 C 21.5 6.371 21.238 5.427 20.652 4.62 C 20.297 4.132 19.868 3.703 19.38 3.348 C 18.573 2.762 17.629 2.5 16.463 2.374 Z M 5.502 4.562 C 6.01 4.193 6.66 3.977 7.698 3.865 C 8.75 3.751 10.108 3.75 12 3.75 C 13.892 3.75 15.25 3.751 16.302 3.865 C 17.34 3.977 17.99 4.193 18.498 4.562 C 18.859 4.824 19.176 5.141 19.438 5.502 C 19.807 6.01 20.022 6.66 20.135 7.698 C 20.249 8.75 20.25 10.108 20.25 12 C 20.25 13.892 20.249 15.25 20.135 16.302 C 20.022 17.34 19.807 17.99 19.438 18.498 C 19.176 18.859 18.859 19.176 18.498 19.438 C 17.99 19.807 17.34 20.023 16.302 20.135 C 15.25 20.249 13.892 20.25 12 20.25 C 11.152 20.25 10.408 20.25 9.748 20.239 C 9.744 19.765 9.729 19.415 9.679 19.101 C 9.29 16.64 7.36 14.71 4.9 14.321 C 4.585 14.271 4.236 14.256 3.761 14.252 C 3.75 13.592 3.75 12.848 3.75 12 C 3.75 10.108 3.751 8.75 3.865 7.698 C 3.978 6.66 4.193 6.01 4.562 5.502 C 4.824 5.141 5.141 4.824 5.502 4.562 Z M 8.198 19.335 C 8.23 19.54 8.243 19.778 8.247 20.183 C 6.887 20.089 6.101 19.874 5.502 19.438 C 5.141 19.176 4.824 18.859 4.562 18.498 C 4.126 17.899 3.911 17.113 3.817 15.753 C 4.222 15.757 4.46 15.77 4.665 15.802 C 6.483 16.09 7.91 17.517 8.198 19.335 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-water-fill" : "ri-hidden")}
        >
        <path d="M 21 12 C 21 8.25 21 6.375 20.045 5.061 C 19.737 4.637 19.363 4.263 18.939 3.955 C 17.625 3 15.75 3 12 3 C 8.25 3 6.375 3 5.061 3.955 C 4.637 4.263 4.263 4.637 3.955 5.061 C 3 6.375 3 8.25 3 12 C 3 12.839 3 13.584 3.011 14.25 L 3.081 14.25 C 3.933 14.25 4.452 14.25 4.9 14.321 C 7.36 14.71 9.29 16.64 9.679 19.101 C 9.75 19.548 9.75 20.067 9.75 20.919 L 9.75 20.989 C 10.416 21 11.161 21 12 21 C 15.75 21 17.625 21 18.939 20.045 C 19.363 19.737 19.737 19.363 20.045 18.939 C 21 17.625 21 15.75 21 12 Z M 14 7.25 C 14.414 7.25 14.75 7.586 14.75 8 C 14.75 8.414 14.414 8.75 14 8.75 H 10 C 9.586 8.75 9.25 8.414 9.25 8 C 9.25 7.586 9.586 7.25 10 7.25 H 14 Z M 16 11.25 C 16.414 11.25 16.75 11.586 16.75 12 C 16.75 12.414 16.414 12.75 16 12.75 H 8 C 7.586 12.75 7.25 12.414 7.25 12 C 7.25 11.586 7.586 11.25 8 11.25 H 16 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        <path d="M 4.665 15.802 C 4.356 15.753 3.976 15.75 3.065 15.75 C 3.16 17.19 3.391 18.162 3.955 18.939 C 4.263 19.363 4.637 19.737 5.061 20.045 C 5.838 20.609 6.81 20.84 8.25 20.935 C 8.25 20.024 8.246 19.644 8.198 19.335 C 7.91 17.517 6.483 16.09 4.665 15.802 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
FilesContent34.displayName = "FilesContent34";
