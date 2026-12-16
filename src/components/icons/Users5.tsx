"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users5.css";

/**
 * `Users5`
 *
 * - Category: `Users`
 * - Animation preset: `user-plus-spin`
 */
export const Users5 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users5(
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
        <path d="M 11 2.25 C 8.377 2.25 6.25 4.377 6.25 7 C 6.25 9.623 8.377 11.75 11 11.75 C 13.623 11.75 15.75 9.623 15.75 7 C 15.75 4.377 13.623 2.25 11 2.25 Z M 7.75 7 C 7.75 5.205 9.205 3.75 11 3.75 C 12.795 3.75 14.25 5.205 14.25 7 C 14.25 8.795 12.795 10.25 11 10.25 C 9.205 10.25 7.75 8.795 7.75 7 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 8 13.25 C 5.377 13.25 3.25 15.377 3.25 18 C 3.25 20.623 5.377 22.75 8 22.75 H 14 C 14.414 22.75 14.75 22.414 14.75 22 C 14.75 21.586 14.414 21.25 14 21.25 H 8 C 6.205 21.25 4.75 19.795 4.75 18 C 4.75 16.205 6.205 14.75 8 14.75 H 14 C 14.414 14.75 14.75 14.414 14.75 14 C 14.75 13.586 14.414 13.25 14 13.25 H 8 Z" />
        <path d="M 18.75 15 C 18.75 14.586 18.414 14.25 18 14.25 C 17.586 14.25 17.25 14.586 17.25 15 V 17.25 H 15 C 14.586 17.25 14.25 17.586 14.25 18 C 14.25 18.414 14.586 18.75 15 18.75 H 17.25 V 21 C 17.25 21.414 17.586 21.75 18 21.75 C 18.414 21.75 18.75 21.414 18.75 21 V 18.75 H 21 C 21.414 18.75 21.75 18.414 21.75 18 C 21.75 17.586 21.414 17.25 21 17.25 H 18.75 V 15 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-user-plus-spin" : "ri-hidden")}
        >
        <path d="M 18.75 15 C 18.75 14.586 18.414 14.25 18 14.25 C 17.586 14.25 17.25 14.586 17.25 15 V 17.25 H 15 C 14.586 17.25 14.25 17.586 14.25 18 C 14.25 18.414 14.586 18.75 15 18.75 H 17.25 V 21 C 17.25 21.414 17.586 21.75 18 21.75 C 18.414 21.75 18.75 21.414 18.75 21 V 18.75 H 21 C 21.414 18.75 21.75 18.414 21.75 18 C 21.75 17.586 21.414 17.25 21 17.25 H 18.75 V 15 Z" style={{ transformOrigin: "18px 18px" }} className="ri-badge-part" />
        <path d="M 6 6.75 C 6 4.127 8.127 2 10.75 2 C 13.373 2 15.5 4.127 15.5 6.75 C 15.5 9.373 13.373 11.5 10.75 11.5 C 8.127 11.5 6 9.373 6 6.75 Z" className="ri-user-body ri-part-2" />
        <path d="M 3 17.75 C 3 15.127 5.127 13 7.75 13 H 13.75 C 14.73 13 15.64 13.297 16.396 13.805 C 16.147 14.138 16 14.552 16 15 V 16 H 15 C 13.895 16 13 16.895 13 18 C 13 19.105 13.895 20 15 20 H 16 V 21 C 16 21.297 16.065 21.579 16.181 21.832 C 15.47 22.256 14.638 22.5 13.75 22.5 H 7.75 C 5.127 22.5 3 20.373 3 17.75 Z" className="ri-user-body ri-part-3" />
        </svg>
      </span>
    );
  }
);
Users5.displayName = "Users5";
