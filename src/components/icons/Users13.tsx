"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users13.css";

/**
 * `Users13`
 *
 * - Category: `Users`
 * - Animation preset: `water-fill`
 */
export const Users13 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users13(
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
        <path d="M 12 4.25 C 9.377 4.25 7.25 6.377 7.25 9 C 7.25 11.623 9.377 13.75 12 13.75 C 14.623 13.75 16.75 11.623 16.75 9 C 16.75 6.377 14.623 4.25 12 4.25 Z M 8.75 9 C 8.75 7.205 10.205 5.75 12 5.75 C 13.795 5.75 15.25 7.205 15.25 9 C 15.25 10.795 13.795 12.25 12 12.25 C 10.205 12.25 8.75 10.795 8.75 9 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 15.048 2.52 17.802 4.558 19.757 C 6.488 21.61 9.112 22.75 12 22.75 C 14.888 22.75 17.512 21.61 19.442 19.757 C 21.48 17.802 22.75 15.048 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 14.195 20.486 16.21 19.209 17.797 C 18.415 16.283 16.829 15.25 15 15.25 H 9 C 7.171 15.25 5.585 16.283 4.791 17.797 C 3.514 16.21 2.75 14.195 2.75 12 Z M 15 16.75 C 16.434 16.75 17.652 17.679 18.083 18.969 C 16.457 20.39 14.329 21.25 12 21.25 C 9.671 21.25 7.543 20.39 5.917 18.969 C 6.348 17.679 7.566 16.75 9 16.75 H 15 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 1.25 12 C 1.25 6.063 6.063 1.25 12 1.25 C 17.937 1.25 22.75 6.063 22.75 12 C 22.75 15.048 21.48 17.802 19.442 19.757 C 17.512 21.61 14.888 22.75 12 22.75 C 9.112 22.75 6.488 21.61 4.558 19.757 C 2.52 17.802 1.25 15.048 1.25 12 Z M 18.083 18.969 C 17.652 17.679 16.434 16.75 15 16.75 H 9 C 7.566 16.75 6.348 17.679 5.917 18.969 C 7.544 20.39 9.671 21.25 12 21.25 C 14.329 21.25 16.456 20.39 18.083 18.969 Z M 12 4.25 C 9.377 4.25 7.25 6.377 7.25 9 C 7.25 11.623 9.377 13.75 12 13.75 C 14.623 13.75 16.75 11.623 16.75 9 C 16.75 6.377 14.623 4.25 12 4.25 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Users13.displayName = "Users13";
