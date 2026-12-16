"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential7.css";

/**
 * Setting (`Essential7`)
 *
 * - Category: `Essential`
 * - Animation preset: `gear-spin`
 * - Aliases: Settings, Gear
 */
export const Essential7 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential7(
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
        <path d="M 12 8.25 C 9.929 8.25 8.25 9.929 8.25 12 C 8.25 14.071 9.929 15.75 12 15.75 C 14.071 15.75 15.75 14.071 15.75 12 C 15.75 9.929 14.071 8.25 12 8.25 Z M 9.75 12 C 9.75 10.757 10.757 9.75 12 9.75 C 13.243 9.75 14.25 10.757 14.25 12 C 14.25 13.243 13.243 14.25 12 14.25 C 10.757 14.25 9.75 13.243 9.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 15.415 3.232 C 14.434 -0.203 9.566 -0.203 8.585 3.232 C 8.281 4.297 7.188 4.928 6.114 4.659 C 2.649 3.79 0.215 8.007 2.7 10.573 C 3.469 11.369 3.469 12.631 2.7 13.427 C 0.215 15.993 2.649 20.21 6.114 19.341 C 7.188 19.072 8.281 19.703 8.585 20.768 C 9.566 24.203 14.434 24.203 15.415 20.768 C 15.718 19.703 16.812 19.072 17.886 19.341 C 21.351 20.21 23.785 15.993 21.3 13.427 C 20.53 12.631 20.53 11.369 21.3 10.573 C 23.785 8.007 21.351 3.79 17.886 4.659 C 16.812 4.928 15.718 4.297 15.415 3.232 Z M 10.028 3.644 C 10.594 1.66 13.406 1.66 13.972 3.644 C 14.498 5.487 16.391 6.58 18.25 6.114 C 20.252 5.612 21.658 8.048 20.223 9.53 C 18.89 10.907 18.89 13.093 20.223 14.47 C 21.658 15.953 20.252 18.388 18.25 17.886 C 16.391 17.42 14.498 18.513 13.972 20.356 C 13.406 22.34 10.594 22.34 10.028 20.356 C 9.502 18.513 7.608 17.42 5.75 17.886 C 3.748 18.388 2.342 15.953 3.777 14.47 C 5.11 13.093 5.11 10.907 3.777 9.53 C 2.342 8.048 3.748 5.612 5.75 6.114 C 7.608 6.58 9.502 5.487 10.028 3.644 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-gear-spin" : "ri-hidden")}
        >
        <path d="M 9.75 12 C 9.75 10.757 10.757 9.75 12 9.75 C 13.243 9.75 14.25 10.757 14.25 12 C 14.25 13.242 13.243 14.25 12 14.25 C 10.757 14.25 9.75 13.242 9.75 12 Z" className="ri-part ri-part-1" />
        <path d="M 8.585 3.232 C 9.566 -0.204 14.434 -0.204 15.415 3.232 C 15.718 4.296 16.812 4.928 17.886 4.658 C 21.351 3.79 23.785 8.006 21.3 10.573 C 20.53 11.368 20.53 12.631 21.3 13.426 C 23.785 15.993 21.351 20.209 17.886 19.341 C 16.812 19.071 15.718 19.703 15.415 20.767 C 14.434 24.203 9.566 24.203 8.585 20.767 C 8.281 19.703 7.188 19.071 6.114 19.341 C 2.649 20.209 0.215 15.993 2.7 13.426 C 3.469 12.631 3.469 11.368 2.7 10.573 C 0.215 8.006 2.649 3.79 6.114 4.658 C 7.188 4.928 8.281 4.296 8.585 3.232 Z M 12 8.25 C 9.929 8.25 8.25 9.928 8.25 12 C 8.25 14.071 9.929 15.75 12 15.75 C 14.071 15.75 15.75 14.071 15.75 12 C 15.75 9.928 14.071 8.25 12 8.25 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Essential7.displayName = "Essential7";
