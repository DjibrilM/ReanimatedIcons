"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Messages2.css";

/**
 * Mail (`Messages2`)
 *
 * - Category: `Messages`
 * - Animation preset: `dots-wave`
 * - Aliases: Email
 */
export const Messages2 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Messages2(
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
        <path d="M 8.75 9.75 C 8.75 10.302 8.302 10.75 7.75 10.75 C 7.198 10.75 6.75 10.302 6.75 9.75 C 6.75 9.198 7.198 8.75 7.75 8.75 C 8.302 8.75 8.75 9.198 8.75 9.75 Z" />
        <path d="M 12.75 9.75 C 12.75 10.302 12.302 10.75 11.75 10.75 C 11.198 10.75 10.75 10.302 10.75 9.75 C 10.75 9.198 11.198 8.75 11.75 8.75 C 12.302 8.75 12.75 9.198 12.75 9.75 Z" />
        <path d="M 16.75 9.75 C 16.75 10.302 16.302 10.75 15.75 10.75 C 15.198 10.75 14.75 10.302 14.75 9.75 C 14.75 9.198 15.198 8.75 15.75 8.75 C 16.302 8.75 16.75 9.198 16.75 9.75 Z" />
        <path d="M 17 3.75 C 17 2.231 18.231 1 19.75 1 C 21.269 1 22.5 2.231 22.5 3.75 C 22.5 5.269 21.269 6.5 19.75 6.5 C 18.231 6.5 17 5.269 17 3.75 Z M 19.75 2.5 C 19.06 2.5 18.5 3.06 18.5 3.75 C 18.5 4.44 19.06 5 19.75 5 C 20.44 5 21 4.44 21 3.75 C 21 3.06 20.44 2.5 19.75 2.5 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 21.407 7.392 C 21.868 7.182 22.485 7.455 22.493 7.961 C 22.5 8.486 22.5 9.068 22.5 9.716 L 22.5 11.081 C 22.5 12.63 22.5 13.574 22.268 14.368 C 21.717 16.247 20.247 17.717 18.368 18.268 C 17.574 18.5 16.63 18.5 15.081 18.5 L 14.385 18.5 L 14.325 18.5 C 13.458 18.506 12.613 18.776 11.904 19.276 L 11.855 19.311 L 9.244 21.176 C 7.74 22.25 5.763 20.698 6.45 18.982 C 6.542 18.751 6.372 18.5 6.123 18.5 H 5.522 C 3.024 18.5 1 16.476 1 13.978 V 9.716 C 1 8.345 1 7.269 1.071 6.405 C 1.143 5.525 1.291 4.798 1.627 4.14 C 2.178 3.058 3.058 2.178 4.14 1.627 C 4.798 1.291 5.525 1.143 6.405 1.071 C 7.269 1 8.345 1 9.716 1 H 13.784 C 14.432 1 15.014 1 15.539 1.007 C 16.045 1.015 16.318 1.632 16.108 2.093 C 15.998 2.335 15.762 2.511 15.495 2.507 C 14.989 2.5 14.413 2.5 13.75 2.5 H 9.75 C 8.337 2.5 7.323 2.501 6.527 2.566 C 5.74 2.63 5.232 2.754 4.821 2.963 C 4.021 3.371 3.371 4.021 2.963 4.821 C 2.754 5.232 2.63 5.74 2.566 6.527 C 2.501 7.323 2.5 8.337 2.5 9.75 V 13.978 C 2.5 15.647 3.853 17 5.522 17 H 6.123 C 7.433 17 8.329 18.323 7.842 19.539 C 7.712 19.865 8.087 20.159 8.373 19.955 L 10.983 18.09 L 11.04 18.05 C 11.999 17.374 13.142 17.008 14.316 17 L 14.385 17 H 14.934 C 16.676 17 17.386 16.992 17.946 16.828 C 19.335 16.421 20.421 15.335 20.828 13.946 C 20.992 13.386 21 12.676 21 10.934 V 9.75 C 21 9.087 21 8.511 20.993 8.005 C 20.989 7.738 21.165 7.502 21.407 7.392 Z" />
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
            <path d="M 9 10 C 9 10.552 8.552 11 8 11 C 7.448 11 7 10.552 7 10 C 7 9.448 7.448 9 8 9 C 8.552 9 9 9.448 9 10 Z" fill="black" style={{ transformOrigin: "8px 10px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 13 10 C 13 10.552 12.552 11 12 11 C 11.448 11 11 10.552 11 10 C 11 9.448 11.448 9 12 9 C 12.552 9 13 9.448 13 10 Z" fill="black" style={{ transformOrigin: "12px 10px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 16 11 C 16.552 11 17 10.552 17 10 C 17 9.448 16.552 9 16 9 C 15.448 9 15 9.448 15 10 C 15 10.552 15.448 11 16 11 Z" fill="black" style={{ transformOrigin: "16px 10px" }} className="ri-cutout ri-cutout-3" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 14 2 C 15.627 2 16.781 2 17.673 2.107 C 17.252 2.623 17 3.282 17 4 C 17 5.657 18.343 7 20 7 C 20.718 7 21.377 6.748 21.893 6.327 C 22 7.219 22 8.373 22 10 V 11.184 C 22 12.873 22 13.718 21.798 14.407 C 21.319 16.041 20.041 17.319 18.407 17.798 C 17.718 18 16.873 18 15.184 18 H 14.635 L 14.57 18 C 13.55 18.007 12.556 18.325 11.722 18.913 L 11.669 18.951 L 9.058 20.815 C 8.163 21.455 6.987 20.531 7.396 19.51 C 7.685 18.787 7.153 18 6.373 18 H 5.772 C 3.689 18 2 16.311 2 14.228 V 10 C 2 7.2 2 5.8 2.545 4.73 C 3.024 3.789 3.789 3.024 4.73 2.545 C 5.8 2 7.2 2 10 2 H 14 Z" className="ri-solid-1" />
        </g>
        <path d="M 22 4 C 22 5.105 21.105 6 20 6 C 18.895 6 18 5.105 18 4 C 18 2.895 18.895 2 20 2 C 21.105 2 22 2.895 22 4 Z" style={{ transformOrigin: "20px 4px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Messages2.displayName = "Messages2";
