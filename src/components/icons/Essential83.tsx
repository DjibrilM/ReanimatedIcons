"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential83.css";

/**
 * `Essential83`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential83 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential83(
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
        <path d="M 7.82 9.87 C 7.748 9.462 7.359 9.19 6.951 9.261 C 6.544 9.333 6.271 9.722 6.343 10.13 L 7.385 16.039 C 7.457 16.447 7.846 16.719 8.254 16.647 C 8.662 16.576 8.934 16.187 8.862 15.779 L 7.82 9.87 Z" />
        <path d="M 10.911 2.25 C 9.157 2.25 8.091 2.25 7.238 2.521 C 5.14 3.19 3.608 4.999 3.293 7.179 C 3.165 8.065 3.34 9.116 3.629 10.846 L 4.53 16.252 C 4.639 16.906 4.705 17.305 4.811 17.655 C 5.464 19.83 7.337 21.417 9.59 21.704 C 9.953 21.75 10.357 21.75 11.02 21.75 H 11.143 C 11.806 21.75 12.211 21.75 12.573 21.704 C 14.826 21.417 16.699 19.83 17.353 17.655 C 17.458 17.305 17.524 16.906 17.633 16.252 L 17.72 15.733 C 17.839 15.744 17.96 15.75 18.082 15.75 C 20.153 15.75 21.832 14.071 21.832 12 C 21.832 10.207 20.573 8.708 18.892 8.338 C 18.924 7.905 18.921 7.529 18.87 7.179 C 18.556 4.999 17.024 3.19 14.925 2.521 C 14.072 2.25 13.006 2.25 11.252 2.25 H 10.911 Z M 18.082 14.25 C 18.043 14.25 18.005 14.249 17.967 14.247 L 18.534 10.846 C 18.595 10.481 18.651 10.146 18.7 9.836 C 19.642 10.105 20.332 10.972 20.332 12 C 20.332 13.243 19.324 14.25 18.082 14.25 Z M 7.694 3.951 C 8.295 3.759 9.104 3.75 11.082 3.75 C 13.059 3.75 13.869 3.759 14.47 3.951 C 16.021 4.445 17.153 5.782 17.386 7.393 C 17.476 8.017 17.352 8.817 17.027 10.768 L 16.164 15.945 C 16.042 16.678 15.99 16.976 15.916 17.223 C 15.433 18.831 14.049 20.004 12.384 20.216 C 12.128 20.249 11.825 20.25 11.082 20.25 C 10.339 20.25 10.036 20.249 9.78 20.216 C 8.115 20.004 6.73 18.831 6.247 17.223 C 6.173 16.976 6.122 16.678 5.999 15.945 L 5.137 10.768 C 4.812 8.817 4.687 8.017 4.778 7.393 C 5.01 5.782 6.143 4.445 7.694 3.951 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 10.911 2.25 H 11.252 C 13.006 2.25 14.072 2.25 14.925 2.521 C 17.024 3.19 18.556 4.999 18.87 7.179 C 18.921 7.529 18.924 7.905 18.892 8.338 C 20.573 8.708 21.832 10.207 21.832 12 C 21.832 14.071 20.153 15.75 18.082 15.75 C 17.96 15.75 17.839 15.744 17.72 15.733 L 17.633 16.252 C 17.524 16.906 17.458 17.305 17.353 17.655 C 16.699 19.83 14.826 21.417 12.573 21.704 C 12.211 21.75 11.806 21.75 11.143 21.75 H 11.02 C 10.358 21.75 9.953 21.75 9.59 21.704 C 7.337 21.417 5.464 19.83 4.811 17.655 C 4.705 17.305 4.639 16.906 4.53 16.252 L 3.629 10.846 C 3.34 9.116 3.165 8.065 3.293 7.179 C 3.608 4.999 5.14 3.19 7.238 2.521 C 8.091 2.25 9.157 2.25 10.911 2.25 Z M 17.967 14.247 C 18.005 14.249 18.043 14.25 18.082 14.25 C 19.324 14.25 20.332 13.243 20.332 12 C 20.332 10.972 19.642 10.105 18.7 9.836 C 18.651 10.146 18.595 10.481 18.534 10.846 L 17.967 14.247 Z M 7.82 9.87 C 7.748 9.462 7.359 9.189 6.951 9.261 C 6.544 9.333 6.271 9.722 6.343 10.13 L 7.385 16.039 C 7.457 16.447 7.846 16.719 8.254 16.647 C 8.662 16.576 8.934 16.187 8.862 15.779 L 7.82 9.87 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential83.displayName = "Essential83";
