"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia18.css";

/**
 * `Multimedia18`
 *
 * - Category: `Multimedia`
 * - Animation preset: `inner-left`
 */
export const Multimedia18 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia18(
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
        <path d="M 5.75 6 C 5.75 5.586 5.414 5.25 5 5.25 C 4.586 5.25 4.25 5.586 4.25 6 V 18 C 4.25 18.414 4.586 18.75 5 18.75 C 5.414 18.75 5.75 18.414 5.75 18 L 5.75 6 Z" />
        <path d="M 15.488 5.264 C 14.811 5.192 14.138 5.407 13.416 5.746 C 12.697 6.083 11.818 6.599 10.707 7.252 L 10.639 7.292 C 9.528 7.945 8.648 8.461 8.002 8.926 C 7.352 9.393 6.837 9.876 6.563 10.501 C 6.146 11.456 6.146 12.544 6.563 13.499 C 6.837 14.124 7.352 14.607 8.002 15.074 C 8.648 15.539 9.528 16.055 10.639 16.708 L 10.707 16.748 C 11.818 17.401 12.697 17.917 13.416 18.254 C 14.138 18.593 14.811 18.808 15.488 18.736 C 16.519 18.626 17.452 18.075 18.058 17.228 C 18.453 16.675 18.605 15.981 18.678 15.178 C 18.75 14.377 18.75 13.345 18.75 12.039 V 11.961 C 18.75 10.655 18.75 9.623 18.678 8.822 C 18.605 8.019 18.453 7.325 18.058 6.772 C 17.452 5.925 16.519 5.374 15.488 5.264 Z M 11.433 8.565 C 12.585 7.888 13.405 7.408 14.053 7.103 C 14.705 6.798 15.069 6.728 15.328 6.756 C 15.928 6.82 16.477 7.14 16.837 7.644 C 16.994 7.864 17.118 8.228 17.184 8.957 C 17.249 9.682 17.25 10.646 17.25 12 C 17.25 13.354 17.249 14.318 17.184 15.043 C 17.118 15.772 16.994 16.136 16.837 16.356 C 16.477 16.86 15.928 17.18 15.328 17.244 C 15.069 17.272 14.705 17.202 14.053 16.897 C 13.405 16.592 12.585 16.112 11.433 15.435 C 10.28 14.757 9.461 14.275 8.878 13.856 C 8.292 13.436 8.046 13.147 7.937 12.897 C 7.688 12.326 7.688 11.674 7.937 11.103 C 8.046 10.853 8.292 10.564 8.878 10.144 C 9.461 9.725 10.28 9.243 11.433 8.565 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-left" : "ri-hidden")}
        >
        <path d="M 5.75 6 C 5.75 5.586 5.414 5.25 5 5.25 C 4.586 5.25 4.25 5.586 4.25 6 V 18 C 4.25 18.414 4.586 18.75 5 18.75 C 5.414 18.75 5.75 18.414 5.75 18 L 5.75 6 Z" className="ri-part ri-part-1" />
        <path d="M 15.488 5.264 C 14.811 5.192 14.138 5.407 13.416 5.746 C 12.697 6.083 11.818 6.599 10.707 7.252 L 10.639 7.292 C 9.528 7.945 8.648 8.461 8.002 8.926 C 7.352 9.393 6.837 9.876 6.563 10.501 C 6.146 11.456 6.146 12.544 6.563 13.499 C 6.837 14.124 7.352 14.607 8.002 15.074 C 8.648 15.539 9.528 16.055 10.639 16.708 L 10.707 16.748 C 11.818 17.401 12.697 17.917 13.416 18.254 C 14.138 18.593 14.811 18.808 15.488 18.736 C 16.519 18.626 17.452 18.075 18.058 17.228 C 18.453 16.675 18.605 15.981 18.678 15.178 C 18.75 14.377 18.75 13.345 18.75 12.039 V 11.961 C 18.75 10.655 18.75 9.623 18.678 8.822 C 18.605 8.019 18.453 7.325 18.058 6.772 C 17.452 5.925 16.519 5.374 15.488 5.264 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Multimedia18.displayName = "Multimedia18";
