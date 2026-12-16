"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Messages1.css";

/**
 * Message (`Messages1`)
 *
 * - Category: `Messages`
 * - Animation preset: `dots-wave`
 * - Aliases: Chat
 */
export const Messages1 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Messages1(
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
        <path d="M 17.345 1.321 C 16.481 1.25 15.405 1.25 14.034 1.25 H 9.966 C 8.595 1.25 7.519 1.25 6.655 1.321 C 5.775 1.393 5.048 1.541 4.39 1.877 C 3.308 2.428 2.428 3.308 1.877 4.39 C 1.541 5.048 1.392 5.775 1.321 6.655 C 1.25 7.519 1.25 8.595 1.25 9.966 V 14.228 C 1.25 16.726 3.274 18.75 5.772 18.75 H 6.373 C 6.622 18.75 6.792 19.001 6.7 19.232 C 6.013 20.948 7.99 22.5 9.494 21.426 L 12.105 19.561 L 12.154 19.526 C 12.863 19.026 13.708 18.756 14.575 18.75 L 14.635 18.75 L 15.331 18.75 C 16.88 18.75 17.824 18.75 18.618 18.518 C 20.497 17.967 21.967 16.497 22.518 14.618 C 22.75 13.824 22.75 12.88 22.75 11.331 L 22.75 9.966 C 22.75 8.595 22.75 7.519 22.679 6.655 C 22.608 5.775 22.459 5.048 22.123 4.39 C 21.572 3.308 20.692 2.428 19.61 1.877 C 18.952 1.541 18.225 1.393 17.345 1.321 Z M 5.07 3.213 C 5.482 3.004 5.99 2.88 6.777 2.816 C 7.573 2.751 8.588 2.75 10 2.75 H 14 C 15.412 2.75 16.427 2.751 17.223 2.816 C 18.01 2.88 18.518 3.004 18.93 3.213 C 19.729 3.621 20.379 4.271 20.787 5.071 C 20.996 5.482 21.12 5.99 21.184 6.777 C 21.249 7.573 21.25 8.587 21.25 10 V 11.184 C 21.25 12.926 21.242 13.636 21.078 14.196 C 20.671 15.585 19.585 16.671 18.196 17.078 C 17.636 17.242 16.926 17.25 15.184 17.25 H 14.635 L 14.566 17.25 C 13.392 17.258 12.249 17.624 11.29 18.3 L 11.233 18.34 L 8.623 20.205 C 8.337 20.409 7.962 20.115 8.092 19.789 C 8.579 18.573 7.683 17.25 6.373 17.25 H 5.772 C 4.103 17.25 2.75 15.897 2.75 14.228 V 10 C 2.75 8.587 2.751 7.573 2.816 6.777 C 2.88 5.99 3.004 5.482 3.213 5.071 C 3.621 4.271 4.271 3.621 5.07 3.213 Z" fillRule="evenodd" clipRule="evenodd" />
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
          <path d="M 21.455 4.73 C 22 5.8 22 7.2 22 10 V 11.184 C 22 12.873 22 13.718 21.798 14.407 C 21.319 16.041 20.041 17.319 18.407 17.798 C 17.718 18 16.873 18 15.184 18 H 14.635 L 14.57 18 C 13.55 18.007 12.556 18.325 11.722 18.913 L 11.669 18.951 L 9.058 20.815 C 8.163 21.455 6.987 20.531 7.396 19.51 C 7.685 18.787 7.153 18 6.373 18 H 5.772 C 3.689 18 2 16.311 2 14.228 V 10 C 2 7.2 2 5.8 2.545 4.73 C 3.024 3.789 3.789 3.024 4.73 2.545 C 5.8 2 7.2 2 10 2 H 14 C 16.8 2 18.2 2 19.27 2.545 C 20.211 3.024 20.976 3.789 21.455 4.73 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Messages1.displayName = "Messages1";
