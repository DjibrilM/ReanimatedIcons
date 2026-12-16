"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential66.css";

/**
 * `Essential66`
 *
 * - Category: `Essential`
 * - Animation preset: `gift-unwrap`
 */
export const Essential66 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential66(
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
        <path d="M 10 2.25 C 8.481 2.25 7.25 3.481 7.25 5 C 7.25 5.45 7.358 5.875 7.55 6.25 H 4.5 C 2.705 6.25 1.25 7.705 1.25 9.5 C 1.25 10.411 1.625 11.234 2.228 11.824 C 2.213 12.181 2.222 12.527 2.232 12.949 C 2.241 13.284 2.25 13.667 2.25 14.143 V 14.17 C 2.25 15.367 2.25 16.303 2.299 17.058 C 2.349 17.824 2.452 18.458 2.683 19.042 C 3.261 20.504 4.374 21.676 5.788 22.289 C 6.357 22.536 6.973 22.646 7.711 22.698 C 8.435 22.75 9.331 22.75 10.471 22.75 H 13.529 C 14.669 22.75 15.565 22.75 16.289 22.698 C 17.027 22.646 17.643 22.536 18.212 22.289 C 19.626 21.676 20.739 20.504 21.317 19.042 C 21.548 18.458 21.651 17.824 21.701 17.058 C 21.75 16.303 21.75 15.367 21.75 14.17 V 14.114 C 21.75 13.026 21.75 12.475 21.713 11.881 C 22.35 11.288 22.75 10.441 22.75 9.5 C 22.75 7.705 21.295 6.25 19.5 6.25 H 16.45 C 16.642 5.875 16.75 5.45 16.75 5 C 16.75 3.481 15.519 2.25 14 2.25 C 13.212 2.25 12.501 2.581 12 3.113 C 11.499 2.581 10.788 2.25 10 2.25 Z M 10 3.75 C 10.69 3.75 11.25 4.31 11.25 5 V 6.25 H 10 C 9.31 6.25 8.75 5.69 8.75 5 C 8.75 4.31 9.31 3.75 10 3.75 Z M 15.25 5 C 15.25 5.69 14.69 6.25 14 6.25 H 12.75 V 5 C 12.75 4.31 13.31 3.75 14 3.75 C 14.69 3.75 15.25 4.31 15.25 5 Z M 2.75 9.5 C 2.75 8.534 3.534 7.75 4.5 7.75 H 11.25 V 11.25 H 4.5 C 4.118 11.25 3.767 11.129 3.48 10.922 C 3.036 10.603 2.75 10.085 2.75 9.5 Z M 21.25 9.5 C 21.25 8.534 20.466 7.75 19.5 7.75 H 12.75 V 11.25 H 19.5 C 19.875 11.25 20.22 11.133 20.504 10.933 C 20.957 10.616 21.25 10.092 21.25 9.5 Z M 3.726 12.657 C 3.974 12.718 4.234 12.75 4.5 12.75 H 11.25 L 11.25 21.25 H 10.5 C 9.324 21.25 8.482 21.25 7.818 21.202 C 7.161 21.155 6.735 21.065 6.385 20.913 C 5.349 20.464 4.515 19.596 4.078 18.491 C 3.929 18.113 3.841 17.655 3.796 16.96 C 3.75 16.26 3.75 15.373 3.75 14.143 C 3.75 13.544 3.739 13.128 3.73 12.796 L 3.726 12.657 Z M 12.75 12.75 L 12.75 21.25 H 13.5 C 14.676 21.25 15.518 21.25 16.182 21.202 C 16.839 21.155 17.265 21.065 17.615 20.913 C 18.651 20.464 19.485 19.596 19.922 18.491 C 20.071 18.113 20.159 17.655 20.204 16.96 C 20.25 16.26 20.25 15.373 20.25 14.143 C 20.25 13.482 20.25 13.033 20.243 12.665 C 20.004 12.72 19.755 12.75 19.5 12.75 H 12.75 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-gift-unwrap" : "ri-hidden")}
        >
        <path d="M 4.5 7 C 3.119 7 2 8.119 2 9.5 C 2 10.181 2.273 10.799 2.715 11.25 H 21.285 C 21.727 10.799 22 10.181 22 9.5 C 22 8.119 20.881 7 19.5 7 H 12 H 4.5 Z" className="ri-part ri-part-1" />
        <path d="M 12 5 C 12 3.895 12.895 3 14 3 C 15.105 3 16 3.895 16 5 C 16 6.105 15.105 7 14 7 H 12 V 5 Z" className="ri-part ri-part-2" />
        <path d="M 12 5 C 12 3.895 11.105 3 10 3 C 8.895 3 8 3.895 8 5 C 8 6.105 8.895 7 10 7 H 12 V 5 Z" className="ri-part ri-part-3" />
        <path d="M 11.25 12.75 H 2.978 L 2.981 12.871 C 2.99 13.207 3 13.608 3 14.143 C 3 16.584 3 17.804 3.381 18.766 C 3.888 20.05 4.861 21.07 6.087 21.601 C 7.005 22 8.17 22 10.5 22 H 11.25 V 12.75 Z" className="ri-part ri-part-4" />
        <path d="M 12.75 22 H 13.5 C 15.83 22 16.995 22 17.913 21.601 C 19.139 21.07 20.112 20.05 20.619 18.766 C 21 17.804 21 16.584 21 14.143 C 21 13.542 21 13.11 20.994 12.75 H 12.75 V 22 Z" className="ri-part ri-part-5" />
        </svg>
      </span>
    );
  }
);
Essential66.displayName = "Essential66";
