"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/LikeSupport6.css";

/**
 * `LikeSupport6`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `heart-beat`
 */
export const LikeSupport6 = forwardRef<MotionIconHandle, MotionIconProps>(
  function LikeSupport6(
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
        <path d="M 7.789 6.701 C 8.176 6.554 8.371 6.121 8.223 5.734 C 8.076 5.346 7.643 5.152 7.256 5.299 C 6.685 5.516 6.133 5.868 5.617 6.38 C 4.963 7.029 4.527 7.766 4.283 8.556 C 4.161 8.952 4.383 9.371 4.779 9.493 C 5.175 9.615 5.595 9.394 5.717 8.998 C 5.887 8.447 6.191 7.923 6.673 7.445 C 7.051 7.07 7.428 6.838 7.789 6.701 Z" />
        <path d="M 20.847 3.936 C 19.519 2.582 18.041 2.163 16.653 2.265 C 15.303 2.363 14.087 2.949 13.199 3.513 C 12.498 3.957 11.501 3.957 10.801 3.513 C 9.913 2.949 8.697 2.363 7.346 2.265 C 5.958 2.163 4.48 2.582 3.153 3.936 C 1.586 5.534 1.094 7.507 1.291 9.503 C 1.487 11.475 2.352 13.481 3.506 15.258 C 4.663 17.04 6.141 18.639 7.624 19.801 C 9.075 20.937 10.653 21.75 12 21.75 C 13.347 21.75 14.925 20.937 16.375 19.801 C 17.858 18.639 19.337 17.04 20.494 15.258 C 21.648 13.481 22.513 11.475 22.708 9.503 C 22.906 7.507 22.414 5.534 20.847 3.936 Z M 14.002 4.779 C 14.788 4.281 15.76 3.834 16.763 3.761 C 17.729 3.69 18.769 3.959 19.776 4.986 C 20.979 6.213 21.377 7.72 21.216 9.355 C 21.052 11.013 20.308 12.789 19.236 14.441 C 18.166 16.088 16.8 17.563 15.451 18.62 C 14.069 19.702 12.828 20.25 12 20.25 C 11.172 20.25 9.931 19.702 8.549 18.62 C 7.2 17.563 5.833 16.088 4.764 14.441 C 3.691 12.789 2.948 11.013 2.784 9.355 C 2.622 7.72 3.021 6.213 4.224 4.986 C 5.231 3.959 6.271 3.69 7.237 3.761 C 8.24 3.834 9.212 4.281 9.997 4.779 C 11.188 5.535 12.811 5.535 14.002 4.779 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-heart-beat" : "ri-hidden")}
        >
        <g className="ri-main-shape">
          <path d="M 13.601 4.146 C 15.274 3.084 17.977 2.08 20.311 4.461 C 25.852 10.111 16.35 21 12 21 C 7.65 21 -1.852 10.111 3.689 4.461 C 6.023 2.08 8.726 3.084 10.399 4.146 C 11.345 4.746 12.655 4.746 13.601 4.146 Z M 7.789 6.701 C 8.176 6.554 8.371 6.121 8.223 5.734 C 8.076 5.346 7.643 5.152 7.256 5.299 C 6.685 5.516 6.133 5.868 5.617 6.38 C 4.963 7.029 4.527 7.766 4.283 8.556 C 4.161 8.952 4.383 9.371 4.779 9.493 C 5.175 9.615 5.595 9.394 5.717 8.998 C 5.887 8.447 6.192 7.923 6.673 7.445 C 7.052 7.07 7.428 6.838 7.789 6.701 Z" fillRule="evenodd" clipRule="evenodd" />
        </g>
        <path d="M19.5 3.6c-.5-.7-1.6-.7-2.1 0-.4.6-.3 1.4.2 1.9l1.9 1.7 1.9-1.7c.5-.5.6-1.3.2-1.9-.5-.7-1.6-.7-2.1 0Z" className="ri-love-float-1" />
        <path d="M4.6 4.8c-.4-.6-1.2-.6-1.6 0-.3.4-.2 1 .2 1.4l1.4 1.3 1.4-1.3c.4-.4.5-1 .2-1.4-.4-.6-1.2-.6-1.6 0Z" className="ri-love-float-2" />
        <path d="M12 -0.8L12.55 0.65L14 1.2L12.55 1.75L12 3.2L11.45 1.75L10 1.2L11.45 0.65Z" className="ri-love-spark-1" />
        <path d="M22.2 10.2L22.65 11.35L23.8 11.8L22.65 12.25L22.2 13.4L21.75 12.25L20.6 11.8L21.75 11.35Z" className="ri-love-spark-2" />
        </svg>
      </span>
    );
  }
);
LikeSupport6.displayName = "LikeSupport6";
