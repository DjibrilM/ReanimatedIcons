"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia55.css";

/**
 * `Multimedia55`
 *
 * - Category: `Multimedia`
 * - Animation preset: `slash-strike`
 */
export const Multimedia55 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia55(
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
            <line x1={4.4} y1={15.9} x2={19.7} y2={0.7} stroke="black" strokeWidth="4.4" strokeLinecap="round" />
          </mask>
        </defs>
        <g mask={`url(#${maskId}-out)`}>
          <path d="M 20.78 1.78 C 21.073 1.487 21.073 1.013 20.78 0.72 C 20.487 0.427 20.013 0.427 19.72 0.72 L 16.241 4.198 C 15.598 2.337 13.83 1 11.75 1 C 9.127 1 7 3.127 7 5.75 V 9.75 C 7 10.791 7.335 11.754 7.903 12.537 L 6.12 14.319 C 5.107 13.072 4.5 11.482 4.5 9.75 C 4.5 9.336 4.164 9 3.75 9 C 3.336 9 3 9.336 3 9.75 C 3 11.896 3.773 13.862 5.055 15.384 L 2.72 17.72 C 2.427 18.013 2.427 18.487 2.72 18.78 C 3.013 19.073 3.487 19.073 3.78 18.78 L 20.78 1.78 Z M 11.75 2.5 C 13.445 2.5 14.836 3.797 14.987 5.453 L 8.983 11.456 C 8.677 10.96 8.5 10.376 8.5 9.75 V 5.75 C 8.5 3.955 9.955 2.5 11.75 2.5 Z" fillRule="evenodd" clipRule="evenodd" />
          <path d="M 7.985 16.575 C 7.63 16.931 7.705 17.527 8.163 17.734 C 8.974 18.098 9.851 18.343 10.77 18.446 C 10.91 18.461 11 18.609 11 18.75 V 20.047 C 11 20.422 10.72 20.734 10.355 20.826 L 9.568 21.022 C 9.166 21.123 8.922 21.53 9.022 21.932 C 9.123 22.334 9.53 22.578 9.932 22.478 L 10.719 22.281 C 11.396 22.112 12.104 22.112 12.781 22.281 L 13.568 22.478 C 13.97 22.578 14.377 22.334 14.478 21.932 C 14.578 21.53 14.334 21.123 13.932 21.022 L 13.145 20.826 C 12.78 20.734 12.5 20.422 12.5 20.047 V 18.75 C 12.5 18.609 12.59 18.461 12.73 18.446 C 17.101 17.958 20.5 14.251 20.5 9.75 C 20.5 9.336 20.164 9 19.75 9 C 19.336 9 19 9.336 19 9.75 C 19 13.754 15.754 17 11.75 17 C 10.738 17 9.774 16.792 8.898 16.418 C 8.588 16.285 8.224 16.337 7.985 16.575 Z" />
          <path d="M 11.683 14.5 C 11.035 14.491 10.834 13.727 11.292 13.269 L 11.435 13.125 C 11.518 13.042 11.633 13 11.75 13 C 13.545 13 15 11.545 15 9.75 C 15 9.629 15.048 9.513 15.134 9.427 L 15.305 9.255 C 15.746 8.814 16.5 9.127 16.5 9.75 C 16.5 12.373 14.373 14.5 11.75 14.5 C 11.728 14.5 11.705 14.5 11.683 14.5 Z" />
        </g>
        <line x1={4.4} y1={15.9} x2={19.7} y2={0.7} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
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
            <line x1={4.4} y1={15.9} x2={19.7} y2={0.7} stroke="black" strokeWidth="4.4" strokeLinecap="round" />
          </mask>
        </defs>
        <g className="ri-slash-top-half">
          <path d="M 19.72 0.72 C 20.013 0.427 20.487 0.427 20.78 0.72 C 21.073 1.013 21.073 1.487 20.78 1.78 L 3.78 18.78 C 3.487 19.073 3.013 19.073 2.72 18.78 C 2.427 18.487 2.427 18.013 2.72 17.72 L 5.082 15.358 C 3.933 13.877 3.25 12.018 3.25 10 C 3.25 9.586 3.586 9.25 4 9.25 C 4.414 9.25 4.75 9.586 4.75 10 C 4.75 11.604 5.271 13.086 6.153 14.287 L 7.952 12.487 C 7.507 11.764 7.25 10.912 7.25 10 V 6 C 7.25 3.377 9.377 1.25 12 1.25 C 13.944 1.25 15.615 2.417 16.35 4.089 L 19.72 0.72 Z" mask={`url(#${maskId})`} />
        </g>
        <g className="ri-slash-bottom-half">
          <path d="M 8.315 16.245 L 7.226 17.334 C 8.402 18.101 9.774 18.593 11.25 18.718 V 20.953 C 11.034 20.981 10.818 21.022 10.605 21.076 L 9.818 21.272 C 9.416 21.373 9.172 21.78 9.272 22.182 C 9.373 22.584 9.78 22.828 10.182 22.728 L 10.969 22.531 C 11.308 22.446 11.654 22.404 12 22.404 C 12.346 22.404 12.692 22.446 13.031 22.531 L 13.818 22.728 C 14.22 22.828 14.627 22.584 14.728 22.182 C 14.828 21.78 14.584 21.373 14.182 21.272 L 13.395 21.076 C 13.182 21.022 12.966 20.981 12.75 20.953 V 18.718 C 17.231 18.338 20.75 14.58 20.75 10 C 20.75 9.586 20.414 9.25 20 9.25 C 19.586 9.25 19.25 9.586 19.25 10 C 19.25 14.004 16.004 17.25 12 17.25 C 10.655 17.25 9.395 16.884 8.315 16.245 Z" mask={`url(#${maskId})`} />
        </g>
        <g className="ri-slash-bottom-half">
          <path d="M 16.75 7.811 L 10.174 14.386 C 10.736 14.621 11.353 14.75 12 14.75 C 14.623 14.75 16.75 12.623 16.75 10 V 7.811 Z" mask={`url(#${maskId})`} />
        </g>
        <line x1={4.4} y1={15.9} x2={19.7} y2={0.7} pathLength={100} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="ri-slash-blade" />
        </svg>
      </span>
    );
  }
);
Multimedia55.displayName = "Multimedia55";
