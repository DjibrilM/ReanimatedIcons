"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential72.css";

/**
 * `Essential72`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-up`
 */
export const Essential72 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential72(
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
        <path d="M 10.75 4 C 10.75 3.586 10.414 3.25 10 3.25 C 9.586 3.25 9.25 3.586 9.25 4 V 6 C 9.25 6.414 9.586 6.75 10 6.75 C 10.414 6.75 10.75 6.414 10.75 6 V 4 Z" />
        <path d="M 14.75 4 C 14.75 3.586 14.414 3.25 14 3.25 C 13.586 3.25 13.25 3.586 13.25 4 V 6 C 13.25 6.414 13.586 6.75 14 6.75 C 14.414 6.75 14.75 6.414 14.75 6 V 4 Z" />
        <path d="M 9.948 0.25 C 9.05 0.25 8.3 0.25 7.706 0.33 C 7.078 0.414 6.511 0.6 6.055 1.055 C 5.6 1.511 5.414 2.078 5.33 2.706 C 5.25 3.3 5.25 4.05 5.25 4.948 L 5.25 7.53 C 5.096 7.575 4.946 7.627 4.8 7.688 C 3.391 8.271 2.271 9.391 1.688 10.8 C 1.436 11.408 1.334 12.071 1.289 12.884 C 1.25 13.575 1.25 14.42 1.25 15.478 V 15.528 C 1.25 16.669 1.25 17.564 1.299 18.287 C 1.349 19.022 1.453 19.634 1.688 20.2 C 2.271 21.609 3.391 22.729 4.8 23.312 C 5.366 23.547 5.978 23.651 6.713 23.701 C 7.436 23.75 8.331 23.75 9.472 23.75 H 14.528 C 15.669 23.75 16.564 23.75 17.287 23.701 C 18.022 23.651 18.634 23.547 19.2 23.312 C 20.609 22.729 21.729 21.609 22.312 20.2 C 22.547 19.634 22.651 19.022 22.701 18.287 C 22.75 17.564 22.75 16.669 22.75 15.528 V 15.48 C 22.75 14.462 22.75 13.642 22.716 12.967 C 22.672 12.115 22.573 11.428 22.312 10.8 C 21.729 9.391 20.609 8.271 19.2 7.688 C 19.054 7.627 18.904 7.575 18.75 7.53 V 4.948 C 18.75 4.05 18.75 3.3 18.67 2.706 C 18.586 2.078 18.4 1.511 17.945 1.055 C 17.489 0.6 16.922 0.414 16.294 0.33 C 15.7 0.25 14.951 0.25 14.052 0.25 H 9.948 Z M 9.421 7.25 C 8.336 7.25 7.469 7.25 6.75 7.297 V 5 C 6.75 4.036 6.752 3.388 6.817 2.905 C 6.879 2.444 6.986 2.246 7.116 2.116 C 7.246 1.986 7.444 1.879 7.905 1.817 C 8.388 1.752 9.036 1.75 10 1.75 L 14 1.75 C 14.964 1.75 15.612 1.752 16.095 1.817 C 16.556 1.879 16.754 1.986 16.884 2.116 C 17.014 2.246 17.121 2.444 17.183 2.905 C 17.248 3.388 17.25 4.036 17.25 5 V 7.297 C 16.531 7.25 15.664 7.25 14.579 7.25 L 9.421 7.25 Z M 6.121 8.872 C 6.851 8.752 7.837 8.75 9.5 8.75 L 14.5 8.75 C 16.163 8.75 17.149 8.752 17.879 8.872 C 18.177 8.92 18.416 8.986 18.626 9.074 C 19.668 9.505 20.495 10.332 20.926 11.374 C 21.037 11.641 21.114 11.952 21.164 12.373 L 19.986 12.559 C 15.023 13.342 9.969 13.362 4.999 12.616 L 2.846 12.294 C 2.896 11.913 2.97 11.624 3.074 11.374 C 3.505 10.332 4.332 9.505 5.374 9.074 C 5.584 8.986 5.823 8.92 6.121 8.872 Z M 20.22 14.04 L 21.243 13.879 C 21.25 14.341 21.25 14.874 21.25 15.5 C 21.25 16.675 21.25 17.519 21.204 18.185 C 21.159 18.844 21.073 19.274 20.926 19.626 C 20.495 20.668 19.668 21.495 18.626 21.926 C 18.274 22.073 17.844 22.159 17.185 22.204 C 16.519 22.25 15.675 22.25 14.5 22.25 H 9.5 C 8.325 22.25 7.481 22.25 6.815 22.204 C 6.156 22.159 5.726 22.073 5.374 21.926 C 4.332 21.495 3.505 20.668 3.074 19.626 C 2.927 19.274 2.841 18.844 2.796 18.185 C 2.75 17.519 2.75 16.675 2.75 15.5 C 2.75 14.836 2.75 14.278 2.758 13.797 L 4.777 14.1 C 9.897 14.868 15.105 14.848 20.22 14.04 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-up ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 10 3.25 C 10.414 3.25 10.75 3.586 10.75 4 V 6 C 10.75 6.414 10.414 6.75 10 6.75 C 9.586 6.75 9.25 6.414 9.25 6 V 4 C 9.25 3.586 9.586 3.25 10 3.25 Z" fill="black" style={{ transformOrigin: "10px 5px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 14 3.25 C 14.414 3.25 14.75 3.586 14.75 4 V 6 C 14.75 6.414 14.414 6.75 14 6.75 C 13.586 6.75 13.25 6.414 13.25 6 V 4 C 13.25 3.586 13.586 3.25 14 3.25 Z" fill="black" style={{ transformOrigin: "14px 5px" }} className="ri-cutout ri-cutout-2" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 14 1 H 10 C 8.114 1 7.172 1 6.586 1.586 C 6 2.172 6 3.114 6 5 V 7.373 C 6.848 7.25 7.929 7.25 9.421 7.25 L 14.579 7.25 C 16.071 7.25 17.152 7.25 18 7.373 V 5 C 18 3.114 18 2.172 17.414 1.586 C 16.828 1 15.886 1 14 1 Z" className="ri-solid-1" />
        </g>
        <path d="M 18 8.131 C 17.195 8 16.134 8 14.5 8 H 9.5 C 7.866 8 6.805 8 6 8.131 C 5.657 8.187 5.361 8.267 5.087 8.381 C 3.861 8.888 2.888 9.861 2.381 11.087 C 2.176 11.581 2.156 12.185 2.156 12.185 L 2.615 12.259 L 4.999 12.616 C 9.969 13.362 15.023 13.342 19.986 12.559 L 21.883 12.259 C 21.883 12.259 21.798 11.519 21.619 11.087 C 21.112 9.861 20.139 8.888 18.913 8.381 C 18.639 8.267 18.343 8.187 18 8.131 Z" style={{ transformOrigin: "12.019499999999999px 10.681000000000001px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        <path d="M 21.991 13.761 L 20.22 14.04 C 15.105 14.848 9.897 14.868 4.777 14.1 L 2.381 13.741 L 2.011 13.681 C 2 14.198 2 14.796 2 15.5 C 2 17.83 2 18.995 2.381 19.913 C 2.888 21.139 3.861 22.112 5.087 22.619 C 6.005 23 7.17 23 9.5 23 H 14.5 C 16.83 23 17.995 23 18.913 22.619 C 20.139 22.112 21.112 21.139 21.619 19.913 C 22 18.995 22 17.83 22 15.5 C 22 14.832 22 14.259 21.991 13.761 Z" style={{ transformOrigin: "12px 18.3405px" }} className="ri-standalone ri-standalone-2 ri-solid-3" />
        </svg>
      </span>
    );
  }
);
Essential72.displayName = "Essential72";
