"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security23.css";

/**
 * `Security23`
 *
 * - Category: `Security`
 * - Animation preset: `dots-wave`
 */
export const Security23 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security23(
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
        <path d="M 15 2.25 C 14.586 2.25 14.25 2.586 14.25 3 C 14.25 3.414 14.586 3.75 15 3.75 H 16 C 18.347 3.75 20.25 5.653 20.25 8 V 9 C 20.25 9.414 20.586 9.75 21 9.75 C 21.414 9.75 21.75 9.414 21.75 9 V 8 C 21.75 4.824 19.176 2.25 16 2.25 H 15 Z" />
        <path d="M 8 2.25 C 4.824 2.25 2.25 4.824 2.25 8 V 9 C 2.25 9.414 2.586 9.75 3 9.75 C 3.414 9.75 3.75 9.414 3.75 9 V 8 C 3.75 5.653 5.653 3.75 8 3.75 H 9 C 9.414 3.75 9.75 3.414 9.75 3 C 9.75 2.586 9.414 2.25 9 2.25 H 8 Z" />
        <path d="M 8 5.25 C 6.481 5.25 5.25 6.481 5.25 8 C 5.25 9.519 6.481 10.75 8 10.75 C 9.519 10.75 10.75 9.519 10.75 8 C 10.75 6.481 9.519 5.25 8 5.25 Z M 6.75 8 C 6.75 7.31 7.31 6.75 8 6.75 C 8.69 6.75 9.25 7.31 9.25 8 C 9.25 8.69 8.69 9.25 8 9.25 C 7.31 9.25 6.75 8.69 6.75 8 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 16 13.25 C 14.481 13.25 13.25 14.481 13.25 16 C 13.25 17.519 14.481 18.75 16 18.75 C 17.519 18.75 18.75 17.519 18.75 16 C 18.75 14.481 17.519 13.25 16 13.25 Z M 14.75 16 C 14.75 15.31 15.31 14.75 16 14.75 C 16.69 14.75 17.25 15.31 17.25 16 C 17.25 16.69 16.69 17.25 16 17.25 C 15.31 17.25 14.75 16.69 14.75 16 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 8 14.25 C 7.034 14.25 6.25 15.034 6.25 16 C 6.25 16.966 7.034 17.75 8 17.75 C 8.966 17.75 9.75 16.966 9.75 16 C 9.75 15.034 8.966 14.25 8 14.25 Z M 7.75 16 C 7.75 15.862 7.862 15.75 8 15.75 C 8.138 15.75 8.25 15.862 8.25 16 C 8.25 16.138 8.138 16.25 8 16.25 C 7.862 16.25 7.75 16.138 7.75 16 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 3.75 15 C 3.75 14.586 3.414 14.25 3 14.25 C 2.586 14.25 2.25 14.586 2.25 15 V 16 C 2.25 19.176 4.824 21.75 8 21.75 H 9 C 9.414 21.75 9.75 21.414 9.75 21 C 9.75 20.586 9.414 20.25 9 20.25 H 8 C 5.653 20.25 3.75 18.347 3.75 16 V 15 Z" />
        <path d="M 21.75 15 C 21.75 14.586 21.414 14.25 21 14.25 C 20.586 14.25 20.25 14.586 20.25 15 V 16 C 20.25 18.347 18.347 20.25 16 20.25 H 15 C 14.586 20.25 14.25 20.586 14.25 21 C 14.25 21.414 14.586 21.75 15 21.75 H 16 C 19.176 21.75 21.75 19.176 21.75 16 V 15 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-dots-wave" : "ri-hidden")}
        >
        <path d="M 9.75 21 C 9.75 21.414 9.414 21.75 9 21.75 H 8 C 4.824 21.75 2.25 19.176 2.25 16 V 15 C 2.25 14.586 2.586 14.25 3 14.25 C 3.414 14.25 3.75 14.586 3.75 15 V 16 C 3.75 18.347 5.653 20.25 8 20.25 H 9 C 9.414 20.25 9.75 20.586 9.75 21 Z" className="ri-part ri-part-1" />
        <path d="M 21.75 16 C 21.75 19.176 19.176 21.75 16 21.75 H 15 C 14.586 21.75 14.25 21.414 14.25 21 C 14.25 20.586 14.586 20.25 15 20.25 H 16 C 18.347 20.25 20.25 18.347 20.25 16 V 15 C 20.25 14.586 20.586 14.25 21 14.25 C 21.414 14.25 21.75 14.586 21.75 15 V 16 Z" className="ri-part ri-part-2" />
        <path d="M 18.75 16 C 18.75 17.519 17.519 18.75 16 18.75 C 14.481 18.75 13.25 17.519 13.25 16 C 13.25 14.481 14.481 13.25 16 13.25 C 17.519 13.25 18.75 14.481 18.75 16 Z" className="ri-part ri-part-3" />
        <path d="M 9.75 16 C 9.75 16.966 8.966 17.75 8 17.75 C 7.034 17.75 6.25 16.966 6.25 16 C 6.25 15.034 7.034 14.25 8 14.25 C 8.966 14.25 9.75 15.034 9.75 16 Z" className="ri-part ri-part-4" />
        <path d="M 10.75 8 C 10.75 9.519 9.519 10.75 8 10.75 C 6.481 10.75 5.25 9.519 5.25 8 C 5.25 6.481 6.481 5.25 8 5.25 C 9.519 5.25 10.75 6.481 10.75 8 Z" className="ri-part ri-part-5" />
        <path d="M 21 9.75 C 20.586 9.75 20.25 9.414 20.25 9 V 8 C 20.25 5.653 18.347 3.75 16 3.75 H 15 C 14.586 3.75 14.25 3.414 14.25 3 C 14.25 2.586 14.586 2.25 15 2.25 H 16 C 19.176 2.25 21.75 4.824 21.75 8 V 9 C 21.75 9.414 21.414 9.75 21 9.75 Z" className="ri-part ri-part-6" />
        <path d="M 3 9.75 C 2.586 9.75 2.25 9.414 2.25 9 V 8 C 2.25 4.824 4.824 2.25 8 2.25 H 9 C 9.414 2.25 9.75 2.586 9.75 3 C 9.75 3.414 9.414 3.75 9 3.75 H 8 C 5.653 3.75 3.75 5.653 3.75 8 V 9 C 3.75 9.414 3.414 9.75 3 9.75 Z" className="ri-part ri-part-7" />
        </svg>
      </span>
    );
  }
);
Security23.displayName = "Security23";
