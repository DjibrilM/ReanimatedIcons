"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Messages26.css";

/**
 * `Messages26`
 *
 * - Category: `Messages`
 * - Animation preset: `dots-wave`
 */
export const Messages26 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Messages26(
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
        <path d="M 4.422 4.399 C 8.62 0.2 15.427 0.2 19.625 4.399 C 23.823 8.597 23.823 15.403 19.625 19.601 C 18.391 20.835 16.496 21.963 14.384 22.468 C 12.261 22.976 9.865 22.865 7.701 21.529 C 7.589 21.459 7.517 21.415 7.463 21.383 C 7.426 21.362 7.41 21.354 7.406 21.352 C 7.37 21.338 7.358 21.336 7.357 21.336 C 7.355 21.336 7.341 21.334 7.3 21.337 C 7.307 21.336 7.3 21.336 7.255 21.346 C 7.208 21.357 7.146 21.373 7.042 21.4 L 7.016 21.406 C 6.409 21.564 5.917 21.691 5.521 21.766 C 5.123 21.841 4.736 21.881 4.364 21.805 C 3.283 21.585 2.438 20.74 2.218 19.659 C 2.142 19.287 2.183 18.901 2.258 18.502 C 2.332 18.106 2.46 17.614 2.617 17.008 L 2.624 16.981 C 2.651 16.877 2.667 16.815 2.677 16.768 C 2.687 16.724 2.687 16.717 2.687 16.724 C 2.69 16.683 2.688 16.669 2.687 16.667 C 2.687 16.665 2.685 16.652 2.671 16.617 C 2.67 16.613 2.661 16.597 2.64 16.561 C 2.609 16.507 2.564 16.436 2.495 16.324 C 1.157 14.17 1.017 11.799 1.515 9.682 C 2.01 7.576 3.142 5.678 4.422 4.399 Z M 18.564 5.459 C 14.952 1.847 9.095 1.847 5.483 5.459 C 4.394 6.548 3.404 8.199 2.975 10.025 C 2.548 11.84 2.683 13.785 3.769 15.532 C 3.779 15.548 3.789 15.564 3.799 15.58 C 3.902 15.746 4.004 15.91 4.063 16.057 C 4.168 16.321 4.204 16.556 4.182 16.839 C 4.17 16.996 4.127 17.16 4.087 17.317 C 4.083 17.33 4.079 17.344 4.076 17.358 C 3.91 17.997 3.796 18.44 3.732 18.78 C 3.667 19.124 3.671 19.279 3.688 19.36 C 3.788 19.851 4.172 20.235 4.664 20.335 C 4.745 20.352 4.899 20.357 5.243 20.292 C 5.584 20.228 6.026 20.113 6.666 19.948 C 6.679 19.944 6.693 19.94 6.707 19.937 C 6.864 19.896 7.027 19.853 7.184 19.841 C 7.466 19.819 7.7 19.855 7.963 19.959 C 8.11 20.017 8.275 20.119 8.442 20.223 C 8.458 20.233 8.474 20.243 8.49 20.253 C 10.237 21.332 12.203 21.447 14.035 21.009 C 15.877 20.569 17.526 19.579 18.564 18.541 C 22.177 14.928 22.177 9.072 18.564 5.459 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 9.053 11.858 C 9.053 12.41 8.605 12.858 8.053 12.858 C 7.501 12.858 7.053 12.41 7.053 11.858 C 7.053 11.306 7.501 10.858 8.053 10.858 C 8.605 10.858 9.053 11.306 9.053 11.858 Z" />
        <path d="M 13.053 11.858 C 13.053 12.41 12.605 12.858 12.053 12.858 C 11.501 12.858 11.053 12.41 11.053 11.858 C 11.053 11.306 11.501 10.858 12.053 10.858 C 12.605 10.858 13.053 11.306 13.053 11.858 Z" />
        <path d="M 17.053 11.858 C 17.053 12.41 16.605 12.858 16.053 12.858 C 15.501 12.858 15.053 12.41 15.053 11.858 C 15.053 11.306 15.501 10.858 16.053 10.858 C 16.605 10.858 17.053 11.306 17.053 11.858 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-dots-wave ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 9.053 11.858 C 9.053 12.41 8.605 12.858 8.053 12.858 C 7.5 12.858 7.053 12.41 7.053 11.858 C 7.053 11.306 7.5 10.858 8.053 10.858 C 8.605 10.858 9.053 11.306 9.053 11.858 Z" fill="black" style={{ transformOrigin: "8.053px 11.858px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 13.053 11.858 C 13.053 12.41 12.605 12.858 12.053 12.858 C 11.5 12.858 11.053 12.41 11.053 11.858 C 11.053 11.306 11.5 10.858 12.053 10.858 C 12.605 10.858 13.053 11.306 13.053 11.858 Z" fill="black" style={{ transformOrigin: "12.053px 11.858px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 16.053 12.858 C 16.605 12.858 17.053 12.41 17.053 11.858 C 17.053 11.306 16.605 10.858 16.053 10.858 C 15.5 10.858 15.053 11.306 15.053 11.858 C 15.053 12.41 15.5 12.858 16.053 12.858 Z" fill="black" style={{ transformOrigin: "16.053px 11.858px" }} className="ri-cutout ri-cutout-3" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 8.096 20.891 C 12.005 23.307 16.823 21.343 19.094 19.071 C 23 15.166 23 8.834 19.094 4.929 C 15.189 1.024 8.858 1.024 4.952 4.929 C 2.584 7.297 0.708 12.027 3.132 15.928 C 3.266 16.144 3.333 16.252 3.366 16.335 C 3.429 16.492 3.447 16.613 3.434 16.781 C 3.428 16.87 3.402 16.97 3.35 17.17 C 3.024 18.427 2.861 19.056 2.953 19.509 C 3.113 20.296 3.728 20.91 4.514 21.07 C 4.967 21.163 5.596 21 6.854 20.674 C 7.054 20.622 7.154 20.596 7.242 20.589 C 7.41 20.576 7.53 20.594 7.687 20.656 C 7.769 20.689 7.878 20.756 8.096 20.891 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Messages26.displayName = "Messages26";
