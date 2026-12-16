"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential85.css";

/**
 * `Essential85`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential85 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential85(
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
        <path d="M 6.955 2.25 C 6.97 2.25 6.985 2.25 7 2.25 H 17.198 C 18.607 2.25 19.75 3.393 19.75 4.802 C 19.75 5.642 19.336 6.429 18.644 6.905 L 18.363 7.098 C 17.379 7.774 17.379 9.226 18.363 9.902 L 18.644 10.095 C 19.336 10.571 19.75 11.358 19.75 12.198 C 19.75 13.607 18.607 14.75 17.198 14.75 H 5.75 L 5.75 21 C 5.75 21.414 5.414 21.75 5 21.75 C 4.586 21.75 4.25 21.414 4.25 21 L 4.25 5 C 4.25 4.985 4.25 4.97 4.25 4.955 C 4.25 4.522 4.25 4.126 4.293 3.803 C 4.341 3.447 4.454 3.072 4.763 2.763 C 5.072 2.454 5.447 2.341 5.803 2.293 C 6.126 2.25 6.522 2.25 6.955 2.25 Z M 5.75 13.25 H 17.198 C 17.779 13.25 18.25 12.779 18.25 12.198 C 18.25 11.852 18.079 11.527 17.794 11.331 L 17.513 11.138 C 15.663 9.866 15.663 7.134 17.513 5.862 L 17.794 5.669 C 18.079 5.473 18.25 5.149 18.25 4.802 C 18.25 4.221 17.779 3.75 17.198 3.75 H 7 C 6.507 3.75 6.213 3.752 6.003 3.78 C 5.906 3.793 5.858 3.808 5.836 3.817 C 5.831 3.819 5.828 3.821 5.826 3.822 L 5.823 3.823 L 5.822 3.826 C 5.821 3.828 5.819 3.831 5.817 3.836 C 5.808 3.858 5.793 3.906 5.78 4.003 C 5.752 4.213 5.75 4.507 5.75 5 L 5.75 13.25 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 6.955 2.25 C 6.522 2.25 6.126 2.25 5.803 2.293 C 5.447 2.341 5.072 2.454 4.763 2.763 C 4.454 3.072 4.341 3.447 4.293 3.803 C 4.25 4.126 4.25 4.522 4.25 4.955 L 4.25 21 C 4.25 21.414 4.586 21.75 5 21.75 C 5.414 21.75 5.75 21.414 5.75 21 L 5.75 14.75 H 17.198 C 18.607 14.75 19.75 13.607 19.75 12.198 C 19.75 11.358 19.336 10.571 18.644 10.095 L 18.363 9.902 C 17.379 9.226 17.379 7.774 18.363 7.098 L 18.644 6.905 C 19.336 6.429 19.75 5.642 19.75 4.802 C 19.75 3.393 18.607 2.25 17.198 2.25 L 6.955 2.25 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential85.displayName = "Essential85";
