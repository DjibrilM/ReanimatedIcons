"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows35.css";

/**
 * `Arrows35`
 *
 * - Category: `Arrows`
 * - Animation preset: `spin-refresh`
 */
export const Arrows35 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows35(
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
        <path d="M 21.407 1.997 C 21.405 1.582 21.068 1.248 20.654 1.25 C 20.239 1.252 19.905 1.589 19.907 2.003 L 19.916 3.989 C 19.919 4.758 19.92 5.287 19.882 5.69 C 19.445 5.219 18.966 4.787 18.451 4.4 C 16.655 3.05 14.42 2.25 12 2.25 C 6.063 2.25 1.25 7.063 1.25 13 C 1.25 18.937 6.063 23.75 12 23.75 C 17.937 23.75 22.75 18.937 22.75 13 C 22.75 12.586 22.414 12.25 22 12.25 C 21.586 12.25 21.25 12.586 21.25 13 C 21.25 18.109 17.109 22.25 12 22.25 C 6.891 22.25 2.75 18.109 2.75 13 C 2.75 7.891 6.891 3.75 12 3.75 C 14.084 3.75 16.004 4.438 17.55 5.6 C 18.046 5.972 18.503 6.392 18.914 6.855 C 18.865 6.862 18.811 6.869 18.754 6.876 C 18.342 6.921 17.798 6.919 16.989 6.916 L 15.003 6.907 C 14.589 6.905 14.252 7.239 14.25 7.654 C 14.248 8.068 14.582 8.405 14.997 8.407 L 17.026 8.416 C 17.781 8.419 18.41 8.422 18.916 8.367 C 19.447 8.309 19.937 8.179 20.362 7.85 C 20.453 7.78 20.54 7.703 20.622 7.622 C 20.703 7.54 20.78 7.453 20.85 7.362 C 21.179 6.937 21.309 6.447 21.367 5.916 C 21.422 5.41 21.419 4.781 21.416 4.026 L 21.407 1.997 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-spin-refresh" : "ri-hidden")}
        >
        <path d="M 21.407 1.997 C 21.405 1.582 21.068 1.248 20.654 1.25 C 20.239 1.252 19.905 1.589 19.907 2.003 L 19.916 3.989 C 19.919 4.758 19.92 5.287 19.882 5.69 C 19.445 5.219 18.966 4.787 18.451 4.4 C 16.655 3.05 14.42 2.25 12 2.25 C 6.063 2.25 1.25 7.063 1.25 13 C 1.25 18.937 6.063 23.75 12 23.75 C 17.937 23.75 22.75 18.937 22.75 13 C 22.75 12.586 22.414 12.25 22 12.25 C 21.586 12.25 21.25 12.586 21.25 13 C 21.25 18.109 17.109 22.25 12 22.25 C 6.891 22.25 2.75 18.109 2.75 13 C 2.75 7.891 6.891 3.75 12 3.75 C 14.084 3.75 16.004 4.438 17.55 5.6 C 18.046 5.972 18.503 6.392 18.914 6.855 C 18.865 6.862 18.811 6.869 18.754 6.876 C 18.342 6.921 17.798 6.919 16.989 6.916 L 15.003 6.907 C 14.589 6.905 14.252 7.239 14.25 7.654 C 14.248 8.068 14.582 8.405 14.997 8.407 L 17.026 8.416 C 17.781 8.419 18.41 8.422 18.916 8.367 C 19.447 8.309 19.937 8.179 20.362 7.85 C 20.453 7.78 20.54 7.703 20.622 7.622 C 20.703 7.54 20.78 7.453 20.85 7.362 C 21.179 6.937 21.309 6.447 21.367 5.916 C 21.422 5.41 21.419 4.781 21.416 4.026 L 21.407 1.997 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows35.displayName = "Arrows35";
