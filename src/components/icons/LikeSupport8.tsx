"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/LikeSupport8.css";

/**
 * `LikeSupport8`
 *
 * - Category: `LikeSupport`
 * - Animation preset: `love-bubble`
 */
export const LikeSupport8 = forwardRef<MotionIconHandle, MotionIconProps>(
  function LikeSupport8(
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
        <path d="M 17.345 1.321 C 16.481 1.25 15.405 1.25 14.034 1.25 H 9.966 C 8.595 1.25 7.519 1.25 6.655 1.321 C 5.775 1.393 5.048 1.541 4.39 1.877 C 3.308 2.428 2.428 3.308 1.877 4.39 C 1.541 5.048 1.393 5.775 1.321 6.655 C 1.25 7.519 1.25 8.595 1.25 9.966 V 14.228 C 1.25 16.726 3.274 18.75 5.772 18.75 H 6.373 C 6.622 18.75 6.792 19.001 6.7 19.232 C 6.013 20.948 7.99 22.5 9.494 21.426 L 12.105 19.561 L 12.154 19.526 C 12.863 19.026 13.708 18.756 14.575 18.75 L 14.635 18.75 L 15.331 18.75 C 16.88 18.75 17.824 18.75 18.618 18.518 C 20.497 17.967 21.967 16.497 22.518 14.618 C 22.75 13.824 22.75 12.88 22.75 11.331 L 22.75 9.966 C 22.75 8.595 22.75 7.519 22.679 6.655 C 22.607 5.775 22.459 5.048 22.123 4.39 C 21.572 3.308 20.692 2.428 19.61 1.877 C 18.952 1.541 18.225 1.393 17.345 1.321 Z M 5.071 3.213 C 5.482 3.004 5.99 2.88 6.777 2.816 C 7.573 2.751 8.587 2.75 10 2.75 H 14 C 15.413 2.75 16.427 2.751 17.223 2.816 C 18.01 2.88 18.518 3.004 18.929 3.213 C 19.729 3.621 20.379 4.271 20.787 5.071 C 20.996 5.482 21.12 5.99 21.184 6.777 C 21.249 7.573 21.25 8.587 21.25 10 V 11.184 C 21.25 12.926 21.242 13.636 21.078 14.196 C 20.671 15.585 19.585 16.671 18.196 17.078 C 17.636 17.242 16.926 17.25 15.184 17.25 H 14.635 L 14.566 17.25 C 13.392 17.258 12.249 17.624 11.29 18.3 L 11.233 18.34 L 8.623 20.205 C 8.337 20.409 7.962 20.115 8.092 19.789 C 8.579 18.573 7.683 17.25 6.373 17.25 H 5.772 C 4.103 17.25 2.75 15.897 2.75 14.228 V 10 C 2.75 8.587 2.751 7.573 2.816 6.777 C 2.88 5.99 3.004 5.482 3.213 5.071 C 3.621 4.271 4.271 3.621 5.071 3.213 Z" fillRule="evenodd" clipRule="evenodd" />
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
          <path d="M 21.455 4.73 C 22 5.8 22 7.2 22 10 V 11.184 C 22 12.873 22 13.718 21.798 14.407 C 21.319 16.041 20.041 17.319 18.407 17.798 C 17.718 18 16.873 18 15.184 18 H 14.635 L 14.57 18 C 13.55 18.007 12.556 18.325 11.722 18.913 L 11.669 18.951 L 9.058 20.815 C 8.163 21.455 6.987 20.531 7.396 19.51 C 7.685 18.787 7.153 18 6.373 18 H 5.772 C 3.689 18 2 16.311 2 14.228 V 10 C 2 7.2 2 5.8 2.545 4.73 C 3.024 3.789 3.789 3.024 4.73 2.545 C 5.8 2 7.2 2 10 2 H 14 C 16.8 2 18.2 2 19.27 2.545 C 20.211 3.024 20.976 3.789 21.455 4.73 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
LikeSupport8.displayName = "LikeSupport8";
