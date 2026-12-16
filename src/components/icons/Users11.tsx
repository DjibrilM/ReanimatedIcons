"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users11.css";

/**
 * `Users11`
 *
 * - Category: `Users`
 * - Animation preset: `users-split`
 */
export const Users11 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users11(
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
        <path d="M 12 4 C 9.929 4 8.25 5.679 8.25 7.75 C 8.25 9.821 9.929 11.5 12 11.5 C 14.071 11.5 15.75 9.821 15.75 7.75 C 15.75 5.679 14.071 4 12 4 Z M 9.75 7.75 C 9.75 6.507 10.757 5.5 12 5.5 C 13.243 5.5 14.25 6.507 14.25 7.75 C 14.25 8.993 13.243 10 12 10 C 10.757 10 9.75 8.993 9.75 7.75 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 9 13 C 6.929 13 5.25 14.679 5.25 16.75 C 5.25 18.821 6.929 20.5 9 20.5 H 15 C 17.071 20.5 18.75 18.821 18.75 16.75 C 18.75 14.679 17.071 13 15 13 H 9 Z M 6.75 16.75 C 6.75 15.507 7.757 14.5 9 14.5 H 15 C 16.243 14.5 17.25 15.507 17.25 16.75 C 17.25 17.993 16.243 19 15 19 H 9 C 7.757 19 6.75 17.993 6.75 16.75 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 7.752 10.389 C 7.594 10.135 7.298 10 7 10 C 5.757 10 4.75 8.993 4.75 7.75 C 4.75 6.507 5.757 5.5 7 5.5 C 7.298 5.5 7.594 5.365 7.752 5.111 C 7.759 5.1 7.766 5.089 7.773 5.078 C 8.036 4.663 7.903 4.076 7.415 4.023 C 7.279 4.008 7.14 4 7 4 C 4.929 4 3.25 5.679 3.25 7.75 C 3.25 9.821 4.929 11.5 7 11.5 C 7.14 11.5 7.279 11.492 7.415 11.477 C 7.903 11.424 8.036 10.837 7.773 10.422 C 7.766 10.411 7.759 10.4 7.752 10.389 Z" />
        <path d="M 4.708 18.317 C 4.595 18.127 4.394 18 4.174 18 H 4 C 2.757 18 1.75 16.993 1.75 15.75 C 1.75 14.507 2.757 13.5 4 13.5 H 4.174 C 4.394 13.5 4.595 13.373 4.708 13.183 C 4.985 12.721 4.685 12 4.146 12 H 4 C 1.929 12 0.25 13.679 0.25 15.75 C 0.25 17.821 1.929 19.5 4 19.5 H 4.146 C 4.685 19.5 4.985 18.779 4.708 18.317 Z" />
        <path d="M 16.227 10.422 C 15.964 10.837 16.097 11.424 16.585 11.477 C 16.721 11.492 16.86 11.5 17 11.5 C 19.071 11.5 20.75 9.821 20.75 7.75 C 20.75 5.679 19.071 4 17 4 C 16.86 4 16.721 4.008 16.585 4.023 C 16.097 4.076 15.964 4.663 16.227 5.078 C 16.234 5.089 16.241 5.1 16.248 5.111 C 16.406 5.365 16.702 5.5 17 5.5 C 18.243 5.5 19.25 6.507 19.25 7.75 C 19.25 8.993 18.243 10 17 10 C 16.702 10 16.406 10.135 16.248 10.389 C 16.241 10.4 16.234 10.411 16.227 10.422 Z" />
        <path d="M 19.292 18.317 C 19.015 18.779 19.315 19.5 19.854 19.5 H 20 C 22.071 19.5 23.75 17.821 23.75 15.75 C 23.75 13.679 22.071 12 20 12 H 19.854 C 19.315 12 19.015 12.721 19.292 13.183 C 19.405 13.373 19.606 13.5 19.826 13.5 H 20 C 21.243 13.5 22.25 14.507 22.25 15.75 C 22.25 16.993 21.243 18 20 18 H 19.826 C 19.606 18 19.405 18.127 19.292 18.317 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-users-split" : "ri-hidden")}
        >
        <path d="M 8.651 11.368 C 7.786 10.508 7.25 9.316 7.25 8 C 7.25 6.684 7.786 5.492 8.651 4.632 C 8.153 4.387 7.592 4.25 7 4.25 C 4.929 4.25 3.25 5.929 3.25 8 C 3.25 10.071 4.929 11.75 7 11.75 C 7.592 11.75 8.153 11.613 8.651 11.368 Z" className="ri-part ri-part-1" />
        <path d="M 8.25 8 C 8.25 5.929 9.929 4.25 12 4.25 C 14.071 4.25 15.75 5.929 15.75 8 C 15.75 10.071 14.071 11.75 12 11.75 C 9.929 11.75 8.25 10.071 8.25 8 Z" className="ri-part ri-part-2" />
        <path d="M 15.349 4.632 C 16.214 5.492 16.75 6.684 16.75 8 C 16.75 9.316 16.214 10.508 15.349 11.368 C 15.847 11.613 16.408 11.75 17 11.75 C 19.071 11.75 20.75 10.071 20.75 8 C 20.75 5.929 19.071 4.25 17 4.25 C 16.408 4.25 15.847 4.387 15.349 4.632 Z" className="ri-part ri-part-3" />
        <path d="M 5.25 17 C 5.25 14.929 6.929 13.25 9 13.25 H 15 C 17.071 13.25 18.75 14.929 18.75 17 C 18.75 19.071 17.071 20.75 15 20.75 H 9 C 6.929 20.75 5.25 19.071 5.25 17 Z" className="ri-part ri-part-4" />
        <path d="M 0.25 16 C 0.25 13.929 1.929 12.25 4 12.25 H 9 C 6.377 12.25 4.25 14.377 4.25 17 C 4.25 18.025 4.575 18.974 5.127 19.75 H 4 C 1.929 19.75 0.25 18.071 0.25 16 Z" className="ri-part ri-part-5" />
        <path d="M 19.75 17 C 19.75 18.025 19.425 18.974 18.873 19.75 H 20 C 22.071 19.75 23.75 18.071 23.75 16 C 23.75 13.929 22.071 12.25 20 12.25 H 15 C 17.623 12.25 19.75 14.377 19.75 17 Z" className="ri-part ri-part-6" />
        </svg>
      </span>
    );
  }
);
Users11.displayName = "Users11";
