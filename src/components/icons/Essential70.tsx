"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential70.css";

/**
 * `Essential70`
 *
 * - Category: `Essential`
 * - Animation preset: `dots-wave`
 */
export const Essential70 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential70(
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
        <path d="M 16 9.75 L 20 9.75 C 20.414 9.75 20.75 9.414 20.75 9 C 20.75 8.586 20.414 8.25 20 8.25 L 16 8.25 C 15.586 8.25 15.25 8.586 15.25 9 C 15.25 9.414 15.586 9.75 16 9.75 Z" />
        <path d="M 8 14.25 C 7.586 14.25 7.25 14.586 7.25 15 C 7.25 15.414 7.586 15.75 8 15.75 H 16 C 16.414 15.75 16.75 15.414 16.75 15 C 16.75 14.586 16.414 14.25 16 14.25 H 8 Z" />
        <path d="M 18.345 3.321 C 17.481 3.25 16.405 3.25 15.034 3.25 H 8.966 C 7.595 3.25 6.519 3.25 5.655 3.321 C 4.775 3.393 4.048 3.541 3.39 3.877 C 2.308 4.428 1.428 5.308 0.877 6.39 C 0.541 7.048 0.393 7.775 0.321 8.655 C 0.25 9.519 0.25 10.595 0.25 11.966 V 12.034 C 0.25 13.405 0.25 14.481 0.321 15.345 C 0.393 16.225 0.541 16.952 0.877 17.61 C 1.428 18.692 2.308 19.572 3.39 20.123 C 4.048 20.459 4.775 20.607 5.655 20.679 C 6.519 20.75 7.595 20.75 8.966 20.75 H 15.034 C 16.405 20.75 17.481 20.75 18.345 20.679 C 19.225 20.607 19.952 20.459 20.61 20.123 C 21.692 19.572 22.572 18.692 23.123 17.61 C 23.459 16.952 23.607 16.225 23.679 15.345 C 23.75 14.481 23.75 13.405 23.75 12.034 V 11.966 C 23.75 10.595 23.75 9.519 23.679 8.655 C 23.607 7.775 23.459 7.048 23.123 6.39 C 22.572 5.308 21.692 4.428 20.61 3.877 C 19.952 3.541 19.225 3.393 18.345 3.321 Z M 4.071 5.213 C 4.482 5.004 4.99 4.88 5.777 4.816 C 6.573 4.751 7.587 4.75 9 4.75 H 15 C 16.413 4.75 17.427 4.751 18.223 4.816 C 19.01 4.88 19.518 5.004 19.929 5.213 C 20.729 5.621 21.379 6.271 21.787 7.071 C 21.996 7.482 22.12 7.99 22.184 8.777 C 22.249 9.573 22.25 10.587 22.25 12 C 22.25 13.413 22.249 14.427 22.184 15.223 C 22.12 16.01 21.996 16.518 21.787 16.929 C 21.379 17.729 20.729 18.379 19.929 18.787 C 19.518 18.996 19.01 19.12 18.223 19.184 C 17.427 19.249 16.413 19.25 15 19.25 H 9 C 7.587 19.25 6.573 19.249 5.777 19.184 C 4.99 19.12 4.482 18.996 4.071 18.787 C 3.271 18.379 2.621 17.729 2.213 16.929 C 2.004 16.518 1.88 16.01 1.816 15.223 C 1.751 14.427 1.75 13.413 1.75 12 C 1.75 10.587 1.751 9.573 1.816 8.777 C 1.88 7.99 2.004 7.482 2.213 7.071 C 2.621 6.271 3.271 5.621 4.071 5.213 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 6 15 C 6 15.552 5.552 16 5 16 C 4.448 16 4 15.552 4 15 C 4 14.448 4.448 14 5 14 C 5.552 14 6 14.448 6 15 Z" />
        <path d="M 20 15 C 20 15.552 19.552 16 19 16 C 18.448 16 18 15.552 18 15 C 18 14.448 18.448 14 19 14 C 19.552 14 20 14.448 20 15 Z" />
        <path d="M 10 9 C 10 9.552 9.552 10 9 10 C 8.448 10 8 9.552 8 9 C 8 8.448 8.448 8 9 8 C 9.552 8 10 8.448 10 9 Z" />
        <path d="M 14 9 C 14 9.552 13.552 10 13 10 C 12.448 10 12 9.552 12 9 C 12 8.448 12.448 8 13 8 C 13.552 8 14 8.448 14 9 Z" />
        <path d="M 6 9 C 6 9.552 5.552 10 5 10 C 4.448 10 4 9.552 4 9 C 4 8.448 4.448 8 5 8 C 5.552 8 6 8.448 6 9 Z" />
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
            <path d="M 5 10 C 5.552 10 6 9.552 6 9 C 6 8.448 5.552 8 5 8 C 4.448 8 4 8.448 4 9 C 4 9.552 4.448 10 5 10 Z" fill="black" style={{ transformOrigin: "5px 9px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 6 15 C 6 15.552 5.552 16 5 16 C 4.448 16 4 15.552 4 15 C 4 14.448 4.448 14 5 14 C 5.552 14 6 14.448 6 15 Z" fill="black" style={{ transformOrigin: "5px 15px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 9 10 C 9.552 10 10 9.552 10 9 C 10 8.448 9.552 8 9 8 C 8.448 8 8 8.448 8 9 C 8 9.552 8.448 10 9 10 Z" fill="black" style={{ transformOrigin: "9px 9px" }} className="ri-cutout ri-cutout-3" />
            <path d="M 14 9 C 14 9.552 13.552 10 13 10 C 12.448 10 12 9.552 12 9 C 12 8.448 12.448 8 13 8 C 13.552 8 14 8.448 14 9 Z" fill="black" style={{ transformOrigin: "13px 9px" }} className="ri-cutout ri-cutout-4" />
            <path d="M 7.25 15 C 7.25 14.586 7.586 14.25 8 14.25 H 16 C 16.414 14.25 16.75 14.586 16.75 15 C 16.75 15.414 16.414 15.75 16 15.75 H 8 C 7.586 15.75 7.25 15.414 7.25 15 Z" fill="black" style={{ transformOrigin: "12px 15px" }} className="ri-cutout ri-cutout-5" />
            <path d="M 20 9.75 L 16 9.75 C 15.586 9.75 15.25 9.414 15.25 9 C 15.25 8.586 15.586 8.25 16 8.25 L 20 8.25 C 20.414 8.25 20.75 8.586 20.75 9 C 20.75 9.414 20.414 9.75 20 9.75 Z" fill="black" style={{ transformOrigin: "18px 9px" }} className="ri-cutout ri-cutout-6" />
            <path d="M 20 15 C 20 15.552 19.552 16 19 16 C 18.448 16 18 15.552 18 15 C 18 14.448 18.448 14 19 14 C 19.552 14 20 14.448 20 15 Z" fill="black" style={{ transformOrigin: "19px 15px" }} className="ri-cutout ri-cutout-7" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 1 12 C 1 9.2 1 7.8 1.545 6.73 C 2.024 5.789 2.789 5.024 3.73 4.545 C 4.8 4 6.2 4 9 4 H 15 C 17.8 4 19.2 4 20.27 4.545 C 21.211 5.024 21.976 5.789 22.455 6.73 C 23 7.8 23 9.2 23 12 C 23 14.8 23 16.2 22.455 17.27 C 21.976 18.211 21.211 18.976 20.27 19.455 C 19.2 20 17.8 20 15 20 H 9 C 6.2 20 4.8 20 3.73 19.455 C 2.789 18.976 2.024 18.211 1.545 17.27 C 1 16.2 1 14.8 1 12 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Essential70.displayName = "Essential70";
