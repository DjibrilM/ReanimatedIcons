"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential100.css";

/**
 * `Essential100`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential100 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential100(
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
        <path d="M 7.75 9 C 7.75 8.586 7.414 8.25 7 8.25 C 6.586 8.25 6.25 8.586 6.25 9 V 10.25 H 5 C 4.586 10.25 4.25 10.586 4.25 11 C 4.25 11.414 4.586 11.75 5 11.75 H 6.25 V 13 C 6.25 13.414 6.586 13.75 7 13.75 C 7.414 13.75 7.75 13.414 7.75 13 V 11.75 H 9 C 9.414 11.75 9.75 11.414 9.75 11 C 9.75 10.586 9.414 10.25 9 10.25 H 7.75 V 9 Z" />
        <path d="M 6.49 4.25 C 3.136 4.25 0.56 7.22 1.034 10.541 L 1.265 12.157 L 2.721 17.254 C 3.143 18.731 4.494 19.75 6.031 19.75 C 7.202 19.75 8.292 19.155 8.926 18.169 L 9.3 17.587 C 10.564 15.622 13.437 15.622 14.7 17.587 L 14.929 17.943 C 15.653 19.069 16.9 19.75 18.239 19.75 C 20.196 19.75 21.856 18.31 22.133 16.372 L 22.966 10.541 C 23.441 7.22 20.864 4.25 17.51 4.25 C 16.739 4.25 15.977 4.412 15.272 4.725 L 14.741 4.961 C 13.716 5.417 13.301 5.597 12.883 5.686 C 12.301 5.809 11.699 5.809 11.118 5.686 C 10.699 5.597 10.284 5.417 9.259 4.961 L 8.728 4.725 C 8.023 4.412 7.261 4.25 6.49 4.25 Z M 2.519 10.328 C 2.174 7.912 4.049 5.75 6.49 5.75 C 7.051 5.75 7.606 5.868 8.119 6.096 L 8.731 6.368 C 9.65 6.776 10.215 7.028 10.806 7.153 C 11.593 7.32 12.407 7.32 13.194 7.153 C 13.785 7.028 14.35 6.776 15.269 6.368 L 15.881 6.096 C 16.394 5.868 16.949 5.75 17.51 5.75 C 19.951 5.75 21.826 7.912 21.481 10.328 L 20.648 16.16 C 20.477 17.359 19.45 18.25 18.239 18.25 C 17.41 18.25 16.639 17.829 16.191 17.132 L 15.962 16.776 C 14.108 13.892 9.892 13.892 8.038 16.776 L 7.664 17.358 C 7.307 17.914 6.691 18.25 6.031 18.25 C 5.163 18.25 4.402 17.675 4.163 16.842 L 2.735 11.843 L 2.519 10.328 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 18 9 C 18 9.552 17.552 10 17 10 C 16.448 10 16 9.552 16 9 C 16 8.448 16.448 8 17 8 C 17.552 8 18 8.448 18 9 Z" />
        <path d="M 16 11 C 16 11.552 15.552 12 15 12 C 14.448 12 14 11.552 14 11 C 14 10.448 14.448 10 15 10 C 15.552 10 16 10.448 16 11 Z" />
        <path d="M 20 11 C 20 11.552 19.552 12 19 12 C 18.448 12 18 11.552 18 11 C 18 10.448 18.448 10 19 10 C 19.552 10 20 10.448 20 11 Z" />
        <path d="M 18 13 C 18 13.552 17.552 14 17 14 C 16.448 14 16 13.552 16 13 C 16 12.448 16.448 12 17 12 C 17.552 12 18 12.448 18 13 Z" />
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
        <path d="M 6.49 4.25 C 3.136 4.25 0.56 7.22 1.034 10.541 L 1.265 12.157 L 2.721 17.254 C 3.143 18.731 4.494 19.75 6.031 19.75 C 7.202 19.75 8.292 19.155 8.926 18.169 L 9.3 17.587 C 10.564 15.622 13.437 15.622 14.7 17.587 L 14.929 17.943 C 15.653 19.069 16.9 19.75 18.239 19.75 C 20.196 19.75 21.856 18.31 22.133 16.372 L 22.966 10.541 C 23.441 7.22 20.864 4.25 17.51 4.25 C 16.739 4.25 15.977 4.412 15.272 4.725 L 14.741 4.961 C 13.716 5.417 13.301 5.597 12.883 5.686 C 12.301 5.809 11.699 5.809 11.118 5.686 C 10.699 5.597 10.284 5.417 9.259 4.961 L 8.728 4.725 C 8.023 4.412 7.261 4.25 6.49 4.25 Z M 7 8.25 C 7.414 8.25 7.75 8.586 7.75 9 V 10.25 H 9 C 9.414 10.25 9.75 10.586 9.75 11 C 9.75 11.414 9.414 11.75 9 11.75 H 7.75 V 13 C 7.75 13.414 7.414 13.75 7 13.75 C 6.586 13.75 6.25 13.414 6.25 13 V 11.75 H 5 C 4.586 11.75 4.25 11.414 4.25 11 C 4.25 10.586 4.586 10.25 5 10.25 H 6.25 V 9 C 6.25 8.586 6.586 8.25 7 8.25 Z M 17 10 C 17.552 10 18 9.552 18 9 C 18 8.448 17.552 8 17 8 C 16.448 8 16 8.448 16 9 C 16 9.552 16.448 10 17 10 Z M 15 12 C 15.552 12 16 11.552 16 11 C 16 10.448 15.552 10 15 10 C 14.448 10 14 10.448 14 11 C 14 11.552 14.448 12 15 12 Z M 20 11 C 20 11.552 19.552 12 19 12 C 18.448 12 18 11.552 18 11 C 18 10.448 18.448 10 19 10 C 19.552 10 20 10.448 20 11 Z M 17 14 C 17.552 14 18 13.552 18 13 C 18 12.448 17.552 12 17 12 C 16.448 12 16 12.448 16 13 C 16 13.552 16.448 14 17 14 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential100.displayName = "Essential100";
