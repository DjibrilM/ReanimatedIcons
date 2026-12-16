"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users4.css";

/**
 * UserRemove (`Users4`)
 *
 * - Category: `Users`
 * - Animation preset: `user-x-spin`
 */
export const Users4 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users4(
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
        <path d="M 17.652 9.591 C 17.359 9.298 16.884 9.298 16.591 9.591 C 16.298 9.884 16.298 10.359 16.591 10.652 L 18.182 12.243 L 16.591 13.834 C 16.298 14.127 16.298 14.601 16.591 14.894 C 16.884 15.187 17.359 15.187 17.652 14.894 L 19.243 13.303 L 20.834 14.894 C 21.127 15.187 21.601 15.187 21.894 14.894 C 22.187 14.601 22.187 14.127 21.894 13.834 L 20.303 12.243 L 21.894 10.652 C 22.187 10.359 22.187 9.884 21.894 9.591 C 21.601 9.298 21.127 9.298 20.834 9.591 L 19.243 11.182 L 17.652 9.591 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-user-x-spin" : "ri-hidden")}
        >
        <path d="M 9.75 2 C 7.127 2 5 4.127 5 6.75 C 5 9.373 7.127 11.5 9.75 11.5 C 12.373 11.5 14.5 9.373 14.5 6.75 C 14.5 4.127 12.373 2 9.75 2 Z" className="ri-user-body ri-part-1" />
        <path d="M 18.402 9.341 C 18.109 9.048 17.634 9.048 17.341 9.341 C 17.048 9.634 17.048 10.109 17.341 10.402 L 18.932 11.993 L 17.341 13.584 C 17.048 13.877 17.048 14.351 17.341 14.644 C 17.634 14.937 18.109 14.937 18.402 14.644 L 19.993 13.053 L 21.584 14.644 C 21.877 14.937 22.351 14.937 22.644 14.644 C 22.937 14.351 22.937 13.877 22.644 13.584 L 21.053 11.993 L 22.644 10.402 C 22.937 10.109 22.937 9.634 22.644 9.341 C 22.351 9.048 21.877 9.048 21.584 9.341 L 19.993 10.932 L 18.402 9.341 Z" style={{ transformOrigin: "19.9925px 11.9925px" }} className="ri-badge-part" />
        <path d="M 6.75 13 C 4.127 13 2 15.127 2 17.75 C 2 20.373 4.127 22.5 6.75 22.5 H 12.75 C 15.373 22.5 17.5 20.373 17.5 17.75 C 17.5 15.127 15.373 13 12.75 13 H 6.75 Z" className="ri-user-body ri-part-3" />
        </svg>
      </span>
    );
  }
);
Users4.displayName = "Users4";
