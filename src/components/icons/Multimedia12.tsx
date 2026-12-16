"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia12.css";

/**
 * `Multimedia12`
 *
 * - Category: `Multimedia`
 * - Animation preset: `equalizer-bars`
 */
export const Multimedia12 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia12(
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
        <path d="M 8.5 12.25 C 6.705 12.25 5.25 13.705 5.25 15.5 C 5.25 17.295 6.705 18.75 8.5 18.75 C 10.295 18.75 11.75 17.295 11.75 15.5 C 11.75 13.705 10.295 12.25 8.5 12.25 Z M 6.75 15.5 C 6.75 14.534 7.534 13.75 8.5 13.75 C 9.466 13.75 10.25 14.534 10.25 15.5 C 10.25 16.466 9.466 17.25 8.5 17.25 C 7.534 17.25 6.75 16.466 6.75 15.5 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 14 13.25 C 13.586 13.25 13.25 13.586 13.25 14 C 13.25 14.414 13.586 14.75 14 14.75 H 18 C 18.414 14.75 18.75 14.414 18.75 14 C 18.75 13.586 18.414 13.25 18 13.25 H 14 Z" />
        <path d="M 14 16.25 C 13.586 16.25 13.25 16.586 13.25 17 C 13.25 17.414 13.586 17.75 14 17.75 H 18 C 18.414 17.75 18.75 17.414 18.75 17 C 18.75 16.586 18.414 16.25 18 16.25 H 14 Z" />
        <path d="M 16.75 2 C 16.75 1.586 16.414 1.25 16 1.25 C 15.586 1.25 15.25 1.586 15.25 2 V 3.288 C 14.341 3.25 13.279 3.25 12.031 3.25 L 11.955 3.25 C 10.118 3.25 8.679 3.25 7.536 3.374 C 6.371 3.5 5.427 3.762 4.62 4.348 C 4.132 4.703 3.703 5.132 3.348 5.62 C 2.697 6.517 2.445 7.585 2.336 8.94 C 2.25 10.011 2.25 11.33 2.25 12.969 V 13.045 C 2.25 14.882 2.25 16.321 2.374 17.464 C 2.5 18.629 2.762 19.573 3.348 20.38 C 3.703 20.868 4.132 21.297 4.62 21.652 C 5.427 22.238 6.371 22.5 7.536 22.626 C 8.679 22.75 10.118 22.75 11.955 22.75 H 12.045 C 13.882 22.75 15.321 22.75 16.464 22.626 C 17.629 22.5 18.573 22.238 19.38 21.652 C 19.868 21.297 20.297 20.868 20.652 20.38 C 21.238 19.573 21.5 18.629 21.626 17.464 C 21.75 16.321 21.75 14.882 21.75 13.045 V 12.969 C 21.75 11.33 21.75 10.011 21.664 8.94 C 21.555 7.585 21.303 6.517 20.652 5.62 C 20.297 5.132 19.868 4.703 19.38 4.348 C 18.641 3.812 17.786 3.546 16.75 3.408 V 2 Z M 5.502 5.562 C 6.01 5.193 6.66 4.977 7.698 4.865 C 8.75 4.751 10.108 4.75 12 4.75 C 13.676 4.75 14.936 4.751 15.94 4.831 C 17.192 4.932 17.933 5.151 18.498 5.562 C 18.859 5.824 19.176 6.141 19.438 6.502 C 19.752 6.933 19.953 7.466 20.076 8.25 H 3.924 C 4.047 7.466 4.248 6.933 4.562 6.502 C 4.824 6.141 5.141 5.824 5.502 5.562 Z M 3.75 13 C 3.75 11.687 3.75 10.629 3.789 9.75 H 20.211 C 20.25 10.629 20.25 11.687 20.25 13 C 20.25 14.892 20.249 16.25 20.135 17.302 C 20.023 18.34 19.807 18.99 19.438 19.498 C 19.176 19.859 18.859 20.176 18.498 20.438 C 17.99 20.807 17.34 21.023 16.302 21.135 C 15.25 21.249 13.892 21.25 12 21.25 C 10.108 21.25 8.75 21.249 7.698 21.135 C 6.66 21.023 6.01 20.807 5.502 20.438 C 5.141 20.176 4.824 19.859 4.562 19.498 C 4.193 18.99 3.977 18.34 3.865 17.302 C 3.751 16.25 3.75 14.892 3.75 13 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-equalizer-bars ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 5.25 15.5 C 5.25 13.705 6.705 12.25 8.5 12.25 C 10.295 12.25 11.75 13.705 11.75 15.5 C 11.75 17.295 10.295 18.75 8.5 18.75 C 6.705 18.75 5.25 17.295 5.25 15.5 Z" fill="black" style={{ transformOrigin: "8.5px 15.5px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 13.25 14 C 13.25 13.586 13.586 13.25 14 13.25 H 18 C 18.414 13.25 18.75 13.586 18.75 14 C 18.75 14.414 18.414 14.75 18 14.75 H 14 C 13.586 14.75 13.25 14.414 13.25 14 Z" fill="black" style={{ transformOrigin: "16px 14px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 13.25 17 C 13.25 16.586 13.586 16.25 14 16.25 H 18 C 18.414 16.25 18.75 16.586 18.75 17 C 18.75 17.414 18.414 17.75 18 17.75 H 14 C 13.586 17.75 13.25 17.414 13.25 17 Z" fill="black" style={{ transformOrigin: "16px 17px" }} className="ri-cutout ri-cutout-3" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 21.712 9.75 H 2.288 C 2.25 10.659 2.25 11.721 2.25 12.969 V 13.045 C 2.25 14.882 2.25 16.321 2.374 17.464 C 2.5 18.629 2.762 19.573 3.348 20.38 C 3.703 20.868 4.132 21.297 4.62 21.652 C 5.427 22.238 6.371 22.5 7.537 22.626 C 8.679 22.75 10.118 22.75 11.955 22.75 H 12.045 C 13.882 22.75 15.321 22.75 16.463 22.626 C 17.629 22.5 18.573 22.238 19.38 21.652 C 19.868 21.297 20.297 20.868 20.652 20.38 C 21.238 19.573 21.5 18.629 21.626 17.464 C 21.75 16.321 21.75 14.882 21.75 13.045 V 12.969 C 21.75 11.721 21.75 10.659 21.712 9.75 Z" className="ri-solid-1" />
        </g>
        <path d="M 16.75 2 C 16.75 1.586 16.414 1.25 16 1.25 C 15.586 1.25 15.25 1.586 15.25 2 V 3.288 C 14.341 3.25 13.279 3.25 12.031 3.25 L 11.955 3.25 C 10.118 3.25 8.679 3.25 7.537 3.374 C 6.371 3.5 5.427 3.762 4.62 4.348 C 4.132 4.703 3.703 5.132 3.348 5.62 C 2.812 6.359 2.546 7.214 2.408 8.25 H 21.592 C 21.454 7.214 21.188 6.359 20.652 5.62 C 20.297 5.132 19.868 4.703 19.38 4.348 C 18.641 3.812 17.786 3.546 16.75 3.408 V 2 Z" style={{ transformOrigin: "12px 4.75px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        <path d="M 8.5 13.75 C 7.534 13.75 6.75 14.534 6.75 15.5 C 6.75 16.466 7.534 17.25 8.5 17.25 C 9.466 17.25 10.25 16.466 10.25 15.5 C 10.25 14.534 9.466 13.75 8.5 13.75 Z" style={{ transformOrigin: "8.5px 15.5px" }} className="ri-standalone ri-standalone-2 ri-solid-3" />
        </svg>
      </span>
    );
  }
);
Multimedia12.displayName = "Multimedia12";
