"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/FilesContent78.css";

/**
 * `FilesContent78`
 *
 * - Category: `FilesContent`
 * - Animation preset: `water-fill`
 */
export const FilesContent78 = forwardRef<MotionIconHandle, MotionIconProps>(
  function FilesContent78(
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
        <path d="M 14.023 4.722 L 14.113 4.774 C 14.891 5.224 15.54 5.598 16.015 5.965 C 16.516 6.352 16.914 6.796 17.081 7.418 C 17.248 8.04 17.125 8.624 16.884 9.21 C 16.656 9.765 16.282 10.414 15.832 11.192 L 11.957 17.905 C 11.66 18.42 11.425 18.828 11.068 19.135 C 10.71 19.442 10.272 19.612 9.718 19.828 L 9.568 19.887 C 8.54 20.289 7.693 20.62 6.999 20.782 C 6.273 20.951 5.572 20.973 4.918 20.595 C 4.265 20.218 3.933 19.601 3.717 18.887 C 3.51 18.205 3.373 17.306 3.207 16.214 L 3.183 16.055 C 3.093 15.467 3.022 15.003 3.109 14.54 C 3.12 14.482 3.133 14.425 3.148 14.368 C 3.256 13.973 3.469 13.605 3.73 13.155 L 7.605 6.442 C 8.054 5.664 8.429 5.015 8.796 4.54 C 9.183 4.038 9.627 3.64 10.249 3.474 C 10.871 3.307 11.455 3.43 12.041 3.67 C 12.596 3.899 13.245 4.273 14.023 4.722 Z M 8.503 7.887 L 14.132 11.137 L 10.709 17.066 C 10.336 17.712 10.229 17.877 10.09 17.997 C 9.951 18.116 9.772 18.197 9.077 18.468 C 7.981 18.897 7.234 19.187 6.657 19.321 C 6.1 19.451 5.848 19.4 5.668 19.296 C 5.489 19.193 5.318 19 5.153 18.452 C 4.981 17.886 4.859 17.094 4.681 15.931 C 4.569 15.193 4.549 14.998 4.583 14.817 C 4.617 14.637 4.707 14.462 5.08 13.816 L 8.503 7.887 Z M 15.497 8.64 C 15.365 8.962 15.162 9.341 14.881 9.837 L 9.255 6.588 C 9.543 6.097 9.77 5.732 9.983 5.456 C 10.267 5.088 10.459 4.97 10.637 4.923 C 10.815 4.875 11.04 4.881 11.471 5.058 C 11.921 5.243 12.483 5.566 13.318 6.048 C 14.153 6.53 14.713 6.855 15.098 7.152 C 15.467 7.437 15.585 7.629 15.632 7.807 C 15.68 7.985 15.674 8.209 15.497 8.64 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 12.66 20.251 C 12.66 19.837 12.996 19.501 13.41 19.501 H 19.41 C 19.824 19.501 20.16 19.837 20.16 20.251 C 20.16 20.665 19.824 21.001 19.41 21.001 H 13.41 C 12.996 21.001 12.66 20.665 12.66 20.251 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-water-fill" : "ri-hidden")}
        >
        <path d="M 13.41 19.501 C 12.996 19.501 12.66 19.837 12.66 20.251 C 12.66 20.665 12.996 21.001 13.41 21.001 H 19.41 C 19.824 21.001 20.16 20.665 20.16 20.251 C 20.16 19.837 19.824 19.501 19.41 19.501 H 13.41 Z" className="ri-part ri-part-1" />
        <path d="M 14.204 4.576 L 14.294 4.627 C 15.072 5.077 15.721 5.451 16.196 5.818 C 16.698 6.205 17.096 6.649 17.263 7.271 C 17.429 7.894 17.307 8.477 17.066 9.063 C 16.899 9.47 16.653 9.927 16.357 10.448 L 15.721 10.07 L 15.713 10.066 L 8.788 6.067 L 8.14 5.686 C 8.44 5.174 8.711 4.738 8.977 4.393 C 9.364 3.892 9.808 3.493 10.43 3.327 C 11.052 3.16 11.636 3.283 12.222 3.523 C 12.777 3.752 13.426 4.126 14.204 4.576 Z" className="ri-part ri-part-2" />
        <path d="M 7.389 6.984 L 3.911 13.008 C 3.613 13.523 3.378 13.93 3.29 14.393 C 3.203 14.856 3.274 15.32 3.364 15.908 L 3.389 16.067 C 3.555 17.159 3.692 18.058 3.898 18.74 C 4.115 19.454 4.447 20.071 5.1 20.448 C 5.753 20.826 6.454 20.804 7.18 20.635 C 7.874 20.473 8.722 20.142 9.75 19.74 L 9.9 19.681 C 10.454 19.465 10.892 19.295 11.249 18.988 C 11.606 18.681 11.841 18.273 12.138 17.758 L 15.608 11.748 L 14.959 11.362 L 8.029 7.361 L 7.389 6.984 Z" className="ri-part ri-part-3" />
        </svg>
      </span>
    );
  }
);
FilesContent78.displayName = "FilesContent78";
