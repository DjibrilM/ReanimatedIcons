"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential75.css";

/**
 * `Essential75`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-pop`
 */
export const Essential75 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential75(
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
        <path d="M 10.75 7 C 10.75 6.586 10.414 6.25 10 6.25 C 9.586 6.25 9.25 6.586 9.25 7 V 9.25 H 7 C 6.586 9.25 6.25 9.586 6.25 10 C 6.25 10.414 6.586 10.75 7 10.75 H 9.25 V 13.25 H 7 C 6.586 13.25 6.25 13.586 6.25 14 C 6.25 14.414 6.586 14.75 7 14.75 H 9.25 V 17 C 9.25 17.414 9.586 17.75 10 17.75 C 10.414 17.75 10.75 17.414 10.75 17 V 14.75 H 13.25 V 17 C 13.25 17.414 13.586 17.75 14 17.75 C 14.414 17.75 14.75 17.414 14.75 17 V 14.75 H 17 C 17.414 14.75 17.75 14.414 17.75 14 C 17.75 13.586 17.414 13.25 17 13.25 H 14.75 V 10.75 H 17 C 17.414 10.75 17.75 10.414 17.75 10 C 17.75 9.586 17.414 9.25 17 9.25 H 14.75 V 7 C 14.75 6.586 14.414 6.25 14 6.25 C 13.586 6.25 13.25 6.586 13.25 7 V 9.25 H 10.75 V 7 Z M 10.75 13.25 V 10.75 H 13.25 V 13.25 H 10.75 Z" fillRule="evenodd" clipRule="evenodd" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-pop ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 10.75 7 C 10.75 6.586 10.414 6.25 10 6.25 C 9.586 6.25 9.25 6.586 9.25 7 V 9.25 H 7 C 6.586 9.25 6.25 9.586 6.25 10 C 6.25 10.414 6.586 10.75 7 10.75 H 9.25 V 13.25 H 7 C 6.586 13.25 6.25 13.586 6.25 14 C 6.25 14.414 6.586 14.75 7 14.75 H 9.25 V 17 C 9.25 17.414 9.586 17.75 10 17.75 C 10.414 17.75 10.75 17.414 10.75 17 V 14.75 H 13.25 V 17 C 13.25 17.414 13.586 17.75 14 17.75 C 14.414 17.75 14.75 17.414 14.75 17 V 14.75 H 17 C 17.414 14.75 17.75 14.414 17.75 14 C 17.75 13.586 17.414 13.25 17 13.25 H 14.75 V 10.75 H 17 C 17.414 10.75 17.75 10.414 17.75 10 C 17.75 9.586 17.414 9.25 17 9.25 H 14.75 V 7 C 14.75 6.586 14.414 6.25 14 6.25 C 13.586 6.25 13.25 6.586 13.25 7 V 9.25 H 10.75 V 7 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 12.045 2.25 C 13.882 2.25 15.321 2.25 16.464 2.374 C 17.629 2.5 18.573 2.762 19.38 3.348 C 19.868 3.703 20.297 4.132 20.652 4.62 C 21.238 5.427 21.5 6.371 21.626 7.536 C 21.75 8.679 21.75 10.118 21.75 11.955 V 12.045 C 21.75 13.882 21.75 15.321 21.626 16.464 C 21.5 17.629 21.238 18.573 20.652 19.38 C 20.297 19.868 19.868 20.297 19.38 20.652 C 18.573 21.238 17.629 21.5 16.464 21.626 C 15.321 21.75 13.882 21.75 12.045 21.75 H 11.955 C 10.118 21.75 8.679 21.75 7.536 21.626 C 6.371 21.5 5.427 21.238 4.62 20.652 C 4.132 20.297 3.703 19.868 3.348 19.38 C 2.762 18.573 2.5 17.629 2.374 16.464 C 2.25 15.321 2.25 13.882 2.25 12.045 V 11.955 C 2.25 10.118 2.25 8.679 2.374 7.536 C 2.5 6.371 2.762 5.427 3.348 4.62 C 3.703 4.132 4.132 3.703 4.62 3.348 C 5.427 2.762 6.371 2.5 7.536 2.374 C 8.679 2.25 10.118 2.25 11.955 2.25 H 12.045 Z" className="ri-solid-1" />
        </g>
        <path d="M 10.75 13.25 V 10.75 H 13.25 V 13.25 H 10.75 Z" style={{ transformOrigin: "12px 12px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Essential75.displayName = "Essential75";
