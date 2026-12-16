"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Messages8.css";

/**
 * `Messages8`
 *
 * - Category: `Messages`
 * - Animation preset: `water-fill`
 */
export const Messages8 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Messages8(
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
        <path d="M 11.288 10.237 C 11.005 9.388 9.927 9.133 9.294 9.766 L 8.53 10.53 C 8.237 10.823 7.763 10.823 7.47 10.53 C 7.177 10.237 7.177 9.763 7.47 9.47 L 8.234 8.706 C 9.655 7.284 12.076 7.856 12.712 9.763 C 12.995 10.612 14.073 10.867 14.706 10.234 L 15.47 9.47 C 15.763 9.177 16.237 9.177 16.53 9.47 C 16.823 9.763 16.823 10.237 16.53 10.53 L 15.766 11.294 C 14.345 12.716 11.924 12.144 11.288 10.237 Z" />
        <path d="M 9.966 1.25 H 14.034 C 15.405 1.25 16.481 1.25 17.345 1.321 C 18.225 1.393 18.952 1.541 19.61 1.877 C 20.692 2.428 21.572 3.308 22.123 4.39 C 22.459 5.048 22.607 5.775 22.679 6.655 C 22.75 7.519 22.75 8.595 22.75 9.966 V 11.184 C 22.75 11.234 22.75 11.283 22.75 11.331 C 22.75 12.88 22.75 13.824 22.518 14.618 C 21.967 16.497 20.497 17.967 18.618 18.518 C 17.824 18.75 16.88 18.75 15.331 18.75 C 15.283 18.75 15.234 18.75 15.184 18.75 H 14.635 L 14.575 18.75 C 13.708 18.756 12.863 19.026 12.154 19.526 L 12.105 19.561 L 9.494 21.426 C 7.99 22.5 6.013 20.948 6.7 19.232 C 6.792 19.001 6.622 18.75 6.373 18.75 H 5.772 C 3.274 18.75 1.25 16.726 1.25 14.228 L 1.25 9.966 C 1.25 8.595 1.25 7.519 1.321 6.655 C 1.393 5.775 1.541 5.048 1.877 4.39 C 2.428 3.308 3.308 2.428 4.39 1.877 C 5.048 1.541 5.775 1.393 6.655 1.321 C 7.519 1.25 8.595 1.25 9.966 1.25 Z M 6.777 2.816 C 5.99 2.88 5.482 3.004 5.071 3.213 C 4.271 3.621 3.621 4.271 3.213 5.071 C 3.004 5.482 2.88 5.99 2.816 6.777 C 2.751 7.573 2.75 8.587 2.75 10 V 14.228 C 2.75 15.897 4.103 17.25 5.772 17.25 H 6.373 C 7.683 17.25 8.579 18.573 8.092 19.789 C 7.962 20.115 8.337 20.409 8.623 20.205 L 11.233 18.34 L 11.29 18.3 C 12.249 17.624 13.392 17.258 14.566 17.25 L 14.635 17.25 H 15.184 C 16.926 17.25 17.636 17.242 18.196 17.078 C 19.585 16.671 20.671 15.585 21.078 14.196 C 21.242 13.636 21.25 12.926 21.25 11.184 V 10 C 21.25 8.587 21.249 7.573 21.184 6.777 C 21.12 5.99 20.996 5.482 20.787 5.071 C 20.379 4.271 19.729 3.621 18.929 3.213 C 18.518 3.004 18.01 2.88 17.223 2.816 C 16.427 2.751 15.413 2.75 14 2.75 H 10 C 8.587 2.75 7.573 2.751 6.777 2.816 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 21.455 4.73 C 22 5.8 22 7.2 22 10 V 11.184 C 22 12.873 22 13.718 21.798 14.407 C 21.319 16.041 20.041 17.319 18.407 17.798 C 17.718 18 16.873 18 15.184 18 H 14.635 L 14.57 18 C 13.55 18.007 12.556 18.325 11.722 18.913 L 11.669 18.951 L 9.058 20.815 C 8.163 21.455 6.987 20.531 7.396 19.51 C 7.685 18.787 7.153 18 6.373 18 H 5.772 C 3.689 18 2 16.311 2 14.228 V 10 C 2 7.2 2 5.8 2.545 4.73 C 3.024 3.789 3.789 3.024 4.73 2.545 C 5.8 2 7.2 2 10 2 H 14 C 16.8 2 18.2 2 19.27 2.545 C 20.211 3.024 20.976 3.789 21.455 4.73 Z M 9.294 9.766 C 9.927 9.133 11.005 9.388 11.288 10.237 C 11.924 12.144 14.345 12.716 15.766 11.294 L 16.53 10.53 C 16.823 10.237 16.823 9.763 16.53 9.47 C 16.237 9.177 15.763 9.177 15.47 9.47 L 14.706 10.234 C 14.073 10.867 12.995 10.612 12.712 9.763 C 12.076 7.856 9.655 7.284 8.234 8.706 L 7.47 9.47 C 7.177 9.763 7.177 10.237 7.47 10.53 C 7.763 10.823 8.237 10.823 8.53 10.53 L 9.294 9.766 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Messages8.displayName = "Messages8";
