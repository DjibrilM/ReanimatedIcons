"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential22.css";

/**
 * `Essential22`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential22 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential22(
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
        <path d="M 15.25 10 C 15.25 10.414 15.586 10.75 16 10.75 C 16.414 10.75 16.75 10.414 16.75 10 C 16.75 7.377 14.623 5.25 12 5.25 C 11.586 5.25 11.25 5.586 11.25 6 C 11.25 6.414 11.586 6.75 12 6.75 C 13.795 6.75 15.25 8.205 15.25 10 Z" />
        <path d="M 5 10 C 5 8.139 5 7.208 5.245 6.455 C 5.739 4.933 6.933 3.739 8.455 3.245 C 9.208 3 10.139 3 12 3 C 13.861 3 14.792 3 15.545 3.245 C 17.067 3.739 18.261 4.933 18.755 6.455 C 19 7.208 19 8.139 19 10 V 17.387 C 19 19.304 19 20.263 18.658 20.77 C 18.24 21.389 17.512 21.724 16.77 21.638 C 16.163 21.568 15.435 20.944 13.979 19.697 C 13.339 19.147 13.018 18.873 12.666 18.748 C 12.235 18.596 11.765 18.596 11.334 18.748 C 10.982 18.873 10.661 19.147 10.021 19.697 C 8.565 20.944 7.837 21.568 7.23 21.638 C 6.488 21.724 5.76 21.389 5.342 20.77 C 5 20.263 5 19.304 5 17.387 V 10 Z M 17.329 6.918 C 17.481 7.389 17.5 8.022 17.5 10 V 17.387 C 17.5 18.372 17.499 19.02 17.462 19.49 C 17.438 19.795 17.403 19.925 17.394 19.96 C 17.294 20.087 17.139 20.158 16.978 20.151 C 16.945 20.136 16.824 20.078 16.577 19.897 C 16.196 19.619 15.703 19.198 14.955 18.558 C 14.912 18.521 14.869 18.483 14.826 18.446 C 14.324 18.013 13.793 17.556 13.166 17.334 C 12.412 17.068 11.588 17.068 10.834 17.334 C 10.207 17.556 9.677 18.013 9.175 18.446 C 9.164 18.455 9.153 18.464 9.142 18.474 C 9.109 18.502 9.077 18.53 9.045 18.558 C 8.297 19.198 7.804 19.619 7.423 19.897 C 7.176 20.078 7.055 20.136 7.022 20.151 C 6.861 20.158 6.706 20.087 6.606 19.96 C 6.597 19.925 6.562 19.795 6.538 19.49 C 6.501 19.02 6.5 18.372 6.5 17.387 V 10 C 6.5 8.022 6.519 7.389 6.671 6.918 C 7.018 5.853 7.853 5.018 8.918 4.671 C 9.389 4.519 10.022 4.5 12 4.5 C 13.978 4.5 14.611 4.519 15.082 4.671 C 16.147 5.018 16.982 5.853 17.329 6.918 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 5.245 6.455 C 5 7.208 5 8.139 5 10 V 17.387 C 5 19.304 5 20.263 5.342 20.77 C 5.76 21.389 6.488 21.724 7.23 21.638 C 7.837 21.568 8.565 20.944 10.021 19.697 C 10.661 19.147 10.982 18.873 11.334 18.748 C 11.765 18.596 12.235 18.596 12.666 18.748 C 13.018 18.873 13.339 19.147 13.979 19.697 C 15.435 20.944 16.163 21.568 16.77 21.638 C 17.512 21.724 18.24 21.389 18.658 20.77 C 19 20.263 19 19.304 19 17.387 V 10 C 19 8.139 19 7.208 18.755 6.455 C 18.261 4.933 17.067 3.739 15.545 3.245 C 14.792 3 13.861 3 12 3 C 10.139 3 9.208 3 8.455 3.245 C 6.933 3.739 5.739 4.933 5.245 6.455 Z M 12 5.25 C 11.586 5.25 11.25 5.586 11.25 6 C 11.25 6.414 11.586 6.75 12 6.75 C 13.795 6.75 15.25 8.205 15.25 10 C 15.25 10.414 15.586 10.75 16 10.75 C 16.414 10.75 16.75 10.414 16.75 10 C 16.75 7.377 14.623 5.25 12 5.25 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential22.displayName = "Essential22";
