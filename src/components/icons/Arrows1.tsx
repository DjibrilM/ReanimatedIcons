"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows1.css";

/**
 * ArrowUp (`Arrows1`)
 *
 * - Category: `Arrows`
 * - Animation preset: `swap-vertical`
 */
export const Arrows1 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows1(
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
        <path d="M 15.206 5.113 C 15.61 4.707 16.058 4.371 16.631 4.279 C 16.754 4.26 16.877 4.25 17 4.25 C 17.123 4.25 17.247 4.26 17.369 4.279 C 17.942 4.371 18.39 4.707 18.794 5.113 C 19.188 5.508 19.628 6.063 20.161 6.735 L 21.588 8.534 C 21.845 8.859 21.791 9.33 21.466 9.588 C 21.141 9.845 20.67 9.791 20.412 9.466 L 19.014 7.703 C 18.456 6.999 18.073 6.517 17.75 6.19 L 17.75 19 C 17.75 19.414 17.414 19.75 17 19.75 C 16.586 19.75 16.25 19.414 16.25 19 L 16.25 6.19 C 15.927 6.517 15.544 6.999 14.986 7.703 L 13.588 9.466 C 13.33 9.791 12.859 9.845 12.534 9.588 C 12.21 9.33 12.155 8.859 12.412 8.534 L 13.839 6.735 C 14.372 6.063 14.812 5.508 15.206 5.113 Z" />
        <path d="M 7.75 6 C 7.75 5.586 7.414 5.25 7 5.25 C 6.586 5.25 6.25 5.586 6.25 6 L 6.25 18.81 C 5.927 18.483 5.544 18.001 4.986 17.297 L 3.588 15.534 C 3.33 15.209 2.859 15.155 2.534 15.412 C 2.21 15.67 2.155 16.141 2.412 16.466 L 3.839 18.265 C 4.372 18.937 4.812 19.492 5.206 19.887 C 5.61 20.293 6.058 20.629 6.631 20.721 C 6.754 20.74 6.877 20.75 7 20.75 C 7.123 20.75 7.247 20.74 7.369 20.721 C 7.942 20.629 8.39 20.293 8.794 19.887 C 9.188 19.492 9.628 18.937 10.162 18.265 L 11.588 16.466 C 11.845 16.141 11.791 15.67 11.466 15.412 C 11.141 15.155 10.67 15.209 10.412 15.534 L 9.014 17.297 C 8.456 18.001 8.073 18.483 7.75 18.81 L 7.75 6 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-swap-vertical" : "ri-hidden")}
        >
        <path d="M 15.206 5.113 C 15.61 4.707 16.058 4.371 16.631 4.279 C 16.754 4.26 16.877 4.25 17 4.25 C 17.123 4.25 17.247 4.26 17.369 4.279 C 17.942 4.371 18.39 4.707 18.794 5.113 C 19.188 5.508 19.628 6.063 20.161 6.735 L 21.588 8.534 C 21.845 8.859 21.791 9.33 21.466 9.588 C 21.141 9.845 20.67 9.791 20.412 9.466 L 19.014 7.703 C 18.456 6.999 18.073 6.517 17.75 6.19 L 17.75 19 C 17.75 19.414 17.414 19.75 17 19.75 C 16.586 19.75 16.25 19.414 16.25 19 L 16.25 6.19 C 15.927 6.517 15.544 6.999 14.986 7.703 L 13.588 9.466 C 13.33 9.791 12.859 9.845 12.534 9.588 C 12.21 9.33 12.155 8.859 12.412 8.534 L 13.839 6.735 C 14.372 6.063 14.812 5.508 15.206 5.113 Z" className="ri-part ri-part-1" />
        <path d="M 7.75 6 C 7.75 5.586 7.414 5.25 7 5.25 C 6.586 5.25 6.25 5.586 6.25 6 L 6.25 18.81 C 5.927 18.483 5.544 18.001 4.986 17.297 L 3.588 15.534 C 3.33 15.209 2.859 15.155 2.534 15.412 C 2.21 15.67 2.155 16.141 2.412 16.466 L 3.839 18.265 C 4.372 18.937 4.812 19.492 5.206 19.887 C 5.61 20.293 6.058 20.629 6.631 20.721 C 6.754 20.74 6.877 20.75 7 20.75 C 7.123 20.75 7.247 20.74 7.369 20.721 C 7.942 20.629 8.39 20.293 8.794 19.887 C 9.188 19.492 9.628 18.937 10.162 18.265 L 11.588 16.466 C 11.845 16.141 11.791 15.67 11.466 15.412 C 11.141 15.155 10.67 15.209 10.412 15.534 L 9.014 17.297 C 8.456 18.001 8.073 18.483 7.75 18.81 L 7.75 6 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Arrows1.displayName = "Arrows1";
