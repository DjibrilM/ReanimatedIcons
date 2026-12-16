"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users10.css";

/**
 * `Users10`
 *
 * - Category: `Users`
 * - Animation preset: `users-split`
 */
export const Users10 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users10(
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
        <path d="M 9.25 4 C 11.321 4 13 5.679 13 7.75 C 13 9.821 11.321 11.5 9.25 11.5 C 7.179 11.5 5.5 9.821 5.5 7.75 C 5.5 5.679 7.179 4 9.25 4 Z M 11.5 7.75 C 11.5 6.507 10.493 5.5 9.25 5.5 C 8.007 5.5 7 6.507 7 7.75 C 7 8.993 8.007 10 9.25 10 C 10.493 10 11.5 8.993 11.5 7.75 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12.25 13 C 14.321 13 16 14.679 16 16.75 C 16 18.821 14.321 20.5 12.25 20.5 H 6.25 C 4.179 20.5 2.5 18.821 2.5 16.75 C 2.5 14.679 4.179 13 6.25 13 H 12.25 Z M 14.5 16.75 C 14.5 15.507 13.493 14.5 12.25 14.5 H 6.25 C 5.007 14.5 4 15.507 4 16.75 C 4 17.993 5.007 19 6.25 19 H 12.25 C 13.493 19 14.5 17.993 14.5 16.75 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 13.498 10.389 C 13.656 10.135 13.952 10 14.25 10 C 15.493 10 16.5 8.993 16.5 7.75 C 16.5 6.507 15.493 5.5 14.25 5.5 C 13.952 5.5 13.656 5.365 13.498 5.111 C 13.491 5.1 13.484 5.089 13.477 5.078 C 13.214 4.663 13.347 4.076 13.835 4.023 C 13.971 4.008 14.11 4 14.25 4 C 16.321 4 18 5.679 18 7.75 C 18 9.821 16.321 11.5 14.25 11.5 C 14.11 11.5 13.971 11.492 13.835 11.477 C 13.347 11.424 13.214 10.837 13.477 10.422 C 13.484 10.411 13.491 10.4 13.498 10.389 Z" />
        <path d="M 16.542 18.317 C 16.655 18.127 16.856 18 17.076 18 H 17.25 C 18.493 18 19.5 16.993 19.5 15.75 C 19.5 14.507 18.493 13.5 17.25 13.5 H 17.076 C 16.856 13.5 16.655 13.373 16.542 13.183 C 16.265 12.721 16.565 12 17.104 12 H 17.25 C 19.321 12 21 13.679 21 15.75 C 21 17.821 19.321 19.5 17.25 19.5 H 17.104 C 16.565 19.5 16.265 18.779 16.542 18.317 Z" />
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
        <path d="M 6 7.75 C 6 5.679 7.679 4 9.75 4 C 11.821 4 13.5 5.679 13.5 7.75 C 13.5 9.821 11.821 11.5 9.75 11.5 C 7.679 11.5 6 9.821 6 7.75 Z" className="ri-part ri-part-1" />
        <path d="M 13.099 4.382 C 13.964 5.242 14.5 6.434 14.5 7.75 C 14.5 9.066 13.964 10.258 13.099 11.118 C 13.597 11.363 14.158 11.5 14.75 11.5 C 16.821 11.5 18.5 9.821 18.5 7.75 C 18.5 5.679 16.821 4 14.75 4 C 14.158 4 13.597 4.137 13.099 4.382 Z" className="ri-part ri-part-2" />
        <path d="M 3 16.75 C 3 14.679 4.679 13 6.75 13 H 12.75 C 14.821 13 16.5 14.679 16.5 16.75 C 16.5 18.821 14.821 20.5 12.75 20.5 H 6.75 C 4.679 20.5 3 18.821 3 16.75 Z" className="ri-part ri-part-3" />
        <path d="M 17.5 16.75 C 17.5 17.775 17.175 18.724 16.623 19.5 H 17.75 C 19.821 19.5 21.5 17.821 21.5 15.75 C 21.5 13.679 19.821 12 17.75 12 H 12.75 C 15.373 12 17.5 14.127 17.5 16.75 Z" className="ri-part ri-part-4" />
        </svg>
      </span>
    );
  }
);
Users10.displayName = "Users10";
