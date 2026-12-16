"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Time4.css";

/**
 * `Time4`
 *
 * - Category: `Time`
 * - Animation preset: `dots-wave`
 */
export const Time4 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Time4(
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
        <path d="M 9 1.25 C 9.414 1.25 9.75 1.586 9.75 2 V 3.261 C 10.419 3.25 11.163 3.25 11.989 3.25 H 12.011 C 12.837 3.25 13.581 3.25 14.25 3.261 V 2 C 14.25 1.586 14.586 1.25 15 1.25 C 15.414 1.25 15.75 1.586 15.75 2 V 3.314 C 17.262 3.408 18.423 3.653 19.38 4.348 C 19.868 4.703 20.297 5.132 20.652 5.62 C 21.238 6.427 21.5 7.371 21.626 8.536 C 21.75 9.679 21.75 11.118 21.75 12.955 V 13.011 C 21.75 14.171 21.75 15.169 21.721 16.026 C 21.656 17.899 21.454 19.276 20.652 20.38 C 20.297 20.868 19.868 21.297 19.38 21.652 C 18.276 22.454 16.899 22.656 15.026 22.721 C 14.168 22.75 13.171 22.75 12.011 22.75 H 11.955 C 10.118 22.75 8.679 22.75 7.536 22.626 C 6.371 22.5 5.427 22.238 4.62 21.652 C 4.132 21.297 3.703 20.868 3.348 20.38 C 2.762 19.573 2.5 18.629 2.374 17.464 C 2.25 16.321 2.25 14.882 2.25 13.045 V 12.955 C 2.25 11.118 2.25 9.679 2.374 8.536 C 2.5 7.371 2.762 6.427 3.348 5.62 C 3.703 5.132 4.132 4.703 4.62 4.348 C 5.577 3.653 6.738 3.408 8.25 3.314 V 2 C 8.25 1.586 8.586 1.25 9 1.25 Z M 8.25 4.817 C 6.888 4.911 6.102 5.126 5.502 5.562 C 5.141 5.824 4.824 6.141 4.562 6.502 C 4.193 7.01 3.977 7.66 3.865 8.698 C 3.751 9.75 3.75 11.108 3.75 13 C 3.75 14.892 3.751 16.25 3.865 17.302 C 3.977 18.34 4.193 18.99 4.562 19.498 C 4.824 19.859 5.141 20.176 5.502 20.438 C 6.01 20.807 6.66 21.023 7.698 21.135 C 8.75 21.249 10.108 21.25 12 21.25 C 12.848 21.25 13.592 21.25 14.252 21.239 C 14.256 20.765 14.271 20.415 14.321 20.101 C 14.71 17.64 16.64 15.71 19.101 15.321 C 19.415 15.271 19.765 15.256 20.239 15.252 C 20.25 14.592 20.25 13.848 20.25 13 C 20.25 11.108 20.249 9.75 20.135 8.698 C 20.023 7.66 19.807 7.01 19.438 6.502 C 19.176 6.141 18.859 5.824 18.498 5.562 C 17.898 5.126 17.112 4.911 15.75 4.817 V 5 C 15.75 5.414 15.414 5.75 15 5.75 C 14.586 5.75 14.25 5.414 14.25 5 V 4.761 C 13.59 4.75 12.848 4.75 12 4.75 C 11.152 4.75 10.41 4.75 9.75 4.761 V 5 C 9.75 5.414 9.414 5.75 9 5.75 C 8.586 5.75 8.25 5.414 8.25 5 V 4.817 Z M 20.183 16.753 C 19.778 16.757 19.54 16.77 19.335 16.802 C 17.517 17.09 16.09 18.517 15.802 20.335 C 15.77 20.54 15.757 20.778 15.753 21.183 C 17.113 21.089 17.899 20.874 18.498 20.438 C 18.859 20.176 19.176 19.859 19.438 19.498 C 19.874 18.899 20.089 18.113 20.183 16.753 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 8 9 C 8 9.552 7.552 10 7 10 C 6.448 10 6 9.552 6 9 C 6 8.448 6.448 8 7 8 C 7.552 8 8 8.448 8 9 Z" />
        <path d="M 8 13 C 8 13.552 7.552 14 7 14 C 6.448 14 6 13.552 6 13 C 6 12.448 6.448 12 7 12 C 7.552 12 8 12.448 8 13 Z" />
        <path d="M 13 9 C 13 9.552 12.552 10 12 10 C 11.448 10 11 9.552 11 9 C 11 8.448 11.448 8 12 8 C 12.552 8 13 8.448 13 9 Z" />
        <path d="M 13 13 C 13 13.552 12.552 14 12 14 C 11.448 14 11 13.552 11 13 C 11 12.448 11.448 12 12 12 C 12.552 12 13 12.448 13 13 Z" />
        <path d="M 13 17 C 13 17.552 12.552 18 12 18 C 11.448 18 11 17.552 11 17 C 11 16.448 11.448 16 12 16 C 12.552 16 13 16.448 13 17 Z" />
        <path d="M 18 9 C 18 9.552 17.552 10 17 10 C 16.448 10 16 9.552 16 9 C 16 8.448 16.448 8 17 8 C 17.552 8 18 8.448 18 9 Z" />
        <path d="M 18 13 C 18 13.552 17.552 14 17 14 C 16.448 14 16 13.552 16 13 C 16 12.448 16.448 12 17 12 C 17.552 12 18 12.448 18 13 Z" />
        <path d="M 8 17 C 8 17.552 7.552 18 7 18 C 6.448 18 6 17.552 6 17 C 6 16.448 6.448 16 7 16 C 7.552 16 8 16.448 8 17 Z" />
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
            <path d="M 7 10 C 7.552 10 8 9.552 8 9 C 8 8.448 7.552 8 7 8 C 6.448 8 6 8.448 6 9 C 6 9.552 6.448 10 7 10 Z" fill="black" style={{ transformOrigin: "7px 9px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 8 13 C 8 13.552 7.552 14 7 14 C 6.448 14 6 13.552 6 13 C 6 12.448 6.448 12 7 12 C 7.552 12 8 12.448 8 13 Z" fill="black" style={{ transformOrigin: "7px 13px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 8 17 C 8 17.552 7.552 18 7 18 C 6.448 18 6 17.552 6 17 C 6 16.448 6.448 16 7 16 C 7.552 16 8 16.448 8 17 Z" fill="black" style={{ transformOrigin: "7px 17px" }} className="ri-cutout ri-cutout-3" />
            <path d="M 12 10 C 12.552 10 13 9.552 13 9 C 13 8.448 12.552 8 12 8 C 11.448 8 11 8.448 11 9 C 11 9.552 11.448 10 12 10 Z" fill="black" style={{ transformOrigin: "12px 9px" }} className="ri-cutout ri-cutout-4" />
            <path d="M 13 13 C 13 13.552 12.552 14 12 14 C 11.448 14 11 13.552 11 13 C 11 12.448 11.448 12 12 12 C 12.552 12 13 12.448 13 13 Z" fill="black" style={{ transformOrigin: "12px 13px" }} className="ri-cutout ri-cutout-5" />
            <path d="M 12 18 C 12.552 18 13 17.552 13 17 C 13 16.448 12.552 16 12 16 C 11.448 16 11 16.448 11 17 C 11 17.552 11.448 18 12 18 Z" fill="black" style={{ transformOrigin: "12px 17px" }} className="ri-cutout ri-cutout-6" />
            <path d="M 18 9 C 18 9.552 17.552 10 17 10 C 16.448 10 16 9.552 16 9 C 16 8.448 16.448 8 17 8 C 17.552 8 18 8.448 18 9 Z" fill="black" style={{ transformOrigin: "17px 9px" }} className="ri-cutout ri-cutout-7" />
            <path d="M 17 14 C 17.552 14 18 13.552 18 13 C 18 12.448 17.552 12 17 12 C 16.448 12 16 12.448 16 13 C 16 13.552 16.448 14 17 14 Z" fill="black" style={{ transformOrigin: "17px 13px" }} className="ri-cutout ri-cutout-8" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 7.5 4.133 C 6.459 4.256 5.695 4.495 5.061 4.955 C 4.637 5.263 4.263 5.637 3.955 6.061 C 3 7.375 3 9.25 3 13 C 3 16.75 3 18.625 3.955 19.939 C 4.263 20.363 4.637 20.737 5.061 21.045 C 6.375 22 8.25 22 12 22 C 12.839 22 13.584 22 14.25 21.989 L 14.25 21.919 C 14.25 21.067 14.25 20.548 14.321 20.101 C 14.71 17.64 16.64 15.71 19.101 15.321 C 19.548 15.25 20.067 15.25 20.919 15.25 L 20.989 15.25 C 21 14.584 21 13.839 21 13 C 21 9.251 21 7.375 20.045 6.061 C 19.737 5.637 19.363 5.263 18.939 4.955 C 18.305 4.495 17.541 4.256 16.5 4.133 V 5 C 16.5 5.828 15.828 6.5 15 6.5 C 14.172 6.5 13.5 5.828 13.5 5 V 4.003 C 13.036 4 12.537 4 12 4 C 11.463 4 10.964 4 10.5 4.003 V 5 C 10.5 5.828 9.828 6.5 9 6.5 C 8.172 6.5 7.5 5.828 7.5 5 V 4.133 Z" className="ri-solid-1" />
        </g>
        <path d="M 20.935 16.75 C 20.024 16.75 19.644 16.753 19.335 16.802 C 17.517 17.09 16.09 18.517 15.802 20.335 C 15.753 20.644 15.75 21.024 15.75 21.935 C 17.19 21.84 18.162 21.609 18.939 21.045 C 19.363 20.737 19.737 20.363 20.045 19.939 C 20.609 19.162 20.84 18.19 20.935 16.75 Z" style={{ transformOrigin: "18.3425px 19.3425px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        <path d="M 9.75 2 C 9.75 1.586 9.414 1.25 9 1.25 C 8.586 1.25 8.25 1.586 8.25 2 V 5 C 8.25 5.414 8.586 5.75 9 5.75 C 9.414 5.75 9.75 5.414 9.75 5 V 2 Z" style={{ transformOrigin: "9px 3.5px" }} className="ri-standalone ri-standalone-2 ri-solid-3" />
        <path d="M 15.75 2 C 15.75 1.586 15.414 1.25 15 1.25 C 14.586 1.25 14.25 1.586 14.25 2 V 5 C 14.25 5.414 14.586 5.75 15 5.75 C 15.414 5.75 15.75 5.414 15.75 5 V 2 Z" style={{ transformOrigin: "15px 3.5px" }} className="ri-standalone ri-standalone-3 ri-solid-4" />
        </svg>
      </span>
    );
  }
);
Time4.displayName = "Time4";
