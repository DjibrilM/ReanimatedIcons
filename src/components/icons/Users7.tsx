"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users7.css";

/**
 * `Users7`
 *
 * - Category: `Users`
 * - Animation preset: `user-x-spin`
 */
export const Users7 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users7(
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
        <path d="M 20.894 16.652 C 21.187 16.359 21.187 15.884 20.894 15.591 C 20.601 15.298 20.127 15.298 19.834 15.591 L 18.243 17.182 L 16.652 15.591 C 16.359 15.298 15.884 15.298 15.591 15.591 C 15.298 15.884 15.298 16.359 15.591 16.652 L 17.182 18.243 L 15.591 19.834 C 15.298 20.127 15.298 20.601 15.591 20.894 C 15.884 21.187 16.359 21.187 16.652 20.894 L 18.243 19.303 L 19.834 20.894 C 20.127 21.187 20.601 21.187 20.894 20.894 C 21.187 20.601 21.187 20.127 20.894 19.834 L 19.303 18.243 L 20.894 16.652 Z" />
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
        <path d="M 5.25 6.75 C 5.25 4.127 7.377 2 10 2 C 12.623 2 14.75 4.127 14.75 6.75 C 14.75 9.373 12.623 11.5 10 11.5 C 7.377 11.5 5.25 9.373 5.25 6.75 Z" className="ri-user-body ri-part-1" />
        <path d="M 2.25 17.75 C 2.25 15.127 4.377 13 7 13 H 13 C 14.169 13 15.239 13.422 16.066 14.122 C 15.573 14.136 15.084 14.331 14.707 14.707 C 13.926 15.488 13.926 16.754 14.707 17.536 L 15.414 18.243 L 14.707 18.95 C 13.926 19.731 13.926 20.997 14.707 21.778 C 14.809 21.88 14.919 21.968 15.035 22.043 C 14.418 22.336 13.728 22.5 13 22.5 H 7 C 4.377 22.5 2.25 20.373 2.25 17.75 Z" className="ri-user-body ri-part-2" />
        <path d="M 20.894 16.652 C 21.187 16.359 21.187 15.884 20.894 15.591 C 20.601 15.298 20.127 15.298 19.834 15.591 L 18.243 17.182 L 16.652 15.591 C 16.359 15.298 15.884 15.298 15.591 15.591 C 15.298 15.884 15.298 16.359 15.591 16.652 L 17.182 18.243 L 15.591 19.834 C 15.298 20.127 15.298 20.601 15.591 20.894 C 15.884 21.187 16.359 21.187 16.652 20.894 L 18.243 19.303 L 19.834 20.894 C 20.127 21.187 20.601 21.187 20.894 20.894 C 21.187 20.601 21.187 20.127 20.894 19.834 L 19.303 18.243 L 20.894 16.652 Z" style={{ transformOrigin: "18.2425px 18.2425px" }} className="ri-badge-part" />
        </svg>
      </span>
    );
  }
);
Users7.displayName = "Users7";
