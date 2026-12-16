"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential61.css";

/**
 * `Essential61`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential61 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential61(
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
        <path d="M 8 6.25 C 7.586 6.25 7.25 6.586 7.25 7 C 7.25 7.414 7.586 7.75 8 7.75 L 16 7.75 C 16.414 7.75 16.75 7.414 16.75 7 C 16.75 6.586 16.414 6.25 16 6.25 L 8 6.25 Z" />
        <path d="M 6.472 2.25 C 4.161 2.25 2.25 4.076 2.25 6.373 C 2.25 7.536 2.753 8.641 3.627 9.42 L 6.88 12.316 C 7.756 13.096 8.25 14.193 8.25 15.336 V 19.513 C 8.25 21.375 10.385 22.367 11.859 21.326 L 13.8 19.955 C 14.706 19.315 15.25 18.286 15.25 17.182 V 15.452 C 15.25 14.252 15.794 13.107 16.747 12.324 L 20.267 9.43 C 21.204 8.66 21.75 7.523 21.75 6.318 C 21.75 4.051 19.864 2.25 17.584 2.25 H 6.472 Z M 3.75 6.373 C 3.75 4.945 4.948 3.75 6.472 3.75 H 17.584 C 19.077 3.75 20.25 4.92 20.25 6.318 C 20.25 7.065 19.912 7.781 19.314 8.272 L 15.794 11.165 C 14.501 12.227 13.75 13.795 13.75 15.452 V 17.182 C 13.75 17.787 13.452 18.364 12.935 18.73 L 10.993 20.101 C 10.447 20.487 9.75 20.078 9.75 19.513 V 15.336 C 9.75 13.757 9.067 12.255 7.877 11.196 L 4.625 8.299 C 4.064 7.8 3.75 7.101 3.75 6.373 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 2.25 6.373 C 2.25 4.076 4.161 2.25 6.472 2.25 H 17.584 C 19.864 2.25 21.75 4.051 21.75 6.318 C 21.75 7.523 21.204 8.66 20.267 9.43 L 16.747 12.324 C 15.794 13.107 15.25 14.252 15.25 15.452 V 17.182 C 15.25 18.286 14.706 19.315 13.8 19.955 L 11.859 21.326 C 10.385 22.367 8.25 21.375 8.25 19.513 V 15.336 C 8.25 14.193 7.756 13.096 6.88 12.316 L 3.627 9.42 C 2.753 8.641 2.25 7.536 2.25 6.373 Z M 8 6.25 C 7.586 6.25 7.25 6.586 7.25 7 C 7.25 7.414 7.586 7.75 8 7.75 L 16 7.75 C 16.414 7.75 16.75 7.414 16.75 7 C 16.75 6.586 16.414 6.25 16 6.25 L 8 6.25 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential61.displayName = "Essential61";
