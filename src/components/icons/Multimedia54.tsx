"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia54.css";

/**
 * `Multimedia54`
 *
 * - Category: `Multimedia`
 * - Animation preset: `mic-pulse`
 */
export const Multimedia54 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia54(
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
          className={cn("ri-layer", isActive ? "ri-outline-drain" : "ri-visible")}
        >
        <path d="M 12 1.25 C 9.377 1.25 7.25 3.377 7.25 6 V 10 C 7.25 12.623 9.377 14.75 12 14.75 C 14.623 14.75 16.75 12.623 16.75 10 V 6 C 16.75 3.377 14.623 1.25 12 1.25 Z M 12.382 7.251 C 13.307 7.56 14.294 7.627 15.25 7.449 V 8.914 L 15.031 8.969 C 14.354 9.138 13.646 9.138 12.969 8.969 L 12.182 8.772 C 11.78 8.672 11.373 8.916 11.272 9.318 C 11.172 9.72 11.416 10.127 11.818 10.228 L 12.605 10.424 C 13.462 10.639 14.356 10.652 15.217 10.466 C 14.991 12.04 13.637 13.25 12 13.25 C 10.205 13.25 8.75 11.795 8.75 10 V 6 C 8.75 4.205 10.205 2.75 12 2.75 C 13.766 2.75 15.204 4.159 15.249 5.915 L 15.231 5.919 C 14.446 6.115 13.623 6.084 12.856 5.828 L 12.737 5.788 C 12.344 5.658 11.919 5.87 11.788 6.263 C 11.658 6.656 11.87 7.081 12.263 7.212 L 12.382 7.251 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 4.75 10 C 4.75 9.586 4.414 9.25 4 9.25 C 3.586 9.25 3.25 9.586 3.25 10 C 3.25 14.58 6.769 18.338 11.25 18.718 V 20.953 C 11.034 20.981 10.818 21.022 10.605 21.076 L 9.818 21.272 C 9.416 21.373 9.172 21.78 9.272 22.182 C 9.373 22.584 9.78 22.828 10.182 22.728 L 10.969 22.531 C 11.314 22.445 11.667 22.402 12.02 22.404 C 12.359 22.406 12.699 22.448 13.031 22.531 L 13.818 22.728 C 14.22 22.828 14.627 22.584 14.728 22.182 C 14.828 21.78 14.584 21.373 14.182 21.272 L 13.395 21.076 C 13.182 21.022 12.966 20.981 12.75 20.953 V 18.718 C 17.231 18.338 20.75 14.58 20.75 10 C 20.75 9.586 20.414 9.25 20 9.25 C 19.586 9.25 19.25 9.586 19.25 10 C 19.25 14.004 16.004 17.25 12 17.25 C 7.996 17.25 4.75 14.004 4.75 10 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-mic-pulse" : "ri-hidden")}
        >
        <g className="ri-mic-body">
          <path d="M 7.25 6 C 7.25 3.377 9.377 1.25 12 1.25 C 14.431 1.25 16.435 3.076 16.716 5.43 L 15.777 5.783 L 15.231 5.919 C 14.446 6.115 13.623 6.084 12.856 5.828 L 12.737 5.788 C 12.344 5.658 11.919 5.87 11.788 6.263 C 11.658 6.656 11.87 7.081 12.263 7.212 L 12.382 7.251 C 13.419 7.597 14.534 7.64 15.594 7.374 L 16.223 7.217 L 16.75 7.02 V 8.506 L 15.806 8.775 L 15.031 8.969 C 14.354 9.138 13.646 9.138 12.969 8.969 L 12.182 8.772 C 11.78 8.672 11.373 8.916 11.272 9.318 C 11.172 9.72 11.416 10.127 11.818 10.228 L 12.605 10.424 C 13.521 10.653 14.479 10.653 15.395 10.424 L 16.194 10.225 L 16.75 10.066 C 16.714 12.659 14.601 14.75 12 14.75 C 9.377 14.75 7.25 12.623 7.25 10 V 6 Z" />
          <path d="M 4 9.25 C 4.414 9.25 4.75 9.586 4.75 10 C 4.75 14.004 7.996 17.25 12 17.25 C 16.004 17.25 19.25 14.004 19.25 10 C 19.25 9.586 19.586 9.25 20 9.25 C 20.414 9.25 20.75 9.586 20.75 10 C 20.75 14.58 17.231 18.338 12.75 18.718 V 20.953 C 12.966 20.981 13.182 21.022 13.395 21.076 L 14.182 21.272 C 14.584 21.373 14.828 21.78 14.728 22.182 C 14.627 22.584 14.22 22.828 13.818 22.728 L 13.031 22.531 C 12.692 22.446 12.346 22.404 12 22.404 C 11.654 22.404 11.308 22.446 10.969 22.531 L 10.182 22.728 C 9.78 22.828 9.373 22.584 9.272 22.182 C 9.172 21.78 9.416 21.373 9.818 21.272 L 10.605 21.076 C 10.818 21.022 11.034 20.981 11.25 20.953 V 18.718 C 6.769 18.338 3.25 14.58 3.25 10 C 3.25 9.586 3.586 9.25 4 9.25 Z" />
        </g>
        <path d="M4.8 6.5C3.5 8 3.5 11 4.8 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="ri-voice-l1" />
        <path d="M2.2 4.5C0.2 7 0.2 12 2.2 14.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="ri-voice-l2" />
        <path d="M19.2 6.5C20.5 8 20.5 11 19.2 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="ri-voice-r1" />
        <path d="M21.8 4.5C23.8 7 23.8 12 21.8 14.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="ri-voice-r2" />
        </svg>
      </span>
    );
  }
);
Multimedia54.displayName = "Multimedia54";
