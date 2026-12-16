"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential86.css";

/**
 * `Essential86`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential86 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential86(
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
          className={cn("ri-layer", isActive ? "ri-outline-drain" : "ri-visible")}
        >
        <path d="M 12 1.25 C 6.063 1.25 1.25 6.063 1.25 12 C 1.25 17.937 6.063 22.75 12 22.75 C 12.735 22.75 13.454 22.676 14.149 22.535 C 18.363 21.68 21.68 18.363 22.535 14.149 C 22.676 13.454 22.75 12.735 22.75 12 C 22.75 6.063 17.937 1.25 12 1.25 Z M 2.75 12 C 2.75 6.891 6.891 2.75 12 2.75 C 17.109 2.75 21.25 6.891 21.25 12 C 21.25 12.424 21.221 12.842 21.166 13.251 C 20.137 13.253 19.295 13.265 18.591 13.326 C 17.74 13.4 17.032 13.549 16.39 13.877 C 15.308 14.428 14.428 15.308 13.877 16.39 C 13.549 17.032 13.4 17.74 13.326 18.591 C 13.265 19.295 13.253 20.137 13.251 21.166 C 12.842 21.221 12.424 21.25 12 21.25 C 6.891 21.25 2.75 17.109 2.75 12 Z M 18.721 14.82 C 19.289 14.771 19.97 14.756 20.834 14.752 C 19.933 17.647 17.647 19.933 14.752 20.834 C 14.756 19.97 14.771 19.289 14.82 18.721 C 14.886 17.965 15.009 17.472 15.213 17.071 C 15.621 16.271 16.271 15.621 17.071 15.213 C 17.472 15.009 17.965 14.886 18.721 14.82 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-water-fill" : "ri-hidden")}
        >
        <path d="M 1.25 12 C 1.25 6.063 6.063 1.25 12 1.25 C 17.937 1.25 22.75 6.063 22.75 12 C 22.75 12.423 22.726 12.84 22.678 13.25 L 20.838 13.25 C 19.132 13.25 18.091 13.25 17.223 13.531 C 15.473 14.1 14.1 15.473 13.531 17.223 C 13.25 18.091 13.25 19.132 13.25 20.838 L 13.25 22.678 C 12.84 22.726 12.423 22.75 12 22.75 C 6.063 22.75 1.25 17.937 1.25 12 Z" className="ri-part ri-part-1" />
        <path d="M 14.75 22.395 C 18.478 21.411 21.411 18.478 22.395 14.75 H 21 C 19.08 14.75 18.298 14.759 17.687 14.958 C 16.393 15.378 15.378 16.393 14.958 17.687 C 14.759 18.298 14.75 19.08 14.75 21 V 22.395 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Essential86.displayName = "Essential86";
