"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security1.css";

/**
 * Lock (`Security1`)
 *
 * - Category: `Security`
 * - Animation preset: `key-turn`
 */
export const Security1 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security1(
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
        <path d="M 9 9.25 C 7.481 9.25 6.25 10.481 6.25 12 C 6.25 13.519 7.481 14.75 9 14.75 C 10.259 14.75 11.32 13.904 11.647 12.75 H 13.489 C 13.544 13.021 13.508 13.306 13.382 13.559 L 13.329 13.665 C 13.144 14.035 13.294 14.486 13.665 14.671 C 14.035 14.856 14.486 14.706 14.671 14.335 L 14.724 14.23 C 14.956 13.766 15.049 13.253 15.003 12.75 H 16.489 C 16.544 13.021 16.508 13.306 16.382 13.559 L 16.329 13.665 C 16.144 14.035 16.294 14.486 16.665 14.671 C 17.035 14.856 17.486 14.706 17.671 14.335 L 17.724 14.23 C 18.111 13.456 18.111 12.544 17.724 11.77 C 17.564 11.451 17.238 11.25 16.882 11.25 H 14.015 C 14.005 11.25 13.994 11.25 13.984 11.25 H 11.647 C 11.32 10.096 10.259 9.25 9 9.25 Z M 7.75 12 C 7.75 11.31 8.31 10.75 9 10.75 C 9.69 10.75 10.25 11.31 10.25 12 C 10.25 12.69 9.69 13.25 9 13.25 C 8.31 13.25 7.75 12.69 7.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 16.463 2.374 C 15.321 2.25 13.882 2.25 12.045 2.25 H 11.955 C 10.118 2.25 8.679 2.25 7.537 2.374 C 6.371 2.5 5.427 2.762 4.62 3.348 C 4.132 3.703 3.703 4.132 3.348 4.62 C 2.762 5.427 2.5 6.371 2.374 7.536 C 2.25 8.679 2.25 10.118 2.25 11.955 V 12.045 C 2.25 13.882 2.25 15.321 2.374 16.464 C 2.5 17.629 2.762 18.573 3.348 19.38 C 3.703 19.868 4.132 20.297 4.62 20.652 C 5.427 21.238 6.371 21.5 7.537 21.626 C 8.679 21.75 10.118 21.75 11.955 21.75 H 12.045 C 13.882 21.75 15.321 21.75 16.463 21.626 C 17.629 21.5 18.573 21.238 19.38 20.652 C 19.868 20.297 20.297 19.868 20.652 19.38 C 21.238 18.573 21.5 17.629 21.626 16.464 C 21.75 15.321 21.75 13.882 21.75 12.045 V 11.955 C 21.75 10.118 21.75 8.679 21.626 7.536 C 21.5 6.371 21.238 5.427 20.652 4.62 C 20.297 4.132 19.868 3.703 19.38 3.348 C 18.573 2.762 17.629 2.5 16.463 2.374 Z M 5.502 4.562 C 6.01 4.193 6.66 3.977 7.698 3.865 C 8.75 3.751 10.108 3.75 12 3.75 C 13.892 3.75 15.25 3.751 16.302 3.865 C 17.34 3.977 17.99 4.193 18.498 4.562 C 18.859 4.824 19.176 5.141 19.438 5.502 C 19.807 6.01 20.022 6.66 20.135 7.698 C 20.249 8.75 20.25 10.108 20.25 12 C 20.25 13.892 20.249 15.25 20.135 16.302 C 20.022 17.34 19.807 17.99 19.438 18.498 C 19.176 18.859 18.859 19.176 18.498 19.438 C 17.99 19.807 17.34 20.023 16.302 20.135 C 15.25 20.249 13.892 20.25 12 20.25 C 10.108 20.25 8.75 20.249 7.698 20.135 C 6.66 20.023 6.01 19.807 5.502 19.438 C 5.141 19.176 4.824 18.859 4.562 18.498 C 4.193 17.99 3.978 17.34 3.865 16.302 C 3.751 15.25 3.75 13.892 3.75 12 C 3.75 10.108 3.751 8.75 3.865 7.698 C 3.978 6.66 4.193 6.01 4.562 5.502 C 4.824 5.141 5.141 4.824 5.502 4.562 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-key-turn ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 9 9.25 C 7.481 9.25 6.25 10.481 6.25 12 C 6.25 13.519 7.481 14.75 9 14.75 C 10.259 14.75 11.32 13.904 11.647 12.75 H 13.489 C 13.544 13.021 13.508 13.306 13.382 13.559 L 13.329 13.665 C 13.144 14.035 13.294 14.486 13.665 14.671 C 14.035 14.856 14.486 14.706 14.671 14.335 L 14.724 14.23 C 14.956 13.766 15.049 13.253 15.003 12.75 H 16.489 C 16.544 13.021 16.508 13.306 16.382 13.559 L 16.329 13.665 C 16.144 14.035 16.294 14.486 16.665 14.671 C 17.035 14.856 17.486 14.706 17.671 14.335 L 17.724 14.23 C 18.111 13.456 18.111 12.544 17.724 11.77 C 17.564 11.451 17.238 11.25 16.882 11.25 H 14.015 C 14.005 11.25 13.994 11.25 13.984 11.25 H 11.647 C 11.32 10.096 10.259 9.25 9 9.25 Z" fill="black" style={{ transformOrigin: "12.1805px 12.053px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 3.955 5.061 C 3 6.375 3 8.25 3 12 C 3 15.75 3 17.625 3.955 18.939 C 4.263 19.363 4.637 19.737 5.061 20.045 C 6.375 21 8.25 21 12 21 C 15.75 21 17.625 21 18.939 20.045 C 19.363 19.737 19.737 19.363 20.045 18.939 C 21 17.625 21 15.75 21 12 C 21 8.25 21 6.375 20.045 5.061 C 19.737 4.637 19.363 4.263 18.939 3.955 C 17.625 3 15.75 3 12 3 C 8.25 3 6.375 3 5.061 3.955 C 4.637 4.263 4.263 4.637 3.955 5.061 Z" className="ri-solid-1" />
        </g>
        <path d="M 7.75 12 C 7.75 11.31 8.31 10.75 9 10.75 C 9.69 10.75 10.25 11.31 10.25 12 C 10.25 12.69 9.69 13.25 9 13.25 C 8.31 13.25 7.75 12.69 7.75 12 Z" style={{ transformOrigin: "9px 12px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Security1.displayName = "Security1";
