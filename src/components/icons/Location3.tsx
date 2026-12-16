"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Location3.css";

/**
 * `Location3`
 *
 * - Category: `Location`
 * - Animation preset: `pin-check`
 */
export const Location3 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Location3(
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
        <path d="M 15.584 8.471 C 15.844 8.148 15.793 7.676 15.471 7.416 C 15.148 7.156 14.676 7.207 14.416 7.529 L 12.394 10.038 C 11.979 10.553 11.718 10.876 11.5 11.079 C 11.397 11.175 11.332 11.217 11.294 11.236 C 11.266 11.25 11.256 11.25 11.251 11.25 H 11.249 C 11.244 11.25 11.234 11.25 11.206 11.236 C 11.168 11.217 11.103 11.175 11 11.079 C 10.782 10.876 10.521 10.553 10.106 10.038 L 9.584 9.391 C 9.324 9.068 8.852 9.018 8.529 9.278 C 8.207 9.537 8.156 10.01 8.416 10.332 L 8.97 11.02 C 9.343 11.482 9.671 11.89 9.977 12.175 C 10.305 12.482 10.712 12.75 11.25 12.75 C 11.788 12.75 12.195 12.482 12.523 12.175 C 12.829 11.89 13.157 11.482 13.53 11.02 L 15.584 8.471 Z" />
        <path d="M 12 0.25 C 7.117 0.25 3.25 4.493 3.25 9.609 C 3.25 11.249 4.065 13.181 5.091 14.995 C 6.133 16.837 7.463 18.676 8.629 20.163 L 8.668 20.213 C 9.237 20.939 9.722 21.557 10.192 21.984 C 10.705 22.45 11.271 22.755 12 22.755 C 12.729 22.755 13.295 22.45 13.808 21.984 C 14.278 21.557 14.763 20.939 15.332 20.213 L 15.371 20.163 C 16.537 18.676 17.867 16.837 18.909 14.995 C 19.935 13.181 20.75 11.249 20.75 9.609 C 20.75 4.493 16.883 0.25 12 0.25 Z M 4.75 9.609 C 4.75 5.216 8.047 1.75 12 1.75 C 15.953 1.75 19.25 5.216 19.25 9.609 C 19.25 10.835 18.61 12.476 17.604 14.256 C 16.614 16.006 15.334 17.779 14.191 19.238 C 13.572 20.027 13.164 20.543 12.799 20.874 C 12.466 21.176 12.244 21.255 12 21.255 C 11.756 21.255 11.534 21.176 11.201 20.874 C 10.836 20.543 10.428 20.027 9.809 19.238 C 8.666 17.779 7.386 16.006 6.396 14.256 C 5.39 12.476 4.75 10.835 4.75 9.609 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-pin-check ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 15.584 8.471 C 15.844 8.148 15.793 7.676 15.471 7.416 C 15.148 7.156 14.676 7.207 14.416 7.529 L 12.394 10.038 C 11.979 10.553 11.718 10.876 11.5 11.079 C 11.397 11.175 11.332 11.217 11.294 11.236 C 11.266 11.25 11.256 11.25 11.251 11.25 H 11.249 C 11.244 11.25 11.234 11.25 11.206 11.236 C 11.168 11.217 11.103 11.175 11 11.079 C 10.782 10.876 10.521 10.553 10.106 10.038 L 9.584 9.391 C 9.324 9.068 8.852 9.018 8.529 9.278 C 8.207 9.537 8.156 10.01 8.416 10.332 L 8.97 11.02 C 9.343 11.482 9.671 11.89 9.977 12.175 C 10.305 12.482 10.712 12.75 11.25 12.75 C 11.788 12.75 12.195 12.482 12.523 12.175 C 12.829 11.89 13.157 11.482 13.53 11.02 L 15.584 8.471 Z" fill="black" style={{ transformOrigin: "12px 9.953px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 14.781 19.7 C 17.091 16.755 20 12.476 20 9.609 C 20 4.854 16.418 1 12 1 C 7.582 1 4 4.854 4 9.609 C 4 12.476 6.909 16.755 9.219 19.7 C 10.424 21.237 11.027 22.005 12 22.005 C 12.973 22.005 13.576 21.237 14.781 19.7 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Location3.displayName = "Location3";
