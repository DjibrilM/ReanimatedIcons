"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security5.css";

/**
 * EyeSlash (`Security5`)
 *
 * - Category: `Security`
 * - Animation preset: `key-turn`
 */
export const Security5 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security5(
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
        <path d="M 9 9.25 C 7.481 9.25 6.25 10.481 6.25 12 C 6.25 13.519 7.481 14.75 9 14.75 C 10.259 14.75 11.32 13.904 11.646 12.75 H 13.489 C 13.544 13.021 13.508 13.306 13.382 13.559 L 13.329 13.665 C 13.144 14.035 13.294 14.486 13.665 14.671 C 14.035 14.856 14.486 14.706 14.671 14.335 L 14.724 14.23 C 14.955 13.766 15.048 13.253 15.003 12.75 H 16.489 C 16.544 13.021 16.508 13.306 16.382 13.559 L 16.329 13.665 C 16.144 14.035 16.294 14.486 16.665 14.671 C 17.035 14.856 17.486 14.706 17.671 14.335 L 17.724 14.23 C 18.111 13.456 18.111 12.544 17.724 11.77 C 17.564 11.451 17.238 11.25 16.882 11.25 H 14.015 C 14.005 11.25 13.994 11.25 13.984 11.25 L 11.646 11.25 C 11.32 10.096 10.259 9.25 9 9.25 Z M 7.75 12 C 7.75 11.31 8.31 10.75 9 10.75 C 9.69 10.75 10.25 11.31 10.25 12 C 10.25 12.69 9.69 13.25 9 13.25 C 8.31 13.25 7.75 12.69 7.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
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
            <path d="M 9 9.25 C 7.481 9.25 6.25 10.481 6.25 12 C 6.25 13.519 7.481 14.75 9 14.75 C 10.259 14.75 11.32 13.904 11.646 12.75 H 13.489 C 13.544 13.021 13.508 13.306 13.382 13.559 L 13.329 13.665 C 13.144 14.035 13.294 14.486 13.665 14.671 C 14.035 14.856 14.486 14.706 14.671 14.335 L 14.724 14.23 C 14.955 13.766 15.048 13.253 15.003 12.75 H 16.489 C 16.544 13.021 16.508 13.306 16.382 13.559 L 16.329 13.665 C 16.144 14.035 16.294 14.486 16.665 14.671 C 17.035 14.856 17.486 14.706 17.671 14.335 L 17.724 14.23 C 18.111 13.456 18.111 12.544 17.724 11.77 C 17.564 11.451 17.238 11.25 16.882 11.25 L 14.015 11.25 C 14.005 11.25 13.994 11.25 13.984 11.25 H 11.646 C 11.32 10.096 10.259 9.25 9 9.25 Z" fill="black" style={{ transformOrigin: "12.1805px 12.053px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 12 22 C 17.523 22 22 17.523 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 17.523 6.477 22 12 22 Z" className="ri-solid-1" />
        </g>
        <path d="M 7.75 12 C 7.75 11.31 8.31 10.75 9 10.75 C 9.69 10.75 10.25 11.31 10.25 12 C 10.25 12.69 9.69 13.25 9 13.25 C 8.31 13.25 7.75 12.69 7.75 12 Z" style={{ transformOrigin: "9px 12px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Security5.displayName = "Security5";
