"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users12.css";

/**
 * `Users12`
 *
 * - Category: `Users`
 * - Animation preset: `water-fill`
 */
export const Users12 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users12(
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
        <path d="M 18.923 19.216 C 20.82 17.396 22 14.836 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 14.836 3.18 17.396 5.077 19.216 M 18.923 19.216 C 17.126 20.94 14.687 22 12 22 C 9.313 22 6.874 20.94 5.077 19.216 M 18.923 19.216 C 18.559 17.382 16.941 16 15 16 H 9 C 7.059 16 5.441 17.382 5.077 19.216 M 16 9 C 16 11.209 14.209 13 12 13 C 9.791 13 8 11.209 8 9 C 8 6.791 9.791 5 12 5 C 14.209 5 16 6.791 16 9 Z" className="ri-part ri-part-1" />
        <path d="M 15 16 H 9 C 7.059 16 5.441 17.382 5.077 19.216 C 6.874 20.94 9.313 22 12 22 C 14.687 22 17.126 20.94 18.923 19.216 C 18.559 17.382 16.941 16 15 16 Z" className="ri-part ri-part-2" />
        <path d="M 16 9 C 16 11.209 14.209 13 12 13 C 9.791 13 8 11.209 8 9 C 8 6.791 9.791 5 12 5 C 14.209 5 16 6.791 16 9 Z" className="ri-part ri-part-3" />
        </svg>
      </span>
    );
  }
);
Users12.displayName = "Users12";
