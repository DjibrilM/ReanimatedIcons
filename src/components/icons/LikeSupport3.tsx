"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/LikeSupport3.css";

/**
 * Star (`LikeSupport3`)
 *
 * - Category: `LikeSupport`
 * - Animation preset: `star-twinkle`
 */
export const LikeSupport3 = forwardRef<MotionIconHandle, MotionIconProps>(
  function LikeSupport3(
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
        <path d="M 14.71 6.645 C 14.577 6.253 14.152 6.043 13.759 6.176 C 13.367 6.309 13.157 6.734 13.29 7.127 C 13.721 8.399 14.943 9.234 16.292 9.234 C 16.707 9.234 17.042 8.898 17.042 8.484 C 17.042 8.069 16.707 7.734 16.292 7.734 C 15.553 7.734 14.925 7.278 14.71 6.645 Z" />
        <path d="M 16.164 3.276 C 14.854 -0.759 9.146 -0.759 7.836 3.276 C 7.45 4.462 6.345 5.265 5.098 5.265 C 0.856 5.265 -0.908 10.693 2.524 13.186 C 3.533 13.919 3.955 15.218 3.57 16.404 C 2.259 20.438 6.876 23.793 10.308 21.3 C 11.317 20.567 12.683 20.567 13.692 21.3 C 17.124 23.793 21.741 20.438 20.43 16.404 C 20.045 15.218 20.467 13.919 21.476 13.186 C 24.907 10.693 23.144 5.265 18.902 5.265 C 17.655 5.265 16.55 4.462 16.164 3.276 Z M 9.262 3.739 C 10.124 1.087 13.876 1.087 14.738 3.739 C 15.324 5.543 17.005 6.765 18.902 6.765 C 21.691 6.765 22.85 10.333 20.594 11.972 C 19.059 13.087 18.417 15.064 19.003 16.868 C 19.865 19.52 16.83 21.725 14.574 20.086 C 13.039 18.971 10.961 18.971 9.426 20.086 C 7.17 21.725 4.135 19.52 4.996 16.868 C 5.583 15.064 4.94 13.087 3.406 11.972 C 1.15 10.333 2.309 6.765 5.098 6.765 C 6.995 6.765 8.676 5.543 9.262 3.739 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-star-twinkle" : "ri-hidden")}
        >
        <path d="M 7.836 3.276 C 9.146 -0.759 14.854 -0.759 16.164 3.276 C 16.55 4.462 17.655 5.265 18.902 5.265 C 23.144 5.265 24.907 10.693 21.476 13.186 C 20.467 13.919 20.045 15.218 20.43 16.404 C 21.741 20.438 17.124 23.793 13.692 21.3 C 12.683 20.567 11.317 20.567 10.308 21.3 C 6.876 23.793 2.259 20.438 3.57 16.404 C 3.955 15.218 3.533 13.919 2.524 13.186 C -0.908 10.693 0.856 5.265 5.098 5.265 C 6.345 5.265 7.45 4.462 7.836 3.276 Z M 14.71 6.645 C 14.577 6.253 14.152 6.043 13.759 6.176 C 13.367 6.309 13.157 6.734 13.29 7.127 C 13.721 8.399 14.943 9.234 16.292 9.234 C 16.707 9.234 17.042 8.898 17.042 8.484 C 17.042 8.069 16.707 7.734 16.292 7.734 C 15.553 7.734 14.925 7.278 14.71 6.645 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
LikeSupport3.displayName = "LikeSupport3";
