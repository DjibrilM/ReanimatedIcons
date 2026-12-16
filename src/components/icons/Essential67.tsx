"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential67.css";

/**
 * `Essential67`
 *
 * - Category: `Essential`
 * - Animation preset: `wifi-signal`
 */
export const Essential67 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential67(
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
        <path d="M 22.43 7.57 C 16.67 1.81 7.33 1.81 1.57 7.57 L 0.47 8.67 C 0.177 8.963 0.177 9.438 0.47 9.731 C 0.763 10.024 1.237 10.024 1.53 9.731 L 2.63 8.631 C 7.805 3.456 16.195 3.456 21.37 8.631 L 22.47 9.731 C 22.763 10.024 23.237 10.024 23.53 9.731 C 23.823 9.438 23.823 8.963 23.53 8.67 L 22.43 7.57 Z" />
        <path d="M 18.83 11.97 C 15.058 8.198 8.942 8.198 5.17 11.97 L 4.47 12.67 C 4.177 12.963 4.177 13.438 4.47 13.731 C 4.763 14.024 5.237 14.024 5.53 13.731 L 6.23 13.031 C 9.417 9.845 14.583 9.845 17.77 13.031 L 18.47 13.731 C 18.763 14.024 19.237 14.024 19.53 13.731 C 19.823 13.438 19.823 12.963 19.53 12.67 L 18.83 11.97 Z" />
        <path d="M 16.13 16.27 C 13.849 13.989 10.151 13.989 7.87 16.27 L 7.47 16.67 C 7.177 16.963 7.177 17.438 7.47 17.731 C 7.763 18.024 8.237 18.024 8.53 17.731 L 8.93 17.331 C 10.626 15.636 13.374 15.636 15.07 17.331 L 15.47 17.731 C 15.763 18.024 16.237 18.024 16.53 17.731 C 16.823 17.438 16.823 16.963 16.53 16.67 L 16.13 16.27 Z" />
        <path d="M 13 21 C 13 21.552 12.552 22 12 22 C 11.448 22 11 21.552 11 21 C 11 20.448 11.448 20 12 20 C 12.552 20 13 20.448 13 21 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-wifi-signal" : "ri-hidden")}
        >
        <path d="M 22.43 7.57 C 16.67 1.81 7.33 1.81 1.57 7.57 L 0.47 8.67 C 0.177 8.963 0.177 9.438 0.47 9.731 C 0.763 10.024 1.237 10.024 1.53 9.731 L 2.63 8.631 C 7.805 3.456 16.195 3.456 21.37 8.631 L 22.47 9.731 C 22.763 10.024 23.237 10.024 23.53 9.731 C 23.823 9.438 23.823 8.963 23.53 8.67 L 22.43 7.57 Z" className="ri-part ri-part-1" />
        <path d="M 18.83 11.97 C 15.058 8.198 8.942 8.198 5.17 11.97 L 4.47 12.67 C 4.177 12.963 4.177 13.438 4.47 13.731 C 4.763 14.024 5.237 14.024 5.53 13.731 L 6.23 13.031 C 9.417 9.845 14.583 9.845 17.77 13.031 L 18.47 13.731 C 18.763 14.024 19.237 14.024 19.53 13.731 C 19.823 13.438 19.823 12.963 19.53 12.67 L 18.83 11.97 Z" className="ri-part ri-part-2" />
        <path d="M 16.13 16.27 C 13.849 13.989 10.151 13.989 7.87 16.27 L 7.47 16.67 C 7.177 16.963 7.177 17.438 7.47 17.731 C 7.763 18.024 8.237 18.024 8.53 17.731 L 8.93 17.331 C 10.626 15.636 13.374 15.636 15.07 17.331 L 15.47 17.731 C 15.763 18.024 16.237 18.024 16.53 17.731 C 16.823 17.438 16.823 16.963 16.53 16.67 L 16.13 16.27 Z" className="ri-part ri-part-3" />
        <path d="M 13 21 C 13 21.552 12.552 22 12 22 C 11.448 22 11 21.552 11 21 C 11 20.448 11.448 20 12 20 C 12.552 20 13 20.448 13 21 Z" className="ri-part ri-part-4" />
        </svg>
      </span>
    );
  }
);
Essential67.displayName = "Essential67";
