"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential73.css";

/**
 * `Essential73`
 *
 * - Category: `Essential`
 * - Animation preset: `inner-up`
 */
export const Essential73 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential73(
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
        <path d="M 10.75 5 C 10.75 4.586 10.414 4.25 10 4.25 C 9.586 4.25 9.25 4.586 9.25 5 V 7 C 9.25 7.414 9.586 7.75 10 7.75 C 10.414 7.75 10.75 7.414 10.75 7 V 5 Z" />
        <path d="M 14.75 5 C 14.75 4.586 14.414 4.25 14 4.25 C 13.586 4.25 13.25 4.586 13.25 5 V 7 C 13.25 7.414 13.586 7.75 14 7.75 C 14.414 7.75 14.75 7.414 14.75 7 V 5 Z" />
        <path d="M 9.948 1.25 C 9.05 1.25 8.3 1.25 7.706 1.33 C 7.078 1.414 6.511 1.6 6.055 2.055 C 5.6 2.511 5.414 3.078 5.33 3.706 C 5.25 4.3 5.25 5.05 5.25 5.948 L 5.25 8.523 C 3.345 9.131 1.881 10.693 1.409 12.658 C 1.398 12.701 1.389 12.745 1.38 12.789 C 1.25 13.421 1.25 14.185 1.25 15.395 L 1.25 15.621 C 1.25 16.9 1.25 17.68 1.409 18.342 C 1.914 20.445 3.555 22.086 5.658 22.591 C 6.321 22.75 7.1 22.75 8.379 22.75 H 15.621 C 16.9 22.75 17.68 22.75 18.342 22.591 C 20.445 22.086 22.086 20.445 22.591 18.342 C 22.75 17.68 22.75 16.9 22.75 15.621 L 22.75 15.407 C 22.75 14.243 22.75 13.492 22.638 12.881 C 22.624 12.805 22.609 12.731 22.591 12.658 C 22.12 10.693 20.655 9.131 18.75 8.523 V 5.948 C 18.75 5.05 18.75 4.3 18.67 3.706 C 18.586 3.078 18.4 2.511 17.945 2.055 C 17.489 1.6 16.922 1.414 16.294 1.33 C 15.7 1.25 14.951 1.25 14.052 1.25 H 9.948 Z M 8.404 8.25 C 7.733 8.25 7.199 8.25 6.75 8.272 V 6 C 6.75 5.036 6.752 4.388 6.817 3.905 C 6.879 3.444 6.986 3.246 7.116 3.116 C 7.246 2.986 7.444 2.879 7.905 2.817 C 8.388 2.752 9.036 2.75 10 2.75 L 14 2.75 C 14.964 2.75 15.612 2.752 16.095 2.817 C 16.556 2.879 16.754 2.986 16.884 3.116 C 17.014 3.246 17.121 3.444 17.183 3.905 C 17.248 4.388 17.25 5.036 17.25 6 V 8.272 C 16.801 8.25 16.267 8.25 15.596 8.25 L 8.404 8.25 Z M 6.138 9.84 C 6.599 9.753 7.203 9.75 8.5 9.75 L 15.5 9.75 C 16.797 9.75 17.401 9.753 17.862 9.84 C 17.907 9.848 17.95 9.857 17.992 9.867 C 19.34 10.191 20.431 11.146 20.941 12.408 L 19.986 12.559 C 15.023 13.342 9.969 13.362 4.999 12.616 L 3.092 12.33 C 3.614 11.107 4.688 10.184 6.008 9.867 C 6.05 9.857 6.093 9.848 6.138 9.84 Z M 20.22 14.04 L 21.233 13.88 C 21.249 14.268 21.25 14.776 21.25 15.5 C 21.25 16.938 21.245 17.525 21.133 17.992 C 20.76 19.546 19.546 20.759 17.992 21.133 C 17.525 21.245 16.938 21.25 15.5 21.25 H 8.5 C 7.062 21.25 6.475 21.245 6.008 21.133 C 4.454 20.759 3.241 19.546 2.867 17.992 C 2.755 17.525 2.75 16.938 2.75 15.5 C 2.75 14.724 2.751 14.196 2.771 13.799 L 4.777 14.1 C 9.897 14.868 15.105 14.848 20.22 14.04 Z" fillRule="evenodd" clipRule="evenodd" />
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
            <path d="M 10.75 5 C 10.75 4.586 10.414 4.25 10 4.25 C 9.586 4.25 9.25 4.586 9.25 5 V 7 C 9.25 7.414 9.586 7.75 10 7.75 C 10.414 7.75 10.75 7.414 10.75 7 V 5 Z" fill="black" style={{ transformOrigin: "10px 6px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 14.75 5 C 14.75 4.586 14.414 4.25 14 4.25 C 13.586 4.25 13.25 4.586 13.25 5 V 7 C 13.25 7.414 13.586 7.75 14 7.75 C 14.414 7.75 14.75 7.414 14.75 7 V 5 Z" fill="black" style={{ transformOrigin: "14px 6px" }} className="ri-cutout ri-cutout-2" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 9.948 1.25 C 9.05 1.25 8.3 1.25 7.706 1.33 C 7.078 1.414 6.511 1.6 6.055 2.055 C 5.6 2.511 5.414 3.078 5.33 3.706 C 5.25 4.3 5.25 5.049 5.25 5.948 L 5.25 8.523 C 5.384 8.48 5.52 8.442 5.658 8.409 C 5.725 8.393 5.793 8.378 5.862 8.365 C 6.477 8.25 7.231 8.25 8.404 8.25 L 15.596 8.25 C 16.769 8.25 17.522 8.25 18.138 8.365 C 18.207 8.378 18.275 8.393 18.342 8.409 C 18.48 8.442 18.616 8.48 18.75 8.523 L 18.75 5.948 C 18.75 5.05 18.75 4.3 18.67 3.706 C 18.586 3.078 18.4 2.511 17.945 2.055 C 17.489 1.6 16.922 1.414 16.294 1.33 C 15.7 1.25 14.951 1.25 14.052 1.25 H 9.948 Z" className="ri-solid-1" />
        </g>
        <path d="M 15.5 9 C 16.762 9 17.453 9 18 9.103 C 18.057 9.113 18.113 9.125 18.167 9.138 C 19.81 9.532 21.129 10.725 21.698 12.288 L 19.986 12.559 C 15.023 13.342 9.968 13.362 4.999 12.616 L 2.613 12.259 L 2.33 12.214 C 2.913 10.687 4.216 9.526 5.833 9.138 C 5.887 9.125 5.943 9.113 6 9.103 C 6.547 9 7.238 9 8.5 9 H 15.5 Z" style={{ transformOrigin: "12.014px 11.181000000000001px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        <path d="M 2.026 13.685 C 2 14.134 2 14.703 2 15.5 C 2 16.895 2 17.592 2.138 18.167 C 2.577 19.995 4.005 21.423 5.833 21.862 C 6.408 22 7.105 22 8.5 22 H 15.5 C 16.895 22 17.592 22 18.167 21.862 C 19.995 21.423 21.423 19.995 21.862 18.167 C 22 17.592 22 16.895 22 15.5 C 22 14.748 22 14.199 21.978 13.763 L 20.22 14.04 C 15.105 14.848 9.897 14.868 4.777 14.1 L 2.385 13.741 L 2.026 13.685 Z" style={{ transformOrigin: "12px 17.8425px" }} className="ri-standalone ri-standalone-2 ri-solid-3" />
        </svg>
      </span>
    );
  }
);
Essential73.displayName = "Essential73";
