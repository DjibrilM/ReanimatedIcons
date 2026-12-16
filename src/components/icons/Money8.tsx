"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Money8.css";

/**
 * `Money8`
 *
 * - Category: `Money`
 * - Animation preset: `card-swipe`
 */
export const Money8 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Money8(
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
        <path d="M 13 16.25 C 12.586 16.25 12.25 16.586 12.25 17 C 12.25 17.414 12.586 17.75 13 17.75 H 17 C 17.414 17.75 17.75 17.414 17.75 17 C 17.75 16.586 17.414 16.25 17 16.25 H 13 Z" />
        <path d="M 16.345 3.321 C 15.481 3.25 14.405 3.25 13.034 3.25 H 10.966 C 9.595 3.25 8.519 3.25 7.655 3.321 C 6.775 3.393 6.048 3.541 5.39 3.877 C 4.308 4.428 3.428 5.308 2.877 6.39 C 2.394 7.337 2.291 8.449 2.261 9.986 C 2.25 10.57 2.25 11.235 2.25 11.994 V 12.034 C 2.25 13.405 2.25 14.481 2.321 15.345 C 2.393 16.225 2.541 16.952 2.877 17.61 C 3.428 18.692 4.308 19.572 5.39 20.123 C 6.048 20.459 6.775 20.607 7.655 20.679 C 8.519 20.75 9.595 20.75 10.966 20.75 H 13.034 C 14.405 20.75 15.481 20.75 16.345 20.679 C 17.225 20.607 17.952 20.459 18.61 20.123 C 19.692 19.572 20.572 18.692 21.123 17.61 C 21.459 16.952 21.607 16.225 21.679 15.345 C 21.75 14.481 21.75 13.405 21.75 12.034 V 11.994 C 21.75 11.235 21.75 10.57 21.739 9.986 C 21.709 8.449 21.606 7.337 21.123 6.39 C 20.572 5.308 19.692 4.428 18.61 3.877 C 17.952 3.541 17.225 3.393 16.345 3.321 Z M 6.071 5.213 C 6.482 5.004 6.99 4.88 7.777 4.816 C 8.573 4.751 9.587 4.75 11 4.75 H 13 C 14.413 4.75 15.427 4.751 16.223 4.816 C 17.01 4.88 17.518 5.004 17.929 5.213 C 18.729 5.621 19.379 6.271 19.787 7.071 C 20.041 7.569 20.162 8.192 20.214 9.25 H 3.786 C 3.838 8.192 3.959 7.569 4.213 7.071 C 4.621 6.271 5.271 5.621 6.071 5.213 Z M 3.75 12 C 3.75 11.545 3.75 11.131 3.752 10.75 H 20.248 C 20.25 11.131 20.25 11.545 20.25 12 C 20.25 13.413 20.249 14.427 20.184 15.223 C 20.12 16.01 19.996 16.518 19.787 16.929 C 19.379 17.729 18.729 18.379 17.929 18.787 C 17.518 18.996 17.01 19.12 16.223 19.184 C 15.427 19.249 14.413 19.25 13 19.25 H 11 C 9.587 19.25 8.573 19.249 7.777 19.184 C 6.99 19.12 6.482 18.996 6.071 18.787 C 5.271 18.379 4.621 17.729 4.213 16.929 C 4.004 16.518 3.88 16.01 3.816 15.223 C 3.751 14.427 3.75 13.413 3.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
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
            <path d="M 12.25 17 C 12.25 16.586 12.586 16.25 13 16.25 H 17 C 17.414 16.25 17.75 16.586 17.75 17 C 17.75 17.414 17.414 17.75 17 17.75 H 13 C 12.586 17.75 12.25 17.414 12.25 17 Z" fill="black" style={{ transformOrigin: "15px 17px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 2.252 10.75 C 2.25 11.134 2.25 11.548 2.25 11.994 V 12.034 C 2.25 13.405 2.25 14.481 2.321 15.345 C 2.393 16.225 2.541 16.952 2.877 17.61 C 3.428 18.692 4.308 19.572 5.39 20.123 C 6.048 20.459 6.775 20.607 7.655 20.679 C 8.519 20.75 9.595 20.75 10.966 20.75 H 13.034 C 14.405 20.75 15.481 20.75 16.345 20.679 C 17.225 20.607 17.952 20.459 18.61 20.123 C 19.692 19.572 20.572 18.692 21.123 17.61 C 21.459 16.952 21.607 16.225 21.679 15.345 C 21.75 14.481 21.75 13.405 21.75 12.034 V 11.994 C 21.75 11.548 21.75 11.134 21.748 10.75 H 2.252 Z" className="ri-solid-1" />
        </g>
        <path d="M 13.034 3.25 C 14.405 3.25 15.481 3.25 16.345 3.321 C 17.225 3.393 17.952 3.541 18.61 3.877 C 19.692 4.428 20.572 5.308 21.123 6.39 C 21.525 7.179 21.664 8.082 21.716 9.25 H 2.284 C 2.336 8.082 2.475 7.179 2.877 6.39 C 3.428 5.308 4.308 4.428 5.39 3.877 C 6.048 3.541 6.775 3.393 7.655 3.321 C 8.519 3.25 9.595 3.25 10.966 3.25 H 13.034 Z" style={{ transformOrigin: "12px 6.25px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Money8.displayName = "Money8";
