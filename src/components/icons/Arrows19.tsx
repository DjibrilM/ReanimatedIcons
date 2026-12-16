"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows19.css";

/**
 * `Arrows19`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-left`
 */
export const Arrows19 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows19(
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
        <path d="M 14.528 7.533 C 14.822 7.241 14.824 6.766 14.533 6.472 C 14.241 6.178 13.766 6.176 13.472 6.467 L 11.677 8.246 C 11.001 8.916 10.449 9.464 10.057 9.951 C 9.65 10.459 9.355 10.974 9.276 11.592 C 9.241 11.863 9.241 12.137 9.276 12.408 C 9.355 13.026 9.65 13.541 10.057 14.049 C 10.449 14.536 11.001 15.084 11.677 15.754 L 13.472 17.533 C 13.766 17.824 14.241 17.822 14.533 17.528 C 14.824 17.234 14.822 16.759 14.528 16.467 L 12.765 14.72 C 12.049 14.011 11.559 13.523 11.227 13.109 C 10.904 12.708 10.793 12.45 10.764 12.219 C 10.745 12.073 10.745 11.927 10.764 11.781 C 10.793 11.55 10.904 11.292 11.227 10.891 C 11.559 10.477 12.049 9.989 12.765 9.28 L 14.528 7.533 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-left ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 13.472 6.467 C 13.766 6.176 14.241 6.178 14.533 6.472 C 14.824 6.766 14.822 7.241 14.528 7.533 L 12.765 9.28 C 12.049 9.989 11.559 10.477 11.227 10.891 C 10.904 11.292 10.793 11.55 10.764 11.781 C 10.745 11.927 10.745 12.073 10.764 12.219 C 10.793 12.45 10.904 12.708 11.227 13.109 C 11.559 13.523 12.049 14.011 12.765 14.72 L 14.528 16.467 C 14.822 16.759 14.824 17.234 14.533 17.528 C 14.241 17.822 13.766 17.824 13.472 17.533 L 11.677 15.754 C 11.001 15.084 10.449 14.536 10.057 14.049 C 9.65 13.541 9.355 13.026 9.276 12.408 C 9.241 12.137 9.241 11.863 9.276 11.592 C 9.355 10.974 9.65 10.459 10.057 9.951 C 10.449 9.464 11.001 8.916 11.677 8.246 L 13.472 6.467 Z" fill="black" style={{ transformOrigin: "12.032499999999999px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Arrows19.displayName = "Arrows19";
