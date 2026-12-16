"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential23.css";

/**
 * `Essential23`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential23 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential23(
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
        <path d="M 15.531 1.251 C 14.587 1.232 13.536 1.563 11.812 2.107 L 11.587 2.178 C 10.912 2.391 10.497 2.522 10.112 2.709 C 9.318 3.097 8.623 3.662 8.083 4.362 C 7.821 4.701 7.609 5.081 7.263 5.699 L 4.818 10.075 C 4.039 11.468 3.564 12.318 3.382 13.154 C 2.979 15.001 3.51 16.927 4.802 18.308 C 5.386 18.932 6.23 19.419 7.612 20.217 L 7.874 20.368 C 9.256 21.166 10.099 21.653 10.932 21.847 C 12.773 22.275 14.707 21.772 16.105 20.5 C 16.738 19.924 17.237 19.087 18.054 17.717 L 20.621 13.411 C 20.984 12.803 21.207 12.429 21.369 12.033 C 21.705 11.215 21.847 10.331 21.785 9.449 C 21.755 9.022 21.661 8.597 21.508 7.906 L 21.457 7.676 C 21.066 5.911 20.828 4.835 20.339 4.026 C 19.319 2.338 17.504 1.29 15.531 1.251 Z M 12.097 3.59 C 14.04 2.978 14.836 2.737 15.502 2.75 C 16.96 2.779 18.301 3.554 19.055 4.802 C 19.4 5.372 19.589 6.182 20.03 8.17 C 20.201 8.94 20.268 9.252 20.289 9.554 C 20.335 10.205 20.229 10.859 19.981 11.464 C 19.866 11.744 19.705 12.018 19.301 12.696 L 16.843 16.819 C 15.924 18.36 15.542 18.984 15.096 19.39 C 14.062 20.33 12.633 20.703 11.272 20.386 C 10.685 20.249 10.047 19.891 8.493 18.993 C 6.939 18.096 6.309 17.723 5.897 17.283 C 4.942 16.262 4.55 14.838 4.848 13.473 C 4.976 12.884 5.326 12.242 6.201 10.675 L 8.543 6.484 C 8.927 5.796 9.085 5.519 9.269 5.279 C 9.669 4.762 10.183 4.344 10.77 4.058 C 11.042 3.925 11.345 3.827 12.097 3.59 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12.257 7.206 C 11.566 8.402 11.976 9.931 13.172 10.621 C 14.368 11.312 15.897 10.902 16.587 9.706 C 17.277 8.51 16.868 6.981 15.672 6.291 C 14.476 5.601 12.947 6.01 12.257 7.206 Z M 13.556 7.956 C 13.28 8.434 13.444 9.046 13.922 9.322 C 14.4 9.598 15.012 9.434 15.288 8.956 C 15.564 8.478 15.4 7.866 14.922 7.59 C 14.444 7.314 13.832 7.478 13.556 7.956 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 13.556 7.956 C 13.28 8.434 13.444 9.046 13.922 9.322 C 14.4 9.598 15.012 9.434 15.288 8.956 C 15.564 8.478 15.4 7.866 14.922 7.59 C 14.444 7.314 13.832 7.478 13.556 7.956 Z" className="ri-part ri-part-1" />
        <path d="M 11.812 2.107 C 13.536 1.563 14.587 1.232 15.531 1.251 C 17.504 1.29 19.319 2.338 20.339 4.026 C 20.828 4.835 21.066 5.911 21.457 7.676 L 21.508 7.906 C 21.661 8.597 21.755 9.022 21.785 9.449 C 21.847 10.331 21.705 11.215 21.369 12.033 C 21.207 12.429 20.984 12.803 20.621 13.411 L 18.054 17.716 C 17.237 19.087 16.738 19.924 16.105 20.5 C 14.707 21.772 12.773 22.275 10.932 21.847 C 10.099 21.653 9.256 21.166 7.874 20.368 L 7.612 20.217 C 6.23 19.419 5.386 18.932 4.802 18.308 C 3.51 16.927 2.979 15.001 3.382 13.154 C 3.564 12.318 4.039 11.468 4.818 10.075 L 7.263 5.699 C 7.609 5.081 7.821 4.701 8.083 4.362 C 8.623 3.662 9.318 3.097 10.112 2.709 C 10.497 2.522 10.912 2.391 11.587 2.178 L 11.812 2.107 Z M 12.257 7.206 C 11.566 8.402 11.976 9.931 13.172 10.621 C 14.368 11.312 15.897 10.902 16.587 9.706 C 17.277 8.51 16.868 6.981 15.672 6.291 C 14.476 5.601 12.947 6.01 12.257 7.206 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Essential23.displayName = "Essential23";
