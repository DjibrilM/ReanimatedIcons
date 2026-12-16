"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia22.css";

/**
 * `Multimedia22`
 *
 * - Category: `Multimedia`
 * - Animation preset: `shutter-snap`
 */
export const Multimedia22 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia22(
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
        <path d="M 11.884 7.25 C 11.066 7.25 10.508 7.25 10.029 7.378 C 8.735 7.725 7.725 8.735 7.378 10.029 C 7.25 10.508 7.25 11.066 7.25 11.884 V 12.116 C 7.25 12.934 7.25 13.492 7.378 13.971 C 7.725 15.265 8.735 16.275 10.029 16.622 C 10.508 16.75 11.066 16.75 11.884 16.75 H 12.116 C 12.934 16.75 13.492 16.75 13.971 16.622 C 15.265 16.275 16.275 15.265 16.622 13.971 C 16.75 13.492 16.75 12.934 16.75 12.116 V 11.884 C 16.75 11.066 16.75 10.508 16.622 10.029 C 16.275 8.735 15.265 7.725 13.971 7.378 C 13.492 7.25 12.934 7.25 12.116 7.25 H 11.884 Z M 10.418 8.827 C 10.68 8.756 11.022 8.75 12 8.75 C 12.978 8.75 13.32 8.756 13.582 8.827 C 14.359 9.035 14.965 9.641 15.173 10.418 C 15.244 10.68 15.25 11.022 15.25 12 C 15.25 12.978 15.244 13.32 15.173 13.582 C 14.965 14.359 14.359 14.965 13.582 15.173 C 13.32 15.244 12.978 15.25 12 15.25 C 11.022 15.25 10.68 15.244 10.418 15.173 C 9.641 14.965 9.035 14.359 8.827 13.582 C 8.756 13.32 8.75 12.978 8.75 12 C 8.75 11.022 8.756 10.68 8.827 10.418 C 9.035 9.641 9.641 9.035 10.418 8.827 Z" fillRule="evenodd" clipRule="evenodd" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-shutter-snap ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 11.884 7.25 C 11.066 7.25 10.508 7.25 10.029 7.378 C 8.735 7.725 7.725 8.735 7.378 10.029 C 7.25 10.508 7.25 11.066 7.25 11.884 V 12.116 C 7.25 12.934 7.25 13.492 7.378 13.971 C 7.725 15.265 8.735 16.275 10.029 16.622 C 10.508 16.75 11.066 16.75 11.884 16.75 H 12.116 C 12.934 16.75 13.492 16.75 13.971 16.622 C 15.265 16.275 16.275 15.265 16.622 13.971 C 16.75 13.492 16.75 12.934 16.75 12.116 V 11.884 C 16.75 11.066 16.75 10.508 16.622 10.029 C 16.275 8.735 15.265 7.725 13.971 7.378 C 13.492 7.25 12.934 7.25 12.116 7.25 H 11.884 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 1.25 12 C 1.25 6.063 6.063 1.25 12 1.25 C 17.937 1.25 22.75 6.063 22.75 12 C 22.75 17.937 17.937 22.75 12 22.75 C 6.063 22.75 1.25 17.937 1.25 12 Z" className="ri-solid-1" />
        </g>
        <path d="M 10.418 8.827 C 10.68 8.756 11.022 8.75 12 8.75 C 12.978 8.75 13.32 8.756 13.582 8.827 C 14.359 9.035 14.965 9.641 15.173 10.418 C 15.244 10.68 15.25 11.022 15.25 12 C 15.25 12.978 15.244 13.32 15.173 13.582 C 14.965 14.359 14.359 14.965 13.582 15.173 C 13.32 15.244 12.978 15.25 12 15.25 C 11.022 15.25 10.68 15.244 10.418 15.173 C 9.641 14.965 9.035 14.359 8.827 13.582 C 8.756 13.32 8.75 12.978 8.75 12 C 8.75 11.022 8.756 10.68 8.827 10.418 C 9.035 9.641 9.641 9.035 10.418 8.827 Z" style={{ transformOrigin: "12px 12px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Multimedia22.displayName = "Multimedia22";
