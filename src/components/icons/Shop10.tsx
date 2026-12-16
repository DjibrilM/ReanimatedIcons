"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Shop10.css";

/**
 * `Shop10`
 *
 * - Category: `Shop`
 * - Animation preset: `water-fill`
 */
export const Shop10 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Shop10(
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
        <path d="M 10.75 12 C 10.75 11.586 10.414 11.25 10 11.25 C 9.586 11.25 9.25 11.586 9.25 12 V 16 C 9.25 16.414 9.586 16.75 10 16.75 C 10.414 16.75 10.75 16.414 10.75 16 V 12 Z" />
        <path d="M 14.75 12 C 14.75 11.586 14.414 11.25 14 11.25 C 13.586 11.25 13.25 11.586 13.25 12 V 16 C 13.25 16.414 13.586 16.75 14 16.75 C 14.414 16.75 14.75 16.414 14.75 16 V 12 Z" />
        <path d="M 15.53 3.47 C 15.237 3.177 14.763 3.177 14.47 3.47 C 14.177 3.763 14.177 4.237 14.47 4.53 L 17.189 7.25 H 7.053 L 9.773 4.53 C 10.066 4.237 10.066 3.763 9.773 3.47 C 9.48 3.177 9.005 3.177 8.712 3.47 L 4.932 7.25 H 2 C 1.586 7.25 1.25 7.586 1.25 8 C 1.25 8.414 1.586 8.75 2 8.75 H 2.544 C 2.771 9.606 3.064 10.593 3.404 11.742 L 4.429 15.197 C 4.836 16.57 5.086 17.412 5.523 18.097 C 6.277 19.275 7.434 20.139 8.778 20.526 C 9.558 20.75 10.436 20.75 11.869 20.75 H 12.131 C 13.564 20.75 14.442 20.75 15.222 20.526 C 16.566 20.139 17.723 19.275 18.477 18.097 C 18.914 17.412 19.164 16.57 19.571 15.197 L 20.596 11.742 C 20.936 10.594 21.229 9.606 21.456 8.75 H 22 C 22.414 8.75 22.75 8.414 22.75 8 C 22.75 7.586 22.414 7.25 22 7.25 H 19.311 L 15.53 3.47 Z M 4.847 11.332 C 4.553 10.34 4.301 9.491 4.098 8.75 H 19.902 C 19.699 9.491 19.447 10.34 19.153 11.332 L 18.17 14.645 C 17.713 16.184 17.522 16.805 17.213 17.289 C 16.656 18.16 15.801 18.798 14.807 19.084 C 14.256 19.243 13.605 19.25 12 19.25 C 10.395 19.25 9.744 19.243 9.193 19.084 C 8.199 18.798 7.344 18.16 6.787 17.289 C 6.478 16.805 6.287 16.184 5.83 14.645 L 4.847 11.332 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 14.47 3.47 C 14.763 3.177 15.237 3.177 15.53 3.47 L 19.311 7.25 H 22 C 22.414 7.25 22.75 7.586 22.75 8 C 22.75 8.414 22.414 8.75 22 8.75 H 21.456 C 21.229 9.606 20.937 10.593 20.596 11.741 L 19.571 15.197 C 19.164 16.57 18.914 17.412 18.477 18.097 C 17.723 19.275 16.566 20.139 15.222 20.526 C 14.442 20.75 13.564 20.75 12.131 20.75 H 11.869 C 10.436 20.75 9.558 20.75 8.778 20.526 C 7.434 20.139 6.277 19.275 5.523 18.097 C 5.086 17.412 4.836 16.57 4.429 15.197 L 3.404 11.742 C 3.064 10.593 2.771 9.606 2.544 8.75 H 2 C 1.586 8.75 1.25 8.414 1.25 8 C 1.25 7.586 1.586 7.25 2 7.25 H 4.932 L 8.712 3.47 C 9.005 3.177 9.48 3.177 9.773 3.47 C 10.066 3.763 10.066 4.237 9.773 4.53 L 7.053 7.25 H 17.189 L 14.47 4.53 C 14.177 4.237 14.177 3.763 14.47 3.47 Z M 10.75 12 C 10.75 11.586 10.414 11.25 10 11.25 C 9.586 11.25 9.25 11.586 9.25 12 V 16 C 9.25 16.414 9.586 16.75 10 16.75 C 10.414 16.75 10.75 16.414 10.75 16 V 12 Z M 14.75 12 C 14.75 11.586 14.414 11.25 14 11.25 C 13.586 11.25 13.25 11.586 13.25 12 V 16 C 13.25 16.414 13.586 16.75 14 16.75 C 14.414 16.75 14.75 16.414 14.75 16 V 12 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Shop10.displayName = "Shop10";
