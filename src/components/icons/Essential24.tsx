"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential24.css";

/**
 * `Essential24`
 *
 * - Category: `Essential`
 * - Animation preset: `seal-pop`
 */
export const Essential24 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential24(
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
        <path d="M 16.576 9.48 C 16.841 9.162 16.798 8.689 16.48 8.424 C 16.162 8.159 15.689 8.202 15.424 8.52 L 11.96 12.676 C 11.589 13.121 11.362 13.392 11.174 13.561 C 11.087 13.64 11.036 13.671 11.011 13.683 C 11.006 13.685 11.002 13.687 11 13.688 C 11 13.688 11 13.688 11 13.688 C 10.998 13.687 10.994 13.685 10.989 13.683 C 10.964 13.671 10.913 13.64 10.826 13.561 C 10.638 13.392 10.41 13.121 10.04 12.676 L 8.576 10.92 C 8.311 10.602 7.838 10.559 7.52 10.824 C 7.202 11.089 7.159 11.562 7.424 11.88 L 8.919 13.675 C 9.248 14.069 9.544 14.425 9.82 14.674 C 10.121 14.946 10.5 15.188 11 15.188 C 11.499 15.188 11.879 14.946 12.179 14.674 C 12.456 14.425 12.752 14.069 13.081 13.675 L 16.576 9.48 Z" />
        <path d="M 15.564 2.757 C 14.541 -0.829 9.459 -0.829 8.436 2.757 C 8.109 3.902 6.932 4.581 5.777 4.292 C 2.16 3.385 -0.381 7.786 2.213 10.465 C 3.041 11.321 3.041 12.679 2.213 13.535 C -0.381 16.214 2.16 20.615 5.777 19.709 C 6.932 19.419 8.109 20.098 8.436 21.244 C 9.459 24.83 14.541 24.83 15.564 21.244 C 15.891 20.098 17.068 19.419 18.223 19.709 C 21.84 20.615 24.381 16.214 21.787 13.535 C 20.959 12.679 20.959 11.321 21.787 10.465 C 24.381 7.786 21.84 3.385 18.223 4.292 C 17.068 4.581 15.891 3.902 15.564 2.757 Z M 9.878 3.168 C 10.487 1.034 13.513 1.034 14.122 3.168 C 14.671 5.092 16.647 6.233 18.588 5.747 C 20.741 5.207 22.254 7.827 20.709 9.422 C 19.318 10.859 19.318 13.141 20.709 14.578 C 22.254 16.173 20.741 18.794 18.588 18.254 C 16.647 17.767 14.671 18.908 14.122 20.832 C 13.513 22.967 10.487 22.967 9.878 20.832 C 9.329 18.908 7.353 17.767 5.412 18.254 C 3.259 18.794 1.746 16.173 3.29 14.578 C 4.682 13.141 4.682 10.859 3.29 9.422 C 1.746 7.827 3.259 5.207 5.412 5.747 C 7.353 6.233 9.329 5.092 9.878 3.168 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-seal-pop" : "ri-hidden")}
        >
        <path d="M 8.436 2.757 C 9.459 -0.829 14.541 -0.829 15.564 2.757 C 15.891 3.902 17.068 4.581 18.223 4.292 C 21.84 3.385 24.381 7.786 21.787 10.465 C 20.959 11.321 20.959 12.679 21.787 13.535 C 24.381 16.214 21.84 20.615 18.223 19.709 C 17.068 19.419 15.891 20.098 15.564 21.244 C 14.541 24.83 9.459 24.83 8.436 21.244 C 8.109 20.098 6.932 19.419 5.777 19.709 C 2.16 20.615 -0.381 16.214 2.213 13.535 C 3.041 12.679 3.041 11.321 2.213 10.465 C -0.381 7.786 2.16 3.385 5.777 4.292 C 6.932 4.581 8.109 3.902 8.436 2.757 Z M 16.576 9.48 C 16.841 9.162 16.798 8.689 16.48 8.424 C 16.162 8.159 15.689 8.202 15.424 8.52 L 11.96 12.676 C 11.589 13.121 11.362 13.392 11.174 13.561 C 11.087 13.64 11.036 13.671 11.011 13.683 C 11.006 13.685 11.002 13.687 11 13.688 C 10.998 13.687 10.994 13.685 10.989 13.683 C 10.964 13.671 10.913 13.64 10.826 13.561 C 10.638 13.392 10.411 13.121 10.04 12.676 L 8.576 10.92 C 8.311 10.602 7.838 10.559 7.52 10.824 C 7.202 11.089 7.159 11.562 7.424 11.88 L 8.919 13.675 C 9.248 14.069 9.544 14.425 9.821 14.674 C 10.121 14.946 10.501 15.188 11 15.188 C 11.499 15.188 11.879 14.946 12.179 14.674 C 12.456 14.425 12.752 14.069 13.081 13.675 L 16.576 9.48 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        </svg>
      </span>
    );
  }
);
Essential24.displayName = "Essential24";
