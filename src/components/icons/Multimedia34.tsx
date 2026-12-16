"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia34.css";

/**
 * `Multimedia34`
 *
 * - Category: `Multimedia`
 * - Animation preset: `music-bob`
 */
export const Multimedia34 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia34(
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
          className={cn("ri-layer", isActive ? "ri-hidden" : "ri-visible")}
        >
        <path d="M 13.421 3.286 C 12.087 3.068 10.793 3.852 10.367 5.134 C 10.281 5.393 10.253 5.673 10.241 5.966 C 10.229 6.258 10.233 6.624 10.236 7.075 L 10.237 7.15 C 10.239 7.337 10.24 7.5 10.25 7.651 L 10.25 15.148 C 9.623 14.677 8.844 14.398 8 14.398 C 5.929 14.398 4.25 16.077 4.25 18.148 C 4.25 20.219 5.929 21.898 8 21.898 C 10.071 21.898 11.75 20.219 11.75 18.148 L 11.75 9.902 C 11.819 9.94 11.892 9.979 11.97 10.021 L 15.352 11.84 C 15.75 12.054 16.073 12.227 16.337 12.353 C 16.602 12.479 16.864 12.585 17.134 12.629 C 18.458 12.847 19.746 12.077 20.182 10.808 C 20.271 10.549 20.302 10.268 20.316 9.974 C 20.33 9.682 20.33 9.316 20.33 8.864 L 20.33 8.788 C 20.331 8.472 20.331 8.224 20.289 7.988 C 20.172 7.317 19.811 6.714 19.275 6.294 C 19.086 6.147 18.867 6.03 18.588 5.881 L 15.201 4.07 C 14.803 3.858 14.48 3.685 14.216 3.561 C 13.951 3.435 13.69 3.33 13.421 3.286 Z M 11.74 6.026 C 11.747 6.066 11.75 6.106 11.75 6.148 V 7.598 C 11.753 7.625 11.756 7.648 11.76 7.669 C 11.814 7.971 11.978 8.243 12.22 8.432 C 12.292 8.488 12.385 8.541 12.729 8.726 L 16.045 10.509 C 16.464 10.735 16.754 10.89 16.981 10.998 C 17.21 11.107 17.319 11.139 17.378 11.149 C 17.98 11.248 18.565 10.898 18.763 10.321 C 18.782 10.265 18.805 10.154 18.818 9.9 C 18.83 9.65 18.83 9.32 18.83 8.844 C 18.83 8.445 18.828 8.337 18.812 8.246 C 18.759 7.941 18.594 7.667 18.351 7.476 C 18.277 7.419 18.183 7.365 17.831 7.177 L 14.511 5.403 C 14.092 5.179 13.802 5.024 13.575 4.917 C 13.346 4.808 13.237 4.776 13.179 4.767 C 12.573 4.668 11.984 5.024 11.791 5.607 C 11.772 5.663 11.75 5.773 11.74 6.026 Z M 8 15.898 C 9.243 15.898 10.25 16.905 10.25 18.148 C 10.25 19.391 9.243 20.398 8 20.398 C 6.757 20.398 5.75 19.391 5.75 18.148 C 5.75 16.905 6.757 15.898 8 15.898 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-music-bob" : "ri-hidden")}
        >
        <path d="M 13.421 3.286 C 12.087 3.068 10.793 3.852 10.367 5.134 C 10.281 5.393 10.253 5.673 10.241 5.966 C 10.23 6.258 10.233 6.624 10.237 7.075 L 10.237 7.15 C 10.239 7.337 10.24 7.5 10.25 7.651 L 10.25 15.148 C 9.623 14.677 8.844 14.398 8 14.398 C 5.929 14.398 4.25 16.077 4.25 18.148 C 4.25 20.219 5.929 21.898 8 21.898 C 10.071 21.898 11.75 20.219 11.75 18.148 L 11.75 9.902 C 11.819 9.94 11.892 9.979 11.97 10.021 L 15.352 11.84 C 15.75 12.054 16.073 12.227 16.337 12.353 C 16.602 12.479 16.864 12.585 17.134 12.629 C 18.459 12.847 19.746 12.077 20.182 10.808 C 20.271 10.549 20.302 10.268 20.316 9.974 C 20.331 9.682 20.331 9.316 20.331 8.864 L 20.331 8.788 C 20.331 8.472 20.331 8.224 20.29 7.988 C 20.172 7.317 19.811 6.714 19.275 6.294 C 19.086 6.147 18.867 6.03 18.588 5.881 L 15.201 4.07 C 14.803 3.858 14.48 3.685 14.216 3.561 C 13.951 3.435 13.69 3.33 13.421 3.286 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Multimedia34.displayName = "Multimedia34";
