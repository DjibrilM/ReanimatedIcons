"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential26.css";

/**
 * `Essential26`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential26 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential26(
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
        <path d="M 20.091 1.709 C 14.741 0.736 9.259 0.736 3.909 1.709 C 1.79 2.094 0.25 3.94 0.25 6.094 V 14.429 C 0.25 17.301 2.785 19.514 5.631 19.126 C 7.496 18.871 9.372 18.729 11.25 18.699 V 21.584 C 10.626 21.628 10.004 21.726 9.393 21.879 L 7.818 22.273 C 7.416 22.373 7.172 22.78 7.272 23.182 C 7.373 23.584 7.78 23.828 8.182 23.728 L 9.757 23.334 C 10.493 23.15 11.247 23.058 12 23.058 C 12.753 23.058 13.507 23.15 14.243 23.334 L 15.818 23.728 C 16.22 23.828 16.627 23.584 16.728 23.182 C 16.828 22.78 16.584 22.373 16.182 22.273 L 14.607 21.879 C 13.996 21.726 13.374 21.628 12.75 21.584 V 18.699 C 14.628 18.729 16.504 18.871 18.369 19.126 C 21.215 19.514 23.75 17.301 23.75 14.429 V 6.094 C 23.75 3.94 22.21 2.094 20.091 1.709 Z M 4.178 3.185 C 9.35 2.244 14.65 2.244 19.822 3.185 C 21.228 3.44 22.25 4.665 22.25 6.094 V 14.429 C 22.25 16.392 20.517 17.905 18.572 17.639 C 16.391 17.342 14.196 17.193 12 17.193 C 9.804 17.193 7.609 17.342 5.428 17.639 C 3.483 17.905 1.75 16.392 1.75 14.429 V 6.094 C 1.75 4.665 2.772 3.44 4.178 3.185 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 3.909 1.709 C 9.259 0.736 14.741 0.736 20.091 1.709 C 22.21 2.094 23.75 3.94 23.75 6.094 V 14.429 C 23.75 17.301 21.215 19.514 18.369 19.126 C 16.504 18.871 14.628 18.729 12.75 18.699 V 21.584 C 13.374 21.628 13.996 21.726 14.607 21.879 L 16.182 22.273 C 16.584 22.373 16.828 22.78 16.728 23.182 C 16.627 23.584 16.22 23.828 15.818 23.728 L 14.243 23.334 C 13.507 23.15 12.753 23.058 12 23.058 C 11.247 23.058 10.493 23.15 9.757 23.334 L 8.182 23.728 C 7.78 23.828 7.373 23.584 7.272 23.182 C 7.172 22.78 7.416 22.373 7.818 22.273 L 9.393 21.879 C 10.004 21.726 10.626 21.628 11.25 21.584 V 18.699 C 9.372 18.729 7.496 18.871 5.631 19.126 C 2.785 19.514 0.25 17.301 0.25 14.429 V 6.094 C 0.25 3.94 1.79 2.094 3.909 1.709 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential26.displayName = "Essential26";
