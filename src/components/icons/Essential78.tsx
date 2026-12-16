"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential78.css";

/**
 * `Essential78`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential78 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential78(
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
        <path d="M 9.911 4.314 C 7.425 4.269 4.991 5.424 3.468 7.549 C 3.246 7.859 3.026 8.24 2.645 8.899 L 2.618 8.946 C 2.614 8.953 2.61 8.96 2.606 8.967 C 2.561 9.046 2.514 9.127 2.477 9.207 C 2.133 9.967 2.374 10.865 3.052 11.352 C 3.123 11.403 3.205 11.45 3.284 11.495 C 3.291 11.499 3.298 11.503 3.305 11.507 L 9.475 15.07 L 5.85 21.349 C 5.643 21.707 5.766 22.166 6.125 22.373 C 6.483 22.58 6.942 22.457 7.149 22.099 L 10.774 15.82 L 16.945 19.382 C 16.951 19.386 16.959 19.39 16.966 19.394 C 17.044 19.44 17.126 19.487 17.206 19.523 C 17.966 19.868 18.864 19.627 19.35 18.949 C 19.401 18.877 19.448 18.796 19.494 18.717 C 19.498 18.71 19.502 18.703 19.506 18.696 L 19.533 18.649 C 19.914 17.99 20.134 17.609 20.291 17.262 C 21.37 14.88 21.153 12.193 19.87 10.063 L 19.979 9.876 C 21.566 7.126 20.624 3.609 17.874 2.021 C 15.124 0.433 11.607 1.376 10.019 4.126 L 9.911 4.314 Z M 11.548 4.52 C 12.028 4.633 12.503 4.794 12.966 5.004 C 13.313 5.161 13.694 5.381 14.353 5.762 L 16.396 6.941 C 17.055 7.322 17.436 7.542 17.746 7.764 C 18.159 8.059 18.535 8.39 18.873 8.749 C 19.763 6.782 19.033 4.422 17.124 3.32 C 15.215 2.218 12.806 2.765 11.548 4.52 Z M 10.271 5.833 C 8.134 5.66 5.994 6.599 4.687 8.423 C 4.514 8.665 4.333 8.977 3.917 9.696 C 3.887 9.748 3.869 9.78 3.856 9.804 C 3.847 9.819 3.843 9.827 3.843 9.827 C 3.795 9.935 3.829 10.062 3.925 10.132 C 3.925 10.132 3.933 10.137 3.948 10.146 C 3.971 10.16 4.002 10.178 4.055 10.208 L 10.875 14.146 L 17.695 18.083 C 17.747 18.114 17.778 18.132 17.802 18.145 C 17.816 18.153 17.823 18.156 17.825 18.157 C 17.934 18.206 18.062 18.172 18.131 18.075 C 18.129 18.078 18.131 18.075 18.144 18.053 C 18.159 18.03 18.177 17.998 18.207 17.946 C 18.622 17.227 18.802 16.914 18.925 16.643 C 19.852 14.596 19.593 12.269 18.369 10.503 C 17.971 9.927 17.469 9.411 16.872 8.983 C 16.63 8.81 16.318 8.628 15.599 8.213 L 13.65 7.088 C 12.931 6.673 12.618 6.493 12.347 6.37 C 11.674 6.066 10.973 5.889 10.271 5.833 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 10.481 4.433 C 12.069 1.682 15.585 0.74 18.335 2.328 C 21.086 3.916 22.028 7.432 20.44 10.183 L 20.332 10.37 C 21.614 12.5 21.832 15.186 20.752 17.568 C 20.595 17.915 20.375 18.296 19.995 18.956 L 19.955 19.023 C 19.91 19.102 19.863 19.184 19.812 19.255 C 19.326 19.934 18.427 20.174 17.667 19.83 C 17.587 19.794 17.506 19.747 17.427 19.701 L 11.236 16.126 L 7.611 22.405 C 7.403 22.764 6.945 22.887 6.586 22.68 C 6.227 22.473 6.104 22.014 6.312 21.655 L 9.937 15.376 L 3.745 11.802 C 3.666 11.757 3.585 11.709 3.513 11.658 C 2.835 11.172 2.594 10.274 2.939 9.514 C 2.975 9.434 3.022 9.352 3.068 9.274 L 3.107 9.206 C 3.487 8.546 3.707 8.165 3.93 7.856 C 5.453 5.73 7.887 4.576 10.372 4.621 L 10.481 4.433 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential78.displayName = "Essential78";
