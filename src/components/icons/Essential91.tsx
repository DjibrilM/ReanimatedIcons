"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential91.css";

/**
 * `Essential91`
 *
 * - Category: `Essential`
 * - Animation preset: `seal-pop`
 */
export const Essential91 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential91(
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
        <path d="M 12 0.25 C 7.168 0.25 3.25 4.168 3.25 9 C 3.25 11.115 4.001 13.056 5.25 14.568 L 5.25 20.439 C 5.25 21.169 5.25 21.802 5.321 22.277 C 5.392 22.755 5.574 23.356 6.193 23.633 C 6.802 23.905 7.373 23.655 7.787 23.4 C 8.201 23.145 8.693 22.735 9.265 22.258 L 10.249 21.438 C 10.796 20.982 11.154 20.685 11.451 20.495 C 11.73 20.315 11.88 20.281 12 20.281 C 12.12 20.281 12.27 20.315 12.549 20.495 C 12.846 20.685 13.204 20.982 13.751 21.438 L 14.735 22.258 C 15.307 22.735 15.799 23.145 16.213 23.4 C 16.627 23.655 17.198 23.905 17.807 23.633 C 18.426 23.356 18.608 22.755 18.679 22.277 C 18.75 21.802 18.75 21.169 18.75 20.439 L 18.75 14.568 C 19.999 13.056 20.75 11.115 20.75 9 C 20.75 4.168 16.832 0.25 12 0.25 Z M 4.75 9 C 4.75 4.996 7.996 1.75 12 1.75 C 16.004 1.75 19.25 4.996 19.25 9 C 19.25 10.839 18.566 12.517 17.438 13.795 C 16.108 15.302 14.165 16.25 12 16.25 C 9.835 16.25 7.892 15.302 6.563 13.796 C 5.434 12.517 4.75 10.839 4.75 9 Z M 6.804 22.056 C 6.752 21.706 6.75 21.187 6.75 20.379 V 16.001 C 8.212 17.099 10.03 17.75 12 17.75 C 13.97 17.75 15.788 17.099 17.25 16.001 V 20.379 C 17.25 21.187 17.248 21.706 17.196 22.056 C 17.186 22.124 17.175 22.176 17.165 22.214 C 17.125 22.195 17.07 22.167 17 22.123 C 16.689 21.932 16.28 21.593 15.65 21.068 L 14.677 20.257 C 14.174 19.838 13.744 19.48 13.359 19.232 C 12.948 18.968 12.514 18.781 12 18.781 C 11.486 18.781 11.052 18.968 10.641 19.232 C 10.256 19.48 9.826 19.838 9.323 20.257 L 8.35 21.068 C 7.72 21.593 7.311 21.932 7 22.123 C 6.93 22.167 6.875 22.195 6.835 22.214 C 6.825 22.176 6.814 22.124 6.804 22.056 Z M 17.128 22.317 C 17.128 22.317 17.13 22.313 17.134 22.307 C 17.131 22.315 17.128 22.318 17.128 22.317 Z M 17.257 22.249 C 17.263 22.249 17.266 22.25 17.266 22.25 C 17.267 22.25 17.264 22.25 17.257 22.249 Z M 6.734 22.25 C 6.734 22.25 6.737 22.249 6.743 22.249 C 6.736 22.25 6.733 22.25 6.734 22.25 Z M 6.872 22.317 C 6.872 22.317 6.87 22.313 6.866 22.307 C 6.866 22.308 6.867 22.309 6.867 22.31 C 6.87 22.316 6.872 22.318 6.872 22.317 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-seal-pop" : "ri-hidden")}
        >
        <path d="M 19.5 8.5 C 19.5 12.642 16.142 16 12 16 C 7.858 16 4.5 12.642 4.5 8.5 C 4.5 4.358 7.858 1 12 1 C 16.142 1 19.5 4.358 19.5 8.5 Z" className="ri-part ri-part-1" />
        <path d="M 18 15.208 C 16.408 16.633 14.305 17.5 12 17.5 C 9.695 17.5 7.592 16.633 6 15.208 V 19.879 C 6 21.443 6 22.225 6.499 22.448 C 6.998 22.671 7.609 22.162 8.83 21.144 L 9.769 20.362 C 10.833 19.474 11.366 19.031 12 19.031 C 12.634 19.031 13.167 19.474 14.231 20.362 L 15.17 21.144 C 16.391 22.162 17.002 22.671 17.501 22.448 C 18 22.225 18 21.443 18 19.879 V 15.208 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Essential91.displayName = "Essential91";
