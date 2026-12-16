"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential3.css";

/**
 * ShieldCheck (`Essential3`)
 *
 * - Category: `Essential`
 * - Animation preset: `rocket-launch`
 * - Aliases: ShieldDone
 */
export const Essential3 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential3(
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
          className={cn("ri-layer", isActive ? "ri-outline-side-drain" : "ri-visible")}
        >
        <path d="M 21.469 7.364 C 22.08 4.178 19.282 1.38 16.096 1.991 L 6.947 3.746 C 4.958 4.127 3.367 5.633 2.862 7.589 C 1.853 11.495 5.475 15.064 9.364 13.92 C 9.472 13.889 9.571 13.988 9.54 14.096 C 8.396 17.985 11.966 21.607 15.871 20.598 C 17.827 20.093 19.333 18.502 19.714 16.513 L 21.469 7.364 Z M 16.378 3.464 C 18.524 3.053 20.407 4.936 19.996 7.082 L 18.241 16.231 C 17.97 17.646 16.895 18.784 15.496 19.146 C 12.699 19.868 10.169 17.271 10.979 14.519 C 11.345 13.273 10.187 12.115 8.941 12.481 C 6.189 13.291 3.592 10.761 4.314 7.964 C 4.676 6.565 5.814 5.49 7.229 5.219 L 16.378 3.464 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 3.945 16.334 C 4.237 16.041 4.237 15.566 3.945 15.273 C 3.652 14.98 3.177 14.98 2.884 15.273 L 1.47 16.687 C 1.177 16.98 1.177 17.455 1.47 17.748 C 1.763 18.041 2.237 18.041 2.53 17.748 L 3.945 16.334 Z" />
        <path d="M 7.48 17.041 C 7.773 16.748 7.773 16.273 7.48 15.98 C 7.187 15.687 6.712 15.687 6.419 15.98 L 5.005 17.394 C 4.712 17.687 4.712 18.162 5.005 18.455 C 5.298 18.748 5.773 18.748 6.066 18.455 L 7.48 17.041 Z" />
        <path d="M 8.187 20.576 C 8.48 20.283 8.48 19.808 8.187 19.516 C 7.894 19.223 7.419 19.223 7.127 19.516 L 5.712 20.93 C 5.419 21.223 5.419 21.698 5.712 21.99 C 6.005 22.283 6.48 22.283 6.773 21.99 L 8.187 20.576 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-rocket-launch" : "ri-hidden")}
        >
        <path d="M 21.469 7.364 C 22.08 4.177 19.282 1.38 16.096 1.991 L 6.947 3.745 C 4.958 4.127 3.367 5.632 2.862 7.588 C 1.853 11.494 5.475 15.063 9.364 13.92 C 9.472 13.888 9.571 13.988 9.54 14.095 C 8.396 17.984 11.966 21.607 15.871 20.598 C 17.827 20.092 19.333 18.502 19.714 16.513 L 21.469 7.364 Z" className="ri-part ri-part-1" />
        <path d="M 3.945 16.333 C 4.237 16.04 4.237 15.565 3.945 15.272 C 3.652 14.98 3.177 14.98 2.884 15.272 L 1.47 16.687 C 1.177 16.98 1.177 17.454 1.47 17.747 C 1.763 18.04 2.237 18.04 2.53 17.747 L 3.945 16.333 Z" className="ri-part ri-part-2" />
        <path d="M 7.48 15.98 C 7.773 16.272 7.773 16.747 7.48 17.04 L 6.066 18.454 C 5.773 18.747 5.298 18.747 5.005 18.454 C 4.712 18.162 4.712 17.687 5.005 17.394 L 6.419 15.98 C 6.712 15.687 7.187 15.687 7.48 15.98 Z" className="ri-part ri-part-3" />
        <path d="M 8.187 20.576 C 8.48 20.283 8.48 19.808 8.187 19.515 C 7.894 19.222 7.419 19.222 7.127 19.515 L 5.712 20.929 C 5.419 21.222 5.419 21.697 5.712 21.99 C 6.005 22.283 6.48 22.283 6.773 21.99 L 8.187 20.576 Z" className="ri-part ri-part-4" />
        </svg>
      </span>
    );
  }
);
Essential3.displayName = "Essential3";
