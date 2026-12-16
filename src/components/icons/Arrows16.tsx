"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows16.css";

/**
 * `Arrows16`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export const Arrows16 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows16(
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
        <path d="M 13.328 7.467 C 13.034 7.176 12.559 7.178 12.267 7.472 C 11.976 7.766 11.978 8.241 12.272 8.533 L 13.682 9.931 C 14.257 10.5 14.643 10.884 14.902 11.206 C 14.914 11.221 14.925 11.236 14.936 11.25 L 8 11.25 C 7.586 11.25 7.25 11.586 7.25 12 C 7.25 12.414 7.586 12.75 8 12.75 L 14.936 12.75 C 14.925 12.764 14.914 12.779 14.902 12.794 C 14.643 13.116 14.257 13.5 13.682 14.069 L 12.272 15.467 C 11.978 15.759 11.976 16.234 12.267 16.528 C 12.559 16.822 13.034 16.824 13.328 16.533 L 14.769 15.104 C 15.305 14.573 15.752 14.13 16.071 13.733 C 16.406 13.316 16.66 12.879 16.728 12.345 C 16.743 12.231 16.75 12.115 16.75 12 C 16.75 11.885 16.743 11.769 16.728 11.655 C 16.66 11.121 16.406 10.684 16.071 10.267 C 15.752 9.87 15.305 9.427 14.769 8.896 L 13.328 7.467 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-right ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 8 11.25 C 7.586 11.25 7.25 11.586 7.25 12 C 7.25 12.414 7.586 12.75 8 12.75 L 14.936 12.75 C 14.925 12.764 14.914 12.779 14.902 12.794 C 14.643 13.116 14.257 13.5 13.682 14.069 L 12.272 15.467 C 11.978 15.759 11.976 16.234 12.267 16.528 C 12.559 16.822 13.034 16.824 13.328 16.533 L 14.769 15.104 C 15.305 14.573 15.752 14.13 16.071 13.733 C 16.406 13.316 16.66 12.879 16.728 12.345 C 16.743 12.231 16.75 12.115 16.75 12 C 16.75 11.885 16.743 11.769 16.728 11.655 C 16.66 11.121 16.406 10.684 16.071 10.267 C 15.752 9.87 15.305 9.427 14.769 8.896 L 13.328 7.467 C 13.034 7.176 12.559 7.178 12.267 7.472 C 11.976 7.766 11.978 8.241 12.272 8.533 L 13.682 9.931 C 14.257 10.5 14.643 10.884 14.902 11.206 C 14.914 11.221 14.925 11.236 14.936 11.25 L 8 11.25 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 17.523 6.477 22 12 22 C 17.523 22 22 17.523 22 12 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Arrows16.displayName = "Arrows16";
