"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia65.css";

/**
 * `Multimedia65`
 *
 * - Category: `Multimedia`
 * - Animation preset: `slash-strike`
 */
export const Multimedia65 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia65(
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
            <line x1={4.5} y1={20.2} x2={20.7} y2={4} stroke="black" strokeWidth="4.4" strokeLinecap="round" />
          </mask>
        </defs>
        <g mask={`url(#${maskId}-out)`}>
          <path d="M 21.28 4.53 C 21.573 4.237 21.573 3.763 21.28 3.47 C 20.987 3.177 20.512 3.177 20.22 3.47 L 4.22 19.47 C 3.927 19.763 3.927 20.237 4.22 20.53 C 4.513 20.823 4.987 20.823 5.28 20.53 L 21.28 4.53 Z" />
          <path d="M 11.138 7.597 C 12.366 6.585 13.231 5.874 13.913 5.444 C 14.608 5.005 14.919 4.987 15.1 5.04 C 15.226 5.077 15.345 5.133 15.454 5.207 C 15.609 5.313 15.793 5.564 15.897 6.38 C 15.949 6.792 15.975 7.289 15.988 7.892 C 16.002 8.555 16.802 8.887 17.271 8.418 C 17.413 8.276 17.492 8.083 17.488 7.882 C 17.474 7.232 17.446 6.668 17.385 6.19 C 17.27 5.288 17.017 4.457 16.298 3.967 C 16.059 3.805 15.797 3.681 15.52 3.6 C 14.684 3.357 13.882 3.69 13.113 4.175 C 12.34 4.663 11.402 5.436 10.228 6.403 L 9.188 7.261 C 8.989 7.425 8.908 7.491 8.828 7.551 C 8.151 8.055 7.339 8.347 6.496 8.388 C 6.397 8.393 6.292 8.393 6.034 8.393 L 5.992 8.393 C 5.769 8.393 5.598 8.393 5.444 8.41 C 4.168 8.553 3.16 9.56 3.017 10.837 C 3 10.991 3 11.162 3 11.385 V 12.615 C 3 12.838 3 13.009 3.017 13.163 C 3.16 14.44 4.168 15.447 5.444 15.59 C 5.598 15.607 5.769 15.607 5.992 15.607 L 6.034 15.607 C 6.292 15.607 6.397 15.607 6.496 15.612 C 7.339 15.653 8.151 15.945 8.828 16.449 C 8.961 16.549 9.147 16.542 9.265 16.425 L 9.762 15.928 C 9.955 15.734 9.944 15.41 9.724 15.246 C 8.808 14.564 7.71 14.17 6.569 14.114 C 6.429 14.107 6.286 14.107 6.054 14.107 H 6.034 C 5.75 14.107 5.67 14.106 5.611 14.099 C 5.031 14.034 4.573 13.576 4.508 12.996 C 4.501 12.937 4.5 12.857 4.5 12.573 V 11.427 C 4.5 11.143 4.501 11.063 4.508 11.004 C 4.573 10.424 5.031 9.966 5.611 9.901 C 5.67 9.894 5.75 9.893 6.034 9.893 H 6.054 C 6.286 9.893 6.429 9.893 6.569 9.886 C 7.71 9.83 8.808 9.436 9.724 8.753 C 9.837 8.669 9.947 8.579 10.126 8.431 L 11.138 7.597 Z" />
          <path d="M 11.812 16.957 C 11.513 16.712 11.077 16.733 10.804 17.006 L 10.227 17.583 C 10.224 17.587 10.224 17.593 10.228 17.597 C 11.402 18.564 12.34 19.337 13.113 19.825 C 13.882 20.31 14.684 20.643 15.52 20.4 C 15.797 20.319 16.059 20.195 16.298 20.033 C 17.017 19.543 17.27 18.712 17.385 17.81 C 17.5 16.903 17.5 15.688 17.5 14.167 V 12.121 C 17.5 11.453 16.692 11.118 16.22 11.591 C 16.079 11.732 16 11.922 16 12.121 V 14.109 C 16 15.701 15.999 16.82 15.897 17.62 C 15.793 18.436 15.609 18.687 15.454 18.793 C 15.345 18.867 15.226 18.923 15.1 18.96 C 14.919 19.013 14.608 18.995 13.913 18.556 C 13.363 18.209 12.694 17.68 11.812 16.957 Z" />
        </g>
        <line x1={4.5} y1={20.2} x2={20.7} y2={4} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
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
            <line x1={4.5} y1={20.2} x2={20.7} y2={4} stroke="black" strokeWidth="4.4" strokeLinecap="round" />
          </mask>
        </defs>
        <g className="ri-slash-top-half">
          <path d="M 12.113 3.657 C 12.882 3.171 13.684 2.838 14.52 3.082 C 14.797 3.162 15.059 3.286 15.298 3.449 C 16.017 3.938 16.27 4.769 16.385 5.672 C 16.45 6.186 16.478 6.799 16.491 7.51 L 20.781 3.22 C 21.074 2.927 21.548 2.927 21.841 3.22 C 22.134 3.513 22.134 3.988 21.841 4.281 L 5.841 20.281 C 5.548 20.574 5.074 20.574 4.781 20.281 C 4.488 19.988 4.488 19.513 4.781 19.22 L 7.964 16.037 C 7.908 15.992 7.868 15.961 7.828 15.931 C 7.151 15.427 6.339 15.135 5.496 15.094 C 5.397 15.089 5.292 15.089 5.034 15.089 L 4.992 15.089 C 4.769 15.089 4.598 15.089 4.444 15.072 C 3.168 14.929 2.16 13.921 2.017 12.645 C 2 12.491 2 12.319 2 12.097 V 10.867 C 2 10.644 2 10.472 2.017 10.319 C 2.16 9.042 3.168 8.034 4.444 7.892 C 4.598 7.874 4.769 7.874 4.992 7.874 L 5.034 7.875 C 5.292 7.875 5.397 7.874 5.496 7.869 C 6.339 7.828 7.151 7.537 7.828 7.032 C 7.908 6.973 7.989 6.907 8.188 6.742 L 9.228 5.885 C 10.402 4.918 11.34 4.144 12.113 3.657 Z" mask={`url(#${maskId})`} />
        </g>
        <g className="ri-slash-bottom-half">
          <path d="M 15.067 13.055 C 15.596 12.526 16.5 12.901 16.5 13.648 C 16.5 15.169 16.5 16.385 16.385 17.291 C 16.27 18.194 16.017 19.025 15.298 19.515 C 15.059 19.677 14.797 19.801 14.52 19.882 C 13.684 20.125 12.882 19.792 12.113 19.306 C 12.075 19.282 12.036 19.258 11.997 19.232 C 11.166 18.689 10.75 18.418 10.701 17.944 C 10.652 17.47 11.033 17.089 11.795 16.327 L 15.067 13.055 Z" mask={`url(#${maskId})`} />
        </g>
        <line x1={4.5} y1={20.2} x2={20.7} y2={4} pathLength={100} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="ri-slash-blade" />
        </svg>
      </span>
    );
  }
);
Multimedia65.displayName = "Multimedia65";
