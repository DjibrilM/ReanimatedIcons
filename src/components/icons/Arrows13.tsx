"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows13.css";

/**
 * `Arrows13`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export const Arrows13 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows13(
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
        <path d="M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 V 14.936 C 11.236 14.925 11.221 14.914 11.206 14.902 C 10.884 14.643 10.5 14.257 9.931 13.682 L 8.533 12.272 C 8.241 11.978 7.766 11.976 7.472 12.267 C 7.178 12.559 7.176 13.034 7.467 13.328 L 8.896 14.769 C 9.427 15.305 9.87 15.752 10.267 16.071 C 10.684 16.406 11.121 16.66 11.655 16.728 C 11.769 16.743 11.885 16.75 12 16.75 C 12.115 16.75 12.231 16.743 12.345 16.728 C 12.879 16.66 13.316 16.406 13.733 16.071 C 14.13 15.752 14.573 15.305 15.104 14.769 L 16.533 13.328 C 16.824 13.034 16.822 12.559 16.528 12.267 C 16.234 11.976 15.759 11.978 15.467 12.272 L 14.069 13.682 C 13.5 14.257 13.116 14.643 12.794 14.902 C 12.79 14.905 12.786 14.908 12.782 14.911 C 12.771 14.919 12.761 14.928 12.75 14.936 V 8 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-down ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 V 14.936 C 11.236 14.925 11.221 14.914 11.206 14.902 C 10.884 14.643 10.5 14.257 9.931 13.682 L 8.533 12.272 C 8.241 11.978 7.766 11.976 7.472 12.267 C 7.178 12.559 7.176 13.034 7.467 13.328 L 8.896 14.769 C 9.427 15.305 9.87 15.752 10.267 16.071 C 10.684 16.406 11.121 16.66 11.655 16.728 C 11.769 16.743 11.885 16.75 12 16.75 C 12.115 16.75 12.231 16.743 12.345 16.728 C 12.879 16.66 13.316 16.406 13.733 16.071 C 14.13 15.752 14.573 15.305 15.104 14.769 L 16.533 13.328 C 16.824 13.034 16.822 12.559 16.528 12.267 C 16.234 11.976 15.759 11.978 15.467 12.272 L 14.069 13.682 C 13.5 14.257 13.116 14.643 12.794 14.902 C 12.779 14.914 12.764 14.925 12.75 14.936 V 8 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 12 22 C 17.523 22 22 17.523 22 12 C 22 6.477 17.523 2 12 2 C 6.477 2 2 6.477 2 12 C 2 17.523 6.477 22 12 22 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Arrows13.displayName = "Arrows13";
