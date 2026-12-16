"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/LikeSupport10.css";

/**
 * `LikeSupport10`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `love-bubble`
 */
export const LikeSupport10 = forwardRef<MotionIconHandle, MotionIconProps>(
  function LikeSupport10(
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
        <path d="M 16.691 6.205 C 15.947 5.447 15.099 5.2 14.299 5.258 C 13.537 5.314 12.868 5.642 12.399 5.94 C 12.171 6.084 11.829 6.084 11.601 5.94 C 11.132 5.642 10.463 5.314 9.701 5.258 C 8.901 5.2 8.053 5.447 7.309 6.205 C 6.434 7.097 6.165 8.2 6.273 9.288 C 6.378 10.353 6.841 11.413 7.439 12.333 C 8.039 13.258 8.806 14.089 9.581 14.696 C 10.323 15.277 11.197 15.75 12 15.75 C 12.803 15.75 13.677 15.277 14.419 14.696 C 15.194 14.089 15.961 13.258 16.561 12.333 C 17.159 11.413 17.622 10.353 17.727 9.288 C 17.835 8.2 17.566 7.097 16.691 6.205 Z M 13.202 7.206 C 13.569 6.973 13.994 6.785 14.409 6.754 C 14.786 6.727 15.197 6.824 15.62 7.255 C 16.131 7.776 16.307 8.413 16.235 9.141 C 16.16 9.891 15.819 10.722 15.303 11.516 C 14.791 12.306 14.135 13.013 13.494 13.515 C 12.82 14.042 12.284 14.25 12 14.25 C 11.716 14.25 11.18 14.042 10.506 13.515 C 9.865 13.013 9.209 12.306 8.697 11.516 C 8.181 10.722 7.84 9.891 7.765 9.141 C 7.693 8.413 7.869 7.776 8.38 7.255 C 8.803 6.824 9.214 6.727 9.591 6.754 C 10.006 6.785 10.431 6.973 10.798 7.206 C 11.516 7.662 12.484 7.662 13.202 7.206 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 16.345 1.321 C 15.481 1.25 14.405 1.25 13.034 1.25 H 10.966 C 9.595 1.25 8.519 1.25 7.655 1.321 C 6.775 1.393 6.048 1.541 5.39 1.877 C 4.308 2.428 3.428 3.308 2.877 4.39 C 2.541 5.048 2.393 5.775 2.321 6.655 C 2.25 7.519 2.25 8.595 2.25 9.966 V 14.228 C 2.25 16.726 4.274 18.75 6.772 18.75 H 7.373 C 7.622 18.75 7.792 19.001 7.7 19.232 C 7.013 20.948 8.99 22.5 10.494 21.426 L 13.105 19.561 L 13.154 19.526 C 13.863 19.026 14.708 18.756 15.575 18.75 L 15.65 18.75 H 15.679 C 15.964 18.75 16.136 18.75 16.272 18.744 C 19.234 18.603 21.603 16.234 21.744 13.272 C 21.75 13.136 21.75 12.98 21.75 12.723 V 9.966 C 21.75 8.595 21.75 7.519 21.679 6.655 C 21.607 5.775 21.459 5.048 21.123 4.39 C 20.572 3.308 19.692 2.428 18.61 1.877 C 17.952 1.541 17.225 1.393 16.345 1.321 Z M 6.071 3.213 C 6.482 3.004 6.99 2.88 7.777 2.816 C 8.573 2.751 9.587 2.75 11 2.75 H 13 C 14.413 2.75 15.427 2.751 16.223 2.816 C 17.01 2.88 17.518 3.004 17.929 3.213 C 18.729 3.621 19.379 4.271 19.787 5.071 C 19.996 5.482 20.12 5.99 20.184 6.777 C 20.249 7.573 20.25 8.587 20.25 10 V 12.699 C 20.25 12.987 20.25 13.105 20.245 13.201 C 20.142 15.39 18.39 17.142 16.201 17.245 C 16.105 17.25 15.972 17.25 15.65 17.25 L 15.566 17.25 C 14.392 17.258 13.249 17.624 12.29 18.3 L 12.233 18.34 L 9.623 20.205 C 9.337 20.409 8.962 20.115 9.092 19.789 C 9.579 18.573 8.683 17.25 7.373 17.25 H 6.772 C 5.103 17.25 3.75 15.897 3.75 14.228 V 10 C 3.75 8.587 3.751 7.573 3.816 6.777 C 3.88 5.99 4.004 5.482 4.213 5.071 C 4.621 4.271 5.271 3.621 6.071 3.213 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-love-bubble ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 12.8 6.573 C 13.637 6.042 14.989 5.54 16.156 6.73 C 18.926 9.556 14.175 15 12 15 C 9.825 15 5.074 9.556 7.844 6.73 C 9.011 5.54 10.363 6.042 11.2 6.573 C 11.672 6.873 12.327 6.873 12.8 6.573 Z" fill="black" style={{ transformOrigin: "12px 10.27px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 20.455 4.73 C 21 5.8 21 7.2 21 10 V 12.699 C 21 12.978 21 13.118 20.994 13.236 C 20.872 15.812 18.812 17.872 16.236 17.994 C 16.118 18 15.962 18 15.65 18 L 15.57 18 C 14.55 18.007 13.556 18.325 12.722 18.913 L 12.669 18.951 L 10.058 20.815 C 9.163 21.455 7.987 20.531 8.396 19.51 C 8.685 18.787 8.153 18 7.373 18 H 6.772 C 4.689 18 3 16.311 3 14.228 V 10 C 3 7.2 3 5.8 3.545 4.73 C 4.024 3.789 4.789 3.024 5.73 2.545 C 6.8 2 8.2 2 11 2 H 13 C 15.8 2 17.2 2 18.27 2.545 C 19.211 3.024 19.976 3.789 20.455 4.73 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
LikeSupport10.displayName = "LikeSupport10";
