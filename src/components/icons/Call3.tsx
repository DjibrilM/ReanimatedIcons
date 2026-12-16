"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Call3.css";

/**
 * CallOutgoing (`Call3`)
 *
 * - Category: `Call`
 * - Animation preset: `call-ring`
 */
export const Call3 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Call3(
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
        <path d="M 14.303 5.235 C 14.369 5.235 14.399 5.235 14.425 5.236 C 16.724 5.269 18.581 7.125 18.614 9.424 C 18.614 9.453 18.614 9.489 18.614 9.576 V 10.142 C 18.614 10.556 18.95 10.892 19.364 10.892 C 19.778 10.892 20.114 10.556 20.114 10.142 V 9.569 C 20.114 9.491 20.114 9.444 20.113 9.403 C 20.069 6.292 17.557 3.78 14.446 3.736 C 14.405 3.735 14.358 3.735 14.28 3.735 H 13.707 C 13.293 3.735 12.957 4.071 12.957 4.485 C 12.957 4.899 13.293 5.235 13.707 5.235 H 14.273 C 14.284 5.235 14.294 5.235 14.303 5.235 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-call-ring" : "ri-hidden")}
        >
        <g className="ri-main-shape">
          <path d="M 8.112 2.975 C 7.06 2.008 5.443 2.008 4.391 2.975 C 4.347 3.015 4.301 3.061 4.242 3.12 L 3.344 4.018 C 2.441 4.921 2.062 6.223 2.339 7.47 C 3.911 14.544 9.436 20.068 16.509 21.64 C 17.756 21.917 19.058 21.538 19.961 20.635 L 20.859 19.737 C 20.918 19.678 20.964 19.632 21.004 19.589 C 21.971 18.536 21.971 16.919 21.004 15.867 C 20.964 15.824 20.918 15.778 20.859 15.718 L 19.389 14.249 C 18.369 13.229 16.829 12.937 15.506 13.514 C 14.749 13.844 13.867 13.677 13.283 13.093 L 10.886 10.696 C 10.302 10.112 10.135 9.23 10.465 8.473 C 11.042 7.15 10.75 5.61 9.73 4.59 L 8.261 3.12 C 8.201 3.061 8.155 3.015 8.112 2.975 Z" />
          <path d="M 14.273 5.235 C 14.36 5.235 14.396 5.235 14.425 5.236 C 16.724 5.269 18.581 7.125 18.614 9.424 C 18.614 9.453 18.614 9.489 18.614 9.576 V 10.142 C 18.614 10.556 18.95 10.892 19.364 10.892 C 19.778 10.892 20.114 10.556 20.114 10.142 V 9.569 C 20.114 9.491 20.114 9.444 20.113 9.403 C 20.069 6.292 17.557 3.78 14.446 3.736 C 14.405 3.735 14.358 3.735 14.28 3.735 H 13.707 C 13.293 3.735 12.957 4.071 12.957 4.485 C 12.957 4.899 13.293 5.235 13.707 5.235 H 14.273 Z" />
        </g>
        <path d="M14.5 4.2C16.9 4.7 18.8 6.6 19.3 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="ri-ring-wave-1" />
        <path d="M15.4 1.4C19.1 2.2 21.8 4.9 22.6 8.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="ri-ring-wave-2" />
        </svg>
      </span>
    );
  }
);
Call3.displayName = "Call3";
