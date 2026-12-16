"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows33.css";

/**
 * `Arrows33`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export const Arrows33 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows33(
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
        <path d="M 15 3.75 C 15.958 3.75 16.349 3.752 16.665 3.802 C 18.483 4.09 19.91 5.517 20.198 7.335 C 20.248 7.651 20.25 8.042 20.25 9 V 15 C 20.25 15.958 20.248 16.349 20.198 16.665 C 19.91 18.483 18.483 19.91 16.665 20.198 C 16.349 20.248 15.958 20.25 15 20.25 H 14 C 13.042 20.25 12.161 19.934 11.45 19.401 C 11.119 19.152 10.649 19.219 10.4 19.55 C 10.152 19.881 10.218 20.351 10.55 20.6 C 11.511 21.322 12.706 21.75 14 21.75 L 15.081 21.75 C 15.933 21.75 16.452 21.75 16.899 21.679 C 19.36 21.29 21.29 19.36 21.679 16.9 C 21.75 16.452 21.75 15.933 21.75 15.081 V 8.919 C 21.75 8.067 21.75 7.548 21.679 7.101 C 21.29 4.64 19.36 2.71 16.899 2.321 C 16.452 2.25 15.933 2.25 15.081 2.25 L 14 2.25 C 12.706 2.25 11.511 2.678 10.55 3.4 C 10.218 3.649 10.152 4.119 10.4 4.45 C 10.649 4.781 11.119 4.848 11.45 4.599 C 12.161 4.066 13.042 3.75 14 3.75 H 15 Z" />
        <path d="M 13.466 7.412 C 13.141 7.155 12.67 7.209 12.412 7.534 C 12.155 7.859 12.209 8.33 12.534 8.588 L 14.297 9.986 C 15.001 10.544 15.483 10.927 15.81 11.25 L 3 11.25 C 2.586 11.25 2.25 11.586 2.25 12 C 2.25 12.414 2.586 12.75 3 12.75 L 15.81 12.75 C 15.483 13.073 15.001 13.456 14.297 14.014 L 12.534 15.412 C 12.209 15.67 12.155 16.141 12.412 16.466 C 12.67 16.791 13.141 16.845 13.466 16.588 L 15.265 15.161 C 15.937 14.628 16.492 14.188 16.887 13.794 C 17.293 13.39 17.629 12.942 17.721 12.369 C 17.74 12.247 17.75 12.123 17.75 12 C 17.75 11.877 17.74 11.753 17.721 11.631 C 17.629 11.058 17.293 10.61 16.887 10.206 C 16.492 9.812 15.937 9.372 15.265 8.839 L 13.466 7.412 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-right" : "ri-hidden")}
        >
        <path d="M 13.466 7.412 C 13.141 7.155 12.67 7.209 12.412 7.534 C 12.155 7.859 12.209 8.33 12.534 8.588 L 14.297 9.986 C 15.001 10.544 15.483 10.927 15.81 11.25 H 9 V 9 C 9 8.071 9 7.606 9.062 7.218 C 9.4 5.078 11.078 3.4 13.218 3.062 C 13.606 3 14.071 3 15 3 C 15.929 3 16.394 3 16.782 3.062 C 18.922 3.4 20.6 5.078 20.938 7.218 C 21 7.606 21 8.071 21 9 V 15 C 21 15.929 21 16.394 20.938 16.782 C 20.6 18.922 18.922 20.6 16.782 20.938 C 16.394 21 15.929 21 15 21 C 14.071 21 13.606 21 13.218 20.938 C 11.078 20.6 9.4 18.922 9.062 16.782 C 9 16.394 9 15.929 9 15 V 12.75 H 15.81 C 15.483 13.073 15.001 13.456 14.297 14.014 L 12.534 15.412 C 12.209 15.67 12.155 16.141 12.412 16.466 C 12.67 16.791 13.141 16.845 13.466 16.588 L 15.265 15.161 C 15.937 14.628 16.492 14.188 16.887 13.794 C 17.293 13.39 17.629 12.942 17.721 12.369 C 17.74 12.247 17.75 12.123 17.75 12 C 17.75 11.877 17.74 11.753 17.721 11.631 C 17.629 11.058 17.293 10.61 16.887 10.206 C 16.492 9.812 15.937 9.372 15.265 8.839 L 13.466 7.412 Z M 9 12.75 L 3 12.75 C 2.586 12.75 2.25 12.414 2.25 12 C 2.25 11.586 2.586 11.25 3 11.25 L 9 11.25 V 12.75 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows33.displayName = "Arrows33";
