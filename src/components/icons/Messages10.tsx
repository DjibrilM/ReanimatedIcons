"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Messages10.css";

/**
 * `Messages10`
 *
 * - Category: `Messages`
 * - Animation preset: `dots-wave`
 */
export const Messages10 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Messages10(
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
        <path d="M 14.539 1.007 C 15.045 1.015 15.318 1.632 15.108 2.093 C 14.998 2.335 14.762 2.511 14.495 2.507 C 13.989 2.5 13.413 2.5 12.75 2.5 H 10.75 C 9.337 2.5 8.323 2.501 7.527 2.566 C 6.74 2.63 6.232 2.754 5.821 2.963 C 5.021 3.371 4.371 4.021 3.963 4.821 C 3.754 5.232 3.63 5.74 3.566 6.527 C 3.501 7.323 3.5 8.337 3.5 9.75 V 13.978 C 3.5 15.647 4.853 17 6.522 17 H 7.123 C 8.433 17 9.329 18.323 8.842 19.539 C 8.712 19.865 9.087 20.159 9.373 19.955 L 11.983 18.09 L 12.04 18.05 C 12.999 17.374 14.142 17.008 15.316 17 L 15.4 17 C 15.722 17 15.855 17 15.951 16.995 C 18.14 16.892 19.892 15.14 19.995 12.951 C 20 12.855 20 12.737 20 12.449 V 9.75 C 20 9.087 20 8.511 19.993 8.005 C 19.989 7.738 20.165 7.502 20.407 7.392 C 20.868 7.182 21.485 7.455 21.493 7.961 C 21.5 8.486 21.5 9.068 21.5 9.716 V 12.473 C 21.5 12.73 21.5 12.886 21.494 13.022 C 21.353 15.984 18.984 18.353 16.022 18.494 C 15.886 18.5 15.714 18.5 15.429 18.5 H 15.4 L 15.325 18.5 C 14.458 18.506 13.613 18.776 12.904 19.276 L 12.855 19.311 L 10.244 21.176 C 8.74 22.25 6.763 20.698 7.45 18.982 C 7.542 18.751 7.372 18.5 7.123 18.5 H 6.522 C 4.024 18.5 2 16.476 2 13.978 V 9.716 C 2 8.345 2 7.269 2.071 6.405 C 2.143 5.525 2.291 4.798 2.627 4.14 C 3.178 3.058 4.058 2.178 5.14 1.627 C 5.798 1.291 6.525 1.143 7.405 1.071 C 8.269 1 9.345 1 10.716 1 H 12.784 C 13.432 1 14.014 1 14.539 1.007 Z" />
        <path d="M 16 3.75 C 16 2.231 17.231 1 18.75 1 C 20.269 1 21.5 2.231 21.5 3.75 C 21.5 5.269 20.269 6.5 18.75 6.5 C 17.231 6.5 16 5.269 16 3.75 Z M 18.75 2.5 C 18.06 2.5 17.5 3.06 17.5 3.75 C 17.5 4.44 18.06 5 18.75 5 C 19.44 5 20 4.44 20 3.75 C 20 3.06 19.44 2.5 18.75 2.5 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 7.75 10.75 C 8.302 10.75 8.75 10.302 8.75 9.75 C 8.75 9.198 8.302 8.75 7.75 8.75 C 7.198 8.75 6.75 9.198 6.75 9.75 C 6.75 10.302 7.198 10.75 7.75 10.75 Z" />
        <path d="M 11.75 10.75 C 12.302 10.75 12.75 10.302 12.75 9.75 C 12.75 9.198 12.302 8.75 11.75 8.75 C 11.198 8.75 10.75 9.198 10.75 9.75 C 10.75 10.302 11.198 10.75 11.75 10.75 Z" />
        <path d="M 16.75 9.75 C 16.75 10.302 16.302 10.75 15.75 10.75 C 15.198 10.75 14.75 10.302 14.75 9.75 C 14.75 9.198 15.198 8.75 15.75 8.75 C 16.302 8.75 16.75 9.198 16.75 9.75 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-dots-wave ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 8 11 C 8.552 11 9 10.552 9 10 C 9 9.448 8.552 9 8 9 C 7.448 9 7 9.448 7 10 C 7 10.552 7.448 11 8 11 Z" fill="black" style={{ transformOrigin: "8px 10px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 12 11 C 12.552 11 13 10.552 13 10 C 13 9.448 12.552 9 12 9 C 11.448 9 11 9.448 11 10 C 11 10.552 11.448 11 12 11 Z" fill="black" style={{ transformOrigin: "12px 10px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 17 10 C 17 10.552 16.552 11 16 11 C 15.448 11 15 10.552 15 10 C 15 9.448 15.448 9 16 9 C 16.552 9 17 9.448 17 10 Z" fill="black" style={{ transformOrigin: "16px 10px" }} className="ri-cutout ri-cutout-3" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 20.893 6.327 C 20.377 6.748 19.718 7 19 7 C 17.343 7 16 5.657 16 4 C 16 3.282 16.252 2.623 16.673 2.107 C 15.781 2 14.627 2 13 2 H 11 C 8.2 2 6.8 2 5.73 2.545 C 4.789 3.024 4.024 3.789 3.545 4.73 C 3 5.8 3 7.2 3 10 V 14.228 C 3 16.311 4.689 18 6.772 18 H 7.373 C 8.153 18 8.685 18.787 8.396 19.51 C 7.987 20.531 9.163 21.455 10.058 20.815 L 12.669 18.951 L 12.722 18.913 C 13.556 18.325 14.55 18.007 15.57 18 L 15.65 18 C 15.962 18 16.118 18 16.236 17.994 C 18.812 17.872 20.872 15.812 20.994 13.236 C 21 13.118 21 12.978 21 12.699 V 10 C 21 8.373 21 7.219 20.893 6.327 Z" className="ri-solid-1" />
        </g>
        <path d="M 21 4 C 21 5.105 20.105 6 19 6 C 17.895 6 17 5.105 17 4 C 17 2.895 17.895 2 19 2 C 20.105 2 21 2.895 21 4 Z" style={{ transformOrigin: "19px 4px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Messages10.displayName = "Messages10";
