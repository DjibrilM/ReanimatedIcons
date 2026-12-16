"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows4.css";

/**
 * ArrowRight (`Arrows4`)
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-up`
 */
export const Arrows4 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows4(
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
        <path d="M 10.206 3.113 C 10.61 2.707 11.058 2.371 11.631 2.279 C 11.753 2.26 11.877 2.25 12 2.25 C 12.123 2.25 12.247 2.26 12.369 2.279 C 12.942 2.371 13.39 2.707 13.794 3.113 C 14.188 3.508 14.628 4.063 15.161 4.735 L 16.588 6.534 C 16.845 6.859 16.791 7.33 16.466 7.588 C 16.141 7.845 15.67 7.791 15.412 7.466 L 14.014 5.703 C 13.456 4.999 13.073 4.517 12.75 4.19 V 17 C 12.75 17.414 12.414 17.75 12 17.75 C 11.586 17.75 11.25 17.414 11.25 17 V 4.19 C 10.927 4.517 10.544 4.999 9.986 5.703 L 8.588 7.466 C 8.33 7.791 7.859 7.845 7.534 7.588 C 7.209 7.33 7.155 6.859 7.412 6.534 L 8.839 4.735 C 9.372 4.063 9.812 3.508 10.206 3.113 Z" />
        <path d="M 20.6 10.55 C 20.351 10.218 19.881 10.152 19.55 10.4 C 19.219 10.649 19.152 11.119 19.401 11.45 C 19.934 12.161 20.25 13.042 20.25 14 V 15 C 20.25 15.958 20.248 16.349 20.198 16.665 C 19.91 18.483 18.483 19.91 16.665 20.198 C 16.349 20.248 15.958 20.25 15 20.25 H 9 C 8.042 20.25 7.651 20.248 7.335 20.198 C 5.517 19.91 4.09 18.483 3.802 16.665 C 3.752 16.349 3.75 15.958 3.75 15 V 14 C 3.75 13.042 4.066 12.161 4.599 11.45 C 4.848 11.119 4.781 10.649 4.45 10.4 C 4.119 10.152 3.649 10.218 3.4 10.55 C 2.678 11.511 2.25 12.706 2.25 14 L 2.25 15.081 C 2.25 15.933 2.25 16.452 2.321 16.899 C 2.71 19.36 4.64 21.29 7.101 21.679 C 7.548 21.75 8.067 21.75 8.919 21.75 H 15.081 C 15.933 21.75 16.452 21.75 16.9 21.679 C 19.36 21.29 21.29 19.36 21.679 16.899 C 21.75 16.452 21.75 15.933 21.75 15.081 L 21.75 14 C 21.75 12.706 21.322 11.511 20.6 10.55 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-up" : "ri-hidden")}
        >
        <path d="M 11.25 17 C 11.25 17.414 11.586 17.75 12 17.75 C 12.414 17.75 12.75 17.414 12.75 17 L 12.75 9 H 15 C 15.929 9 16.394 9 16.782 9.062 C 18.922 9.4 20.6 11.078 20.938 13.218 C 21 13.606 21 14.071 21 15 C 21 15.929 21 16.394 20.938 16.782 C 20.6 18.922 18.922 20.6 16.782 20.938 C 16.394 21 15.929 21 15 21 H 9 C 8.071 21 7.606 21 7.218 20.938 C 5.078 20.6 3.4 18.922 3.062 16.782 C 3 16.394 3 15.929 3 15 C 3 14.071 3 13.606 3.062 13.218 C 3.4 11.078 5.078 9.4 7.218 9.062 C 7.606 9 8.071 9 9 9 H 11.25 L 11.25 17 Z M 11.25 9 L 11.25 4.19 C 10.927 4.517 10.544 4.999 9.986 5.703 L 8.588 7.466 C 8.33 7.791 7.859 7.845 7.534 7.588 C 7.209 7.33 7.155 6.859 7.412 6.534 L 8.839 4.735 C 9.372 4.063 9.812 3.508 10.206 3.113 C 10.61 2.707 11.058 2.371 11.631 2.279 C 11.753 2.26 11.877 2.25 12 2.25 C 12.123 2.25 12.247 2.26 12.369 2.279 C 12.942 2.371 13.39 2.707 13.794 3.113 C 14.188 3.508 14.628 4.063 15.161 4.735 L 16.588 6.534 C 16.845 6.859 16.791 7.33 16.466 7.588 C 16.141 7.845 15.67 7.791 15.412 7.466 L 14.014 5.703 C 13.456 4.999 13.073 4.517 12.75 4.19 L 12.75 9 H 11.25 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows4.displayName = "Arrows4";
