"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia66.css";

/**
 * `Multimedia66`
 *
 * - Category: `Multimedia`
 * - Animation preset: `woofer-bass`
 */
export const Multimedia66 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia66(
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
        <path d="M 11 16 C 11 16.552 11.448 17 12 17 C 12.552 17 13 16.552 13 16 C 13 15.448 12.552 15 12 15 C 11.448 15 11 15.448 11 16 Z" />
        <path d="M 12 4.25 C 10.481 4.25 9.25 5.481 9.25 7 C 9.25 8.519 10.481 9.75 12 9.75 C 13.519 9.75 14.75 8.519 14.75 7 C 14.75 5.481 13.519 4.25 12 4.25 Z M 10.75 7 C 10.75 6.31 11.31 5.75 12 5.75 C 12.69 5.75 13.25 6.31 13.25 7 C 13.25 7.69 12.69 8.25 12 8.25 C 11.31 8.25 10.75 7.69 10.75 7 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 12.25 C 9.929 12.25 8.25 13.929 8.25 16 C 8.25 18.071 9.929 19.75 12 19.75 C 14.071 19.75 15.75 18.071 15.75 16 C 15.75 13.929 14.071 12.25 12 12.25 Z M 9.75 16 C 9.75 14.757 10.757 13.75 12 13.75 C 13.243 13.75 14.25 14.757 14.25 16 C 14.25 17.243 13.243 18.25 12 18.25 C 10.757 18.25 9.75 17.243 9.75 16 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 16.464 0.374 C 15.321 0.25 13.882 0.25 12.045 0.25 H 11.955 C 10.118 0.25 8.679 0.25 7.536 0.374 C 6.371 0.5 5.427 0.762 4.62 1.348 C 4.132 1.703 3.703 2.132 3.348 2.62 C 2.762 3.427 2.5 4.371 2.374 5.536 C 2.25 6.679 2.25 8.118 2.25 9.955 V 14.045 C 2.25 15.882 2.25 17.321 2.374 18.464 C 2.5 19.629 2.762 20.573 3.348 21.38 C 3.703 21.868 4.132 22.297 4.62 22.652 C 5.427 23.238 6.371 23.5 7.536 23.626 C 8.679 23.75 10.118 23.75 11.955 23.75 H 12.045 C 13.882 23.75 15.321 23.75 16.464 23.626 C 17.629 23.5 18.573 23.238 19.38 22.652 C 19.868 22.297 20.297 21.868 20.652 21.38 C 21.238 20.573 21.5 19.629 21.626 18.464 C 21.75 17.321 21.75 15.882 21.75 14.045 V 9.955 C 21.75 8.118 21.75 6.679 21.626 5.536 C 21.5 4.371 21.238 3.427 20.652 2.62 C 20.297 2.132 19.868 1.703 19.38 1.348 C 18.573 0.762 17.629 0.5 16.464 0.374 Z M 5.502 2.562 C 6.01 2.193 6.66 1.977 7.698 1.865 C 8.75 1.751 10.108 1.75 12 1.75 C 13.892 1.75 15.25 1.751 16.302 1.865 C 17.34 1.977 17.99 2.193 18.498 2.562 C 18.859 2.824 19.176 3.141 19.438 3.502 C 19.807 4.01 20.023 4.66 20.135 5.698 C 20.249 6.75 20.25 8.108 20.25 10 V 14 C 20.25 15.892 20.249 17.25 20.135 18.302 C 20.023 19.34 19.807 19.99 19.438 20.498 C 19.176 20.859 18.859 21.176 18.498 21.438 C 17.99 21.807 17.34 22.023 16.302 22.135 C 15.25 22.249 13.892 22.25 12 22.25 C 10.108 22.25 8.75 22.249 7.698 22.135 C 6.66 22.023 6.01 21.807 5.502 21.438 C 5.141 21.176 4.824 20.859 4.562 20.498 C 4.193 19.99 3.977 19.34 3.865 18.302 C 3.751 17.25 3.75 15.892 3.75 14 V 10 C 3.75 8.108 3.751 6.75 3.865 5.698 C 3.977 4.66 4.193 4.01 4.562 3.502 C 4.824 3.141 5.141 2.824 5.502 2.562 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-woofer-bass ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 9.25 7 C 9.25 5.481 10.481 4.25 12 4.25 C 13.519 4.25 14.75 5.481 14.75 7 C 14.75 8.519 13.519 9.75 12 9.75 C 10.481 9.75 9.25 8.519 9.25 7 Z" fill="black" style={{ transformOrigin: "12px 7px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 12 17 C 11.448 17 11 16.552 11 16 C 11 15.448 11.448 15 12 15 C 12.552 15 13 15.448 13 16 C 13 16.552 12.552 17 12 17 Z" fill="black" style={{ transformOrigin: "12px 16px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 8.25 16 C 8.25 13.929 9.929 12.25 12 12.25 C 14.071 12.25 15.75 13.929 15.75 16 C 15.75 18.071 14.071 19.75 12 19.75 C 9.929 19.75 8.25 18.071 8.25 16 Z" fill="black" style={{ transformOrigin: "12px 16px" }} className="ri-cutout ri-cutout-3" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 12 13.75 C 10.757 13.75 9.75 14.757 9.75 16 C 9.75 17.243 10.757 18.25 12 18.25 C 13.243 18.25 14.25 17.243 14.25 16 C 14.25 14.757 13.243 13.75 12 13.75 Z" className="ri-solid-1" />
          <path d="M 11.955 0.25 C 10.118 0.25 8.679 0.25 7.536 0.374 C 6.371 0.5 5.427 0.762 4.62 1.348 C 4.132 1.703 3.703 2.132 3.348 2.62 C 2.762 3.427 2.5 4.371 2.374 5.536 C 2.25 6.679 2.25 8.118 2.25 9.955 V 14.045 C 2.25 15.882 2.25 17.321 2.374 18.464 C 2.5 19.629 2.762 20.573 3.348 21.38 C 3.703 21.868 4.132 22.297 4.62 22.652 C 5.427 23.238 6.371 23.5 7.536 23.626 C 8.679 23.75 10.118 23.75 11.955 23.75 H 12.045 C 13.882 23.75 15.321 23.75 16.464 23.626 C 17.629 23.5 18.573 23.238 19.38 22.652 C 19.868 22.297 20.297 21.868 20.652 21.38 C 21.238 20.573 21.5 19.629 21.626 18.464 C 21.75 17.321 21.75 15.882 21.75 14.045 V 9.955 C 21.75 8.118 21.75 6.679 21.626 5.536 C 21.5 4.371 21.238 3.427 20.652 2.62 C 20.297 2.132 19.868 1.703 19.38 1.348 C 18.573 0.762 17.629 0.5 16.464 0.374 C 15.321 0.25 13.882 0.25 12.045 0.25 H 11.955 Z" className="ri-solid-2" />
        </g>
        <path d="M 12 5.75 C 11.31 5.75 10.75 6.31 10.75 7 C 10.75 7.69 11.31 8.25 12 8.25 C 12.69 8.25 13.25 7.69 13.25 7 C 13.25 6.31 12.69 5.75 12 5.75 Z" style={{ transformOrigin: "12px 7px" }} className="ri-standalone ri-standalone-1 ri-solid-3" />
        </svg>
      </span>
    );
  }
);
Multimedia66.displayName = "Multimedia66";
