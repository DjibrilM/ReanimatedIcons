"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Location7.css";

/**
 * `Location7`
 *
 * - Category: `Location`
 * - Animation preset: `map-unfold`
 */
export const Location7 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Location7(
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
        <path d="M 9 3.25 C 7.787 3.25 6.572 3.633 5.55 4.4 L 3.35 6.05 C 2.658 6.569 2.25 7.384 2.25 8.25 V 16.879 C 2.25 19.092 4.776 20.355 6.547 19.027 C 7.274 18.482 8.136 18.21 9 18.21 C 9.864 18.21 10.726 18.482 11.453 19.027 L 11.55 19.1 C 12.572 19.867 13.787 20.25 15 20.25 C 16.213 20.25 17.428 19.867 18.45 19.1 L 20.65 17.45 C 21.342 16.931 21.75 16.116 21.75 15.25 V 6.621 C 21.75 4.408 19.224 3.145 17.453 4.473 C 16.726 5.018 15.864 5.29 15 5.29 C 14.136 5.29 13.274 5.018 12.547 4.473 L 12.45 4.4 C 11.428 3.633 10.213 3.25 9 3.25 Z M 6.45 5.6 C 6.994 5.192 7.612 4.931 8.25 4.817 V 16.76 C 7.328 16.885 6.429 17.241 5.647 17.827 C 4.865 18.414 3.75 17.856 3.75 16.879 V 8.25 C 3.75 7.857 3.935 7.486 4.25 7.25 L 6.45 5.6 Z M 12.353 17.827 C 11.571 17.241 10.672 16.885 9.75 16.76 V 4.817 C 10.388 4.931 11.006 5.192 11.55 5.6 L 11.647 5.673 C 12.429 6.259 13.328 6.615 14.25 6.74 V 18.683 C 13.612 18.569 12.994 18.308 12.45 17.9 L 12.353 17.827 Z M 17.55 17.9 C 17.006 18.308 16.388 18.569 15.75 18.683 V 6.74 C 16.672 6.615 17.571 6.259 18.353 5.673 C 19.135 5.086 20.25 5.644 20.25 6.621 V 15.25 C 20.25 15.643 20.065 16.014 19.75 16.25 L 17.55 17.9 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-map-unfold" : "ri-hidden")}
        >
        <path d="M 8.25 3.299 C 7.293 3.424 6.361 3.791 5.55 4.4 L 3.35 6.05 C 2.658 6.569 2.25 7.384 2.25 8.25 V 16.879 C 2.25 19.092 4.776 20.355 6.547 19.027 C 7.062 18.641 7.646 18.391 8.25 18.279 V 3.299 Z" className="ri-part ri-part-1" />
        <path d="M 9.75 18.279 C 10.354 18.391 10.938 18.641 11.453 19.027 L 11.55 19.1 C 12.361 19.708 13.293 20.075 14.25 20.201 V 5.221 C 13.646 5.109 13.062 4.859 12.547 4.472 L 12.45 4.4 C 11.639 3.791 10.707 3.424 9.75 3.299 V 18.279 Z" className="ri-part ri-part-2" />
        <path d="M 15.75 5.221 V 20.201 C 16.707 20.075 17.639 19.708 18.45 19.1 L 20.65 17.45 C 21.342 16.93 21.75 16.115 21.75 15.25 V 6.621 C 21.75 4.408 19.224 3.145 17.453 4.472 C 16.938 4.859 16.354 5.109 15.75 5.221 Z" className="ri-part ri-part-3" />
        </svg>
      </span>
    );
  }
);
Location7.displayName = "Location7";
