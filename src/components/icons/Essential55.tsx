"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential55.css";

/**
 * `Essential55`
 *
 * - Category: `Essential`
 * - Animation preset: `question-tilt`
 */
export const Essential55 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential55(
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
        <path d="M 10.047 8.231 C 10.559 6.694 12.587 6.365 13.559 7.661 C 14.128 8.421 14.088 9.475 13.463 10.189 L 12.544 11.239 C 11.71 12.193 11.25 13.417 11.25 14.683 V 15 C 11.25 15.414 11.586 15.75 12 15.75 C 12.414 15.75 12.75 15.414 12.75 15 V 14.683 C 12.75 13.78 13.078 12.907 13.673 12.227 L 14.592 11.176 C 15.684 9.929 15.753 8.088 14.759 6.761 C 13.061 4.497 9.519 5.072 8.624 7.757 L 8.288 8.763 C 8.158 9.156 8.37 9.581 8.763 9.712 C 9.156 9.842 9.581 9.63 9.712 9.237 L 10.047 8.231 Z" />
        <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 17.937 22.75 22.75 17.937 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 17.109 17.109 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 13 18 C 13 18.552 12.552 19 12 19 C 11.448 19 11 18.552 11 18 C 11 17.448 11.448 17 12 17 C 12.552 17 13 17.448 13 18 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-question-tilt ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 13.559 7.661 C 12.587 6.365 10.559 6.694 10.047 8.231 L 9.712 9.237 C 9.581 9.63 9.156 9.843 8.763 9.712 C 8.37 9.581 8.158 9.156 8.288 8.763 L 8.624 7.757 C 9.519 5.072 13.061 4.497 14.759 6.761 C 15.753 8.088 15.684 9.929 14.592 11.176 L 13.673 12.227 C 13.078 12.907 12.75 13.78 12.75 14.683 V 15 C 12.75 15.414 12.414 15.75 12 15.75 C 11.586 15.75 11.25 15.414 11.25 15 V 14.683 C 11.25 13.417 11.71 12.193 12.544 11.239 L 13.463 10.189 C 14.088 9.475 14.128 8.421 13.559 7.661 Z" fill="black" style={{ transformOrigin: "11.9555px 10.1235px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 12 19 C 12.552 19 13 18.552 13 18 C 13 17.448 12.552 17 12 17 C 11.448 17 11 17.448 11 18 C 11 18.552 11.448 19 12 19 Z" fill="black" style={{ transformOrigin: "12px 18px" }} className="ri-cutout ri-cutout-2" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 22 12 C 22 17.523 17.523 22 12 22 C 6.477 22 2 17.523 2 12 C 2 6.477 6.477 2 12 2 C 17.523 2 22 6.477 22 12 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Essential55.displayName = "Essential55";
