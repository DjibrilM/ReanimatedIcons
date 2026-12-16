"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Call4.css";

/**
 * CallMissed (`Call4`)
 *
 * - Category: `Call`
 * - Animation preset: `mute-shake`
 */
export const Call4 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Call4(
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
        <path d="M 8.112 2.975 C 7.06 2.008 5.443 2.008 4.391 2.975 C 4.347 3.015 4.301 3.061 4.242 3.12 L 3.344 4.018 C 2.441 4.921 2.062 6.223 2.339 7.47 C 3.911 14.544 9.436 20.068 16.509 21.64 C 17.756 21.917 19.058 21.538 19.961 20.635 L 20.859 19.737 C 20.918 19.678 20.964 19.632 21.004 19.589 C 21.971 18.536 21.971 16.919 21.004 15.867 C 20.964 15.824 20.918 15.778 20.859 15.718 L 19.389 14.249 C 18.369 13.229 16.829 12.937 15.506 13.514 C 14.749 13.844 13.867 13.677 13.283 13.093 L 10.886 10.696 C 10.302 10.112 10.135 9.23 10.465 8.473 C 11.042 7.15 10.75 5.61 9.73 4.59 L 8.261 3.12 C 8.201 3.061 8.155 3.015 8.112 2.975 Z M 5.405 4.08 C 5.884 3.64 6.619 3.64 7.097 4.08 C 7.113 4.095 7.135 4.116 7.211 4.192 L 8.669 5.65 C 9.253 6.234 9.42 7.116 9.09 7.873 C 8.514 9.196 8.806 10.736 9.826 11.757 L 12.223 14.153 C 13.243 15.173 14.783 15.465 16.106 14.889 C 16.863 14.559 17.745 14.726 18.329 15.31 L 19.787 16.768 C 19.863 16.844 19.884 16.866 19.9 16.882 C 20.339 17.36 20.339 18.095 19.9 18.574 C 19.884 18.59 19.863 18.612 19.787 18.688 L 18.901 19.574 C 18.36 20.115 17.581 20.342 16.835 20.176 C 10.329 18.73 5.249 13.65 3.803 7.144 C 3.637 6.398 3.864 5.619 4.405 5.079 L 5.291 4.192 C 5.367 4.116 5.389 4.095 5.405 4.08 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 20.895 3.652 C 21.187 3.359 21.187 2.884 20.895 2.591 C 20.602 2.298 20.127 2.298 19.834 2.591 L 18.243 4.182 L 16.652 2.591 C 16.359 2.298 15.884 2.298 15.591 2.591 C 15.298 2.884 15.298 3.359 15.591 3.652 L 17.182 5.243 L 15.591 6.834 C 15.298 7.127 15.298 7.601 15.591 7.894 C 15.884 8.187 16.359 8.187 16.652 7.894 L 18.243 6.303 L 19.834 7.894 C 20.127 8.187 20.602 8.187 20.895 7.894 C 21.187 7.601 21.187 7.127 20.895 6.834 L 19.304 5.243 L 20.895 3.652 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-mute-shake" : "ri-hidden")}
        >
        <path d="M 8.112 2.975 C 7.06 2.008 5.443 2.008 4.391 2.975 C 4.347 3.015 4.301 3.061 4.242 3.12 L 3.344 4.018 C 2.441 4.921 2.062 6.223 2.339 7.47 C 3.911 14.544 9.436 20.068 16.509 21.64 C 17.756 21.917 19.058 21.538 19.961 20.635 L 20.859 19.737 C 20.918 19.678 20.964 19.632 21.004 19.589 C 21.971 18.536 21.971 16.919 21.004 15.867 C 20.964 15.824 20.918 15.778 20.859 15.718 L 19.389 14.249 C 18.369 13.229 16.829 12.937 15.506 13.514 C 14.749 13.844 13.867 13.677 13.283 13.093 L 10.886 10.696 C 10.302 10.112 10.135 9.23 10.465 8.473 C 11.042 7.15 10.75 5.61 9.73 4.59 L 8.261 3.12 C 8.201 3.061 8.155 3.015 8.112 2.975 Z" className="ri-part ri-part-1" />
        <path d="M 20.895 3.652 C 21.187 3.359 21.187 2.884 20.895 2.591 C 20.602 2.298 20.127 2.298 19.834 2.591 L 18.243 4.182 L 16.652 2.591 C 16.359 2.298 15.884 2.298 15.591 2.591 C 15.298 2.884 15.298 3.359 15.591 3.652 L 17.182 5.243 L 15.591 6.834 C 15.298 7.127 15.298 7.601 15.591 7.894 C 15.884 8.187 16.359 8.187 16.652 7.894 L 18.243 6.303 L 19.834 7.894 C 20.127 8.187 20.602 8.187 20.895 7.894 C 21.187 7.601 21.187 7.127 20.895 6.834 L 19.304 5.243 L 20.895 3.652 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Call4.displayName = "Call4";
