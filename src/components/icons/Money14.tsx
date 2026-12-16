"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Money14.css";

/**
 * `Money14`
 *
 * - Category: `Money`
 * - Animation preset: `percent-write`
 */
export const Money14 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Money14(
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
        <path d="M 15.187 9.874 C 15.48 9.581 15.48 9.106 15.187 8.813 C 14.894 8.52 14.419 8.52 14.126 8.813 L 8.47 14.47 C 8.177 14.763 8.177 15.238 8.47 15.531 C 8.763 15.823 9.237 15.823 9.53 15.531 L 15.187 9.874 Z" />
        <path d="M 15.564 2.757 C 14.541 -0.829 9.459 -0.829 8.436 2.757 C 8.109 3.902 6.932 4.581 5.777 4.292 C 2.16 3.385 -0.381 7.786 2.213 10.465 C 3.041 11.321 3.041 12.679 2.213 13.535 C -0.381 16.214 2.16 20.615 5.777 19.709 C 6.932 19.419 8.109 20.098 8.436 21.244 C 9.459 24.83 14.541 24.83 15.564 21.244 C 15.891 20.098 17.068 19.419 18.223 19.709 C 21.84 20.615 24.381 16.214 21.787 13.535 C 20.959 12.679 20.959 11.321 21.787 10.465 C 24.381 7.786 21.84 3.385 18.223 4.292 C 17.068 4.581 15.891 3.902 15.564 2.757 Z M 9.878 3.168 C 10.487 1.034 13.513 1.034 14.122 3.168 C 14.671 5.092 16.647 6.233 18.588 5.747 C 20.741 5.207 22.254 7.827 20.709 9.422 C 19.318 10.859 19.318 13.141 20.709 14.578 C 22.254 16.173 20.741 18.794 18.588 18.254 C 16.647 17.767 14.671 18.908 14.122 20.832 C 13.513 22.967 10.487 22.967 9.878 20.832 C 9.329 18.908 7.353 17.767 5.412 18.254 C 3.259 18.794 1.746 16.173 3.29 14.578 C 4.682 13.141 4.682 10.859 3.29 9.422 C 1.746 7.827 3.259 5.207 5.412 5.747 C 7.353 6.233 9.329 5.092 9.878 3.168 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 8 9 C 8 9.553 8.448 10 9 10 C 9.552 10 10 9.553 10 9 C 10 8.448 9.552 8 9 8 C 8.448 8 8 8.448 8 9 Z" />
        <path d="M 14 15 C 14 15.553 14.448 16 15 16 C 15.552 16 16 15.553 16 15 C 16 14.448 15.552 14 15 14 C 14.448 14 14 14.448 14 15 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-percent-write ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 9 10 C 8.448 10 8 9.553 8 9 C 8 8.448 8.448 8 9 8 C 9.552 8 10 8.448 10 9 C 10 9.553 9.552 10 9 10 Z" fill="black" style={{ transformOrigin: "9px 9px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 15.187 8.813 C 15.48 9.106 15.48 9.581 15.187 9.874 L 9.53 15.531 C 9.237 15.823 8.763 15.823 8.47 15.531 C 8.177 15.238 8.177 14.763 8.47 14.47 L 14.127 8.813 C 14.419 8.52 14.894 8.52 15.187 8.813 Z" fill="black" style={{ transformOrigin: "11.8285px 12.1715px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 15 16 C 14.448 16 14 15.553 14 15 C 14 14.448 14.448 14 15 14 C 15.552 14 16 14.448 16 15 C 16 15.553 15.552 16 15 16 Z" fill="black" style={{ transformOrigin: "15px 15px" }} className="ri-cutout ri-cutout-3" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 8.436 2.757 C 9.459 -0.829 14.541 -0.829 15.564 2.757 C 15.891 3.902 17.068 4.581 18.223 4.292 C 21.84 3.385 24.381 7.786 21.787 10.465 C 20.959 11.321 20.959 12.679 21.787 13.535 C 24.381 16.214 21.84 20.615 18.223 19.709 C 17.068 19.419 15.891 20.098 15.564 21.244 C 14.541 24.83 9.459 24.83 8.436 21.244 C 8.109 20.098 6.932 19.419 5.777 19.709 C 2.16 20.615 -0.381 16.214 2.213 13.535 C 3.041 12.679 3.041 11.321 2.213 10.465 C -0.381 7.786 2.16 3.385 5.777 4.292 C 6.932 4.581 8.109 3.902 8.436 2.757 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Money14.displayName = "Money14";
