"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Arrows34.css";

/**
 * `Arrows34`
 *
 * - Category: `Arrows`
 * - Animation preset: `inner-right`
 */
export const Arrows34 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Arrows34(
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
        <path d="M 8.919 2.25 C 8.067 2.25 7.548 2.25 7.1 2.321 C 4.64 2.71 2.71 4.64 2.321 7.101 C 2.25 7.548 2.25 8.067 2.25 8.919 L 2.25 15.081 C 2.25 15.933 2.25 16.452 2.321 16.9 C 2.71 19.36 4.64 21.29 7.1 21.679 C 7.548 21.75 8.067 21.75 8.919 21.75 L 10 21.75 C 11.294 21.75 12.489 21.322 13.45 20.6 C 13.782 20.351 13.849 19.881 13.6 19.55 C 13.351 19.219 12.881 19.152 12.55 19.401 C 11.839 19.934 10.958 20.25 10 20.25 H 9 C 8.042 20.25 7.651 20.248 7.335 20.198 C 5.517 19.91 4.09 18.483 3.802 16.665 C 3.752 16.349 3.75 15.958 3.75 15 L 3.75 9 C 3.75 8.042 3.752 7.651 3.802 7.335 C 4.09 5.517 5.517 4.09 7.335 3.802 C 7.651 3.752 8.042 3.75 9 3.75 H 10 C 10.958 3.75 11.839 4.066 12.55 4.599 C 12.881 4.848 13.351 4.781 13.6 4.45 C 13.849 4.119 13.782 3.649 13.45 3.4 C 12.489 2.678 11.294 2.25 10 2.25 L 8.919 2.25 Z" />
        <path d="M 17.466 7.412 C 17.141 7.155 16.67 7.209 16.412 7.534 C 16.155 7.859 16.21 8.33 16.534 8.588 L 18.297 9.986 C 19.001 10.544 19.483 10.927 19.811 11.25 L 7 11.25 C 6.586 11.25 6.25 11.586 6.25 12 C 6.25 12.414 6.586 12.75 7 12.75 L 19.811 12.75 C 19.483 13.073 19.001 13.456 18.297 14.014 L 16.534 15.412 C 16.21 15.67 16.155 16.141 16.412 16.466 C 16.67 16.791 17.141 16.845 17.466 16.588 L 19.265 15.161 C 19.937 14.628 20.492 14.188 20.888 13.794 C 21.293 13.39 21.629 12.942 21.721 12.369 C 21.74 12.247 21.75 12.123 21.75 12 C 21.75 11.877 21.74 11.753 21.721 11.631 C 21.629 11.058 21.293 10.61 20.888 10.206 C 20.492 9.812 19.937 9.372 19.265 8.839 L 17.466 7.412 Z" />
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
        <path d="M 7 11.25 C 6.586 11.25 6.25 11.586 6.25 12 C 6.25 12.414 6.586 12.75 7 12.75 L 15 12.75 L 15 15 C 15 15.929 15 16.394 14.938 16.782 C 14.6 18.922 12.922 20.6 10.782 20.938 C 10.394 21 9.929 21 9 21 C 8.071 21 7.606 21 7.218 20.938 C 5.078 20.6 3.4 18.922 3.062 16.782 C 3 16.394 3 15.929 3 15 L 3 9 C 3 8.071 3 7.606 3.062 7.218 C 3.4 5.078 5.078 3.4 7.218 3.062 C 7.606 3 8.071 3 9 3 C 9.929 3 10.394 3 10.782 3.062 C 12.922 3.4 14.6 5.078 14.938 7.218 C 15 7.606 15 8.071 15 9 L 15 11.25 L 7 11.25 Z M 15 11.25 L 19.811 11.25 C 19.483 10.927 19.001 10.544 18.297 9.986 L 16.534 8.588 C 16.21 8.33 16.155 7.859 16.412 7.534 C 16.67 7.209 17.141 7.155 17.466 7.412 L 19.265 8.839 C 19.937 9.372 20.492 9.812 20.888 10.206 C 21.293 10.61 21.629 11.058 21.721 11.631 C 21.74 11.753 21.75 11.877 21.75 12 C 21.75 12.123 21.74 12.247 21.721 12.369 C 21.629 12.942 21.293 13.39 20.888 13.794 C 20.492 14.188 19.937 14.628 19.265 15.161 L 17.466 16.588 C 17.141 16.845 16.67 16.791 16.412 16.466 C 16.155 16.141 16.21 15.67 16.534 15.412 L 18.297 14.014 C 19.001 13.456 19.483 13.073 19.811 12.75 L 15 12.75 L 15 11.25 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Arrows34.displayName = "Arrows34";
