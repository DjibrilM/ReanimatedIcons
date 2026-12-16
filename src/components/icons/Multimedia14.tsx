"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia14.css";

/**
 * `Multimedia14`
 *
 * - Category: `Multimedia`
 * - Animation preset: `play-press`
 */
export const Multimedia14 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia14(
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
        <path d="M 13.781 8.62 C 13.084 8.191 12.515 7.841 12.045 7.61 C 11.574 7.378 11.083 7.203 10.566 7.261 C 9.819 7.345 9.156 7.761 8.732 8.383 C 8.444 8.805 8.344 9.317 8.297 9.862 C 8.25 10.405 8.25 11.102 8.25 11.964 V 12.036 C 8.25 12.898 8.25 13.595 8.297 14.138 C 8.344 14.683 8.444 15.195 8.732 15.617 C 9.156 16.239 9.819 16.655 10.566 16.739 C 11.083 16.797 11.574 16.622 12.045 16.39 C 12.515 16.159 13.084 15.809 13.781 15.38 L 13.847 15.34 C 14.544 14.91 15.113 14.56 15.535 14.243 C 15.963 13.92 16.334 13.564 16.533 13.088 C 16.822 12.394 16.822 11.606 16.533 10.912 C 16.334 10.436 15.963 10.08 15.535 9.757 C 15.113 9.44 14.544 9.09 13.847 8.661 L 13.781 8.62 Z M 10.733 8.752 C 10.812 8.743 10.981 8.758 11.384 8.956 C 11.781 9.151 12.289 9.463 13.028 9.918 C 13.766 10.372 14.274 10.686 14.632 10.956 C 14.991 11.226 15.104 11.384 15.149 11.49 C 15.284 11.814 15.284 12.186 15.149 12.51 C 15.104 12.616 14.991 12.774 14.632 13.044 C 14.274 13.314 13.766 13.628 13.028 14.082 C 12.289 14.537 11.781 14.849 11.384 15.044 C 10.981 15.242 10.812 15.257 10.733 15.248 C 10.442 15.215 10.161 15.051 9.972 14.772 C 9.907 14.678 9.832 14.486 9.791 14.009 C 9.751 13.538 9.75 12.907 9.75 12 C 9.75 11.093 9.751 10.462 9.791 9.991 C 9.832 9.514 9.907 9.322 9.972 9.228 C 10.161 8.949 10.442 8.785 10.733 8.752 Z" fillRule="evenodd" clipRule="evenodd" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-play-press ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 13.781 8.62 C 13.084 8.191 12.515 7.841 12.045 7.61 C 11.574 7.378 11.083 7.203 10.566 7.261 C 9.819 7.345 9.156 7.761 8.732 8.383 C 8.444 8.805 8.344 9.317 8.297 9.862 C 8.25 10.405 8.25 11.102 8.25 11.964 V 12.036 C 8.25 12.898 8.25 13.595 8.297 14.138 C 8.344 14.683 8.444 15.195 8.732 15.617 C 9.156 16.239 9.819 16.655 10.566 16.739 C 11.083 16.797 11.574 16.622 12.045 16.39 C 12.515 16.159 13.084 15.809 13.781 15.38 L 13.847 15.34 C 14.544 14.91 15.113 14.56 15.535 14.243 C 15.963 13.92 16.334 13.564 16.533 13.088 C 16.822 12.394 16.822 11.606 16.533 10.912 C 16.334 10.436 15.963 10.08 15.535 9.757 C 15.113 9.44 14.544 9.09 13.847 8.66 L 13.781 8.62 Z" fill="black" style={{ transformOrigin: "12.536px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 1.25 12 C 1.25 6.063 6.063 1.25 12 1.25 C 17.937 1.25 22.75 6.063 22.75 12 C 22.75 17.937 17.937 22.75 12 22.75 C 6.063 22.75 1.25 17.937 1.25 12 Z" className="ri-solid-1" />
        </g>
        <path d="M 10.733 8.752 C 10.812 8.743 10.981 8.758 11.384 8.956 C 11.781 9.151 12.289 9.463 13.028 9.918 C 13.766 10.372 14.274 10.686 14.632 10.956 C 14.991 11.226 15.104 11.384 15.149 11.49 C 15.284 11.814 15.284 12.186 15.149 12.51 C 15.104 12.616 14.991 12.774 14.632 13.044 C 14.274 13.314 13.766 13.628 13.028 14.082 C 12.289 14.537 11.781 14.849 11.384 15.044 C 10.981 15.242 10.812 15.257 10.733 15.248 C 10.442 15.215 10.161 15.051 9.972 14.772 C 9.907 14.678 9.832 14.486 9.791 14.009 C 9.751 13.538 9.75 12.907 9.75 12 C 9.75 11.093 9.751 10.462 9.791 9.991 C 9.832 9.514 9.907 9.322 9.972 9.228 C 10.161 8.949 10.442 8.785 10.733 8.752 Z" style={{ transformOrigin: "12.517px 12px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Multimedia14.displayName = "Multimedia14";
