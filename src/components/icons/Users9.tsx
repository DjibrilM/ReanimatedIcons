"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users9.css";

/**
 * `Users9`
 *
 * - Category: `Users`
 * - Animation preset: `users-split`
 */
export const Users9 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users9(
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
        <path d="M 14.75 4 C 12.679 4 11 5.679 11 7.75 C 11 9.821 12.679 11.5 14.75 11.5 C 16.821 11.5 18.5 9.821 18.5 7.75 C 18.5 5.679 16.821 4 14.75 4 Z M 12.5 7.75 C 12.5 6.507 13.507 5.5 14.75 5.5 C 15.993 5.5 17 6.507 17 7.75 C 17 8.993 15.993 10 14.75 10 C 13.507 10 12.5 8.993 12.5 7.75 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 11.75 13 C 9.679 13 8 14.679 8 16.75 C 8 18.821 9.679 20.5 11.75 20.5 H 17.75 C 19.821 20.5 21.5 18.821 21.5 16.75 C 21.5 14.679 19.821 13 17.75 13 H 11.75 Z M 9.5 16.75 C 9.5 15.507 10.507 14.5 11.75 14.5 H 17.75 C 18.993 14.5 20 15.507 20 16.75 C 20 17.993 18.993 19 17.75 19 H 11.75 C 10.507 19 9.5 17.993 9.5 16.75 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 10.502 10.389 C 10.344 10.135 10.048 10 9.75 10 C 8.507 10 7.5 8.993 7.5 7.75 C 7.5 6.507 8.507 5.5 9.75 5.5 C 10.048 5.5 10.344 5.365 10.502 5.111 C 10.509 5.1 10.516 5.089 10.523 5.078 C 10.786 4.663 10.653 4.076 10.165 4.023 C 10.029 4.008 9.89 4 9.75 4 C 7.679 4 6 5.679 6 7.75 C 6 9.821 7.679 11.5 9.75 11.5 C 9.89 11.5 10.029 11.492 10.165 11.477 C 10.653 11.424 10.786 10.837 10.523 10.422 C 10.516 10.411 10.509 10.4 10.502 10.389 Z" />
        <path d="M 7.458 18.317 C 7.345 18.127 7.144 18 6.924 18 H 6.75 C 5.507 18 4.5 16.993 4.5 15.75 C 4.5 14.507 5.507 13.5 6.75 13.5 H 6.924 C 7.144 13.5 7.345 13.373 7.458 13.183 C 7.735 12.721 7.435 12 6.896 12 H 6.75 C 4.679 12 3 13.679 3 15.75 C 3 17.821 4.679 19.5 6.75 19.5 H 6.896 C 7.435 19.5 7.735 18.779 7.458 18.317 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-users-split" : "ri-hidden")}
        >
        <path d="M 18.5 7.75 C 18.5 5.679 16.821 4 14.75 4 C 12.679 4 11 5.679 11 7.75 C 11 9.821 12.679 11.5 14.75 11.5 C 16.821 11.5 18.5 9.821 18.5 7.75 Z" className="ri-part ri-part-1" />
        <path d="M 11.401 4.382 C 10.536 5.242 10 6.434 10 7.75 C 10 9.066 10.536 10.258 11.401 11.118 C 10.903 11.363 10.342 11.5 9.75 11.5 C 7.679 11.5 6 9.821 6 7.75 C 6 5.679 7.679 4 9.75 4 C 10.342 4 10.903 4.137 11.401 4.382 Z" className="ri-part ri-part-2" />
        <path d="M 21.5 16.75 C 21.5 14.679 19.821 13 17.75 13 H 11.75 C 9.679 13 8 14.679 8 16.75 C 8 18.821 9.679 20.5 11.75 20.5 H 17.75 C 19.821 20.5 21.5 18.821 21.5 16.75 Z" className="ri-part ri-part-3" />
        <path d="M 7 16.75 C 7 17.775 7.325 18.724 7.877 19.5 H 6.75 C 4.679 19.5 3 17.821 3 15.75 C 3 13.679 4.679 12 6.75 12 H 11.75 C 9.127 12 7 14.127 7 16.75 Z" className="ri-part ri-part-4" />
        </svg>
      </span>
    );
  }
);
Users9.displayName = "Users9";
