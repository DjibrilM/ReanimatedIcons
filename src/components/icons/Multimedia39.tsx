"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia39.css";

/**
 * `Multimedia39`
 *
 * - Category: `Multimedia`
 * - Animation preset: `spin-refresh`
 */
export const Multimedia39 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia39(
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
        <path d="M 8.25 12 C 8.25 10.481 9.481 9.25 11 9.25 H 14.76 C 15.174 9.25 15.51 9.586 15.51 10 C 15.51 10.414 15.174 10.75 14.76 10.75 H 11 C 10.31 10.75 9.75 11.31 9.75 12 V 13 C 9.75 13.138 9.862 13.25 10 13.25 H 14 C 14.966 13.25 15.75 14.034 15.75 15 V 16 C 15.75 17.519 14.519 18.75 13 18.75 H 9 C 8.586 18.75 8.25 18.414 8.25 18 C 8.25 17.586 8.586 17.25 9 17.25 H 13 C 13.69 17.25 14.25 16.69 14.25 16 V 15 C 14.25 14.862 14.138 14.75 14 14.75 H 10 C 9.034 14.75 8.25 13.966 8.25 13 V 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 2.513 1.997 C 2.515 1.582 2.852 1.248 3.266 1.25 C 3.68 1.252 4.015 1.589 4.013 2.003 L 4.004 3.989 C 4 4.798 3.999 5.342 4.044 5.754 L 4.046 5.769 C 4.502 5.267 5.005 4.809 5.549 4.4 C 7.345 3.05 9.58 2.25 12 2.25 C 17.937 2.25 22.75 7.063 22.75 13 C 22.75 18.937 17.937 23.75 12 23.75 C 6.063 23.75 1.25 18.937 1.25 13 C 1.25 12.586 1.586 12.25 2 12.25 C 2.414 12.25 2.75 12.586 2.75 13 C 2.75 18.109 6.891 22.25 12 22.25 C 17.109 22.25 21.25 18.109 21.25 13 C 21.25 7.891 17.109 3.75 12 3.75 C 9.916 3.75 7.996 4.438 6.45 5.6 C 5.951 5.975 5.491 6.399 5.077 6.865 C 5.106 6.869 5.135 6.872 5.166 6.876 C 5.577 6.921 6.121 6.919 6.93 6.916 L 8.916 6.907 C 9.33 6.905 9.668 7.239 9.67 7.654 C 9.671 8.068 9.337 8.405 8.923 8.407 L 6.894 8.416 C 6.139 8.419 5.509 8.422 5.003 8.367 C 4.472 8.309 3.983 8.179 3.558 7.85 C 3.487 7.796 3.419 7.737 3.354 7.676 C 3.251 7.579 3.156 7.474 3.069 7.362 C 2.74 6.937 2.611 6.447 2.553 5.916 C 2.497 5.41 2.5 4.781 2.504 4.026 L 2.513 1.997 Z" />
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
        <path d="M 8.25 12 C 8.25 10.481 9.481 9.25 11 9.25 H 14.76 C 15.174 9.25 15.51 9.586 15.51 10 C 15.51 10.414 15.174 10.75 14.76 10.75 H 11 C 10.31 10.75 9.75 11.31 9.75 12 V 13 C 9.75 13.138 9.862 13.25 10 13.25 H 14 C 14.966 13.25 15.75 14.034 15.75 15 V 16 C 15.75 17.519 14.519 18.75 13 18.75 H 9 C 8.586 18.75 8.25 18.414 8.25 18 C 8.25 17.586 8.586 17.25 9 17.25 H 13 C 13.69 17.25 14.25 16.69 14.25 16 V 15 C 14.25 14.862 14.138 14.75 14 14.75 H 10 C 9.034 14.75 8.25 13.966 8.25 13 V 12 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        <path d="M 2.513 1.997 C 2.515 1.582 2.852 1.248 3.266 1.25 C 3.68 1.252 4.015 1.589 4.013 2.003 L 4.004 3.989 C 4 4.798 3.999 5.342 4.044 5.754 L 4.046 5.769 C 4.502 5.267 5.005 4.809 5.549 4.4 C 7.345 3.05 9.58 2.25 12 2.25 C 17.937 2.25 22.75 7.063 22.75 13 C 22.75 18.937 17.937 23.75 12 23.75 C 6.063 23.75 1.25 18.937 1.25 13 C 1.25 12.586 1.586 12.25 2 12.25 C 2.414 12.25 2.75 12.586 2.75 13 C 2.75 18.109 6.891 22.25 12 22.25 C 17.109 22.25 21.25 18.109 21.25 13 C 21.25 7.891 17.109 3.75 12 3.75 C 9.916 3.75 7.996 4.438 6.45 5.6 C 5.951 5.975 5.491 6.399 5.077 6.865 C 5.106 6.869 5.135 6.872 5.166 6.876 C 5.577 6.921 6.121 6.919 6.93 6.916 L 8.916 6.907 C 9.33 6.905 9.668 7.239 9.67 7.654 C 9.671 8.068 9.337 8.405 8.923 8.407 L 6.894 8.416 C 6.139 8.419 5.509 8.422 5.003 8.367 C 4.472 8.309 3.983 8.179 3.558 7.85 C 3.487 7.796 3.419 7.737 3.354 7.676 C 3.251 7.579 3.156 7.474 3.069 7.362 C 2.74 6.937 2.611 6.447 2.553 5.916 C 2.497 5.41 2.5 4.781 2.504 4.026 L 2.513 1.997 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Multimedia39.displayName = "Multimedia39";
