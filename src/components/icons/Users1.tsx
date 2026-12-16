"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users1.css";

/**
 * User (`Users1`)
 *
 * - Category: `Users`
 * - Animation preset: `water-fill`
 * - Aliases: Profile
 */
export const Users1 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users1(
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
        <path d="M 12 2.25 C 9.377 2.25 7.25 4.377 7.25 7 C 7.25 9.623 9.377 11.75 12 11.75 C 14.623 11.75 16.75 9.623 16.75 7 C 16.75 4.377 14.623 2.25 12 2.25 Z M 8.75 7 C 8.75 5.205 10.205 3.75 12 3.75 C 13.795 3.75 15.25 5.205 15.25 7 C 15.25 8.795 13.795 10.25 12 10.25 C 10.205 10.25 8.75 8.795 8.75 7 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 9 13.25 C 6.377 13.25 4.25 15.377 4.25 18 C 4.25 20.623 6.377 22.75 9 22.75 H 15 C 17.623 22.75 19.75 20.623 19.75 18 C 19.75 15.377 17.623 13.25 15 13.25 H 9 Z M 5.75 18 C 5.75 16.205 7.205 14.75 9 14.75 H 15 C 16.795 14.75 18.25 16.205 18.25 18 C 18.25 19.795 16.795 21.25 15 21.25 H 9 C 7.205 21.25 5.75 19.795 5.75 18 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 12 2 C 9.377 2 7.25 4.127 7.25 6.75 C 7.25 9.373 9.377 11.5 12 11.5 C 14.623 11.5 16.75 9.373 16.75 6.75 C 16.75 4.127 14.623 2 12 2 Z" className="ri-part ri-part-1" />
        <path d="M 9 13 C 6.377 13 4.25 15.127 4.25 17.75 C 4.25 20.373 6.377 22.5 9 22.5 H 15 C 17.623 22.5 19.75 20.373 19.75 17.75 C 19.75 15.127 17.623 13 15 13 H 9 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Users1.displayName = "Users1";
