"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential65.css";

/**
 * `Essential65`
 *
 * - Category: `Essential`
 * - Animation preset: `gift-unwrap`
 */
export const Essential65 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential65(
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
        <path d="M 18.955 3.238 C 19.777 4.059 20.066 5.211 19.824 6.266 C 21.467 6.429 22.75 7.815 22.75 9.5 C 22.75 10.44 22.351 11.287 21.713 11.881 C 21.75 12.475 21.75 13.025 21.75 14.115 V 14.17 C 21.75 15.367 21.75 16.303 21.701 17.058 C 21.651 17.824 21.548 18.458 21.317 19.042 C 20.739 20.504 19.626 21.676 18.212 22.289 C 17.643 22.536 17.027 22.646 16.289 22.698 C 15.565 22.75 14.669 22.75 13.529 22.75 H 10.471 C 9.331 22.75 8.435 22.75 7.711 22.698 C 6.973 22.646 6.357 22.536 5.788 22.289 C 4.374 21.676 3.261 20.504 2.683 19.042 C 2.452 18.458 2.349 17.824 2.299 17.058 C 2.25 16.303 2.25 15.367 2.25 14.17 V 14.143 C 2.25 13.667 2.241 13.284 2.232 12.949 C 2.222 12.527 2.213 12.182 2.228 11.824 C 1.624 11.234 1.25 10.411 1.25 9.5 C 1.25 7.762 2.614 6.343 4.33 6.254 C 4.093 5.203 4.383 4.056 5.202 3.238 C 6.471 1.968 8.529 1.968 9.798 3.238 L 11.919 5.359 C 11.975 5.414 12.028 5.471 12.078 5.53 C 12.129 5.471 12.182 5.414 12.237 5.359 L 14.359 3.238 C 15.628 1.968 17.686 1.968 18.955 3.238 Z M 15.419 4.298 C 16.103 3.615 17.211 3.615 17.894 4.298 C 18.422 4.826 18.542 5.607 18.255 6.25 H 13.468 L 15.419 4.298 Z M 8.737 4.298 L 10.689 6.25 H 5.902 C 5.614 5.607 5.735 4.826 6.263 4.298 C 6.946 3.615 8.054 3.615 8.737 4.298 Z M 2.75 9.5 C 2.75 8.534 3.534 7.75 4.5 7.75 H 11.25 V 11.25 H 4.5 C 3.534 11.25 2.75 10.467 2.75 9.5 Z M 12.75 21 L 12.75 12.75 H 19.5 C 19.756 12.75 20.004 12.721 20.243 12.665 C 20.25 13.034 20.25 13.483 20.25 14.143 C 20.25 15.373 20.25 16.26 20.204 16.96 C 20.159 17.655 20.071 18.113 19.922 18.491 C 19.485 19.596 18.651 20.464 17.615 20.913 C 17.265 21.065 16.839 21.155 16.182 21.202 C 15.518 21.25 14.676 21.25 13.5 21.25 H 12.707 C 12.735 21.172 12.75 21.088 12.75 21 Z M 11.25 21 L 11.25 12.75 H 4.5 C 4.233 12.75 3.974 12.718 3.726 12.657 L 3.73 12.796 C 3.739 13.128 3.75 13.544 3.75 14.143 C 3.75 15.373 3.75 16.26 3.796 16.96 C 3.841 17.655 3.929 18.113 4.078 18.491 C 4.515 19.596 5.349 20.464 6.385 20.913 C 6.735 21.065 7.161 21.155 7.818 21.202 C 8.482 21.25 9.324 21.25 10.5 21.25 H 11.293 C 11.265 21.172 11.25 21.088 11.25 21 Z M 21.25 9.5 C 21.25 8.534 20.466 7.75 19.5 7.75 H 12.75 V 11.25 H 19.5 C 20.466 11.25 21.25 10.467 21.25 9.5 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-gift-unwrap" : "ri-hidden")}
        >
        <path d="M 14.889 3.732 L 12.768 5.854 C 12.448 6.173 12.11 6.593 12 7 C 11.89 6.593 11.709 6.173 11.389 5.854 L 9.268 3.732 C 8.291 2.756 6.709 2.756 5.732 3.732 C 4.852 4.613 4.801 6.023 5.509 7 L 12 7 L 4.5 7 C 3.119 7 2 8.119 2 9.5 C 2 10.181 2.273 10.799 2.715 11.25 H 11.995 L 12 11.25 L 12.005 11.25 H 21.285 C 21.727 10.799 22 10.181 22 9.5 C 22 8.119 20.881 7 19.5 7 L 18.425 7 L 18.683 7 C 19.392 6.023 19.305 4.613 18.425 3.732 C 17.448 2.756 15.865 2.756 14.889 3.732 Z" className="ri-part ri-part-1" />
        <path d="M 2.981 12.836 L 2.978 12.714 H 11.25 V 21.964 H 10.5 C 8.17 21.964 7.005 21.964 6.087 21.566 C 4.861 21.034 3.888 20.014 3.381 18.731 C 3 17.768 3 16.548 3 14.107 C 3 13.572 2.99 13.171 2.981 12.836 Z" className="ri-part ri-part-2" />
        <path d="M 17.913 21.566 C 16.995 21.964 15.83 21.964 13.5 21.964 H 12.75 V 12.714 H 20.994 C 21 13.075 21 13.507 21 14.107 C 21 16.548 21 17.768 20.619 18.731 C 20.112 20.014 19.139 21.034 17.913 21.566 Z" className="ri-part ri-part-3" />
        </svg>
      </span>
    );
  }
);
Essential65.displayName = "Essential65";
