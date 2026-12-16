"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia19.css";

/**
 * `Multimedia19`
 *
 * - Category: `Multimedia`
 * - Animation preset: `inner-right`
 */
export const Multimedia19 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia19(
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
        <path d="M 19.75 6 C 19.75 5.586 19.414 5.25 19 5.25 C 18.586 5.25 18.25 5.586 18.25 6 V 18 C 18.25 18.414 18.586 18.75 19 18.75 C 19.414 18.75 19.75 18.414 19.75 18 V 6 Z" />
        <path d="M 13.293 7.252 C 12.182 6.599 11.303 6.083 10.584 5.746 C 9.862 5.407 9.189 5.192 8.512 5.264 C 7.481 5.374 6.548 5.925 5.942 6.772 C 5.547 7.325 5.395 8.019 5.322 8.822 C 5.25 9.623 5.25 10.655 5.25 11.961 V 12.039 C 5.25 13.345 5.25 14.377 5.322 15.178 C 5.395 15.981 5.547 16.675 5.942 17.228 C 6.548 18.075 7.481 18.626 8.512 18.736 C 9.189 18.808 9.862 18.593 10.584 18.254 C 11.303 17.917 12.182 17.401 13.293 16.748 L 13.361 16.708 C 14.472 16.055 15.352 15.539 15.998 15.074 C 16.648 14.607 17.163 14.124 17.437 13.499 C 17.854 12.544 17.854 11.456 17.437 10.501 C 17.163 9.876 16.648 9.393 15.998 8.926 C 15.352 8.461 14.472 7.945 13.361 7.292 L 13.293 7.252 Z M 8.672 6.756 C 8.931 6.728 9.295 6.798 9.947 7.103 C 10.595 7.408 11.415 7.888 12.567 8.565 C 13.72 9.243 14.539 9.725 15.122 10.144 C 15.708 10.564 15.954 10.853 16.063 11.103 C 16.312 11.674 16.312 12.326 16.063 12.897 C 15.954 13.147 15.708 13.436 15.122 13.856 C 14.539 14.275 13.72 14.757 12.567 15.435 C 11.415 16.112 10.595 16.592 9.947 16.897 C 9.295 17.202 8.931 17.272 8.672 17.244 C 8.072 17.18 7.523 16.86 7.163 16.356 C 7.006 16.136 6.882 15.772 6.816 15.043 C 6.751 14.318 6.75 13.354 6.75 12 C 6.75 10.646 6.751 9.682 6.816 8.957 C 6.882 8.228 7.006 7.864 7.163 7.644 C 7.523 7.14 8.072 6.82 8.672 6.756 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-right" : "ri-hidden")}
        >
        <path d="M 19.75 6 C 19.75 5.586 19.414 5.25 19 5.25 C 18.586 5.25 18.25 5.586 18.25 6 V 18 C 18.25 18.414 18.586 18.75 19 18.75 C 19.414 18.75 19.75 18.414 19.75 18 V 6 Z" className="ri-part ri-part-1" />
        <path d="M 13.293 7.252 C 12.182 6.599 11.303 6.083 10.584 5.746 C 9.862 5.407 9.189 5.192 8.512 5.264 C 7.481 5.374 6.548 5.925 5.942 6.772 C 5.547 7.325 5.395 8.019 5.322 8.822 C 5.25 9.623 5.25 10.655 5.25 11.961 V 12.039 C 5.25 13.345 5.25 14.377 5.322 15.178 C 5.395 15.981 5.547 16.675 5.942 17.228 C 6.548 18.075 7.481 18.626 8.512 18.736 C 9.189 18.808 9.862 18.593 10.584 18.254 C 11.303 17.917 12.182 17.401 13.293 16.748 L 13.361 16.708 C 14.472 16.055 15.352 15.539 15.998 15.074 C 16.648 14.607 17.163 14.124 17.437 13.499 C 17.854 12.544 17.854 11.456 17.437 10.501 C 17.163 9.876 16.648 9.393 15.998 8.926 C 15.352 8.461 14.472 7.945 13.361 7.292 L 13.293 7.252 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Multimedia19.displayName = "Multimedia19";
