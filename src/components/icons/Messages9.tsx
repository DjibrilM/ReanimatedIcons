"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Messages9.css";

/**
 * `Messages9`
 *
 * - Category: `Messages`
 * - Animation preset: `dots-wave`
 */
export const Messages9 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Messages9(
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
  const uid = useId().replace(/:/g, "");
  const maskId = `ri-m-${uid}-${keyCount}`;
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
        <path d="M 10.966 1.25 H 13.034 C 14.405 1.25 15.481 1.25 16.345 1.321 C 17.225 1.393 17.952 1.541 18.61 1.877 C 19.692 2.428 20.572 3.308 21.123 4.39 C 21.459 5.048 21.607 5.775 21.679 6.655 C 21.75 7.519 21.75 8.595 21.75 9.966 V 12.723 C 21.75 12.98 21.75 13.136 21.744 13.272 C 21.603 16.234 19.234 18.603 16.272 18.744 C 16.136 18.75 15.964 18.75 15.679 18.75 H 15.65 L 15.575 18.75 C 14.708 18.756 13.863 19.026 13.154 19.526 L 13.105 19.561 L 10.494 21.426 C 8.99 22.5 7.013 20.948 7.7 19.232 C 7.792 19.001 7.622 18.75 7.373 18.75 H 6.772 C 4.274 18.75 2.25 16.726 2.25 14.228 L 2.25 9.966 C 2.25 8.595 2.25 7.519 2.321 6.655 C 2.393 5.775 2.541 5.048 2.877 4.39 C 3.428 3.308 4.308 2.428 5.39 1.877 C 6.048 1.541 6.775 1.393 7.655 1.321 C 8.519 1.25 9.595 1.25 10.966 1.25 Z M 7.777 2.816 C 6.99 2.88 6.482 3.004 6.071 3.213 C 5.271 3.621 4.621 4.271 4.213 5.071 C 4.004 5.482 3.88 5.99 3.816 6.777 C 3.751 7.573 3.75 8.587 3.75 10 V 14.228 C 3.75 15.897 5.103 17.25 6.772 17.25 H 7.373 C 8.683 17.25 9.579 18.573 9.092 19.789 C 8.962 20.115 9.337 20.409 9.623 20.205 L 12.233 18.34 L 12.29 18.3 C 13.249 17.624 14.392 17.258 15.566 17.25 L 15.65 17.25 C 15.972 17.25 16.105 17.25 16.201 17.245 C 18.39 17.142 20.142 15.39 20.245 13.201 C 20.25 13.105 20.25 12.987 20.25 12.699 V 10 C 20.25 8.587 20.249 7.573 20.184 6.777 C 20.12 5.99 19.996 5.482 19.787 5.071 C 19.379 4.271 18.729 3.621 17.929 3.213 C 17.518 3.004 17.01 2.88 16.223 2.816 C 15.427 2.751 14.413 2.75 13 2.75 H 11 C 9.587 2.75 8.573 2.751 7.777 2.816 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 9 10 C 9 10.552 8.552 11 8 11 C 7.448 11 7 10.552 7 10 C 7 9.448 7.448 9 8 9 C 8.552 9 9 9.448 9 10 Z" />
        <path d="M 13 10 C 13 10.552 12.552 11 12 11 C 11.448 11 11 10.552 11 10 C 11 9.448 11.448 9 12 9 C 12.552 9 13 9.448 13 10 Z" />
        <path d="M 17 10 C 17 10.552 16.552 11 16 11 C 15.448 11 15 10.552 15 10 C 15 9.448 15.448 9 16 9 C 16.552 9 17 9.448 17 10 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-dots-wave ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 9 10 C 9 10.552 8.552 11 8 11 C 7.448 11 7 10.552 7 10 C 7 9.448 7.448 9 8 9 C 8.552 9 9 9.448 9 10 Z" fill="black" style={{ transformOrigin: "8px 10px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 13 10 C 13 10.552 12.552 11 12 11 C 11.448 11 11 10.552 11 10 C 11 9.448 11.448 9 12 9 C 12.552 9 13 9.448 13 10 Z" fill="black" style={{ transformOrigin: "12px 10px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 16 11 C 16.552 11 17 10.552 17 10 C 17 9.448 16.552 9 16 9 C 15.448 9 15 9.448 15 10 C 15 10.552 15.448 11 16 11 Z" fill="black" style={{ transformOrigin: "16px 10px" }} className="ri-cutout ri-cutout-3" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 20.455 4.73 C 21 5.8 21 7.2 21 10 V 12.699 C 21 12.978 21 13.118 20.994 13.236 C 20.872 15.812 18.812 17.872 16.236 17.994 C 16.118 18 15.962 18 15.65 18 L 15.57 18 C 14.55 18.007 13.556 18.325 12.722 18.913 L 12.669 18.951 L 10.058 20.815 C 9.163 21.455 7.987 20.531 8.396 19.51 C 8.685 18.787 8.153 18 7.373 18 H 6.772 C 4.689 18 3 16.311 3 14.228 V 10 C 3 7.2 3 5.8 3.545 4.73 C 4.024 3.789 4.789 3.024 5.73 2.545 C 6.8 2 8.2 2 11 2 H 13 C 15.8 2 17.2 2 18.27 2.545 C 19.211 3.024 19.976 3.789 20.455 4.73 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Messages9.displayName = "Messages9";
