"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Location1.css";

/**
 * Location (`Location1`)
 *
 * - Category: `Location`
 * - Animation preset: `pin-sparkle`
 * - Aliases: MapPin
 */
export const Location1 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Location1(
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
        <path d="M 12 6.25 C 9.929 6.25 8.25 7.929 8.25 10 C 8.25 12.071 9.929 13.75 12 13.75 C 14.071 13.75 15.75 12.071 15.75 10 C 15.75 7.929 14.071 6.25 12 6.25 Z M 9.75 10 C 9.75 8.757 10.757 7.75 12 7.75 C 13.243 7.75 14.25 8.757 14.25 10 C 14.25 11.243 13.243 12.25 12 12.25 C 10.757 12.25 9.75 11.243 9.75 10 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 0.25 C 7.117 0.25 3.25 4.493 3.25 9.609 C 3.25 11.249 4.065 13.181 5.091 14.995 C 6.133 16.837 7.463 18.676 8.629 20.163 L 8.668 20.213 C 9.237 20.939 9.722 21.557 10.192 21.984 C 10.705 22.45 11.271 22.755 12 22.755 C 12.729 22.755 13.295 22.45 13.808 21.984 C 14.278 21.557 14.763 20.939 15.332 20.213 L 15.371 20.163 C 16.537 18.676 17.867 16.837 18.909 14.995 C 19.935 13.181 20.75 11.249 20.75 9.609 C 20.75 4.493 16.883 0.25 12 0.25 Z M 4.75 9.609 C 4.75 5.216 8.047 1.75 12 1.75 C 15.953 1.75 19.25 5.216 19.25 9.609 C 19.25 10.835 18.61 12.476 17.604 14.256 C 16.614 16.006 15.334 17.779 14.191 19.238 C 13.572 20.027 13.164 20.543 12.799 20.874 C 12.466 21.176 12.244 21.255 12 21.255 C 11.756 21.255 11.534 21.176 11.201 20.874 C 10.836 20.543 10.428 20.027 9.809 19.238 C 8.666 17.779 7.386 16.006 6.396 14.256 C 5.39 12.476 4.75 10.835 4.75 9.609 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-pin-sparkle" : "ri-hidden")}
        >
        <g className="ri-main-shape">
          <path d="M 14.781 19.7 C 17.091 16.755 20 12.476 20 9.609 C 20 4.854 16.418 1 12 1 C 7.582 1 4 4.854 4 9.609 C 4 12.476 6.909 16.755 9.219 19.7 C 10.424 21.237 11.027 22.005 12 22.005 C 12.973 22.005 13.576 21.237 14.781 19.7 Z M 12 13 C 10.343 13 9 11.657 9 10 C 9 8.343 10.343 7 12 7 C 13.657 7 15 8.343 15 10 C 15 11.657 13.657 13 12 13 Z" fillRule="evenodd" clipRule="evenodd" />
        </g>
        <path d="M22 -0.5L22.8 1.7L25 2.5L22.8 3.3L22 5.5L21.2 3.3L19 2.5L21.2 1.7Z" className="ri-sparkle-1" />
        <path d="M1.5 3.3L2.1 4.9L3.7 5.5L2.1 6.1L1.5 7.7L0.9 6.1L-0.7 5.5L0.9 4.9Z" className="ri-sparkle-2" />
        <path d="M23 11L23.55 12.45L25 13L23.55 13.55L23 15L22.45 13.55L21 13L22.45 12.45Z" className="ri-sparkle-3" />
        </svg>
      </span>
    );
  }
);
Location1.displayName = "Location1";
