"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia13.css";

/**
 * `Multimedia13`
 *
 * - Category: `Multimedia`
 * - Animation preset: `equalizer-bars`
 */
export const Multimedia13 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia13(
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
        <path d="M 14.073 5.207 C 12.341 4.219 10.996 3.452 9.903 2.954 C 8.806 2.455 7.854 2.173 6.929 2.269 C 5.459 2.421 4.122 3.182 3.25 4.367 C 2.7 5.116 2.471 6.076 2.36 7.265 C 2.25 8.45 2.25 9.985 2.25 11.959 V 12.041 C 2.25 14.015 2.25 15.55 2.36 16.735 C 2.471 17.924 2.7 18.884 3.25 19.633 C 4.122 20.818 5.459 21.579 6.929 21.731 C 7.854 21.827 8.806 21.545 9.903 21.046 C 10.996 20.548 12.341 19.781 14.073 18.793 L 14.144 18.753 C 15.876 17.766 17.221 16.999 18.204 16.313 C 19.189 15.625 19.916 14.95 20.297 14.105 C 20.901 12.765 20.901 11.235 20.297 9.895 C 19.916 9.05 19.189 8.375 18.204 7.687 C 17.221 7.001 15.876 6.234 14.144 5.247 L 14.073 5.207 Z M 7.084 3.761 C 7.603 3.707 8.255 3.852 9.281 4.319 C 10.305 4.785 11.591 5.518 13.365 6.53 C 15.14 7.541 16.425 8.275 17.346 8.917 C 18.269 9.562 18.719 10.045 18.93 10.511 C 19.357 11.459 19.357 12.541 18.93 13.489 C 18.719 13.955 18.269 14.438 17.346 15.083 C 16.425 15.725 15.14 16.459 13.365 17.47 C 11.591 18.482 10.305 19.215 9.281 19.681 C 8.255 20.148 7.603 20.293 7.084 20.239 C 6.031 20.13 5.077 19.585 4.459 18.744 C 4.155 18.331 3.957 17.706 3.854 16.596 C 3.751 15.489 3.75 14.024 3.75 12 C 3.75 9.976 3.751 8.511 3.854 7.404 C 3.957 6.294 4.155 5.669 4.459 5.256 C 5.077 4.415 6.031 3.87 7.084 3.761 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-equalizer-bars" : "ri-hidden")}
        >
        <path d="M 14.073 5.207 C 12.341 4.219 10.996 3.452 9.903 2.954 C 8.806 2.455 7.854 2.173 6.929 2.269 C 5.459 2.421 4.122 3.182 3.25 4.367 C 2.7 5.116 2.47 6.076 2.36 7.265 C 2.25 8.45 2.25 9.985 2.25 11.959 V 12.041 C 2.25 14.015 2.25 15.55 2.36 16.735 C 2.47 17.924 2.7 18.884 3.25 19.633 C 4.122 20.818 5.459 21.579 6.929 21.731 C 7.854 21.827 8.806 21.545 9.903 21.046 C 10.996 20.548 12.341 19.781 14.073 18.793 L 14.144 18.753 C 15.875 17.766 17.221 16.999 18.204 16.313 C 19.189 15.625 19.916 14.95 20.297 14.105 C 20.901 12.765 20.901 11.235 20.297 9.895 C 19.916 9.05 19.189 8.375 18.204 7.687 C 17.221 7.001 15.875 6.234 14.144 5.247 L 14.073 5.207 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Multimedia13.displayName = "Multimedia13";
