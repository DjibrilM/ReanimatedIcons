"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/FilesContent77.css";

/**
 * `FilesContent77`
 *
 * - Category: `FilesContent`
 * - Animation preset: `text-type`
 */
export const FilesContent77 = forwardRef<MotionIconHandle, MotionIconProps>(
  function FilesContent77(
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
        <path d="M 15.953 4.326 C 15.175 3.876 14.526 3.502 13.971 3.273 C 13.385 3.033 12.802 2.91 12.18 3.077 C 11.557 3.243 11.113 3.642 10.726 4.143 C 10.36 4.618 9.985 5.267 9.536 6.045 L 5.66 12.758 C 5.4 13.208 5.187 13.576 5.079 13.971 C 5.064 14.028 5.051 14.085 5.04 14.143 C 4.952 14.606 5.024 15.07 5.114 15.658 L 5.138 15.817 C 5.304 16.909 5.441 17.808 5.648 18.49 C 5.864 19.204 6.196 19.821 6.849 20.198 C 7.502 20.576 8.203 20.554 8.929 20.385 C 9.623 20.223 10.471 19.892 11.499 19.49 L 11.649 19.431 C 12.203 19.215 12.641 19.045 12.998 18.738 C 13.356 18.431 13.591 18.023 13.887 17.508 L 17.763 10.795 C 18.212 10.017 18.587 9.368 18.815 8.813 C 19.056 8.227 19.178 7.644 19.012 7.021 C 18.845 6.399 18.447 5.955 17.945 5.568 C 17.47 5.201 16.822 4.827 16.043 4.378 L 15.953 4.326 Z M 16.063 10.74 L 10.434 7.49 L 7.01 13.419 C 6.637 14.065 6.548 14.24 6.514 14.42 C 6.48 14.601 6.5 14.796 6.612 15.534 C 6.789 16.697 6.912 17.489 7.083 18.056 C 7.249 18.603 7.42 18.796 7.599 18.899 C 7.778 19.003 8.031 19.054 8.588 18.924 C 9.164 18.79 9.911 18.5 11.008 18.071 C 11.702 17.8 11.882 17.719 12.021 17.6 C 12.16 17.48 12.267 17.315 12.64 16.669 L 16.063 10.74 Z M 16.811 9.44 C 17.092 8.944 17.295 8.565 17.428 8.243 C 17.605 7.812 17.611 7.588 17.563 7.41 C 17.515 7.232 17.398 7.04 17.029 6.755 C 16.643 6.458 16.083 6.133 15.248 5.651 C 14.414 5.169 13.852 4.846 13.401 4.661 C 12.97 4.484 12.746 4.478 12.568 4.526 C 12.39 4.573 12.198 4.691 11.914 5.059 C 11.701 5.335 11.474 5.7 11.185 6.192 L 16.811 9.44 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-text-type" : "ri-hidden")}
        >
        <path d="M 16.204 4.576 L 16.294 4.627 C 17.072 5.077 17.721 5.451 18.196 5.818 C 18.698 6.205 19.096 6.649 19.262 7.271 C 19.429 7.894 19.307 8.477 19.066 9.063 C 18.899 9.47 18.653 9.927 18.357 10.448 L 17.721 10.07 L 17.713 10.066 L 10.788 6.067 L 10.14 5.686 C 10.44 5.174 10.711 4.738 10.977 4.393 C 11.364 3.892 11.808 3.493 12.43 3.327 C 13.052 3.16 13.636 3.283 14.222 3.523 C 14.777 3.752 15.426 4.126 16.204 4.576 Z" className="ri-part ri-part-1" />
        <path d="M 9.389 6.984 L 5.911 13.008 C 5.613 13.523 5.378 13.93 5.29 14.393 C 5.203 14.856 5.274 15.32 5.364 15.908 L 5.389 16.067 C 5.555 17.159 5.692 18.058 5.898 18.74 C 6.114 19.454 6.447 20.071 7.1 20.448 C 7.753 20.826 8.454 20.804 9.18 20.635 C 9.874 20.473 10.722 20.142 11.75 19.74 L 11.899 19.681 C 12.454 19.465 12.892 19.295 13.249 18.988 C 13.606 18.681 13.841 18.273 14.138 17.758 L 17.608 11.748 L 16.959 11.362 L 10.029 7.361 L 9.389 6.984 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
FilesContent77.displayName = "FilesContent77";
