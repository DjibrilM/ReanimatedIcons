"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Shop7.css";

/**
 * `Shop7`
 *
 * - Category: `Shop`
 * - Animation preset: `water-fill`
 */
export const Shop7 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Shop7(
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
        <path d="M 12 1.25 C 9.079 1.25 6.666 3.428 6.298 6.25 L 5.636 6.25 C 4.64 6.25 3.815 6.25 3.167 6.34 C 2.485 6.436 1.873 6.646 1.408 7.166 C 0.942 7.686 0.801 8.318 0.781 9.005 C 0.763 9.659 0.854 10.48 0.964 11.47 L 1.272 14.241 C 1.502 16.311 1.683 17.937 1.99 19.201 C 2.304 20.496 2.772 21.507 3.64 22.284 C 4.51 23.063 5.571 23.415 6.901 23.585 C 8.198 23.75 9.847 23.75 11.946 23.75 H 12.053 C 14.153 23.75 15.801 23.75 17.099 23.585 C 18.429 23.415 19.49 23.063 20.36 22.284 C 21.228 21.507 21.696 20.496 22.01 19.201 C 22.317 17.937 22.498 16.311 22.728 14.241 L 23.036 11.47 C 23.146 10.48 23.237 9.659 23.219 9.005 C 23.199 8.318 23.058 7.686 22.592 7.166 C 22.127 6.646 21.515 6.436 20.833 6.34 C 20.185 6.25 19.36 6.25 18.364 6.25 L 17.702 6.25 C 17.334 3.429 14.921 1.25 12 1.25 Z M 12 2.75 C 14.091 2.75 15.83 4.26 16.184 6.25 H 7.816 C 8.17 4.261 9.909 2.75 12 2.75 Z M 2.525 8.166 C 2.656 8.02 2.863 7.897 3.374 7.826 C 3.906 7.752 4.626 7.75 5.691 7.75 H 18.309 C 19.374 7.75 20.094 7.752 20.626 7.826 C 21.137 7.897 21.344 8.02 21.475 8.166 C 21.605 8.312 21.705 8.532 21.719 9.048 C 21.734 9.584 21.656 10.3 21.539 11.359 L 21.243 14.021 C 21.006 16.157 20.834 17.687 20.553 18.847 C 20.276 19.986 19.915 20.67 19.359 21.167 C 18.805 21.663 18.082 21.947 16.91 22.097 C 15.718 22.249 14.165 22.25 12 22.25 C 9.835 22.25 8.282 22.249 7.09 22.097 C 5.918 21.947 5.195 21.663 4.641 21.167 C 4.085 20.67 3.724 19.986 3.447 18.847 C 3.166 17.687 2.994 16.157 2.757 14.021 L 2.461 11.359 C 2.344 10.3 2.266 9.584 2.281 9.048 C 2.295 8.532 2.395 8.312 2.525 8.166 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 18 11 C 18 11.552 17.552 12 17 12 C 16.448 12 16 11.552 16 11 C 16 10.448 16.448 10 17 10 C 17.552 10 18 10.448 18 11 Z" />
        <path d="M 8 11 C 8 11.552 7.552 12 7 12 C 6.448 12 6 11.552 6 11 C 6 10.448 6.448 10 7 10 C 7.552 10 8 10.448 8 11 Z" />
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
        <path d="M 12 1.25 C 9.079 1.25 6.666 3.428 6.298 6.25 L 5.636 6.25 C 4.64 6.25 3.815 6.25 3.167 6.34 C 2.485 6.436 1.873 6.646 1.408 7.166 C 0.942 7.686 0.801 8.318 0.781 9.005 C 0.763 9.659 0.854 10.48 0.964 11.47 L 1.272 14.241 C 1.502 16.311 1.683 17.937 1.99 19.201 C 2.304 20.496 2.772 21.507 3.64 22.284 C 4.51 23.063 5.571 23.415 6.901 23.585 C 8.198 23.75 9.847 23.75 11.946 23.75 H 12.053 C 14.153 23.75 15.801 23.75 17.099 23.585 C 18.429 23.415 19.49 23.063 20.36 22.284 C 21.228 21.507 21.696 20.496 22.01 19.201 C 22.317 17.937 22.498 16.311 22.728 14.241 L 23.036 11.47 C 23.146 10.48 23.237 9.659 23.219 9.005 C 23.199 8.318 23.058 7.686 22.592 7.166 C 22.127 6.646 21.515 6.436 20.833 6.34 C 20.185 6.25 19.36 6.25 18.364 6.25 L 17.702 6.25 C 17.334 3.429 14.921 1.25 12 1.25 Z M 12 2.75 C 14.091 2.75 15.83 4.26 16.184 6.25 H 7.816 C 8.17 4.261 9.909 2.75 12 2.75 Z M 7 12 C 7.552 12 8 11.552 8 11 C 8 10.448 7.552 10 7 10 C 6.448 10 6 10.448 6 11 C 6 11.552 6.448 12 7 12 Z M 17 12 C 17.552 12 18 11.552 18 11 C 18 10.448 17.552 10 17 10 C 16.448 10 16 10.448 16 11 C 16 11.552 16.448 12 17 12 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Shop7.displayName = "Shop7";
