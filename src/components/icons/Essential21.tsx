"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential21.css";

/**
 * `Essential21`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential21 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential21(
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
        <path d="M 9 8.25 C 8.586 8.25 8.25 8.586 8.25 9 C 8.25 9.414 8.586 9.75 9 9.75 H 15 C 15.414 9.75 15.75 9.414 15.75 9 C 15.75 8.586 15.414 8.25 15 8.25 H 9 Z" />
        <path d="M 11.838 2.25 C 10.132 2.25 9.091 2.25 8.223 2.531 C 6.473 3.1 5.1 4.473 4.531 6.223 C 4.25 7.091 4.25 8.132 4.25 9.838 L 4.25 17.421 C 4.25 18.351 4.25 19.094 4.295 19.666 C 4.34 20.23 4.434 20.765 4.72 21.189 C 5.295 22.041 6.296 22.501 7.316 22.383 C 7.825 22.325 8.292 22.048 8.749 21.715 C 9.213 21.377 9.777 20.893 10.483 20.288 L 10.509 20.266 C 11.2 19.674 11.396 19.522 11.584 19.456 C 11.853 19.36 12.147 19.36 12.416 19.456 C 12.604 19.522 12.8 19.674 13.491 20.266 L 13.517 20.288 C 14.223 20.893 14.787 21.377 15.251 21.715 C 15.708 22.048 16.175 22.325 16.684 22.383 C 17.704 22.501 18.705 22.041 19.28 21.189 C 19.566 20.765 19.661 20.23 19.705 19.666 C 19.75 19.094 19.75 18.351 19.75 17.421 L 19.75 9.838 C 19.75 8.132 19.75 7.091 19.469 6.223 C 18.9 4.473 17.527 3.1 15.777 2.531 C 14.909 2.25 13.868 2.25 12.162 2.25 H 11.838 Z M 8.687 3.958 C 9.298 3.759 10.08 3.75 12 3.75 C 13.92 3.75 14.702 3.759 15.313 3.958 C 16.607 4.378 17.622 5.393 18.042 6.687 C 18.241 7.298 18.25 8.08 18.25 10 V 17.387 C 18.25 18.359 18.249 19.043 18.21 19.549 C 18.169 20.07 18.092 20.268 18.036 20.351 C 17.775 20.738 17.32 20.947 16.856 20.893 C 16.757 20.882 16.557 20.811 16.135 20.503 C 15.724 20.204 15.205 19.759 14.467 19.127 L 14.368 19.042 C 13.826 18.576 13.403 18.213 12.916 18.041 C 12.323 17.832 11.677 17.832 11.084 18.041 C 10.597 18.213 10.174 18.576 9.632 19.042 L 9.533 19.127 C 8.795 19.759 8.276 20.204 7.865 20.503 C 7.443 20.811 7.243 20.882 7.144 20.893 C 6.68 20.947 6.225 20.738 5.964 20.351 C 5.908 20.268 5.832 20.07 5.79 19.549 C 5.751 19.042 5.75 18.359 5.75 17.387 V 10 C 5.75 8.08 5.759 7.298 5.958 6.687 C 6.378 5.393 7.393 4.378 8.687 3.958 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 5.245 6.455 C 5 7.208 5 8.139 5 10 V 17.387 C 5 19.304 5 20.263 5.342 20.77 C 5.76 21.389 6.488 21.724 7.23 21.638 C 7.837 21.568 8.565 20.944 10.021 19.697 C 10.661 19.147 10.982 18.873 11.334 18.748 C 11.765 18.596 12.235 18.596 12.666 18.748 C 13.018 18.873 13.339 19.147 13.979 19.697 C 15.435 20.944 16.163 21.568 16.77 21.638 C 17.512 21.724 18.24 21.389 18.658 20.77 C 19 20.263 19 19.304 19 17.387 V 10 C 19 8.139 19 7.208 18.755 6.455 C 18.261 4.933 17.067 3.739 15.545 3.245 C 14.792 3 13.861 3 12 3 C 10.139 3 9.208 3 8.455 3.245 C 6.933 3.739 5.739 4.933 5.245 6.455 Z M 9 8.25 C 8.586 8.25 8.25 8.586 8.25 9 C 8.25 9.414 8.586 9.75 9 9.75 H 15 C 15.414 9.75 15.75 9.414 15.75 9 C 15.75 8.586 15.414 8.25 15 8.25 H 9 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential21.displayName = "Essential21";
