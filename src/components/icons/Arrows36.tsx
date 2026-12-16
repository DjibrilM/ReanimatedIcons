"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows36.css";

/**
 * `Arrows36`
 *
 * - Category: `Arrows`
 * - Animation preset: `spin-refresh`
 */
export const Arrows36 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows36(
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
        <path d="M 4.013 2.003 C 4.015 1.589 3.68 1.252 3.266 1.25 C 2.852 1.248 2.515 1.582 2.513 1.997 L 2.504 4.026 C 2.5 4.781 2.497 5.41 2.553 5.916 C 2.611 6.447 2.74 6.937 3.069 7.362 C 3.158 7.477 3.256 7.584 3.362 7.684 C 3.425 7.742 3.49 7.798 3.558 7.85 C 3.983 8.179 4.472 8.309 5.003 8.367 C 5.509 8.422 6.139 8.419 6.894 8.416 H 6.894 L 8.923 8.407 C 9.337 8.405 9.671 8.068 9.67 7.654 C 9.668 7.239 9.33 6.905 8.916 6.907 L 6.93 6.916 C 6.121 6.919 5.577 6.921 5.166 6.876 C 5.135 6.872 5.106 6.869 5.077 6.865 C 5.491 6.399 5.951 5.975 6.45 5.6 C 7.996 4.438 9.916 3.75 12 3.75 C 17.109 3.75 21.25 7.891 21.25 13 C 21.25 18.109 17.109 22.25 12 22.25 C 6.891 22.25 2.75 18.109 2.75 13 C 2.75 12.586 2.414 12.25 2 12.25 C 1.586 12.25 1.25 12.586 1.25 13 C 1.25 18.937 6.063 23.75 12 23.75 C 17.937 23.75 22.75 18.937 22.75 13 C 22.75 7.063 17.937 2.25 12 2.25 C 9.58 2.25 7.345 3.05 5.549 4.4 C 5.005 4.809 4.502 5.267 4.046 5.769 L 4.044 5.754 C 3.999 5.342 4 4.798 4.004 3.989 L 4.013 2.003 Z" />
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
        <path d="M 4.013 2.003 C 4.015 1.589 3.68 1.252 3.266 1.25 C 2.852 1.248 2.515 1.582 2.513 1.997 L 2.504 4.026 C 2.5 4.781 2.497 5.41 2.553 5.916 C 2.611 6.447 2.74 6.937 3.069 7.362 C 3.158 7.477 3.256 7.584 3.362 7.684 C 3.425 7.742 3.49 7.798 3.558 7.85 C 3.983 8.179 4.472 8.309 5.003 8.367 C 5.509 8.422 6.139 8.419 6.894 8.416 H 6.894 L 8.923 8.407 C 9.337 8.405 9.671 8.068 9.67 7.654 C 9.668 7.239 9.33 6.905 8.916 6.907 L 6.93 6.916 C 6.121 6.919 5.577 6.921 5.166 6.876 C 5.135 6.872 5.106 6.869 5.077 6.865 C 5.491 6.399 5.951 5.975 6.45 5.6 C 7.996 4.438 9.916 3.75 12 3.75 C 17.109 3.75 21.25 7.891 21.25 13 C 21.25 18.109 17.109 22.25 12 22.25 C 6.891 22.25 2.75 18.109 2.75 13 C 2.75 12.586 2.414 12.25 2 12.25 C 1.586 12.25 1.25 12.586 1.25 13 C 1.25 18.937 6.063 23.75 12 23.75 C 17.937 23.75 22.75 18.937 22.75 13 C 22.75 7.063 17.937 2.25 12 2.25 C 9.58 2.25 7.345 3.05 5.549 4.4 C 5.005 4.809 4.502 5.267 4.046 5.769 L 4.044 5.754 C 3.999 5.342 4 4.798 4.004 3.989 L 4.013 2.003 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows36.displayName = "Arrows36";
