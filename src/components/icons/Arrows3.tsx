"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows3.css";

/**
 * ArrowLeft (`Arrows3`)
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-down`
 */
export const Arrows3 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows3(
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
        <path d="M 12.75 3 C 12.75 2.586 12.414 2.25 12 2.25 C 11.586 2.25 11.25 2.586 11.25 3 V 15.81 C 10.927 15.483 10.544 15.001 9.986 14.297 L 8.588 12.534 C 8.33 12.209 7.859 12.155 7.534 12.412 C 7.209 12.67 7.155 13.141 7.412 13.466 L 8.839 15.265 C 9.372 15.937 9.812 16.492 10.206 16.887 C 10.61 17.293 11.058 17.629 11.631 17.721 C 11.753 17.74 11.877 17.75 12 17.75 C 12.123 17.75 12.247 17.74 12.369 17.721 C 12.942 17.629 13.39 17.293 13.794 16.887 C 14.188 16.492 14.628 15.937 15.161 15.265 L 16.588 13.466 C 16.845 13.141 16.791 12.67 16.466 12.412 C 16.141 12.155 15.67 12.209 15.412 12.534 L 14.014 14.297 C 13.456 15.001 13.073 15.483 12.75 15.81 V 3 Z" />
        <path d="M 20.6 10.55 C 20.351 10.218 19.881 10.152 19.55 10.4 C 19.219 10.649 19.152 11.119 19.401 11.45 C 19.934 12.161 20.25 13.042 20.25 14 V 15 C 20.25 15.958 20.248 16.349 20.198 16.665 C 19.91 18.483 18.483 19.91 16.665 20.198 C 16.349 20.248 15.958 20.25 15 20.25 H 9 C 8.042 20.25 7.651 20.248 7.335 20.198 C 5.517 19.91 4.09 18.483 3.802 16.665 C 3.752 16.349 3.75 15.958 3.75 15 V 14 C 3.75 13.042 4.066 12.161 4.599 11.45 C 4.848 11.119 4.781 10.649 4.45 10.4 C 4.119 10.152 3.649 10.218 3.4 10.55 C 2.678 11.511 2.25 12.706 2.25 14 L 2.25 15.081 C 2.25 15.933 2.25 16.452 2.321 16.899 C 2.71 19.36 4.64 21.29 7.101 21.679 C 7.548 21.75 8.067 21.75 8.919 21.75 H 15.081 C 15.933 21.75 16.452 21.75 16.9 21.679 C 19.36 21.29 21.29 19.36 21.679 16.899 C 21.75 16.452 21.75 15.933 21.75 15.081 L 21.75 14 C 21.75 12.706 21.322 11.511 20.6 10.55 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-down ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 12.75 9 H 11.25 V 15.81 C 10.927 15.483 10.544 15.001 9.986 14.297 L 8.588 12.534 C 8.33 12.209 7.859 12.155 7.534 12.412 C 7.209 12.67 7.155 13.141 7.412 13.466 L 8.839 15.265 C 9.372 15.937 9.812 16.492 10.206 16.887 C 10.61 17.293 11.058 17.629 11.631 17.721 C 11.753 17.74 11.877 17.75 12 17.75 C 12.123 17.75 12.247 17.74 12.369 17.721 C 12.942 17.629 13.39 17.293 13.794 16.887 C 14.188 16.492 14.628 15.937 15.161 15.265 L 16.588 13.466 C 16.845 13.141 16.791 12.67 16.466 12.412 C 16.141 12.155 15.67 12.209 15.412 12.534 L 14.014 14.297 C 13.456 15.001 13.073 15.483 12.75 15.81 V 9 Z" fill="black" style={{ transformOrigin: "12px 13.375px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 12.75 3 C 12.75 2.586 12.414 2.25 12 2.25 C 11.586 2.25 11.25 2.586 11.25 3 V 9 H 9 C 8.071 9 7.606 9 7.218 9.062 C 5.078 9.4 3.4 11.078 3.062 13.218 C 3 13.606 3 14.071 3 15 C 3 15.929 3 16.394 3.062 16.782 C 3.4 18.922 5.078 20.6 7.218 20.938 C 7.606 21 8.071 21 9 21 H 15 C 15.929 21 16.394 21 16.782 20.938 C 18.922 20.6 20.6 18.922 20.938 16.782 C 21 16.394 21 15.929 21 15 C 21 14.071 21 13.606 20.938 13.218 C 20.6 11.078 18.922 9.4 16.782 9.062 C 16.394 9 15.929 9 15 9 H 12.75 V 3 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Arrows3.displayName = "Arrows3";
