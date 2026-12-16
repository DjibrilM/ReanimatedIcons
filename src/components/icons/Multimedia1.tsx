"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia1.css";

/**
 * Play (`Multimedia1`)
 *
 * - Category: `Multimedia`
 * - Animation preset: `shutter-snap`
 */
export const Multimedia1 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia1(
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
        <path d="M 4.568 2 C 4.568 1.586 4.232 1.25 3.818 1.25 C 3.404 1.25 3.068 1.586 3.068 2 V 3.068 H 2 C 1.586 3.068 1.25 3.404 1.25 3.818 C 1.25 4.232 1.586 4.568 2 4.568 H 3.068 L 3.068 10.239 C 3.068 12.548 3.068 14.357 3.258 15.768 C 3.452 17.213 3.858 18.353 4.752 19.248 C 5.647 20.142 6.787 20.548 8.232 20.742 C 9.643 20.932 11.452 20.932 13.761 20.932 H 19.432 L 19.432 22 C 19.432 22.414 19.768 22.75 20.182 22.75 C 20.596 22.75 20.932 22.414 20.932 22 L 20.932 20.932 H 22 C 22.414 20.932 22.75 20.596 22.75 20.182 C 22.75 19.768 22.414 19.432 22 19.432 H 20.932 V 13.761 C 20.932 11.452 20.932 9.643 20.742 8.232 C 20.587 7.08 20.298 6.122 19.734 5.327 L 22.03 3.03 C 22.323 2.737 22.323 2.263 22.03 1.97 C 21.737 1.677 21.263 1.677 20.97 1.97 L 18.673 4.266 C 17.878 3.702 16.92 3.413 15.768 3.258 C 14.357 3.068 12.548 3.068 10.239 3.068 L 4.568 3.068 V 2 Z M 4.745 15.568 C 4.57 14.268 4.568 12.56 4.568 10.182 V 4.568 H 10.182 C 12.56 4.568 14.268 4.57 15.568 4.745 C 16.45 4.863 17.09 5.055 17.589 5.35 L 5.35 17.589 C 5.055 17.09 4.863 16.45 4.745 15.568 Z M 6.411 18.65 L 18.65 6.411 C 18.945 6.91 19.137 7.55 19.255 8.432 C 19.43 9.732 19.432 11.44 19.432 13.818 V 19.432 H 13.818 C 11.44 19.432 9.732 19.43 8.432 19.255 C 7.55 19.137 6.91 18.945 6.411 18.65 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-shutter-snap" : "ri-hidden")}
        >
        <path d="M 2 3.818 H 2.818 C 3.371 3.818 3.818 3.37 3.818 2.818 V 2 M 22 20.182 H 21.182 C 20.63 20.182 20.182 20.63 20.182 21.182 L 20.182 22" className="ri-part ri-part-1" />
        <path d="M 3.818 10.182 V 5.11 C 4.395 4.858 4.858 4.395 5.11 3.818 H 10.182 C 14.316 3.818 16.637 3.818 18.134 4.806 L 20.97 1.97 C 21.263 1.677 21.738 1.677 22.031 1.97 C 22.323 2.263 22.323 2.737 22.031 3.03 L 19.194 5.867 C 20.182 7.363 20.182 9.684 20.182 13.818 V 18.89 C 19.605 19.142 19.142 19.605 18.89 20.182 H 13.818 C 9.684 20.182 7.363 20.182 5.867 19.194 L 19.194 5.867 C 19.056 5.657 18.898 5.463 18.718 5.283 C 18.537 5.102 18.344 4.944 18.134 4.806 L 4.806 18.134 C 3.818 16.637 3.818 14.316 3.818 10.182 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Multimedia1.displayName = "Multimedia1";
