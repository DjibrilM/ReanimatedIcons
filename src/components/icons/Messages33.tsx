"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Messages33.css";

/**
 * `Messages33`
 *
 * - Category: `Messages`
 * - Animation preset: `envelope`
 */
export const Messages33 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Messages33(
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
        <path d="M 17.464 2.374 C 16.321 2.25 14.882 2.25 13.045 2.25 H 10.955 C 9.118 2.25 7.679 2.25 6.536 2.374 C 5.371 2.5 4.427 2.762 3.62 3.348 C 3.132 3.703 2.703 4.132 2.348 4.62 C 2.186 4.843 2.048 5.078 1.93 5.328 C 1.568 6.094 1.407 6.982 1.328 8.042 C 1.25 9.093 1.25 10.382 1.25 11.972 V 12.045 C 1.25 13.882 1.25 15.321 1.374 16.464 C 1.5 17.629 1.762 18.573 2.348 19.38 C 2.703 19.868 3.132 20.297 3.62 20.652 C 4.427 21.238 5.371 21.5 6.536 21.626 C 7.679 21.75 9.118 21.75 10.955 21.75 H 13.045 C 14.882 21.75 16.321 21.75 17.464 21.626 C 18.629 21.5 19.573 21.238 20.38 20.652 C 20.868 20.297 21.297 19.868 21.652 19.38 C 22.238 18.573 22.5 17.629 22.626 16.464 C 22.75 15.321 22.75 13.882 22.75 12.045 V 11.971 C 22.75 10.371 22.75 9.075 22.67 8.019 C 22.59 6.955 22.425 6.064 22.055 5.295 C 21.94 5.057 21.806 4.833 21.652 4.62 C 21.297 4.132 20.868 3.703 20.38 3.348 C 19.573 2.762 18.629 2.5 17.464 2.374 Z M 4.502 4.562 C 5.01 4.193 5.66 3.977 6.698 3.865 C 7.75 3.751 9.108 3.75 11 3.75 H 13 C 14.892 3.75 16.25 3.751 17.302 3.865 C 18.34 3.977 18.99 4.193 19.498 4.562 C 19.859 4.824 20.176 5.141 20.438 5.501 L 18.541 7.399 C 16.859 9.08 15.65 10.287 14.607 11.083 C 13.582 11.865 12.806 12.179 12 12.179 C 11.194 12.179 10.418 11.865 9.393 11.083 C 8.35 10.287 7.141 9.08 5.459 7.399 L 3.562 5.501 C 3.824 5.141 4.141 4.824 4.502 4.562 Z M 21.037 7.023 C 21.098 7.344 21.143 7.709 21.175 8.132 C 21.25 9.125 21.25 10.365 21.25 12 C 21.25 13.892 21.249 15.25 21.135 16.302 C 21.023 17.34 20.807 17.99 20.438 18.498 C 20.176 18.859 19.859 19.176 19.498 19.438 C 18.99 19.807 18.34 20.023 17.302 20.135 C 16.25 20.249 14.892 20.25 13 20.25 H 11 C 9.108 20.25 7.75 20.249 6.698 20.135 C 5.66 20.023 5.01 19.807 4.502 19.438 C 4.141 19.176 3.824 18.859 3.562 18.498 C 3.193 17.99 2.977 17.34 2.865 16.302 C 2.751 15.25 2.75 13.892 2.75 12 C 2.75 10.376 2.75 9.142 2.824 8.153 C 2.856 7.721 2.901 7.349 2.963 7.023 L 4.439 8.5 C 6.071 10.132 7.351 11.411 8.483 12.275 C 9.642 13.159 10.735 13.679 12 13.679 C 13.265 13.679 14.358 13.159 15.517 12.275 C 16.649 11.411 17.929 10.132 19.561 8.5 L 21.037 7.023 Z" fillRule="evenodd" clipRule="evenodd" />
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
        <path d="M 2.333 6.409 C 2 7.649 2 9.36 2 12 C 2 15.75 2 17.625 2.955 18.939 C 3.263 19.363 3.637 19.737 4.061 20.045 C 5.375 21 7.25 21 11 21 H 13 C 16.75 21 18.625 21 19.939 20.045 C 20.363 19.737 20.737 19.363 21.045 18.939 C 22 17.625 22 15.75 22 12 C 22 9.351 22 7.638 21.663 6.397 L 19.561 8.5 C 17.928 10.132 16.649 11.411 15.517 12.275 C 14.358 13.159 13.265 13.679 12 13.679 C 10.734 13.679 9.642 13.159 8.483 12.275 C 7.35 11.411 6.071 10.132 4.439 8.5 L 2.484 6.545 L 2.333 6.409 Z" className="ri-part ri-part-1" />
        <path d="M 3 5 L 3.109 5.09 L 3.516 5.455 L 5.459 7.399 C 7.141 9.08 8.35 10.287 9.393 11.083 C 10.418 11.865 11.194 12.179 12 12.179 C 12.805 12.179 13.582 11.865 14.607 11.083 C 15.65 10.287 16.859 9.08 18.541 7.399 L 20.849 5.091 L 20.974 4.966 C 20.666 4.541 20.363 4.263 19.939 3.955 C 18.625 3 16.75 3 13 3 H 11 C 7.25 3 5.375 3 4.061 3.955 C 3.637 4.263 3.308 4.576 3 5 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Messages33.displayName = "Messages33";
