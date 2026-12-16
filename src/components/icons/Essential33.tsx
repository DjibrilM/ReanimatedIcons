"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential33.css";

/**
 * `Essential33`
 *
 * - Category: `Essential`
 * - Animation preset: `pie-wedge`
 */
export const Essential33 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential33(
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
        <path d="M 17.731 1.491 C 16.535 0.996 15.375 1.305 14.549 2.034 C 13.743 2.747 13.25 3.855 13.25 5.033 V 5.999 C 13.25 8.898 15.601 11.249 18.5 11.249 H 19.466 C 20.643 11.249 21.752 10.756 22.464 9.95 C 23.194 9.124 23.503 7.963 23.008 6.768 C 22.518 5.585 21.8 4.51 20.894 3.604 C 19.989 2.699 18.914 1.981 17.731 1.491 Z M 14.75 5.033 C 14.75 4.259 15.078 3.569 15.542 3.158 C 15.988 2.765 16.549 2.625 17.157 2.877 C 18.158 3.291 19.068 3.899 19.834 4.665 C 20.6 5.431 21.207 6.341 21.622 7.342 C 21.874 7.949 21.734 8.511 21.34 8.956 C 20.93 9.421 20.24 9.749 19.466 9.749 H 18.5 C 16.429 9.749 14.75 8.07 14.75 5.999 V 5.033 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 11.75 6.499 C 11.75 5.039 10.513 3.613 8.851 3.988 C 7.691 4.251 6.582 4.724 5.583 5.392 C 3.98 6.463 2.73 7.986 1.992 9.768 C 1.254 11.549 1.061 13.51 1.437 15.401 C 1.814 17.292 2.742 19.029 4.106 20.393 C 5.469 21.757 7.207 22.685 9.098 23.061 C 10.989 23.438 12.95 23.244 14.731 22.507 C 16.513 21.769 18.035 20.519 19.107 18.916 C 19.774 17.916 20.248 16.808 20.51 15.648 C 20.886 13.985 19.459 12.749 18 12.749 H 16 C 13.653 12.749 11.75 10.846 11.75 8.499 V 6.499 Z M 9.182 5.452 C 9.674 5.34 10.25 5.749 10.25 6.499 V 8.499 C 10.25 11.674 12.824 14.249 16 14.249 H 18 C 18.75 14.249 19.158 14.824 19.047 15.317 C 18.825 16.299 18.425 17.237 17.86 18.082 C 16.953 19.439 15.665 20.496 14.157 21.121 C 12.65 21.745 10.991 21.909 9.391 21.59 C 7.79 21.272 6.32 20.486 5.166 19.332 C 4.013 18.179 3.227 16.709 2.909 15.108 C 2.59 13.508 2.754 11.849 3.378 10.342 C 4.002 8.834 5.06 7.546 6.417 6.639 C 7.262 6.074 8.2 5.673 9.182 5.452 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-pie-wedge" : "ri-hidden")}
        >
        <path d="M 18 13.499 C 19.105 13.499 20.022 14.405 19.779 15.482 C 19.537 16.553 19.099 17.577 18.483 18.499 C 17.494 19.979 16.089 21.133 14.444 21.814 C 12.8 22.495 10.99 22.673 9.244 22.326 C 7.498 21.979 5.895 21.121 4.636 19.863 C 3.377 18.604 2.52 17 2.173 15.255 C 1.826 13.509 2.004 11.699 2.685 10.055 C 3.366 8.41 4.52 7.005 6 6.016 C 6.922 5.399 7.945 4.962 9.016 4.72 C 10.094 4.477 11 5.394 11 6.499 V 8.499 C 11 11.26 13.239 13.499 16 13.499 H 18 Z" className="ri-part ri-part-1" />
        <path d="M 14 5.033 C 14 3.081 15.641 1.437 17.444 2.184 C 18.536 2.636 19.528 3.299 20.364 4.135 C 21.2 4.971 21.863 5.963 22.315 7.055 C 23.062 8.858 21.418 10.499 19.466 10.499 H 18.5 C 16.015 10.499 14 8.484 14 5.999 V 5.033 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Essential33.displayName = "Essential33";
