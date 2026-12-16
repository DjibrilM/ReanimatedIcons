"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential69.css";

/**
 * `Essential69`
 *
 * - Category: `Essential`
 * - Animation preset: `gear-spin`
 */
export const Essential69 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential69(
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
        <path d="M 14.708 3.055 C 15.323 2.75 16.045 2.659 16.76 2.85 C 18.316 3.267 19.24 4.867 18.823 6.422 L 16.45 15.277 C 16.033 16.833 14.434 17.756 12.878 17.339 C 11.322 16.922 10.399 15.323 10.816 13.767 L 11.765 10.225 C 11.872 9.825 11.634 9.414 11.234 9.307 C 10.834 9.2 10.423 9.437 10.316 9.837 L 9.367 13.379 C 8.735 15.735 10.134 18.157 12.49 18.788 C 14.846 19.419 17.268 18.021 17.899 15.665 L 20.272 6.811 C 20.903 4.455 19.505 2.033 17.149 1.401 C 16.067 1.112 14.97 1.25 14.041 1.712 C 13.471 1.995 12.963 2.401 12.558 2.905 C 12.299 3.228 12.351 3.7 12.674 3.959 C 12.997 4.219 13.469 4.167 13.728 3.844 C 13.995 3.511 14.331 3.243 14.708 3.055 Z" />
        <path d="M 8.223 9.276 C 8.64 7.72 10.239 6.797 11.795 7.214 C 13.351 7.631 14.274 9.23 13.858 10.786 L 12.909 14.328 C 12.801 14.728 13.039 15.139 13.439 15.246 C 13.839 15.354 14.25 15.116 14.357 14.716 L 15.306 11.174 C 15.938 8.818 14.54 6.396 12.183 5.765 C 9.827 5.134 7.405 6.532 6.774 8.888 L 4.402 17.742 C 3.77 20.099 5.169 22.52 7.525 23.152 C 8.606 23.441 9.703 23.303 10.633 22.841 C 11.202 22.558 11.71 22.152 12.115 21.648 C 12.374 21.325 12.322 20.853 11.999 20.594 C 11.676 20.335 11.204 20.386 10.945 20.71 C 10.678 21.042 10.343 21.31 9.965 21.498 C 9.35 21.803 8.628 21.894 7.913 21.703 C 6.357 21.286 5.434 19.687 5.85 18.131 L 8.223 9.276 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-gear-spin" : "ri-hidden")}
        >
        <path d="M 14.708 3.055 C 15.323 2.75 16.045 2.659 16.76 2.85 C 18.316 3.267 19.24 4.867 18.823 6.422 L 16.45 15.277 C 16.033 16.833 14.434 17.756 12.878 17.339 C 11.322 16.922 10.399 15.323 10.816 13.767 L 11.765 10.225 C 11.872 9.825 11.634 9.414 11.234 9.307 C 10.834 9.2 10.423 9.437 10.316 9.837 L 9.367 13.379 C 8.735 15.735 10.134 18.157 12.49 18.788 C 14.846 19.419 17.268 18.021 17.899 15.665 L 20.272 6.811 C 20.903 4.455 19.505 2.033 17.149 1.401 C 16.067 1.112 14.97 1.25 14.041 1.712 C 13.471 1.995 12.963 2.401 12.558 2.905 C 12.299 3.228 12.351 3.7 12.674 3.959 C 12.997 4.219 13.469 4.167 13.728 3.844 C 13.995 3.511 14.331 3.243 14.708 3.055 Z" className="ri-part ri-part-1" />
        <path d="M 8.223 9.276 C 8.64 7.72 10.239 6.797 11.795 7.214 C 13.351 7.631 14.274 9.23 13.858 10.786 L 12.909 14.328 C 12.801 14.728 13.039 15.139 13.439 15.246 C 13.839 15.354 14.25 15.116 14.357 14.716 L 15.306 11.174 C 15.938 8.818 14.54 6.396 12.183 5.765 C 9.827 5.134 7.405 6.532 6.774 8.888 L 4.402 17.742 C 3.77 20.099 5.169 22.52 7.525 23.152 C 8.606 23.441 9.703 23.303 10.633 22.841 C 11.202 22.558 11.71 22.152 12.115 21.648 C 12.374 21.325 12.322 20.853 11.999 20.594 C 11.676 20.335 11.204 20.386 10.945 20.71 C 10.678 21.042 10.343 21.31 9.965 21.498 C 9.35 21.803 8.628 21.894 7.913 21.703 C 6.357 21.286 5.434 19.687 5.85 18.131 L 8.223 9.276 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Essential69.displayName = "Essential69";
