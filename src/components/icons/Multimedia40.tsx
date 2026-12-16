"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia40.css";

/**
 * `Multimedia40`
 *
 * - Category: `Multimedia`
 * - Animation preset: `spin-refresh`
 */
export const Multimedia40 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia40(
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
        <path d="M 21.487 1.997 C 21.485 1.582 21.148 1.248 20.734 1.25 C 20.32 1.252 19.985 1.589 19.987 2.003 L 19.996 3.989 C 20 4.798 20.001 5.342 19.956 5.754 L 19.954 5.769 C 19.498 5.267 18.995 4.809 18.451 4.4 C 16.655 3.05 14.42 2.25 12 2.25 C 6.063 2.25 1.25 7.063 1.25 13 C 1.25 18.937 6.063 23.75 12 23.75 C 17.937 23.75 22.75 18.937 22.75 13 C 22.75 12.586 22.414 12.25 22 12.25 C 21.586 12.25 21.25 12.586 21.25 13 C 21.25 18.109 17.109 22.25 12 22.25 C 6.891 22.25 2.75 18.109 2.75 13 C 2.75 7.891 6.891 3.75 12 3.75 C 14.084 3.75 16.004 4.438 17.55 5.6 C 18.049 5.975 18.509 6.399 18.923 6.865 C 18.894 6.869 18.865 6.872 18.834 6.876 C 18.423 6.921 17.879 6.919 17.07 6.916 L 15.084 6.907 C 14.67 6.905 14.332 7.239 14.33 7.654 C 14.329 8.068 14.663 8.405 15.077 8.407 L 17.106 8.416 C 17.861 8.419 18.491 8.422 18.997 8.367 C 19.528 8.309 20.017 8.179 20.442 7.85 C 20.513 7.796 20.581 7.737 20.646 7.676 C 20.749 7.579 20.844 7.474 20.931 7.362 C 21.26 6.937 21.389 6.447 21.447 5.916 C 21.503 5.41 21.5 4.781 21.496 4.026 L 21.487 1.997 Z" />
        <path d="M 11 9.25 C 9.481 9.25 8.25 10.481 8.25 12 V 13 C 8.25 13.966 9.034 14.75 10 14.75 H 14 C 14.138 14.75 14.25 14.862 14.25 15 V 16 C 14.25 16.69 13.69 17.25 13 17.25 H 9 C 8.586 17.25 8.25 17.586 8.25 18 C 8.25 18.414 8.586 18.75 9 18.75 H 13 C 14.519 18.75 15.75 17.519 15.75 16 V 15 C 15.75 14.034 14.966 13.25 14 13.25 H 10 C 9.862 13.25 9.75 13.138 9.75 13 V 12 C 9.75 11.31 10.31 10.75 11 10.75 H 14.76 C 15.174 10.75 15.51 10.414 15.51 10 C 15.51 9.586 15.174 9.25 14.76 9.25 H 11 Z" />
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
        <path d="M 21.487 1.997 C 21.485 1.582 21.148 1.248 20.734 1.25 C 20.32 1.252 19.985 1.589 19.987 2.003 L 19.996 3.989 C 20 4.798 20.001 5.342 19.956 5.754 L 19.954 5.769 C 19.498 5.267 18.995 4.809 18.451 4.4 C 16.655 3.05 14.42 2.25 12 2.25 C 6.063 2.25 1.25 7.063 1.25 13 C 1.25 18.937 6.063 23.75 12 23.75 C 17.937 23.75 22.75 18.937 22.75 13 C 22.75 12.586 22.414 12.25 22 12.25 C 21.586 12.25 21.25 12.586 21.25 13 C 21.25 18.109 17.109 22.25 12 22.25 C 6.891 22.25 2.75 18.109 2.75 13 C 2.75 7.891 6.891 3.75 12 3.75 C 14.084 3.75 16.004 4.438 17.55 5.6 C 18.049 5.975 18.509 6.399 18.923 6.865 C 18.894 6.869 18.865 6.872 18.834 6.876 C 18.423 6.921 17.879 6.919 17.07 6.916 L 15.084 6.907 C 14.67 6.905 14.332 7.239 14.33 7.654 C 14.329 8.068 14.663 8.405 15.077 8.407 L 17.106 8.416 C 17.861 8.419 18.491 8.422 18.997 8.367 C 19.528 8.309 20.017 8.179 20.442 7.85 C 20.513 7.796 20.581 7.737 20.646 7.676 C 20.749 7.579 20.844 7.474 20.931 7.362 C 21.26 6.937 21.389 6.447 21.447 5.916 C 21.503 5.41 21.5 4.781 21.496 4.026 L 21.487 1.997 Z" className="ri-part ri-part-1" />
        <path d="M 11 9.25 C 9.481 9.25 8.25 10.481 8.25 12 V 13 C 8.25 13.966 9.034 14.75 10 14.75 H 14 C 14.138 14.75 14.25 14.862 14.25 15 V 16 C 14.25 16.69 13.69 17.25 13 17.25 H 9 C 8.586 17.25 8.25 17.586 8.25 18 C 8.25 18.414 8.586 18.75 9 18.75 H 13 C 14.519 18.75 15.75 17.519 15.75 16 V 15 C 15.75 14.034 14.966 13.25 14 13.25 H 10 C 9.862 13.25 9.75 13.138 9.75 13 V 12 C 9.75 11.31 10.31 10.75 11 10.75 H 14.76 C 15.174 10.75 15.51 10.414 15.51 10 C 15.51 9.586 15.174 9.25 14.76 9.25 H 11 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Multimedia40.displayName = "Multimedia40";
