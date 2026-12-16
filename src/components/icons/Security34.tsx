"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security34.css";

/**
 * `Security34`
 *
 * - Category: `Security`
 * - Animation preset: `eye-blink`
 */
export const Security34 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security34(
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
        <path d="M 12 8.25 C 9.929 8.25 8.25 9.929 8.25 12 C 8.25 14.071 9.929 15.75 12 15.75 C 14.071 15.75 15.75 14.071 15.75 12 C 15.75 9.929 14.071 8.25 12 8.25 Z M 9.75 12 C 9.75 10.757 10.757 9.75 12 9.75 C 13.243 9.75 14.25 10.757 14.25 12 C 14.25 13.243 13.243 14.25 12 14.25 C 10.757 14.25 9.75 13.243 9.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12 3.25 C 9.859 3.25 7.923 4.309 6.352 5.596 C 4.772 6.889 3.48 8.479 2.611 9.688 L 2.54 9.788 C 2.017 10.514 1.587 11.112 1.587 12 C 1.587 12.888 2.017 13.486 2.54 14.212 L 2.611 14.312 C 3.48 15.521 4.772 17.111 6.352 18.404 C 7.923 19.691 9.859 20.75 12 20.75 C 14.141 20.75 16.077 19.691 17.648 18.404 C 19.228 17.111 20.52 15.521 21.389 14.312 L 21.46 14.212 C 21.983 13.486 22.413 12.888 22.413 12 C 22.413 11.112 21.983 10.514 21.46 9.788 L 21.389 9.688 C 20.52 8.479 19.228 6.889 17.648 5.596 C 16.077 4.309 14.141 3.25 12 3.25 Z M 3.83 10.563 C 4.659 9.408 5.863 7.934 7.302 6.756 C 8.749 5.571 10.354 4.75 12 4.75 C 13.646 4.75 15.251 5.571 16.698 6.756 C 18.137 7.934 19.341 9.408 20.17 10.563 C 20.794 11.432 20.913 11.641 20.913 12 C 20.913 12.359 20.794 12.568 20.17 13.437 C 19.341 14.592 18.137 16.066 16.698 17.244 C 15.251 18.429 13.646 19.25 12 19.25 C 10.354 19.25 8.749 18.429 7.302 17.244 C 5.863 16.066 4.659 14.592 3.83 13.437 C 3.206 12.568 3.087 12.359 3.087 12 C 3.087 11.641 3.206 11.432 3.83 10.563 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-eye-blink" : "ri-hidden")}
        >
        <path d="M 9.75 12 C 9.75 10.757 10.757 9.75 12 9.75 C 13.243 9.75 14.25 10.757 14.25 12 C 14.25 13.243 13.243 14.25 12 14.25 C 10.757 14.25 9.75 13.243 9.75 12 Z" className="ri-part ri-part-1" />
        <path d="M 6.352 5.596 C 7.923 4.309 9.859 3.25 12 3.25 C 14.141 3.25 16.077 4.309 17.648 5.596 C 19.228 6.889 20.52 8.479 21.389 9.688 L 21.46 9.788 C 21.983 10.514 22.413 11.112 22.413 12 C 22.413 12.888 21.983 13.486 21.46 14.212 L 21.389 14.312 C 20.52 15.521 19.228 17.111 17.648 18.404 C 16.077 19.691 14.141 20.75 12 20.75 C 9.859 20.75 7.923 19.691 6.352 18.404 C 4.772 17.111 3.48 15.521 2.611 14.312 L 2.54 14.212 C 2.017 13.486 1.587 12.888 1.587 12 C 1.587 11.112 2.017 10.514 2.54 9.788 L 2.611 9.688 C 3.48 8.479 4.772 6.889 6.352 5.596 Z M 12 8.25 C 9.929 8.25 8.25 9.929 8.25 12 C 8.25 14.071 9.929 15.75 12 15.75 C 14.071 15.75 15.75 14.071 15.75 12 C 15.75 9.929 14.071 8.25 12 8.25 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Security34.displayName = "Security34";
