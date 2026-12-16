"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Messages34.css";

/**
 * `Messages34`
 *
 * - Category: `Messages`
 * - Animation preset: `envelope`
 */
export const Messages34 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Messages34(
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
        <path d="M 15.953 3.309 C 15.183 3.25 14.234 3.25 13.025 3.25 H 11.339 C 10.131 3.25 9.181 3.25 8.411 3.309 C 7.625 3.369 6.97 3.494 6.362 3.773 C 5.356 4.234 4.505 4.975 3.91 5.908 C 3.755 6.151 3.626 6.408 3.517 6.685 C 3.143 7.627 2.971 8.87 2.719 10.679 L 2.698 10.832 C 2.484 12.372 2.317 13.576 2.266 14.546 C 2.215 15.53 2.277 16.351 2.573 17.104 C 3.058 18.335 3.951 19.362 5.104 20.011 C 5.81 20.408 6.614 20.583 7.596 20.667 C 8.564 20.75 9.779 20.75 11.334 20.75 H 13.03 C 14.585 20.75 15.8 20.75 16.768 20.667 C 17.75 20.583 18.555 20.408 19.26 20.011 C 20.413 19.362 21.307 18.335 21.791 17.104 C 22.087 16.351 22.149 15.53 22.098 14.546 C 22.047 13.576 21.88 12.372 21.666 10.832 L 21.641 10.656 C 21.376 8.739 21.197 7.455 20.763 6.484 C 20.673 6.282 20.571 6.091 20.454 5.908 C 19.859 4.975 19.008 4.234 18.002 3.773 C 17.394 3.494 16.739 3.369 15.953 3.309 Z M 6.987 5.137 C 7.37 4.961 7.829 4.858 8.526 4.805 C 9.232 4.751 10.124 4.75 11.37 4.75 H 12.994 C 14.24 4.75 15.132 4.751 15.838 4.805 C 16.535 4.858 16.994 4.961 17.377 5.137 C 18.1 5.468 18.714 5.994 19.152 6.656 L 18.602 7.206 C 16.92 8.888 15.711 10.095 14.668 10.891 C 13.642 11.673 12.866 11.987 12.061 11.987 C 11.255 11.987 10.479 11.673 9.454 10.891 C 8.411 10.095 7.202 8.888 5.52 7.206 L 5.119 6.806 C 5.137 6.775 5.156 6.744 5.175 6.714 C 5.615 6.025 6.244 5.477 6.987 5.137 Z M 19.731 8.198 C 19.876 8.866 20.001 9.748 20.175 11.003 C 20.395 12.586 20.553 13.726 20.6 14.624 C 20.647 15.515 20.578 16.089 20.395 16.555 C 20.037 17.465 19.376 18.224 18.524 18.704 C 18.088 18.949 17.528 19.096 16.64 19.172 C 15.744 19.249 14.593 19.25 12.994 19.25 H 11.37 C 9.772 19.25 8.62 19.249 7.725 19.172 C 6.836 19.096 6.277 18.949 5.84 18.704 C 4.988 18.224 4.327 17.465 3.969 16.555 C 3.786 16.089 3.718 15.515 3.764 14.624 C 3.811 13.726 3.969 12.586 4.189 11.003 C 4.346 9.872 4.463 9.043 4.591 8.399 C 6.18 9.988 7.433 11.235 8.544 12.083 C 9.703 12.967 10.795 13.487 12.061 13.487 C 13.326 13.487 14.419 12.967 15.578 12.083 C 16.71 11.219 17.989 9.94 19.622 8.308 L 19.731 8.198 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-envelope" : "ri-hidden")}
        >
        <path d="M 3.962 7.77 C 3.774 8.536 3.637 9.524 3.446 10.899 C 3.01 14.04 2.792 15.61 3.271 16.83 C 3.692 17.9 4.469 18.793 5.472 19.357 C 6.614 20 8.199 20 11.37 20 H 12.994 C 16.165 20 17.75 20 18.892 19.357 C 19.894 18.793 20.672 17.9 21.093 16.83 C 21.572 15.61 21.354 14.04 20.918 10.899 C 20.711 9.406 20.567 8.368 20.352 7.577 L 19.622 8.308 C 17.989 9.94 16.71 11.219 15.578 12.083 C 14.419 12.967 13.326 13.487 12.061 13.487 C 10.795 13.487 9.703 12.967 8.544 12.083 C 7.411 11.219 6.132 9.94 4.5 8.308 L 3.962 7.77 Z" className="ri-part ri-part-1" />
        <path d="M 4.575 6.261 L 5.52 7.206 C 7.202 8.888 8.411 10.095 9.454 10.891 C 10.479 11.673 11.255 11.987 12.061 11.987 C 12.866 11.987 13.642 11.673 14.668 10.891 C 15.711 10.095 16.92 8.888 18.602 7.206 L 19.691 6.117 C 19.183 5.397 18.493 4.823 17.69 4.455 C 16.698 4 15.463 4 12.994 4 H 11.37 C 8.901 4 7.666 4 6.674 4.455 C 5.818 4.847 5.09 5.474 4.575 6.261 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Messages34.displayName = "Messages34";
