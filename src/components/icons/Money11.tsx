"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Money11.css";

/**
 * `Money11`
 *
 * - Category: `Money`
 * - Animation preset: `dollar-write`
 */
export const Money11 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Money11(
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
  const uid = useId().replace(/:/g, "");
  const maskId = `ri-m-${uid}-${keyCount}`;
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
        <path d="M 12.75 5 C 12.75 4.586 12.414 4.25 12 4.25 C 11.586 4.25 11.25 4.586 11.25 5 V 5.308 C 10.923 5.39 10.603 5.518 10.297 5.694 C 7.575 7.266 7.921 11.299 10.871 12.384 L 11.25 12.523 L 11.25 17.219 C 10.715 17.069 10.237 16.717 9.938 16.199 L 9.562 15.548 C 9.355 15.19 8.897 15.067 8.538 15.274 C 8.179 15.481 8.056 15.94 8.263 16.298 L 8.639 16.949 C 9.217 17.951 10.193 18.58 11.25 18.753 L 11.25 19 C 11.25 19.414 11.586 19.75 12 19.75 C 12.414 19.75 12.75 19.414 12.75 19 L 12.75 18.692 C 13.077 18.61 13.397 18.482 13.703 18.306 C 16.425 16.734 16.079 12.701 13.129 11.616 L 12.75 11.477 L 12.75 6.781 C 13.285 6.931 13.763 7.283 14.062 7.801 L 14.438 8.452 C 14.645 8.81 15.103 8.933 15.462 8.726 C 15.821 8.519 15.944 8.06 15.737 7.702 L 15.361 7.051 C 14.783 6.049 13.807 5.42 12.75 5.247 V 5 Z M 11.047 6.993 C 11.114 6.955 11.182 6.92 11.25 6.89 L 11.25 10.92 C 9.623 10.202 9.471 7.904 11.047 6.993 Z M 12.75 17.11 L 12.75 13.08 C 14.377 13.798 14.53 16.096 12.953 17.007 C 12.886 17.045 12.819 17.08 12.75 17.11 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 16.464 2.374 C 15.321 2.25 13.882 2.25 12.045 2.25 H 11.955 C 10.118 2.25 8.679 2.25 7.536 2.374 C 6.371 2.5 5.427 2.762 4.62 3.348 C 4.132 3.703 3.703 4.132 3.348 4.62 C 2.762 5.427 2.5 6.371 2.374 7.536 C 2.25 8.679 2.25 10.118 2.25 11.955 V 12.045 C 2.25 13.882 2.25 15.321 2.374 16.464 C 2.5 17.629 2.762 18.573 3.348 19.38 C 3.703 19.868 4.132 20.297 4.62 20.652 C 5.427 21.238 6.371 21.5 7.536 21.626 C 8.679 21.75 10.118 21.75 11.955 21.75 H 12.045 C 13.882 21.75 15.321 21.75 16.464 21.626 C 17.629 21.5 18.573 21.238 19.38 20.652 C 19.868 20.297 20.297 19.868 20.652 19.38 C 21.238 18.573 21.5 17.629 21.626 16.464 C 21.75 15.321 21.75 13.882 21.75 12.045 V 11.955 C 21.75 10.118 21.75 8.679 21.626 7.536 C 21.5 6.371 21.238 5.427 20.652 4.62 C 20.297 4.132 19.868 3.703 19.38 3.348 C 18.573 2.762 17.629 2.5 16.464 2.374 Z M 5.502 4.562 C 6.01 4.193 6.66 3.977 7.698 3.865 C 8.75 3.751 10.108 3.75 12 3.75 C 13.892 3.75 15.25 3.751 16.302 3.865 C 17.34 3.977 17.99 4.193 18.498 4.562 C 18.859 4.824 19.176 5.141 19.438 5.502 C 19.807 6.01 20.023 6.66 20.135 7.698 C 20.249 8.75 20.25 10.108 20.25 12 C 20.25 13.892 20.249 15.25 20.135 16.302 C 20.023 17.34 19.807 17.99 19.438 18.498 C 19.176 18.859 18.859 19.176 18.498 19.438 C 17.99 19.807 17.34 20.023 16.302 20.135 C 15.25 20.249 13.892 20.25 12 20.25 C 10.108 20.25 8.75 20.249 7.698 20.135 C 6.66 20.023 6.01 19.807 5.502 19.438 C 5.141 19.176 4.824 18.859 4.562 18.498 C 4.193 17.99 3.977 17.34 3.865 16.302 C 3.751 15.25 3.75 13.892 3.75 12 C 3.75 10.108 3.751 8.75 3.865 7.698 C 3.977 6.66 4.193 6.01 4.562 5.502 C 4.824 5.141 5.141 4.824 5.502 4.562 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-dollar-write ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 14.8 8.7 C 14.6 7.4 13.4 6.6 12 6.6 C 10.4 6.6 9.3 7.4 9.3 8.8 C 9.3 10.4 10.7 11.1 12 11.5 C 13.4 11.9 14.8 12.6 14.8 14.3 C 14.8 15.8 13.5 16.8 12 16.8 C 10.5 16.8 9.4 16 9.2 14.6" fill="none" stroke="black" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="ri-dollar-s" />
            <line x1="12" y1="4.8" x2="12" y2="19.2" stroke="black" strokeWidth="1.65" strokeLinecap="round" className="ri-dollar-bar" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-dollar-coin">
          <path d="M 11.955 2.25 H 12.045 C 13.882 2.25 15.321 2.25 16.464 2.374 C 17.629 2.5 18.573 2.762 19.38 3.348 C 19.868 3.703 20.297 4.132 20.652 4.62 C 21.238 5.427 21.5 6.371 21.626 7.536 C 21.75 8.679 21.75 10.118 21.75 11.955 V 12.045 C 21.75 13.882 21.75 15.321 21.626 16.464 C 21.5 17.629 21.238 18.573 20.652 19.38 C 20.297 19.868 19.868 20.297 19.38 20.652 C 18.573 21.238 17.629 21.5 16.464 21.626 C 15.321 21.75 13.882 21.75 12.045 21.75 H 11.955 C 10.118 21.75 8.679 21.75 7.536 21.626 C 6.371 21.5 5.427 21.238 4.62 20.652 C 4.132 20.297 3.703 19.868 3.348 19.38 C 2.762 18.573 2.5 17.629 2.374 16.464 C 2.25 15.321 2.25 13.882 2.25 12.045 V 11.955 C 2.25 10.118 2.25 8.679 2.374 7.536 C 2.5 6.371 2.762 5.427 3.348 4.62 C 3.703 4.132 4.132 3.703 4.62 3.348 C 5.427 2.762 6.371 2.5 7.536 2.374 C 8.679 2.25 10.118 2.25 11.955 2.25 Z" />
        </g>
        </svg>
      </span>
    );
  }
);
Money11.displayName = "Money11";
