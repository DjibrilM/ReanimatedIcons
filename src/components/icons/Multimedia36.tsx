"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia36.css";

/**
 * `Multimedia36`
 *
 * - Category: `Multimedia`
 * - Animation preset: `music-bob`
 */
export const Multimedia36 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia36(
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
        <path d="M 2 2.25 C 1.586 2.25 1.25 2.586 1.25 3 C 1.25 3.414 1.586 3.75 2 3.75 H 18 C 18.414 3.75 18.75 3.414 18.75 3 C 18.75 2.586 18.414 2.25 18 2.25 H 2 Z" />
        <path d="M 15.25 12.94 L 21.25 11.215 V 14.171 C 20.806 13.922 20.292 13.781 19.75 13.781 C 18.124 13.781 16.75 15.053 16.75 16.687 C 16.75 18.322 18.124 19.594 19.75 19.594 C 21.376 19.594 22.75 18.322 22.75 16.687 V 8.062 C 22.75 6.804 21.505 5.989 20.354 6.328 L 16.92 7.341 L 15.39 7.76 C 14.438 8.02 13.75 8.867 13.75 9.865 V 16.327 C 13.306 16.079 12.792 15.937 12.25 15.937 C 10.624 15.937 9.25 17.209 9.25 18.844 C 9.25 20.479 10.624 21.75 12.25 21.75 C 13.876 21.75 15.25 20.479 15.25 18.844 V 12.94 Z M 20.778 7.767 C 21.053 7.686 21.25 7.892 21.25 8.062 V 9.654 L 15.25 11.379 V 9.865 C 15.25 9.58 15.45 9.299 15.786 9.207 L 17.33 8.784 L 20.778 7.767 Z M 19.75 15.281 C 20.609 15.281 21.25 15.941 21.25 16.687 C 21.25 17.434 20.609 18.094 19.75 18.094 C 18.891 18.094 18.25 17.434 18.25 16.687 C 18.25 15.941 18.891 15.281 19.75 15.281 Z M 12.25 17.437 C 13.109 17.437 13.75 18.097 13.75 18.844 C 13.75 19.591 13.109 20.25 12.25 20.25 C 11.391 20.25 10.75 19.591 10.75 18.844 C 10.75 18.097 11.391 17.437 12.25 17.437 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 2 8.25 C 1.586 8.25 1.25 8.586 1.25 9 C 1.25 9.414 1.586 9.75 2 9.75 H 10 C 10.414 9.75 10.75 9.414 10.75 9 C 10.75 8.586 10.414 8.25 10 8.25 H 2 Z" />
        <path d="M 2 14.25 C 1.586 14.25 1.25 14.586 1.25 15 C 1.25 15.414 1.586 15.75 2 15.75 H 8 C 8.414 15.75 8.75 15.414 8.75 15 C 8.75 14.586 8.414 14.25 8 14.25 H 2 Z" />
        <path d="M 2 20.25 C 1.586 20.25 1.25 20.586 1.25 21 C 1.25 21.414 1.586 21.75 2 21.75 H 6 C 6.414 21.75 6.75 21.414 6.75 21 C 6.75 20.586 6.414 20.25 6 20.25 H 2 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-music-bob" : "ri-hidden")}
        >
        <path d="M 2 2.25 C 1.586 2.25 1.25 2.586 1.25 3 C 1.25 3.414 1.586 3.75 2 3.75 H 18 C 18.414 3.75 18.75 3.414 18.75 3 C 18.75 2.586 18.414 2.25 18 2.25 H 2 Z" className="ri-part ri-part-1" />
        <path d="M 15.25 12.94 L 21.25 11.215 V 14.171 C 20.806 13.922 20.292 13.781 19.75 13.781 C 18.124 13.781 16.75 15.053 16.75 16.687 C 16.75 18.322 18.124 19.594 19.75 19.594 C 21.376 19.594 22.75 18.322 22.75 16.687 V 8.062 C 22.75 6.804 21.505 5.989 20.354 6.328 L 16.92 7.341 L 15.39 7.76 C 14.438 8.02 13.75 8.867 13.75 9.865 V 16.327 C 13.306 16.079 12.792 15.937 12.25 15.937 C 10.624 15.937 9.25 17.209 9.25 18.844 C 9.25 20.479 10.624 21.75 12.25 21.75 C 13.876 21.75 15.25 20.479 15.25 18.844 V 12.94 Z" className="ri-part ri-part-2" />
        <path d="M 2 8.25 C 1.586 8.25 1.25 8.586 1.25 9 C 1.25 9.414 1.586 9.75 2 9.75 H 10 C 10.414 9.75 10.75 9.414 10.75 9 C 10.75 8.586 10.414 8.25 10 8.25 H 2 Z" className="ri-part ri-part-3" />
        <path d="M 2 14.25 C 1.586 14.25 1.25 14.586 1.25 15 C 1.25 15.414 1.586 15.75 2 15.75 H 8 C 8.414 15.75 8.75 15.414 8.75 15 C 8.75 14.586 8.414 14.25 8 14.25 H 2 Z" className="ri-part ri-part-4" />
        <path d="M 2 20.25 C 1.586 20.25 1.25 20.586 1.25 21 C 1.25 21.414 1.586 21.75 2 21.75 H 6 C 6.414 21.75 6.75 21.414 6.75 21 C 6.75 20.586 6.414 20.25 6 20.25 H 2 Z" className="ri-part ri-part-5" />
        </svg>
      </span>
    );
  }
);
Multimedia36.displayName = "Multimedia36";
