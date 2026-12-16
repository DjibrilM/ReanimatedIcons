"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential95.css";

/**
 * `Essential95`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential95 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential95(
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
        <path d="M 11.671 4.035 C 11.396 5.889 11.051 8.778 12.919 12.014 C 14.787 15.25 17.462 16.395 19.205 17.084 C 19.265 17.108 19.325 17.132 19.385 17.155 C 19.745 17.297 20.092 17.433 20.362 17.567 C 20.522 17.646 20.692 17.743 20.84 17.863 C 20.985 17.982 21.163 18.168 21.247 18.441 C 21.438 19.06 21.014 19.53 20.754 19.766 C 20.446 20.047 19.979 20.351 19.377 20.699 C 14.235 23.667 7.66 21.906 4.692 16.764 C 1.723 11.622 3.485 5.048 8.627 2.079 C 9.229 1.731 9.726 1.479 10.123 1.352 C 10.457 1.246 11.076 1.114 11.517 1.589 C 11.711 1.798 11.783 2.045 11.814 2.23 C 11.844 2.418 11.842 2.614 11.831 2.792 C 11.813 3.092 11.757 3.461 11.7 3.844 C 11.69 3.907 11.681 3.971 11.671 4.035 Z M 10.318 2.883 C 10.091 2.983 9.785 3.142 9.377 3.378 C 4.952 5.932 3.436 11.59 5.991 16.014 C 8.545 20.438 14.202 21.954 18.627 19.4 C 19.035 19.164 19.326 18.978 19.526 18.832 C 19.345 18.751 19.121 18.663 18.844 18.554 C 18.783 18.53 18.72 18.505 18.653 18.479 C 16.834 17.76 13.752 16.456 11.62 12.764 C 9.488 9.071 9.9 5.75 10.187 3.815 C 10.198 3.745 10.208 3.677 10.217 3.612 C 10.261 3.318 10.297 3.08 10.318 2.883 Z M 10.718 2.748 C 10.718 2.749 10.711 2.75 10.699 2.75 C 10.713 2.748 10.719 2.748 10.718 2.748 Z M 19.832 18.569 C 19.838 18.558 19.842 18.553 19.843 18.553 C 19.844 18.553 19.841 18.558 19.832 18.569 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 12.919 12.013 C 11.051 8.778 11.396 5.888 11.671 4.035 L 11.7 3.843 C 11.757 3.46 11.813 3.091 11.831 2.791 C 11.842 2.613 11.844 2.417 11.814 2.229 C 11.783 2.044 11.711 1.797 11.517 1.588 C 11.076 1.113 10.457 1.245 10.123 1.352 C 9.726 1.479 9.229 1.731 8.627 2.079 C 3.485 5.047 1.723 11.622 4.692 16.763 C 7.66 21.905 14.235 23.667 19.377 20.698 C 19.979 20.35 20.446 20.046 20.754 19.766 C 21.014 19.53 21.438 19.059 21.247 18.44 C 21.163 18.168 20.985 17.981 20.84 17.863 C 20.692 17.742 20.522 17.646 20.362 17.567 C 20.092 17.433 19.745 17.296 19.385 17.155 L 19.205 17.084 C 17.462 16.395 14.787 15.249 12.919 12.013 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential95.displayName = "Essential95";
