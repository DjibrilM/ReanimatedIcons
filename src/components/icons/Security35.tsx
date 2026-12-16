"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security35.css";

/**
 * `Security35`
 *
 * - Category: `Security`
 * - Animation preset: `slash-strike`
 */
export const Security35 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security35(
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
        <defs>
          <mask id={`${maskId}-out`}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <line x1={2} y1={20} x2={22} y2={4} stroke="black" strokeWidth="4.4" strokeLinecap="round" />
          </mask>
        </defs>
        <g mask={`url(#${maskId}-out)`}>
          <path d="M 22.469 4.586 C 22.792 4.327 22.844 3.855 22.586 3.532 C 22.327 3.208 21.855 3.156 21.532 3.414 L 18.206 6.075 C 16.529 4.568 14.39 3.25 12 3.25 C 9.859 3.25 7.923 4.309 6.352 5.596 C 4.772 6.889 3.48 8.479 2.611 9.688 L 2.54 9.788 C 2.017 10.514 1.587 11.112 1.587 12 C 1.587 12.888 2.017 13.486 2.54 14.212 L 2.611 14.312 C 3.158 15.073 3.869 15.98 4.712 16.87 L 1.532 19.414 C 1.208 19.673 1.156 20.145 1.414 20.469 C 1.673 20.792 2.145 20.844 2.469 20.586 L 22.469 4.586 Z M 12 4.75 C 13.778 4.75 15.502 5.709 17.017 7.026 L 14.401 9.119 C 13.751 8.577 12.913 8.25 12 8.25 C 9.929 8.25 8.25 9.929 8.25 12 C 8.25 12.615 8.399 13.197 8.662 13.71 L 5.888 15.929 C 5.067 15.075 4.368 14.187 3.83 13.437 C 3.206 12.568 3.087 12.359 3.087 12 C 3.087 11.641 3.206 11.432 3.83 10.563 C 4.659 9.408 5.864 7.934 7.302 6.756 C 8.749 5.571 10.354 4.75 12 4.75 Z M 12 9.75 C 12.436 9.75 12.843 9.874 13.188 10.089 L 9.874 12.74 C 9.794 12.509 9.75 12.26 9.75 12 C 9.75 10.757 10.757 9.75 12 9.75 Z" fillRule="evenodd" clipRule="evenodd" />
          <path d="M 20.395 8.391 C 20.133 8.07 19.661 8.023 19.34 8.285 C 19.019 8.547 18.972 9.019 19.234 9.34 C 19.584 9.769 19.898 10.184 20.17 10.563 C 20.794 11.432 20.913 11.642 20.913 12 C 20.913 12.359 20.794 12.568 20.17 13.437 C 19.341 14.592 18.137 16.066 16.698 17.244 C 15.251 18.429 13.646 19.25 12 19.25 C 10.595 19.25 9.218 18.652 7.938 17.732 C 7.601 17.491 7.133 17.567 6.891 17.904 C 6.649 18.24 6.726 18.709 7.062 18.951 C 8.487 19.974 10.168 20.75 12 20.75 C 14.141 20.75 16.077 19.691 17.648 18.404 C 19.228 17.111 20.52 15.521 21.389 14.312 L 21.46 14.212 C 21.983 13.486 22.413 12.888 22.413 12 C 22.413 11.112 21.983 10.514 21.46 9.788 L 21.389 9.688 C 21.101 9.287 20.768 8.847 20.395 8.391 Z" />
          <path d="M 15.75 12 C 15.75 11.586 15.414 11.25 15 11.25 C 14.586 11.25 14.25 11.586 14.25 12 C 14.25 13.243 13.243 14.25 12 14.25 C 11.586 14.25 11.25 14.586 11.25 15 C 11.25 15.414 11.586 15.75 12 15.75 C 14.071 15.75 15.75 14.071 15.75 12 Z" />
        </g>
        <line x1={2} y1={20} x2={22} y2={4} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-slash-strike" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <line x1={2} y1={20} x2={22} y2={4} stroke="black" strokeWidth="4.4" strokeLinecap="round" />
          </mask>
        </defs>
        <g className="ri-slash-top-half">
          <path d="M 22.469 4.586 C 22.792 4.327 22.844 3.855 22.586 3.532 C 22.327 3.208 21.855 3.156 21.532 3.414 L 18.206 6.075 C 18.025 5.912 17.839 5.751 17.648 5.596 C 16.077 4.309 14.141 3.25 12 3.25 C 9.859 3.25 7.923 4.309 6.352 5.596 C 4.772 6.889 3.48 8.479 2.611 9.688 L 2.54 9.788 C 2.017 10.514 1.587 11.112 1.587 12 C 1.587 12.888 2.017 13.486 2.54 14.212 L 2.611 14.312 C 3.156 15.071 3.868 15.979 4.712 16.87 L 1.532 19.414 C 1.208 19.673 1.156 20.145 1.414 20.469 C 1.673 20.792 2.145 20.844 2.469 20.586 L 22.469 4.586 Z M 8.662 13.71 L 9.875 12.74 C 9.794 12.508 9.75 12.259 9.75 12 C 9.75 10.757 10.757 9.75 12 9.75 C 12.436 9.75 12.843 9.874 13.188 10.089 L 14.401 9.119 C 13.75 8.576 12.913 8.25 12 8.25 C 9.929 8.25 8.25 9.929 8.25 12 C 8.25 12.616 8.399 13.197 8.662 13.71 Z" fillRule="evenodd" clipRule="evenodd" mask={`url(#${maskId})`} />
        </g>
        <g className="ri-slash-bottom-half">
          <path d="M 20.695 8.765 L 15.667 12.787 C 15.306 14.48 13.801 15.75 12 15.75 L 11.964 15.75 L 7.548 19.283 C 8.867 20.14 10.375 20.75 12 20.75 C 14.141 20.75 16.077 19.691 17.648 18.404 C 19.228 17.111 20.52 15.521 21.389 14.312 L 21.46 14.212 C 21.983 13.486 22.413 12.888 22.413 12 C 22.413 11.112 21.983 10.514 21.46 9.788 L 21.389 9.688 C 21.181 9.399 20.949 9.088 20.695 8.765 Z" mask={`url(#${maskId})`} />
        </g>
        <line x1={2} y1={20} x2={22} y2={4} pathLength={100} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="ri-slash-blade" />
        </svg>
      </span>
    );
  }
);
Security35.displayName = "Security35";
