"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Call5.css";

/**
 * CallSilent (`Call5`)
 *
 * - Category: `Call`
 * - Animation preset: `slash-strike`
 */
export const Call5 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Call5(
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
            <line x1={3.1} y1={20} x2={19.5} y2={3.6} stroke="black" strokeWidth="4.4" strokeLinecap="round" />
          </mask>
        </defs>
        <g mask={`url(#${maskId}-out)`}>
          <path d="M 19.841 4.28 C 20.134 3.987 20.134 3.513 19.841 3.22 C 19.548 2.927 19.074 2.927 18.781 3.22 L 7.455 14.546 L 6.392 15.608 L 2.781 19.22 C 2.488 19.513 2.488 19.987 2.781 20.28 C 3.074 20.573 3.548 20.573 3.841 20.28 L 19.841 4.28 Z" />
          <path d="M 5.155 3.83 C 5.634 3.39 6.369 3.39 6.847 3.83 C 6.863 3.845 6.885 3.866 6.961 3.942 L 8.419 5.4 C 9.003 5.984 9.17 6.866 8.84 7.623 C 8.264 8.946 8.556 10.486 9.576 11.507 L 10.04 11.971 L 10.336 11.664 C 10.5 11.5 10.334 11.666 10.627 11.373 C 10.92 11.08 10.688 11.313 11 11 L 11.101 10.91 L 10.636 10.446 C 10.052 9.862 9.885 8.98 10.215 8.223 C 10.792 6.9 10.5 5.36 9.48 4.34 L 8.011 2.87 C 7.951 2.811 7.905 2.765 7.862 2.725 C 6.81 1.758 5.193 1.758 4.141 2.725 C 4.097 2.765 4.051 2.811 3.992 2.87 L 3.094 3.768 C 2.191 4.671 1.812 5.973 2.089 7.22 C 2.796 10.402 4.304 13.271 6.392 15.608 C 6.5 15.5 6.434 15.567 6.5 15.5 C 6.5 15.5 6.711 15.289 7 15 C 7.297 14.703 7.244 14.756 7.244 14.756 C 7.244 14.756 7.299 14.701 7.455 14.546 C 5.563 12.408 4.197 9.793 3.553 6.894 C 3.387 6.148 3.614 5.369 4.155 4.829 L 5.041 3.942 C 5.117 3.866 5.139 3.845 5.155 3.83 Z" />
          <path d="M 10.1 16.969 C 9.791 16.74 9.359 16.762 9.087 17.034 C 8.772 17.35 8.797 17.869 9.155 18.136 C 11.229 19.682 13.638 20.807 16.259 21.39 C 17.506 21.667 18.808 21.288 19.711 20.385 L 20.609 19.487 C 20.668 19.428 20.714 19.382 20.754 19.339 C 21.721 18.286 21.721 16.669 20.754 15.617 C 20.714 15.574 20.668 15.528 20.609 15.468 L 19.139 13.999 C 18.119 12.979 16.579 12.687 15.256 13.264 C 14.773 13.474 14.24 13.482 13.765 13.309 C 13.392 13.174 12.946 13.175 12.666 13.456 C 12.357 13.764 12.368 14.278 12.749 14.49 C 13.689 15.012 14.837 15.083 15.856 14.639 C 16.613 14.309 17.495 14.476 18.079 15.06 L 19.537 16.518 C 19.613 16.594 19.634 16.616 19.65 16.632 C 20.089 17.11 20.089 17.845 19.65 18.324 C 19.634 18.34 19.613 18.362 19.537 18.438 L 18.651 19.324 C 18.11 19.865 17.331 20.092 16.585 19.926 C 14.194 19.395 11.996 18.372 10.1 16.969 Z" />
        </g>
        <line x1={3.1} y1={20} x2={19.5} y2={3.6} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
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
            <line x1={3.1} y1={20} x2={19.5} y2={3.6} stroke="black" strokeWidth="4.4" strokeLinecap="round" />
          </mask>
        </defs>
        <g className="ri-slash-top-half">
          <path d="M 8.112 2.975 C 7.06 2.008 5.443 2.008 4.391 2.975 C 4.347 3.015 4.301 3.061 4.242 3.12 L 3.344 4.018 C 2.441 4.921 2.062 6.223 2.339 7.47 C 3.02 10.532 4.441 13.305 6.409 15.592 L 2.781 19.22 C 2.488 19.513 2.488 19.987 2.781 20.28 C 3.074 20.573 3.548 20.573 3.841 20.28 L 19.841 4.28 C 20.134 3.987 20.134 3.513 19.841 3.22 C 19.548 2.927 19.074 2.927 18.781 3.22 L 11.095 10.905 L 10.886 10.696 C 10.302 10.112 10.135 9.23 10.465 8.473 C 11.042 7.15 10.75 5.61 9.73 4.59 L 8.261 3.12 C 8.201 3.061 8.155 3.015 8.112 2.975 Z" mask={`url(#${maskId})`} />
        </g>
        <g className="ri-slash-bottom-half">
          <path d="M 16.509 21.64 C 13.486 20.968 10.746 19.574 8.476 17.646 L 13.156 12.966 L 13.283 13.093 C 13.867 13.677 14.749 13.844 15.506 13.514 C 16.829 12.937 18.369 13.229 19.389 14.249 L 20.859 15.718 C 20.918 15.778 20.964 15.824 21.004 15.867 C 21.971 16.919 21.971 18.536 21.004 19.589 C 20.964 19.632 20.918 19.678 20.859 19.737 L 19.961 20.635 C 19.058 21.538 17.756 21.917 16.509 21.64 Z" mask={`url(#${maskId})`} />
        </g>
        <line x1={3.1} y1={20} x2={19.5} y2={3.6} pathLength={100} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="ri-slash-blade" />
        </svg>
      </span>
    );
  }
);
Call5.displayName = "Call5";
