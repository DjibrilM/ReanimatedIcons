"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential8.css";

/**
 * Home1 (`Essential8`)
 *
 * - Category: `Essential`
 * - Animation preset: `home-door`
 */
export const Essential8 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential8(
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
          className={cn("ri-layer", isActive ? "ri-outline-drain ri-sway-sync" : "ri-visible")}
        >
        <path d="M 12.211 1.254 C 12.07 1.249 11.93 1.249 11.789 1.254 C 10.862 1.288 10.027 1.603 9.111 2.128 C 8.219 2.64 7.192 3.386 5.888 4.333 L 5.817 4.385 C 4.514 5.331 3.487 6.078 2.725 6.768 C 1.942 7.477 1.384 8.174 1.065 9.045 C 1.017 9.177 0.974 9.311 0.935 9.446 C 0.681 10.339 0.723 11.23 0.939 12.263 C 1.15 13.27 1.542 14.478 2.04 16.01 L 3.775 21.348 C 4.149 22.499 5.221 23.278 6.431 23.278 C 7.973 23.278 9.223 22.028 9.223 20.485 V 17.736 C 9.223 17.092 9.746 16.57 10.39 16.57 H 13.61 C 14.254 16.57 14.777 17.092 14.777 17.736 V 20.485 C 14.777 22.028 16.027 23.278 17.569 23.278 C 18.779 23.278 19.851 22.499 20.225 21.348 L 21.96 16.01 C 22.458 14.478 22.85 13.27 23.061 12.263 C 23.277 11.23 23.319 10.339 23.065 9.446 C 23.026 9.311 22.983 9.177 22.935 9.045 C 22.616 8.174 22.058 7.477 21.276 6.768 C 20.513 6.078 19.486 5.331 18.183 4.385 L 18.112 4.333 C 16.808 3.386 15.781 2.64 14.889 2.128 C 13.973 1.603 13.138 1.288 12.211 1.254 Z M 11.844 2.753 C 11.948 2.749 12.052 2.749 12.156 2.753 C 12.751 2.775 13.344 2.972 14.143 3.429 C 14.957 3.896 15.919 4.594 17.266 5.572 C 18.612 6.551 19.573 7.25 20.268 7.88 C 20.951 8.498 21.321 9.001 21.526 9.561 C 21.562 9.658 21.594 9.757 21.622 9.857 C 21.785 10.43 21.781 11.055 21.593 11.956 C 21.401 12.874 21.034 14.005 20.52 15.588 L 18.799 20.885 C 18.626 21.417 18.129 21.778 17.569 21.778 C 16.855 21.778 16.277 21.199 16.277 20.485 V 17.736 C 16.277 16.264 15.083 15.07 13.61 15.07 H 10.39 C 8.917 15.07 7.723 16.264 7.723 17.736 V 20.485 C 7.723 21.199 7.145 21.778 6.431 21.778 C 5.871 21.778 5.374 21.417 5.201 20.885 L 3.48 15.588 C 2.966 14.005 2.6 12.874 2.407 11.956 C 2.219 11.055 2.215 10.43 2.378 9.857 C 2.406 9.757 2.438 9.658 2.474 9.561 C 2.679 9.001 3.049 8.498 3.732 7.88 C 4.427 7.25 5.388 6.551 6.735 5.572 C 8.081 4.594 9.043 3.896 9.857 3.429 C 10.656 2.972 11.249 2.775 11.844 2.753 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-home-door" : "ri-hidden")}
        >
        <path d="M 6.294 4.966 C 8.96 3.028 10.294 2.059 11.817 2.003 C 11.939 1.999 12.061 1.999 12.183 2.003 C 13.706 2.059 15.04 3.028 17.706 4.966 C 20.373 6.903 21.707 7.872 22.23 9.303 C 22.272 9.418 22.31 9.534 22.344 9.652 C 22.761 11.117 22.252 12.685 21.233 15.82 L 19.512 21.116 C 19.239 21.958 18.454 22.528 17.569 22.528 C 16.441 22.528 15.527 21.613 15.527 20.485 V 17.736 C 15.527 16.678 14.669 15.82 13.61 15.82 H 10.39 C 9.331 15.82 8.473 16.678 8.473 17.736 V 20.485 C 8.473 21.613 7.559 22.528 6.431 22.528 C 5.546 22.528 4.761 21.958 4.488 21.116 L 2.767 15.82 C 1.748 12.685 1.239 11.117 1.656 9.652 C 1.69 9.534 1.728 9.418 1.77 9.303 C 2.293 7.872 3.627 6.903 6.294 4.966 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential8.displayName = "Essential8";
