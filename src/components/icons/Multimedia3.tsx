"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia3.css";

/**
 * Stop (`Multimedia3`)
 *
 * - Category: `Multimedia`
 * - Animation preset: `shutter-snap`
 */
export const Multimedia3 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia3(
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
        <path d="M 12 9.25 C 10.481 9.25 9.25 10.481 9.25 12 C 9.25 13.519 10.481 14.75 12 14.75 C 13.519 14.75 14.75 13.519 14.75 12 C 14.75 10.481 13.519 9.25 12 9.25 Z M 10.75 12 C 10.75 11.31 11.31 10.75 12 10.75 C 12.69 10.75 13.25 11.31 13.25 12 C 13.25 12.69 12.69 13.25 12 13.25 C 11.31 13.25 10.75 12.69 10.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 4.568 2 C 4.568 1.586 4.232 1.25 3.818 1.25 C 3.404 1.25 3.068 1.586 3.068 2 V 3.068 H 2 C 1.586 3.068 1.25 3.404 1.25 3.818 C 1.25 4.232 1.586 4.568 2 4.568 H 3.068 L 3.068 10.239 C 3.068 12.548 3.068 14.357 3.258 15.768 C 3.452 17.213 3.858 18.353 4.752 19.248 C 5.647 20.142 6.787 20.548 8.232 20.742 C 9.643 20.932 11.452 20.932 13.761 20.932 H 19.432 L 19.432 22 C 19.432 22.414 19.768 22.75 20.182 22.75 C 20.596 22.75 20.932 22.414 20.932 22 L 20.932 20.932 H 22 C 22.414 20.932 22.75 20.596 22.75 20.182 C 22.75 19.768 22.414 19.432 22 19.432 H 20.932 V 13.761 C 20.932 11.452 20.932 9.643 20.742 8.232 C 20.548 6.787 20.142 5.647 19.248 4.752 C 18.353 3.858 17.213 3.452 15.768 3.258 C 14.357 3.068 12.548 3.068 10.239 3.068 L 4.568 3.068 V 2 Z M 4.745 15.568 C 4.57 14.268 4.568 12.56 4.568 10.182 V 4.568 H 10.182 C 12.56 4.568 14.268 4.57 15.568 4.745 C 16.847 4.916 17.617 5.243 18.187 5.813 C 18.757 6.383 19.084 7.153 19.255 8.432 C 19.43 9.732 19.432 11.44 19.432 13.818 V 19.432 H 13.818 C 11.44 19.432 9.732 19.43 8.432 19.255 C 7.153 19.084 6.383 18.757 5.813 18.187 C 5.243 17.617 4.916 16.847 4.745 15.568 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-shutter-snap ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 12 9.25 C 10.481 9.25 9.25 10.481 9.25 12 C 9.25 13.519 10.481 14.75 12 14.75 C 13.519 14.75 14.75 13.519 14.75 12 C 14.75 10.481 13.519 9.25 12 9.25 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 3.818 10.182 V 5.11 C 4.395 4.858 4.858 4.395 5.11 3.818 H 10.182 C 14.896 3.818 17.253 3.818 18.717 5.283 C 20.182 6.747 20.182 9.104 20.182 13.818 V 18.89 C 19.605 19.142 19.142 19.605 18.89 20.182 H 13.818 C 9.104 20.182 6.747 20.182 5.283 18.717 C 3.818 17.253 3.818 14.896 3.818 10.182 Z" className="ri-solid-1" />
        </g>
        <path d="M 4.568 2 C 4.568 1.586 4.232 1.25 3.818 1.25 C 3.404 1.25 3.068 1.586 3.068 2 V 2.818 C 3.068 2.956 2.956 3.068 2.818 3.068 H 2 C 1.586 3.068 1.25 3.404 1.25 3.818 C 1.25 4.232 1.586 4.568 2 4.568 H 2.818 C 3.785 4.568 4.568 3.785 4.568 2.818 V 2 Z" style={{ transformOrigin: "2.909px 2.909px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        <path d="M 21.182 19.432 C 20.215 19.432 19.432 20.215 19.432 21.182 L 19.432 22 C 19.432 22.414 19.768 22.75 20.182 22.75 C 20.596 22.75 20.932 22.414 20.932 22 L 20.932 21.182 C 20.932 21.044 21.044 20.932 21.182 20.932 H 22 C 22.414 20.932 22.75 20.596 22.75 20.182 C 22.75 19.768 22.414 19.432 22 19.432 H 21.182 Z" style={{ transformOrigin: "21.091px 21.091px" }} className="ri-standalone ri-standalone-2 ri-solid-3" />
        <path d="M 10.75 12 C 10.75 11.31 11.31 10.75 12 10.75 C 12.69 10.75 13.25 11.31 13.25 12 C 13.25 12.69 12.69 13.25 12 13.25 C 11.31 13.25 10.75 12.69 10.75 12 Z" style={{ transformOrigin: "12px 12px" }} className="ri-standalone ri-standalone-3 ri-solid-4" />
        </svg>
      </span>
    );
  }
);
Multimedia3.displayName = "Multimedia3";
