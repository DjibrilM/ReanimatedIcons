"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users2.css";

/**
 * Users (`Users2`)
 *
 * - Category: `Users`
 * - Animation preset: `user-plus-spin`
 */
export const Users2 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users2(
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
        <path d="M 9 2.25 C 6.377 2.25 4.25 4.377 4.25 7 C 4.25 9.623 6.377 11.75 9 11.75 C 11.623 11.75 13.75 9.623 13.75 7 C 13.75 4.377 11.623 2.25 9 2.25 Z M 5.75 7 C 5.75 5.205 7.205 3.75 9 3.75 C 10.795 3.75 12.25 5.205 12.25 7 C 12.25 8.795 10.795 10.25 9 10.25 C 7.205 10.25 5.75 8.795 5.75 7 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 19.75 9 C 19.75 8.586 19.414 8.25 19 8.25 C 18.586 8.25 18.25 8.586 18.25 9 V 11.25 H 16 C 15.586 11.25 15.25 11.586 15.25 12 C 15.25 12.414 15.586 12.75 16 12.75 H 18.25 V 15 C 18.25 15.414 18.586 15.75 19 15.75 C 19.414 15.75 19.75 15.414 19.75 15 V 12.75 H 22 C 22.414 12.75 22.75 12.414 22.75 12 C 22.75 11.586 22.414 11.25 22 11.25 H 19.75 V 9 Z" />
        <path d="M 6 13.25 C 3.377 13.25 1.25 15.377 1.25 18 C 1.25 20.623 3.377 22.75 6 22.75 H 12 C 14.623 22.75 16.75 20.623 16.75 18 C 16.75 15.377 14.623 13.25 12 13.25 H 6 Z M 2.75 18 C 2.75 16.205 4.205 14.75 6 14.75 H 12 C 13.795 14.75 15.25 16.205 15.25 18 C 15.25 19.795 13.795 21.25 12 21.25 H 6 C 4.205 21.25 2.75 19.795 2.75 18 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 9 2 C 6.377 2 4.25 4.127 4.25 6.75 C 4.25 9.373 6.377 11.5 9 11.5 C 11.623 11.5 13.75 9.373 13.75 6.75 C 13.75 4.127 11.623 2 9 2 Z" className="ri-user-body ri-part-1" />
        <path d="M 19.75 8.75 C 19.75 8.336 19.414 8 19 8 C 18.586 8 18.25 8.336 18.25 8.75 V 11 H 16 C 15.586 11 15.25 11.336 15.25 11.75 C 15.25 12.164 15.586 12.5 16 12.5 H 18.25 V 14.75 C 18.25 15.164 18.586 15.5 19 15.5 C 19.414 15.5 19.75 15.164 19.75 14.75 V 12.5 H 22 C 22.414 12.5 22.75 12.164 22.75 11.75 C 22.75 11.336 22.414 11 22 11 H 19.75 V 8.75 Z" style={{ transformOrigin: "19px 11.75px" }} className="ri-badge-part" />
        <path d="M 6 13 C 3.377 13 1.25 15.127 1.25 17.75 C 1.25 20.373 3.377 22.5 6 22.5 H 12 C 14.623 22.5 16.75 20.373 16.75 17.75 C 16.75 15.127 14.623 13 12 13 H 6 Z" className="ri-user-body ri-part-3" />
        </svg>
      </span>
    );
  }
);
Users2.displayName = "Users2";
