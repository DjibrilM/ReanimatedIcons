"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Money9.css";

/**
 * `Money9`
 *
 * - Category: `Money`
 * - Animation preset: `card-swipe`
 */
export const Money9 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Money9(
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
        <path d="M 6 16.25 C 5.586 16.25 5.25 16.586 5.25 17 C 5.25 17.414 5.586 17.75 6 17.75 H 8 C 8.414 17.75 8.75 17.414 8.75 17 C 8.75 16.586 8.414 16.25 8 16.25 H 6 Z" />
        <path d="M 11 16.25 C 10.586 16.25 10.25 16.586 10.25 17 C 10.25 17.414 10.586 17.75 11 17.75 H 15 C 15.414 17.75 15.75 17.414 15.75 17 C 15.75 16.586 15.414 16.25 15 16.25 H 11 Z" />
        <path d="M 17.345 3.321 C 16.481 3.25 15.405 3.25 14.034 3.25 H 9.966 C 8.595 3.25 7.519 3.25 6.655 3.321 C 5.775 3.393 5.048 3.541 4.39 3.877 C 3.308 4.428 2.428 5.308 1.877 6.39 C 1.394 7.337 1.291 8.449 1.261 9.986 C 1.25 10.57 1.25 11.235 1.25 11.994 V 12.034 C 1.25 13.405 1.25 14.481 1.321 15.345 C 1.393 16.225 1.541 16.952 1.877 17.61 C 2.428 18.692 3.308 19.572 4.39 20.123 C 5.048 20.459 5.775 20.607 6.655 20.679 C 7.519 20.75 8.595 20.75 9.966 20.75 H 14.034 C 15.405 20.75 16.481 20.75 17.345 20.679 C 18.225 20.607 18.952 20.459 19.61 20.123 C 20.692 19.572 21.572 18.692 22.123 17.61 C 22.459 16.952 22.607 16.225 22.679 15.345 C 22.75 14.481 22.75 13.405 22.75 12.034 V 11.994 C 22.75 11.235 22.75 10.57 22.739 9.986 C 22.709 8.449 22.606 7.337 22.123 6.39 C 21.572 5.308 20.692 4.428 19.61 3.877 C 18.952 3.541 18.225 3.393 17.345 3.321 Z M 5.071 5.213 C 5.482 5.004 5.99 4.88 6.777 4.816 C 7.573 4.751 8.587 4.75 10 4.75 H 14 C 15.413 4.75 16.427 4.751 17.223 4.816 C 18.01 4.88 18.518 5.004 18.929 5.213 C 19.729 5.621 20.379 6.271 20.787 7.071 C 21.041 7.569 21.162 8.192 21.214 9.25 H 2.786 C 2.838 8.192 2.959 7.569 3.213 7.071 C 3.621 6.271 4.271 5.621 5.071 5.213 Z M 2.75 12 C 2.75 11.545 2.75 11.131 2.752 10.75 H 21.248 C 21.25 11.131 21.25 11.545 21.25 12 C 21.25 13.413 21.249 14.427 21.184 15.223 C 21.12 16.01 20.996 16.518 20.787 16.929 C 20.379 17.729 19.729 18.379 18.929 18.787 C 18.518 18.996 18.01 19.12 17.223 19.184 C 16.427 19.249 15.413 19.25 14 19.25 H 10 C 8.587 19.25 7.573 19.249 6.777 19.184 C 5.99 19.12 5.482 18.996 5.071 18.787 C 4.271 18.379 3.621 17.729 3.213 16.929 C 3.004 16.518 2.88 16.01 2.816 15.223 C 2.751 14.427 2.75 13.413 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-card-swipe ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 5.25 17 C 5.25 16.586 5.586 16.25 6 16.25 H 8 C 8.414 16.25 8.75 16.586 8.75 17 C 8.75 17.414 8.414 17.75 8 17.75 H 6 C 5.586 17.75 5.25 17.414 5.25 17 Z" fill="black" style={{ transformOrigin: "7px 17px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 10.25 17 C 10.25 16.586 10.586 16.25 11 16.25 H 15 C 15.414 16.25 15.75 16.586 15.75 17 C 15.75 17.414 15.414 17.75 15 17.75 H 11 C 10.586 17.75 10.25 17.414 10.25 17 Z" fill="black" style={{ transformOrigin: "13px 17px" }} className="ri-cutout ri-cutout-2" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 1.252 10.75 C 1.25 11.134 1.25 11.548 1.25 11.994 V 12.034 C 1.25 13.405 1.25 14.481 1.321 15.345 C 1.393 16.225 1.541 16.952 1.877 17.61 C 2.428 18.692 3.308 19.572 4.39 20.123 C 5.048 20.459 5.775 20.607 6.655 20.679 C 7.519 20.75 8.595 20.75 9.966 20.75 H 14.034 C 15.405 20.75 16.481 20.75 17.345 20.679 C 18.225 20.607 18.952 20.459 19.61 20.123 C 20.692 19.572 21.572 18.692 22.123 17.61 C 22.459 16.952 22.607 16.225 22.679 15.345 C 22.75 14.481 22.75 13.405 22.75 12.034 V 11.994 C 22.75 11.548 22.75 11.134 22.748 10.75 H 1.252 Z" className="ri-solid-1" />
        </g>
        <path d="M 14.034 3.25 C 15.405 3.25 16.481 3.25 17.345 3.321 C 18.225 3.393 18.952 3.541 19.61 3.877 C 20.692 4.428 21.572 5.308 22.123 6.39 C 22.525 7.179 22.664 8.082 22.716 9.25 H 1.284 C 1.336 8.082 1.475 7.179 1.877 6.39 C 2.428 5.308 3.308 4.428 4.39 3.877 C 5.048 3.541 5.775 3.393 6.655 3.321 C 7.519 3.25 8.595 3.25 9.966 3.25 H 14.034 Z" style={{ transformOrigin: "12px 6.25px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Money9.displayName = "Money9";
