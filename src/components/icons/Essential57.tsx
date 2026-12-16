"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential57.css";

/**
 * `Essential57`
 *
 * - Category: `Essential`
 * - Animation preset: `snake-wave`
 */
export const Essential57 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential57(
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
  const uid = useId().replace(/:/g, "");
  const maskId = `ri-m-${uid}-${keyCount}`;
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
        <path d="M 15 3.75 C 15.414 3.75 15.75 3.414 15.75 3 C 15.75 2.586 15.414 2.25 15 2.25 L 11.955 2.25 C 10.118 2.25 8.679 2.25 7.536 2.374 C 6.371 2.5 5.427 2.762 4.62 3.348 C 4.132 3.703 3.703 4.132 3.348 4.62 C 2.762 5.427 2.5 6.371 2.374 7.536 C 2.25 8.679 2.25 10.118 2.25 11.955 V 12.045 C 2.25 13.882 2.25 15.321 2.374 16.464 C 2.5 17.629 2.762 18.573 3.348 19.38 C 3.703 19.868 4.132 20.297 4.62 20.652 C 5.427 21.238 6.371 21.5 7.536 21.626 C 8.679 21.75 10.118 21.75 11.955 21.75 H 12.045 C 13.882 21.75 15.321 21.75 16.464 21.626 C 17.629 21.5 18.573 21.238 19.38 20.652 C 19.868 20.297 20.297 19.868 20.652 19.38 C 21.238 18.573 21.5 17.629 21.626 16.464 C 21.75 15.321 21.75 13.882 21.75 12.045 V 9 C 21.75 8.586 21.414 8.25 21 8.25 C 20.586 8.25 20.25 8.586 20.25 9 V 12 C 20.25 13.892 20.249 15.25 20.135 16.302 C 20.023 17.34 19.807 17.99 19.438 18.498 C 19.176 18.859 18.859 19.176 18.498 19.438 C 17.99 19.807 17.34 20.023 16.302 20.135 C 15.25 20.249 13.892 20.25 12 20.25 C 10.108 20.25 8.75 20.249 7.698 20.135 C 6.66 20.023 6.01 19.807 5.502 19.438 C 5.141 19.176 4.824 18.859 4.562 18.498 C 4.193 17.99 3.977 17.34 3.865 16.302 C 3.751 15.25 3.75 13.892 3.75 12 C 3.75 10.108 3.751 8.75 3.865 7.698 C 3.977 6.66 4.193 6.01 4.562 5.502 C 4.824 5.141 5.141 4.824 5.502 4.562 C 6.01 4.193 6.66 3.977 7.698 3.865 C 8.75 3.751 10.108 3.75 12 3.75 H 15 Z" />
        <path d="M 6.327 14.527 C 6.144 14.899 6.298 15.348 6.67 15.53 C 7.042 15.713 7.491 15.559 7.673 15.187 L 9.134 12.21 C 9.586 11.288 10.917 11.333 11.306 12.284 C 12.185 14.433 15.19 14.535 16.213 12.45 L 17.673 9.473 C 17.856 9.101 17.702 8.652 17.33 8.47 C 16.958 8.287 16.509 8.441 16.327 8.813 L 14.866 11.79 C 14.414 12.712 13.083 12.667 12.694 11.716 C 11.815 9.567 8.81 9.465 7.787 11.55 L 6.327 14.527 Z" />
        <path d="M 17.5 4 C 17.5 5.381 18.619 6.5 20 6.5 C 21.381 6.5 22.5 5.381 22.5 4 C 22.5 2.619 21.381 1.5 20 1.5 C 18.619 1.5 17.5 2.619 17.5 4 Z M 19 4 C 19 4.552 19.448 5 20 5 C 20.552 5 21 4.552 21 4 C 21 3.448 20.552 3 20 3 C 19.448 3 19 3.448 19 4 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-snake-wave ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 17.33 8.47 C 17.702 8.652 17.856 9.101 17.673 9.473 L 16.213 12.45 C 15.19 14.535 12.185 14.433 11.306 12.284 C 10.917 11.333 9.586 11.288 9.134 12.21 L 7.673 15.187 C 7.491 15.559 7.042 15.713 6.67 15.53 C 6.298 15.348 6.144 14.899 6.327 14.527 L 7.787 11.55 C 8.81 9.465 11.815 9.567 12.694 11.716 C 13.083 12.667 14.414 12.712 14.866 11.79 L 16.327 8.813 C 16.509 8.441 16.958 8.287 17.33 8.47 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 20 7 C 18.343 7 17 5.657 17 4 C 17 3.46 17.143 2.954 17.392 2.516 C 17.099 2.455 16.79 2.409 16.464 2.374 C 15.321 2.25 13.882 2.25 12.045 2.25 H 11.955 C 10.118 2.25 8.679 2.25 7.536 2.374 C 6.371 2.5 5.427 2.762 4.62 3.348 C 4.132 3.703 3.703 4.132 3.348 4.62 C 2.762 5.427 2.5 6.371 2.374 7.536 C 2.25 8.679 2.25 10.118 2.25 11.955 V 12.045 C 2.25 13.882 2.25 15.321 2.374 16.464 C 2.5 17.629 2.762 18.573 3.348 19.38 C 3.703 19.868 4.132 20.297 4.62 20.652 C 5.427 21.238 6.371 21.5 7.536 21.626 C 8.679 21.75 10.118 21.75 11.955 21.75 H 12.045 C 13.882 21.75 15.321 21.75 16.464 21.626 C 17.629 21.5 18.573 21.238 19.38 20.652 C 19.868 20.297 20.297 19.868 20.652 19.38 C 21.238 18.573 21.5 17.629 21.626 16.464 C 21.75 15.321 21.75 13.882 21.75 12.045 V 11.955 C 21.75 10.118 21.75 8.679 21.626 7.536 C 21.591 7.21 21.545 6.901 21.484 6.608 C 21.046 6.857 20.54 7 20 7 Z" className="ri-solid-1" />
        </g>
        <path d="M 18 4 C 18 5.105 18.895 6 20 6 C 21.105 6 22 5.105 22 4 C 22 2.895 21.105 2 20 2 C 18.895 2 18 2.895 18 4 Z" style={{ transformOrigin: "20px 4px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Essential57.displayName = "Essential57";
