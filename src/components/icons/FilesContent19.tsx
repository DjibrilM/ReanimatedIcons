"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/FilesContent19.css";

/**
 * `FilesContent19`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export const FilesContent19 = forwardRef<MotionIconHandle, MotionIconProps>(
  function FilesContent19(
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
        <path d="M 13 7.25 C 12.586 7.25 12.25 7.586 12.25 8 C 12.25 8.414 12.586 8.75 13 8.75 H 16 C 16.414 8.75 16.75 8.414 16.75 8 C 16.75 7.586 16.414 7.25 16 7.25 H 13 Z" />
        <path d="M 8 11.25 C 7.586 11.25 7.25 11.586 7.25 12 C 7.25 12.414 7.586 12.75 8 12.75 H 16 C 16.414 12.75 16.75 12.414 16.75 12 C 16.75 11.586 16.414 11.25 16 11.25 H 8 Z" />
        <path d="M 13 15.25 C 12.586 15.25 12.25 15.586 12.25 16 C 12.25 16.414 12.586 16.75 13 16.75 H 16 C 16.414 16.75 16.75 16.414 16.75 16 C 16.75 15.586 16.414 15.25 16 15.25 H 13 Z" />
        <path d="M 16.464 1.374 C 15.321 1.25 13.882 1.25 12.045 1.25 H 11.955 C 10.118 1.25 8.679 1.25 7.536 1.374 C 6.371 1.5 5.427 1.762 4.62 2.348 C 4.132 2.703 3.703 3.132 3.348 3.62 C 2.762 4.427 2.5 5.371 2.374 6.536 C 2.25 7.679 2.25 9.118 2.25 10.955 V 13.045 C 2.25 14.882 2.25 16.321 2.374 17.464 C 2.5 18.629 2.762 19.573 3.348 20.38 C 3.703 20.868 4.132 21.297 4.62 21.652 C 5.427 22.238 6.371 22.5 7.536 22.626 C 8.679 22.75 10.118 22.75 11.955 22.75 H 12.045 C 13.882 22.75 15.321 22.75 16.464 22.626 C 17.629 22.5 18.573 22.238 19.38 21.652 C 19.868 21.297 20.297 20.868 20.652 20.38 C 21.238 19.573 21.5 18.629 21.626 17.464 C 21.75 16.321 21.75 14.882 21.75 13.045 V 10.955 C 21.75 9.118 21.75 7.679 21.626 6.536 C 21.5 5.371 21.238 4.427 20.652 3.62 C 20.297 3.132 19.868 2.703 19.38 2.348 C 18.573 1.762 17.629 1.5 16.464 1.374 Z M 5.502 3.562 C 6.01 3.193 6.66 2.977 7.698 2.865 C 8.75 2.751 10.108 2.75 12 2.75 C 13.892 2.75 15.25 2.751 16.302 2.865 C 17.34 2.977 17.99 3.193 18.498 3.562 C 18.859 3.824 19.176 4.141 19.438 4.502 C 19.807 5.01 20.023 5.66 20.135 6.698 C 20.249 7.75 20.25 9.108 20.25 11 V 13 C 20.25 14.892 20.249 16.25 20.135 17.302 C 20.023 18.34 19.807 18.99 19.438 19.498 C 19.176 19.859 18.859 20.176 18.498 20.438 C 17.99 20.807 17.34 21.023 16.302 21.135 C 15.25 21.249 13.892 21.25 12 21.25 C 10.108 21.25 8.75 21.249 7.698 21.135 C 6.66 21.023 6.01 20.807 5.502 20.438 C 5.141 20.176 4.824 19.859 4.562 19.498 C 4.193 18.99 3.977 18.34 3.865 17.302 C 3.751 16.25 3.75 14.892 3.75 13 V 11 C 3.75 9.108 3.751 7.75 3.865 6.698 C 3.977 5.66 4.193 5.01 4.562 4.502 C 4.824 4.141 5.141 3.824 5.502 3.562 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 3.955 4.061 C 3 5.375 3 7.25 3 11 V 13 C 3 16.75 3 18.625 3.955 19.939 C 4.263 20.363 4.637 20.737 5.061 21.045 C 6.375 22 8.25 22 12 22 C 15.75 22 17.625 22 18.939 21.045 C 19.363 20.737 19.737 20.363 20.045 19.939 C 21 18.625 21 16.75 21 13 V 11 C 21 7.25 21 5.375 20.045 4.061 C 19.737 3.637 19.363 3.263 18.939 2.955 C 17.625 2 15.75 2 12 2 C 8.25 2 6.375 2 5.061 2.955 C 4.637 3.263 4.263 3.637 3.955 4.061 Z M 13 7.25 C 12.586 7.25 12.25 7.586 12.25 8 C 12.25 8.414 12.586 8.75 13 8.75 H 16 C 16.414 8.75 16.75 8.414 16.75 8 C 16.75 7.586 16.414 7.25 16 7.25 H 13 Z M 8 11.25 C 7.586 11.25 7.25 11.586 7.25 12 C 7.25 12.414 7.586 12.75 8 12.75 H 16 C 16.414 12.75 16.75 12.414 16.75 12 C 16.75 11.586 16.414 11.25 16 11.25 H 8 Z M 13 15.25 C 12.586 15.25 12.25 15.586 12.25 16 C 12.25 16.414 12.586 16.75 13 16.75 H 16 C 16.414 16.75 16.75 16.414 16.75 16 C 16.75 15.586 16.414 15.25 16 15.25 H 13 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
FilesContent19.displayName = "FilesContent19";
