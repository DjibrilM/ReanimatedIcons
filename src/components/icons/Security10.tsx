"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security10.css";

/**
 * `Security10`
 *
 * - Category: `Security`
 * - Animation preset: `lock-snap`
 */
export const Security10 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security10(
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
        <path d="M 12.75 13 C 12.75 12.586 12.414 12.25 12 12.25 C 11.586 12.25 11.25 12.586 11.25 13 V 17 C 11.25 17.414 11.586 17.75 12 17.75 C 12.414 17.75 12.75 17.414 12.75 17 V 13 Z" />
        <path d="M 12 1.25 C 8.824 1.25 6.25 3.824 6.25 7 V 7.523 L 6.223 7.531 C 4.473 8.1 3.1 9.473 2.531 11.223 C 2.249 12.091 2.25 13.132 2.25 14.838 V 15.162 C 2.25 16.868 2.249 17.909 2.531 18.777 C 3.1 20.527 4.473 21.9 6.223 22.469 C 7.091 22.75 8.132 22.75 9.838 22.75 H 14.162 C 15.868 22.75 16.909 22.75 17.777 22.469 C 19.527 21.9 20.9 20.527 21.468 18.777 C 21.75 17.909 21.75 16.868 21.75 15.162 V 14.838 C 21.75 13.132 21.75 12.091 21.468 11.223 C 20.9 9.473 19.527 8.1 17.777 7.531 C 16.909 7.25 15.868 7.25 14.162 7.25 L 9.916 7.25 C 9.037 7.25 8.335 7.25 7.75 7.283 V 7 C 7.75 4.653 9.653 2.75 12 2.75 C 12.958 2.75 13.84 3.066 14.55 3.6 C 14.881 3.848 15.351 3.782 15.6 3.451 C 15.849 3.119 15.782 2.649 15.451 2.4 C 14.49 1.678 13.294 1.25 12 1.25 Z M 14 8.75 C 15.92 8.75 16.702 8.759 17.313 8.958 C 18.607 9.378 19.622 10.393 20.042 11.687 C 20.241 12.298 20.25 13.08 20.25 15 C 20.25 16.92 20.241 17.702 20.042 18.313 C 19.622 19.607 18.607 20.622 17.313 21.042 C 16.702 21.241 15.92 21.25 14 21.25 H 10 C 8.08 21.25 7.298 21.241 6.687 21.042 C 5.393 20.622 4.378 19.607 3.958 18.313 C 3.759 17.702 3.75 16.92 3.75 15 C 3.75 13.08 3.759 12.298 3.958 11.687 C 4.378 10.393 5.393 9.378 6.687 8.958 C 6.817 8.916 6.959 8.881 7.125 8.853 C 7.722 8.753 8.528 8.75 10 8.75 H 14 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-lock-snap" : "ri-hidden")}
        >
        <g className="ri-lock-shackle">
          <path d="M 6.25 7 C 6.25 3.824 8.824 1.25 12 1.25 C 13.294 1.25 14.49 1.678 15.451 2.4 C 15.782 2.649 15.849 3.119 15.6 3.451 C 15.351 3.782 14.881 3.848 14.55 3.6 C 13.84 3.066 12.958 2.75 12 2.75 C 9.653 2.75 7.75 4.653 7.75 7 V 8.034 C 8.32 8 9.035 8 10 8 H 14 C 15.442 8 16.325 8 17 8.114 C 17.196 8.147 17.375 8.19 17.545 8.245 C 19.067 8.739 20.261 9.933 20.755 11.455 C 21 12.208 21 13.139 21 15 C 21 16.861 21 17.792 20.755 18.545 C 20.261 20.067 19.067 21.261 17.545 21.755 C 16.792 22 15.861 22 14 22 H 10 C 8.139 22 7.208 22 6.455 21.755 C 4.933 21.261 3.739 20.067 3.245 18.545 C 3 17.792 3 16.861 3 15 C 3 13.139 3 12.208 3.245 11.455 C 3.72 9.993 4.839 8.835 6.275 8.307 C 6.259 8.245 6.25 8.181 6.25 8.114 V 7 Z M 12 12.25 C 12.414 12.25 12.75 12.586 12.75 13 V 17 C 12.75 17.414 12.414 17.75 12 17.75 C 11.586 17.75 11.25 17.414 11.25 17 V 13 C 11.25 12.586 11.586 12.25 12 12.25 Z" fillRule="evenodd" clipRule="evenodd" />
        </g>
        <g className="ri-lock-body">
          <path d="M 6.25 7 C 6.25 3.824 8.824 1.25 12 1.25 C 13.294 1.25 14.49 1.678 15.451 2.4 C 15.782 2.649 15.849 3.119 15.6 3.451 C 15.351 3.782 14.881 3.848 14.55 3.6 C 13.84 3.066 12.958 2.75 12 2.75 C 9.653 2.75 7.75 4.653 7.75 7 V 8.034 C 8.32 8 9.035 8 10 8 H 14 C 15.442 8 16.325 8 17 8.114 C 17.196 8.147 17.375 8.19 17.545 8.245 C 19.067 8.739 20.261 9.933 20.755 11.455 C 21 12.208 21 13.139 21 15 C 21 16.861 21 17.792 20.755 18.545 C 20.261 20.067 19.067 21.261 17.545 21.755 C 16.792 22 15.861 22 14 22 H 10 C 8.139 22 7.208 22 6.455 21.755 C 4.933 21.261 3.739 20.067 3.245 18.545 C 3 17.792 3 16.861 3 15 C 3 13.139 3 12.208 3.245 11.455 C 3.72 9.993 4.839 8.835 6.275 8.307 C 6.259 8.245 6.25 8.181 6.25 8.114 V 7 Z M 12 12.25 C 12.414 12.25 12.75 12.586 12.75 13 V 17 C 12.75 17.414 12.414 17.75 12 17.75 C 11.586 17.75 11.25 17.414 11.25 17 V 13 C 11.25 12.586 11.586 12.25 12 12.25 Z" fillRule="evenodd" clipRule="evenodd" />
        </g>
        </svg>
      </span>
    );
  }
);
Security10.displayName = "Security10";
