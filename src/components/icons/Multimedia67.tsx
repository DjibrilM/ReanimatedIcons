"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia67.css";

/**
 * `Multimedia67`
 *
 * - Category: `Multimedia`
 * - Animation preset: `woofer-bass`
 */
export const Multimedia67 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia67(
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
        <path d="M 9 12 C 9 13.657 10.343 15 12 15 C 13.657 15 15 13.657 15 12 C 15 10.343 13.657 9 12 9 C 10.343 9 9 10.343 9 12 Z" />
        <path d="M 18 5 C 18 4.448 18.448 4 19 4 C 19.552 4 20 4.448 20 5 C 20 5.552 19.552 6 19 6 C 18.448 6 18 5.552 18 5 Z" />
        <path d="M 18 19 C 18 18.448 18.448 18 19 18 C 19.552 18 20 18.448 20 19 C 20 19.552 19.552 20 19 20 C 18.448 20 18 19.552 18 19 Z" />
        <path d="M 4 5 C 4 4.448 4.448 4 5 4 C 5.552 4 6 4.448 6 5 C 6 5.552 5.552 6 5 6 C 4.448 6 4 5.552 4 5 Z" />
        <path d="M 4 19 C 4 18.448 4.448 18 5 18 C 5.552 18 6 18.448 6 19 C 6 19.552 5.552 20 5 20 C 4.448 20 4 19.552 4 19 Z" />
        <path d="M 12 5.25 C 8.272 5.25 5.25 8.272 5.25 12 C 5.25 15.728 8.272 18.75 12 18.75 C 15.728 18.75 18.75 15.728 18.75 12 C 18.75 8.272 15.728 5.25 12 5.25 Z M 6.75 12 C 6.75 9.101 9.101 6.75 12 6.75 C 14.899 6.75 17.25 9.101 17.25 12 C 17.25 14.899 14.899 17.25 12 17.25 C 9.101 17.25 6.75 14.899 6.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 18.586 0.44 C 17.175 0.25 15.366 0.25 13.057 0.25 H 10.943 C 8.634 0.25 6.825 0.25 5.414 0.44 C 3.969 0.634 2.829 1.039 1.934 1.934 C 1.039 2.829 0.634 3.969 0.44 5.414 C 0.25 6.825 0.25 8.634 0.25 10.943 V 13.057 C 0.25 15.366 0.25 17.175 0.44 18.586 C 0.634 20.031 1.039 21.171 1.934 22.066 C 2.829 22.961 3.969 23.366 5.414 23.56 C 6.825 23.75 8.634 23.75 10.943 23.75 H 13.057 C 15.366 23.75 17.175 23.75 18.586 23.56 C 20.031 23.366 21.171 22.961 22.066 22.066 C 22.961 21.171 23.366 20.031 23.56 18.586 C 23.75 17.175 23.75 15.366 23.75 13.057 V 10.943 C 23.75 8.634 23.75 6.825 23.56 5.414 C 23.366 3.969 22.961 2.829 22.066 1.934 C 21.171 1.039 20.031 0.634 18.586 0.44 Z M 2.995 2.995 C 3.564 2.425 4.335 2.098 5.614 1.926 C 6.914 1.752 8.622 1.75 11 1.75 H 13 C 15.378 1.75 17.086 1.752 18.386 1.926 C 19.665 2.098 20.436 2.425 21.005 2.995 C 21.575 3.564 21.902 4.335 22.074 5.614 C 22.248 6.914 22.25 8.622 22.25 11 V 13 C 22.25 15.378 22.248 17.086 22.074 18.386 C 21.902 19.665 21.575 20.436 21.005 21.005 C 20.436 21.575 19.665 21.902 18.386 22.074 C 17.086 22.248 15.378 22.25 13 22.25 H 11 C 8.622 22.25 6.914 22.248 5.614 22.074 C 4.335 21.902 3.564 21.575 2.995 21.005 C 2.425 20.436 2.098 19.665 1.926 18.386 C 1.752 17.086 1.75 15.378 1.75 13 V 11 C 1.75 8.622 1.752 6.914 1.926 5.614 C 2.098 4.335 2.425 3.564 2.995 2.995 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-woofer-bass ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 4 5 C 4 4.448 4.448 4 5 4 C 5.552 4 6 4.448 6 5 C 6 5.552 5.552 6 5 6 C 4.448 6 4 5.552 4 5 Z" fill="black" style={{ transformOrigin: "5px 5px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 5 18 C 4.448 18 4 18.448 4 19 C 4 19.552 4.448 20 5 20 C 5.552 20 6 19.552 6 19 C 6 18.448 5.552 18 5 18 Z" fill="black" style={{ transformOrigin: "5px 19px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 9 12 C 9 13.657 10.343 15 12 15 C 13.657 15 15 13.657 15 12 C 15 10.343 13.657 9 12 9 C 10.343 9 9 10.343 9 12 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-3" />
            <path d="M 5.25 12 C 5.25 8.272 8.272 5.25 12 5.25 C 15.728 5.25 18.75 8.272 18.75 12 C 18.75 15.728 15.728 18.75 12 18.75 C 8.272 18.75 5.25 15.728 5.25 12 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-4" />
            <path d="M 18 5 C 18 4.448 18.448 4 19 4 C 19.552 4 20 4.448 20 5 C 20 5.552 19.552 6 19 6 C 18.448 6 18 5.552 18 5 Z" fill="black" style={{ transformOrigin: "19px 5px" }} className="ri-cutout ri-cutout-5" />
            <path d="M 19 18 C 18.448 18 18 18.448 18 19 C 18 19.552 18.448 20 19 20 C 19.552 20 20 19.552 20 19 C 20 18.448 19.552 18 19 18 Z" fill="black" style={{ transformOrigin: "19px 19px" }} className="ri-cutout ri-cutout-6" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 12 6.75 C 9.1 6.75 6.75 9.101 6.75 12 C 6.75 14.899 9.1 17.25 12 17.25 C 14.9 17.25 17.25 14.899 17.25 12 C 17.25 9.101 14.9 6.75 12 6.75 Z" className="ri-solid-1" />
          <path d="M 10.943 0.25 C 8.634 0.25 6.825 0.25 5.414 0.44 C 3.969 0.634 2.829 1.039 1.934 1.934 C 1.039 2.829 0.634 3.969 0.44 5.414 C 0.25 6.825 0.25 8.634 0.25 10.943 V 13.057 C 0.25 15.366 0.25 17.175 0.44 18.586 C 0.634 20.031 1.039 21.171 1.934 22.066 C 2.829 22.961 3.969 23.366 5.414 23.56 C 6.825 23.75 8.634 23.75 10.943 23.75 H 13.057 C 15.366 23.75 17.175 23.75 18.586 23.56 C 20.031 23.366 21.171 22.961 22.066 22.066 C 22.961 21.171 23.366 20.031 23.56 18.586 C 23.75 17.175 23.75 15.366 23.75 13.057 V 10.943 C 23.75 8.634 23.75 6.825 23.56 5.414 C 23.366 3.969 22.961 2.829 22.066 1.934 C 21.171 1.039 20.031 0.634 18.586 0.44 C 17.175 0.25 15.366 0.25 13.057 0.25 H 10.943 Z" className="ri-solid-2" />
        </g>
        </svg>
      </span>
    );
  }
);
Multimedia67.displayName = "Multimedia67";
