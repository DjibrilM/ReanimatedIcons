"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/FilesContent70.css";

/**
 * `FilesContent70`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export const FilesContent70 = forwardRef<MotionIconHandle, MotionIconProps>(
  function FilesContent70(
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
        <path d="M 12.75 11 C 12.75 10.586 12.414 10.25 12 10.25 C 11.586 10.25 11.25 10.586 11.25 11 V 13.25 H 9 C 8.586 13.25 8.25 13.586 8.25 14 C 8.25 14.414 8.586 14.75 9 14.75 H 11.25 V 17 C 11.25 17.414 11.586 17.75 12 17.75 C 12.414 17.75 12.75 17.414 12.75 17 V 14.75 H 15 C 15.414 14.75 15.75 14.414 15.75 14 C 15.75 13.586 15.414 13.25 15 13.25 H 12.75 V 11 Z" />
        <path d="M 5.255 2.25 C 4.894 2.25 4.573 2.25 4.307 2.274 C 4.022 2.301 3.732 2.359 3.453 2.518 C 2.994 2.778 2.649 3.199 2.45 3.687 C 2.334 3.97 2.29 4.264 2.27 4.572 C 2.25 4.87 2.25 5.233 2.25 5.669 V 12.005 C 2.25 12.933 2.25 14.139 2.281 15.21 C 2.296 15.746 2.32 16.256 2.356 16.685 C 2.39 17.092 2.44 17.496 2.531 17.777 C 3.1 19.527 4.473 20.9 6.223 21.469 C 7.091 21.75 8.132 21.75 9.838 21.75 H 14.162 C 15.868 21.75 16.909 21.75 17.777 21.469 C 19.527 20.9 20.9 19.527 21.469 17.777 C 21.75 16.909 21.75 15.868 21.75 14.162 V 13.838 C 21.75 12.132 21.75 11.091 21.469 10.223 C 20.9 8.473 19.527 7.1 17.777 6.531 C 17.542 6.455 17.203 6.413 16.871 6.383 C 16.514 6.35 16.082 6.327 15.615 6.308 C 14.681 6.272 13.578 6.259 12.604 6.253 C 12.134 6.251 11.623 5.85 11.344 5.165 L 11.334 5.143 C 10.92 4.13 10.216 3.285 9.312 2.772 C 8.808 2.487 8.261 2.364 7.629 2.306 C 7.016 2.25 6.26 2.25 5.322 2.25 L 5.255 2.25 Z M 4.194 3.822 C 4.214 3.811 4.268 3.784 4.444 3.768 C 4.634 3.751 4.884 3.75 5.286 3.75 C 6.269 3.75 6.956 3.751 7.492 3.8 C 8.015 3.848 8.327 3.938 8.571 4.077 C 9.151 4.406 9.645 4.973 9.946 5.71 L 9.955 5.733 C 10.354 6.709 11.273 7.746 12.596 7.753 C 13.566 7.758 14.648 7.772 15.557 7.807 C 16.012 7.825 16.415 7.848 16.736 7.877 C 17.081 7.908 17.26 7.941 17.313 7.958 C 18.607 8.378 19.622 9.393 20.042 10.687 C 20.241 11.298 20.25 12.08 20.25 14 C 20.25 15.92 20.241 16.702 20.042 17.313 C 19.622 18.607 18.607 19.622 17.313 20.042 C 16.702 20.241 15.92 20.25 14 20.25 H 10 C 8.08 20.25 7.298 20.241 6.687 20.042 C 5.393 19.622 4.378 18.607 3.958 17.313 C 3.927 17.217 3.885 16.973 3.851 16.56 C 3.818 16.17 3.795 15.69 3.78 15.166 C 3.75 14.12 3.75 12.933 3.75 12 V 5.694 C 3.75 5.227 3.75 4.913 3.766 4.671 C 3.782 4.435 3.81 4.323 3.838 4.254 C 3.925 4.042 4.059 3.899 4.194 3.822 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 17.545 20.755 C 16.792 21 15.861 21 14 21 H 10 C 8.139 21 7.208 21 6.455 20.755 C 4.933 20.261 3.739 19.067 3.245 17.545 C 3 16.792 3 13.861 3 12 V 5.694 C 3 4.78 3 4.323 3.144 3.97 C 3.287 3.621 3.527 3.338 3.823 3.17 C 4.123 3 4.51 3 5.286 3 C 7.224 3 8.194 3 8.941 3.424 C 9.684 3.846 10.282 4.551 10.64 5.426 L 10.649 5.449 C 10.989 6.279 11.704 6.998 12.6 7.003 C 14.544 7.014 16.97 7.058 17.545 7.245 C 19.067 7.739 20.261 8.933 20.755 10.455 C 21 11.208 21 12.139 21 14 C 21 15.861 21 16.792 20.755 17.545 C 20.261 19.067 19.067 20.261 17.545 20.755 Z M 12.75 11 C 12.75 10.586 12.414 10.25 12 10.25 C 11.586 10.25 11.25 10.586 11.25 11 V 13.25 H 9 C 8.586 13.25 8.25 13.586 8.25 14 C 8.25 14.414 8.586 14.75 9 14.75 H 11.25 V 17 C 11.25 17.414 11.586 17.75 12 17.75 C 12.414 17.75 12.75 17.414 12.75 17 V 14.75 H 15 C 15.414 14.75 15.75 14.414 15.75 14 C 15.75 13.586 15.414 13.25 15 13.25 H 12.75 V 11 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
FilesContent70.displayName = "FilesContent70";
