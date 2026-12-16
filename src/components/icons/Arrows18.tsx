"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows18.css";

/**
 * `Arrows18`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-up`
 */
export const Arrows18 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows18(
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
        <path d="M 9.28 12.765 C 9.989 12.049 10.477 11.559 10.891 11.227 C 11.292 10.904 11.55 10.793 11.781 10.764 C 11.927 10.745 12.073 10.745 12.219 10.764 C 12.45 10.793 12.708 10.904 13.109 11.227 C 13.523 11.559 14.011 12.049 14.72 12.765 L 16.467 14.528 C 16.759 14.822 17.234 14.824 17.528 14.533 C 17.822 14.241 17.824 13.766 17.533 13.472 L 15.754 11.677 C 15.084 11.001 14.536 10.449 14.049 10.057 C 13.541 9.65 13.026 9.355 12.408 9.276 C 12.137 9.241 11.863 9.241 11.592 9.276 C 10.974 9.355 10.459 9.65 9.951 10.057 C 9.464 10.449 8.916 11.001 8.246 11.677 L 6.467 13.472 C 6.176 13.766 6.178 14.241 6.472 14.533 C 6.766 14.824 7.241 14.822 7.533 14.528 L 9.28 12.765 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-up ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 17.533 13.472 C 17.824 13.766 17.822 14.241 17.528 14.533 C 17.234 14.824 16.759 14.822 16.467 14.528 L 14.72 12.765 C 14.011 12.049 13.523 11.559 13.109 11.227 C 12.708 10.904 12.45 10.793 12.219 10.764 C 12.073 10.745 11.927 10.745 11.781 10.764 C 11.55 10.793 11.292 10.904 10.891 11.227 C 10.477 11.559 9.989 12.049 9.28 12.765 L 7.533 14.528 C 7.241 14.822 6.766 14.824 6.472 14.533 C 6.178 14.241 6.176 13.766 6.467 13.472 L 8.246 11.677 C 8.916 11.001 9.464 10.449 9.951 10.057 C 10.459 9.65 10.974 9.355 11.592 9.276 C 11.863 9.241 12.137 9.241 12.408 9.276 C 13.026 9.355 13.541 9.65 14.049 10.057 C 14.536 10.449 15.084 11.001 15.754 11.677 L 17.533 13.472 Z" fill="black" style={{ transformOrigin: "12px 12.032499999999999px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 12 2 C 17.523 2 22 6.477 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Arrows18.displayName = "Arrows18";
