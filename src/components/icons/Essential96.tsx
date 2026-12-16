"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential96.css";

/**
 * `Essential96`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential96 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential96(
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
        <path d="M 12 0.25 C 11.271 0.25 10.705 0.555 10.192 1.021 C 9.722 1.448 9.237 2.067 8.668 2.793 L 8.629 2.842 C 7.463 4.329 6.133 6.169 5.091 8.011 C 4.065 9.824 3.25 11.756 3.25 13.397 C 3.25 18.513 7.117 22.755 12 22.755 C 16.883 22.755 20.75 18.513 20.75 13.397 C 20.75 11.756 19.935 9.824 18.909 8.011 C 17.867 6.169 16.537 4.329 15.371 2.842 L 15.332 2.793 C 14.763 2.067 14.278 1.448 13.808 1.021 C 13.295 0.555 12.729 0.25 12 0.25 Z M 9.809 3.768 C 10.428 2.979 10.836 2.463 11.201 2.131 C 11.534 1.829 11.756 1.75 12 1.75 C 12.244 1.75 12.466 1.829 12.799 2.131 C 13.164 2.463 13.572 2.979 14.191 3.768 C 15.334 5.226 16.614 6.999 17.604 8.749 C 18.61 10.529 19.25 12.17 19.25 13.397 C 19.25 17.79 15.953 21.255 12 21.255 C 8.047 21.255 4.75 17.79 4.75 13.397 C 4.75 12.17 5.39 10.529 6.396 8.749 C 7.386 6.999 8.666 5.226 9.809 3.768 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 12 0.25 C 11.271 0.25 10.705 0.555 10.192 1.021 C 9.722 1.448 9.237 2.067 8.668 2.793 L 8.629 2.842 C 7.463 4.329 6.133 6.169 5.091 8.011 C 4.065 9.824 3.25 11.756 3.25 13.397 C 3.25 18.513 7.117 22.755 12 22.755 C 16.883 22.755 20.75 18.513 20.75 13.397 C 20.75 11.756 19.935 9.824 18.909 8.011 C 17.867 6.169 16.537 4.329 15.371 2.842 L 15.332 2.793 C 14.763 2.067 14.278 1.448 13.808 1.021 C 13.295 0.555 12.729 0.25 12 0.25 Z" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential96.displayName = "Essential96";
