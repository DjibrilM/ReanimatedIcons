"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia35.css";

/**
 * `Multimedia35`
 *
 * - Category: `Multimedia`
 * - Animation preset: `music-bob`
 */
export const Multimedia35 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia35(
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
        <path d="M 10.75 10.036 L 19.25 7.486 V 12.478 C 18.623 12.007 17.844 11.728 17 11.728 C 14.929 11.728 13.25 13.407 13.25 15.478 C 13.25 17.549 14.929 19.228 17 19.228 C 19.071 19.228 20.75 17.549 20.75 15.478 V 3.478 C 20.75 1.98 19.3 0.909 17.868 1.35 L 13.287 2.759 L 11.245 3.343 C 10.064 3.68 9.25 4.759 9.25 5.987 V 15.478 C 8.623 15.007 7.844 14.728 7 14.728 C 4.929 14.728 3.25 16.407 3.25 18.478 C 3.25 20.549 4.929 22.228 7 22.228 C 9.071 22.228 10.75 20.549 10.75 18.478 V 10.036 Z M 18.309 2.783 C 18.777 2.639 19.25 2.989 19.25 3.478 V 5.92 L 10.75 8.47 V 5.987 C 10.75 5.429 11.12 4.938 11.657 4.785 L 13.713 4.197 L 18.309 2.783 Z M 17 13.228 C 18.243 13.228 19.25 14.236 19.25 15.478 C 19.25 16.721 18.243 17.728 17 17.728 C 15.757 17.728 14.75 16.721 14.75 15.478 C 14.75 14.236 15.757 13.228 17 13.228 Z M 7 16.228 C 8.243 16.228 9.25 17.236 9.25 18.478 C 9.25 19.721 8.243 20.728 7 20.728 C 5.757 20.728 4.75 19.721 4.75 18.478 C 4.75 17.236 5.757 16.228 7 16.228 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-music-bob" : "ri-hidden")}
        >
        <path d="M 19.25 7.486 L 10.75 10.036 V 18.478 C 10.75 20.549 9.071 22.228 7 22.228 C 4.929 22.228 3.25 20.549 3.25 18.478 C 3.25 16.407 4.929 14.728 7 14.728 C 7.844 14.728 8.623 15.007 9.25 15.477 V 5.986 C 9.25 4.758 10.064 3.679 11.245 3.342 L 13.287 2.759 L 17.868 1.349 C 19.3 0.908 20.75 1.979 20.75 3.478 V 15.478 C 20.75 17.549 19.071 19.228 17 19.228 C 14.929 19.228 13.25 17.549 13.25 15.478 C 13.25 13.407 14.929 11.728 17 11.728 C 17.844 11.728 18.623 12.007 19.25 12.477 V 7.486 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Multimedia35.displayName = "Multimedia35";
