"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia31.css";

/**
 * `Multimedia31`
 *
 * - Category: `Multimedia`
 * - Animation preset: `shutter-snap`
 */
export const Multimedia31 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia31(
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
        <path d="M 12 8.75 C 9.377 8.75 7.25 10.877 7.25 13.5 C 7.25 16.123 9.377 18.25 12 18.25 C 14.623 18.25 16.75 16.123 16.75 13.5 C 16.75 10.877 14.623 8.75 12 8.75 Z M 8.75 13.5 C 8.75 11.705 10.205 10.25 12 10.25 C 13.795 10.25 15.25 11.705 15.25 13.5 C 15.25 15.295 13.795 16.75 12 16.75 C 10.205 16.75 8.75 15.295 8.75 13.5 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 9.25 1.25 C 7.869 1.25 6.75 2.369 6.75 3.75 V 3.929 C 6.75 4.382 6.382 4.75 5.929 4.75 C 3.345 4.75 1.25 6.845 1.25 9.429 V 14.039 C 1.25 15.643 1.25 16.9 1.345 17.904 C 1.443 18.927 1.645 19.766 2.097 20.504 C 2.571 21.278 3.222 21.929 3.996 22.403 C 4.734 22.855 5.573 23.057 6.596 23.155 C 7.6 23.25 8.857 23.25 10.461 23.25 H 13.539 C 15.143 23.25 16.4 23.25 17.404 23.155 C 18.427 23.057 19.266 22.855 20.004 22.403 C 20.778 21.929 21.429 21.278 21.903 20.504 C 22.355 19.766 22.557 18.927 22.655 17.904 C 22.75 16.9 22.75 15.643 22.75 14.039 V 9.429 C 22.75 6.845 20.655 4.75 18.071 4.75 C 17.618 4.75 17.25 4.382 17.25 3.929 V 3.75 C 17.25 2.369 16.131 1.25 14.75 1.25 H 9.25 Z M 8.25 3.75 C 8.25 3.198 8.698 2.75 9.25 2.75 H 14.75 C 15.302 2.75 15.75 3.198 15.75 3.75 V 3.929 C 15.75 5.211 16.789 6.25 18.071 6.25 C 19.827 6.25 21.25 7.673 21.25 9.429 V 14 C 21.25 15.651 21.249 16.837 21.161 17.762 C 21.074 18.676 20.908 19.257 20.624 19.721 C 20.273 20.292 19.792 20.773 19.221 21.124 C 18.757 21.408 18.176 21.574 17.262 21.661 C 16.337 21.749 15.151 21.75 13.5 21.75 H 10.5 C 8.849 21.75 7.663 21.749 6.738 21.661 C 5.824 21.574 5.243 21.408 4.779 21.124 C 4.208 20.773 3.727 20.292 3.376 19.721 C 3.092 19.257 2.926 18.676 2.839 17.762 C 2.751 16.837 2.75 15.651 2.75 14 V 9.429 C 2.75 7.673 4.173 6.25 5.929 6.25 C 7.211 6.25 8.25 5.211 8.25 3.929 V 3.75 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 17 9.5 C 17 10.052 17.448 10.5 18 10.5 C 18.552 10.5 19 10.052 19 9.5 C 19 8.948 18.552 8.5 18 8.5 C 17.448 8.5 17 8.948 17 9.5 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-shutter-snap ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 7.25 13.5 C 7.25 10.877 9.377 8.75 12 8.75 C 14.623 8.75 16.75 10.877 16.75 13.5 C 16.75 16.123 14.623 18.25 12 18.25 C 9.377 18.25 7.25 16.123 7.25 13.5 Z" fill="black" style={{ transformOrigin: "12px 13.5px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 18 10.5 C 17.448 10.5 17 10.052 17 9.5 C 17 8.948 17.448 8.5 18 8.5 C 18.552 8.5 19 8.948 19 9.5 C 19 10.052 18.552 10.5 18 10.5 Z" fill="black" style={{ transformOrigin: "18px 9.5px" }} className="ri-cutout ri-cutout-2" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 9.25 1.25 C 7.869 1.25 6.75 2.369 6.75 3.75 V 3.929 C 6.75 4.382 6.382 4.75 5.929 4.75 C 3.345 4.75 1.25 6.845 1.25 9.429 V 14.039 C 1.25 15.643 1.25 16.9 1.345 17.904 C 1.443 18.927 1.645 19.766 2.097 20.504 C 2.571 21.278 3.222 21.929 3.996 22.403 C 4.734 22.855 5.573 23.057 6.596 23.155 C 7.6 23.25 8.857 23.25 10.461 23.25 H 13.539 C 15.143 23.25 16.4 23.25 17.404 23.155 C 18.427 23.057 19.266 22.855 20.004 22.403 C 20.778 21.929 21.429 21.278 21.903 20.504 C 22.355 19.766 22.557 18.927 22.655 17.904 C 22.75 16.9 22.75 15.643 22.75 14.039 V 9.429 C 22.75 6.845 20.655 4.75 18.071 4.75 C 17.618 4.75 17.25 4.382 17.25 3.929 V 3.75 C 17.25 2.369 16.131 1.25 14.75 1.25 H 9.25 Z" className="ri-solid-1" />
        </g>
        <path d="M 12 10.25 C 10.205 10.25 8.75 11.705 8.75 13.5 C 8.75 15.295 10.205 16.75 12 16.75 C 13.795 16.75 15.25 15.295 15.25 13.5 C 15.25 11.705 13.795 10.25 12 10.25 Z" style={{ transformOrigin: "12px 13.5px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Multimedia31.displayName = "Multimedia31";
