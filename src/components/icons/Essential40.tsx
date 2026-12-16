"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential40.css";

/**
 * `Essential40`
 *
 * - Category: `Essential`
 * - Animation preset: `mute-shake`
 */
export const Essential40 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential40(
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
          className={cn("ri-layer", isActive ? "ri-hidden" : "ri-visible")}
        >
        <path d="M 12.75 8 C 12.75 7.586 12.414 7.25 12 7.25 C 11.586 7.25 11.25 7.586 11.25 8 V 14 C 11.25 14.414 11.586 14.75 12 14.75 C 12.414 14.75 12.75 14.414 12.75 14 V 8 Z" />
        <path d="M 14.339 2.747 C 12.85 2.084 11.15 2.084 9.661 2.747 C 8.73 3.162 7.979 3.956 7.203 5.054 C 6.429 6.15 5.562 7.651 4.443 9.59 L 4.402 9.66 C 3.282 11.599 2.416 13.1 1.854 14.318 C 1.291 15.54 0.979 16.588 1.085 17.601 C 1.256 19.222 2.106 20.694 3.424 21.652 C 4.248 22.251 5.312 22.505 6.652 22.627 C 7.987 22.75 9.72 22.75 11.959 22.75 H 12.041 C 14.28 22.75 16.013 22.75 17.348 22.627 C 18.688 22.505 19.752 22.251 20.576 21.652 C 21.894 20.694 22.744 19.222 22.915 17.601 C 23.021 16.588 22.709 15.54 22.146 14.318 C 21.584 13.1 20.718 11.599 19.598 9.66 L 19.557 9.589 C 18.438 7.651 17.571 6.15 16.797 5.054 C 16.021 3.956 15.27 3.162 14.339 2.747 Z M 10.271 4.117 C 11.372 3.628 12.628 3.628 13.729 4.117 C 14.282 4.364 14.841 4.884 15.572 5.92 C 16.302 6.952 17.135 8.393 18.279 10.375 C 19.423 12.357 20.254 13.798 20.784 14.946 C 21.315 16.098 21.486 16.842 21.423 17.444 C 21.297 18.642 20.669 19.73 19.694 20.438 C 19.204 20.794 18.474 21.018 17.211 21.134 C 15.953 21.249 14.288 21.25 12 21.25 C 9.712 21.25 8.047 21.249 6.789 21.134 C 5.526 21.018 4.796 20.794 4.306 20.438 C 3.331 19.73 2.703 18.642 2.577 17.444 C 2.514 16.842 2.685 16.098 3.216 14.946 C 3.746 13.798 4.577 12.357 5.721 10.375 C 6.866 8.393 7.698 6.952 8.428 5.92 C 9.159 4.884 9.718 4.364 10.271 4.117 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 13 17 C 13 17.552 12.552 18 12 18 C 11.448 18 11 17.552 11 17 C 11 16.448 11.448 16 12 16 C 12.552 16 13 16.448 13 17 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-mute-shake" : "ri-hidden")}
        >
        <path d="M 5.072 10 C 7.345 6.062 8.482 4.093 9.966 3.432 C 11.261 2.856 12.739 2.856 14.034 3.432 C 15.518 4.093 16.655 6.062 18.928 10 C 21.202 13.938 22.339 15.907 22.169 17.523 C 22.021 18.932 21.282 20.212 20.135 21.045 C 18.821 22 16.547 22 12 22 C 7.453 22 5.179 22 3.865 21.045 C 2.719 20.212 1.979 18.932 1.831 17.523 C 1.661 15.907 2.798 13.938 5.072 10 Z M 12 7.25 C 12.414 7.25 12.75 7.586 12.75 8 V 14 C 12.75 14.414 12.414 14.75 12 14.75 C 11.586 14.75 11.25 14.414 11.25 14 V 8 C 11.25 7.586 11.586 7.25 12 7.25 Z M 12 18 C 12.552 18 13 17.552 13 17 C 13 16.448 12.552 16 12 16 C 11.448 16 11 16.448 11 17 C 11 17.552 11.448 18 12 18 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential40.displayName = "Essential40";
