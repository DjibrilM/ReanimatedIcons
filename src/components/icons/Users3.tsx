"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users3.css";

/**
 * UserAdd (`Users3`)
 *
 * - Category: `Users`
 * - Animation preset: `user-minus`
 */
export const Users3 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users3(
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
        <path d="M 9 1.25 C 6.377 1.25 4.25 3.377 4.25 6 C 4.25 8.623 6.377 10.75 9 10.75 C 11.623 10.75 13.75 8.623 13.75 6 C 13.75 3.377 11.623 1.25 9 1.25 Z M 5.75 6 C 5.75 4.205 7.205 2.75 9 2.75 C 10.795 2.75 12.25 4.205 12.25 6 C 12.25 7.795 10.795 9.25 9 9.25 C 7.205 9.25 5.75 7.795 5.75 6 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 16 10.25 C 15.586 10.25 15.25 10.586 15.25 11 C 15.25 11.414 15.586 11.75 16 11.75 H 22 C 22.414 11.75 22.75 11.414 22.75 11 C 22.75 10.586 22.414 10.25 22 10.25 H 16 Z" />
        <path d="M 6 12.25 C 3.377 12.25 1.25 14.377 1.25 17 C 1.25 19.623 3.377 21.75 6 21.75 H 12 C 14.623 21.75 16.75 19.623 16.75 17 C 16.75 14.377 14.623 12.25 12 12.25 H 6 Z M 2.75 17 C 2.75 15.205 4.205 13.75 6 13.75 H 12 C 13.795 13.75 15.25 15.205 15.25 17 C 15.25 18.795 13.795 20.25 12 20.25 H 6 C 4.205 20.25 2.75 18.795 2.75 17 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-user-minus" : "ri-hidden")}
        >
        <path d="M 9 2 C 6.377 2 4.25 4.127 4.25 6.75 C 4.25 9.373 6.377 11.5 9 11.5 C 11.623 11.5 13.75 9.373 13.75 6.75 C 13.75 4.127 11.623 2 9 2 Z" className="ri-user-body ri-part-1" />
        <path d="M 16 11 C 15.586 11 15.25 11.336 15.25 11.75 C 15.25 12.164 15.586 12.5 16 12.5 H 22 C 22.414 12.5 22.75 12.164 22.75 11.75 C 22.75 11.336 22.414 11 22 11 H 16 Z" style={{ transformOrigin: "19px 11.75px" }} className="ri-badge-part" />
        <path d="M 6 13 C 3.377 13 1.25 15.127 1.25 17.75 C 1.25 20.373 3.377 22.5 6 22.5 H 12 C 14.623 22.5 16.75 20.373 16.75 17.75 C 16.75 15.127 14.623 13 12 13 H 6 Z" className="ri-user-body ri-part-3" />
        </svg>
      </span>
    );
  }
);
Users3.displayName = "Users3";
