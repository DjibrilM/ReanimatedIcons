"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential17.css";

/**
 * `Essential17`
 *
 * - Category: `Essential`
 * - Animation preset: `loupe-plus-spin`
 */
export const Essential17 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential17(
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
        <path d="M 11.75 8 C 11.75 7.586 11.414 7.25 11 7.25 C 10.586 7.25 10.25 7.586 10.25 8 V 10.25 H 8 C 7.586 10.25 7.25 10.586 7.25 11 C 7.25 11.414 7.586 11.75 8 11.75 H 10.25 V 14 C 10.25 14.414 10.586 14.75 11 14.75 C 11.414 14.75 11.75 14.414 11.75 14 V 11.75 H 14 C 14.414 11.75 14.75 11.414 14.75 11 C 14.75 10.586 14.414 10.25 14 10.25 H 11.75 V 8 Z" />
        <path d="M 11 1.25 C 5.615 1.25 1.25 5.615 1.25 11 C 1.25 16.385 5.615 20.75 11 20.75 C 16.385 20.75 20.75 16.385 20.75 11 C 20.75 5.615 16.385 1.25 11 1.25 Z M 2.75 11 C 2.75 6.444 6.444 2.75 11 2.75 C 15.556 2.75 19.25 6.444 19.25 11 C 19.25 15.556 15.556 19.25 11 19.25 C 6.444 19.25 2.75 15.556 2.75 11 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 19.359 18.298 C 19.066 18.005 18.591 18.005 18.298 18.298 C 18.005 18.591 18.005 19.066 18.298 19.359 L 22.298 23.359 C 22.591 23.652 23.066 23.652 23.359 23.359 C 23.652 23.066 23.652 22.591 23.359 22.298 L 19.359 18.298 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-loupe-plus-spin ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 10.75 7 C 10.75 6.586 10.414 6.25 10 6.25 C 9.586 6.25 9.25 6.586 9.25 7 V 9.25 H 7 C 6.586 9.25 6.25 9.586 6.25 10 C 6.25 10.414 6.586 10.75 7 10.75 H 9.25 V 13 C 9.25 13.414 9.586 13.75 10 13.75 C 10.414 13.75 10.75 13.414 10.75 13 V 10.75 H 13 C 13.414 10.75 13.75 10.414 13.75 10 C 13.75 9.586 13.414 9.25 13 9.25 H 10.75 V 7 Z" fill="black" style={{ transformOrigin: "10px 10px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 10 1 C 5.029 1 1 5.029 1 10 C 1 14.971 5.029 19 10 19 C 14.971 19 19 14.971 19 10 C 19 5.029 14.971 1 10 1 Z" className="ri-solid-1" />
        </g>
        <path d="M 18.359 17.298 C 18.066 17.005 17.591 17.005 17.298 17.298 C 17.005 17.591 17.005 18.066 17.298 18.359 L 21.298 22.359 C 21.591 22.652 22.066 22.652 22.359 22.359 C 22.651 22.066 22.651 21.591 22.359 21.298 L 18.359 17.298 Z" style={{ transformOrigin: "19.828px 19.8285px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Essential17.displayName = "Essential17";
