"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia38.css";

/**
 * `Multimedia38`
 *
 * - Category: `Multimedia`
 * - Animation preset: `equalizer-bars`
 */
export const Multimedia38 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia38(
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
        <path d="M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 V 16 C 11.25 16.414 11.586 16.75 12 16.75 C 12.414 16.75 12.75 16.414 12.75 16 V 8 Z" />
        <path d="M 9.75 9 C 9.75 8.586 9.414 8.25 9 8.25 C 8.586 8.25 8.25 8.586 8.25 9 L 8.25 15 C 8.25 15.414 8.586 15.75 9 15.75 C 9.414 15.75 9.75 15.414 9.75 15 L 9.75 9 Z" />
        <path d="M 15.75 9 C 15.75 8.586 15.414 8.25 15 8.25 C 14.586 8.25 14.25 8.586 14.25 9 V 15 C 14.25 15.414 14.586 15.75 15 15.75 C 15.414 15.75 15.75 15.414 15.75 15 V 9 Z" />
        <path d="M 6.75 11 C 6.75 10.586 6.414 10.25 6 10.25 C 5.586 10.25 5.25 10.586 5.25 11 L 5.25 13 C 5.25 13.414 5.586 13.75 6 13.75 C 6.414 13.75 6.75 13.414 6.75 13 L 6.75 11 Z" />
        <path d="M 18.75 11 C 18.75 10.586 18.414 10.25 18 10.25 C 17.586 10.25 17.25 10.586 17.25 11 V 13 C 17.25 13.414 17.586 13.75 18 13.75 C 18.414 13.75 18.75 13.414 18.75 13 V 11 Z" />
        <path d="M 16.464 2.374 C 15.321 2.25 13.882 2.25 12.045 2.25 H 11.955 C 10.118 2.25 8.679 2.25 7.536 2.374 C 6.371 2.5 5.427 2.762 4.62 3.348 C 4.132 3.703 3.703 4.132 3.348 4.62 C 2.762 5.427 2.5 6.371 2.374 7.536 C 2.25 8.679 2.25 10.118 2.25 11.955 V 12.045 C 2.25 13.882 2.25 15.321 2.374 16.464 C 2.5 17.629 2.762 18.573 3.348 19.38 C 3.703 19.868 4.132 20.297 4.62 20.652 C 5.427 21.238 6.371 21.5 7.536 21.626 C 8.679 21.75 10.118 21.75 11.955 21.75 H 12.045 C 13.882 21.75 15.321 21.75 16.464 21.626 C 17.629 21.5 18.573 21.238 19.38 20.652 C 19.868 20.297 20.297 19.868 20.652 19.38 C 21.238 18.573 21.5 17.629 21.626 16.464 C 21.75 15.321 21.75 13.882 21.75 12.045 V 11.955 C 21.75 10.118 21.75 8.679 21.626 7.536 C 21.5 6.371 21.238 5.427 20.652 4.62 C 20.297 4.132 19.868 3.703 19.38 3.348 C 18.573 2.762 17.629 2.5 16.464 2.374 Z M 5.502 4.562 C 6.01 4.193 6.66 3.977 7.698 3.865 C 8.75 3.751 10.108 3.75 12 3.75 C 13.892 3.75 15.25 3.751 16.302 3.865 C 17.34 3.977 17.99 4.193 18.498 4.562 C 18.859 4.824 19.176 5.141 19.438 5.502 C 19.807 6.01 20.023 6.66 20.135 7.698 C 20.249 8.75 20.25 10.108 20.25 12 C 20.25 13.892 20.249 15.25 20.135 16.302 C 20.023 17.34 19.807 17.99 19.438 18.498 C 19.176 18.859 18.859 19.176 18.498 19.438 C 17.99 19.807 17.34 20.023 16.302 20.135 C 15.25 20.249 13.892 20.25 12 20.25 C 10.108 20.25 8.75 20.249 7.698 20.135 C 6.66 20.023 6.01 19.807 5.502 19.438 C 5.141 19.176 4.824 18.859 4.562 18.498 C 4.193 17.99 3.977 17.34 3.865 16.302 C 3.751 15.25 3.75 13.892 3.75 12 C 3.75 10.108 3.751 8.75 3.865 7.698 C 3.977 6.66 4.193 6.01 4.562 5.502 C 4.824 5.141 5.141 4.824 5.502 4.562 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-equalizer-bars ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 6.75 11 C 6.75 10.586 6.414 10.25 6 10.25 C 5.586 10.25 5.25 10.586 5.25 11 L 5.25 13 C 5.25 13.414 5.586 13.75 6 13.75 C 6.414 13.75 6.75 13.414 6.75 13 V 11 Z" fill="black" style={{ transformOrigin: "6px 12px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 9.75 9 C 9.75 8.586 9.414 8.25 9 8.25 C 8.586 8.25 8.25 8.586 8.25 9 L 8.25 15 C 8.25 15.414 8.586 15.75 9 15.75 C 9.414 15.75 9.75 15.414 9.75 15 L 9.75 9 Z" fill="black" style={{ transformOrigin: "9px 12px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 V 16 C 11.25 16.414 11.586 16.75 12 16.75 C 12.414 16.75 12.75 16.414 12.75 16 V 8 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-3" />
            <path d="M 15.75 9 C 15.75 8.586 15.414 8.25 15 8.25 C 14.586 8.25 14.25 8.586 14.25 9 V 15 C 14.25 15.414 14.586 15.75 15 15.75 C 15.414 15.75 15.75 15.414 15.75 15 V 9 Z" fill="black" style={{ transformOrigin: "15px 12px" }} className="ri-cutout ri-cutout-4" />
            <path d="M 18.75 11 C 18.75 10.586 18.414 10.25 18 10.25 C 17.586 10.25 17.25 10.586 17.25 11 V 13 C 17.25 13.414 17.586 13.75 18 13.75 C 18.414 13.75 18.75 13.414 18.75 13 V 11 Z" fill="black" style={{ transformOrigin: "18px 12px" }} className="ri-cutout ri-cutout-5" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 11.955 2.25 H 12.045 C 13.882 2.25 15.321 2.25 16.464 2.374 C 17.629 2.5 18.573 2.762 19.38 3.348 C 19.868 3.703 20.297 4.132 20.652 4.62 C 21.238 5.427 21.5 6.371 21.626 7.536 C 21.75 8.679 21.75 10.118 21.75 11.955 V 12.045 C 21.75 13.882 21.75 15.321 21.626 16.464 C 21.5 17.629 21.238 18.573 20.652 19.38 C 20.297 19.868 19.868 20.297 19.38 20.652 C 18.573 21.238 17.629 21.5 16.464 21.626 C 15.321 21.75 13.882 21.75 12.045 21.75 H 11.955 C 10.118 21.75 8.679 21.75 7.536 21.626 C 6.371 21.5 5.427 21.238 4.62 20.652 C 4.132 20.297 3.703 19.868 3.348 19.38 C 2.762 18.573 2.5 17.629 2.374 16.464 C 2.25 15.321 2.25 13.882 2.25 12.045 V 11.955 C 2.25 10.118 2.25 8.679 2.374 7.536 C 2.5 6.371 2.762 5.427 3.348 4.62 C 3.703 4.132 4.132 3.703 4.62 3.348 C 5.427 2.762 6.371 2.5 7.536 2.374 C 8.679 2.25 10.118 2.25 11.955 2.25 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Multimedia38.displayName = "Multimedia38";
