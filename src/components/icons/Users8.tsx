"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Users8.css";

/**
 * `Users8`
 *
 * - Category: `Users`
 * - Animation preset: `user-check`
 */
export const Users8 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Users8(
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
        <path d="M 9 2.25 C 6.377 2.25 4.25 4.377 4.25 7 C 4.25 9.623 6.377 11.75 9 11.75 C 11.623 11.75 13.75 9.623 13.75 7 C 13.75 4.377 11.623 2.25 9 2.25 Z M 5.75 7 C 5.75 5.205 7.205 3.75 9 3.75 C 10.795 3.75 12.25 5.205 12.25 7 C 12.25 8.795 10.795 10.25 9 10.25 C 7.205 10.25 5.75 8.795 5.75 7 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 21.559 14.5 C 21.835 14.192 21.809 13.718 21.5 13.441 C 21.192 13.165 20.718 13.191 20.441 13.5 L 17.072 17.263 C 16.389 18.025 15.93 18.536 15.537 18.867 C 15.162 19.181 14.942 19.25 14.75 19.25 C 14.558 19.25 14.338 19.181 13.963 18.867 C 13.57 18.536 13.111 18.025 12.428 17.263 L 11.559 16.292 C 11.282 15.983 10.808 15.957 10.5 16.234 C 10.191 16.51 10.165 16.984 10.441 17.293 L 11.348 18.305 C 11.983 19.015 12.514 19.608 12.998 20.015 C 13.511 20.446 14.064 20.75 14.75 20.75 C 15.436 20.75 15.989 20.446 16.502 20.015 C 16.986 19.608 17.517 19.015 18.152 18.305 L 21.559 14.5 Z" />
        <path d="M 6 13.25 C 3.377 13.25 1.25 15.377 1.25 18 C 1.25 20.623 3.377 22.75 6 22.75 H 12 C 12.414 22.75 12.75 22.414 12.75 22 C 12.75 21.586 12.414 21.25 12 21.25 H 6 C 4.205 21.25 2.75 19.795 2.75 18 C 2.75 16.205 4.205 14.75 6 14.75 H 12 C 12.414 14.75 12.75 14.414 12.75 14 C 12.75 13.586 12.414 13.25 12 13.25 H 6 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-user-check" : "ri-hidden")}
        >
        <path d="M 4.25 6.75 C 4.25 4.127 6.377 2 9 2 C 11.623 2 13.75 4.127 13.75 6.75 C 13.75 9.373 11.623 11.5 9 11.5 C 6.377 11.5 4.25 9.373 4.25 6.75 Z" className="ri-user-body ri-part-1" />
        <path d="M 1.25 17.75 C 1.25 15.127 3.377 13 6 13 H 12 C 14.037 13 15.775 14.282 16.45 16.084 L 16.141 16.429 C 15.446 17.205 15.056 17.634 14.75 17.895 C 14.444 17.634 14.054 17.205 13.359 16.429 L 12.49 15.458 C 11.753 14.635 10.489 14.566 9.666 15.302 C 8.843 16.039 8.773 17.303 9.51 18.126 L 10.457 19.184 C 11.057 19.854 11.64 20.506 12.194 20.972 C 12.714 21.409 13.372 21.827 14.206 21.958 C 13.547 22.304 12.796 22.5 12 22.5 H 6 C 3.377 22.5 1.25 20.373 1.25 17.75 Z" className="ri-user-body ri-part-2" />
        <path d="M 21.559 14.5 C 21.835 14.192 21.809 13.718 21.5 13.441 C 21.192 13.165 20.718 13.191 20.441 13.5 L 17.072 17.263 C 16.389 18.025 15.93 18.536 15.537 18.867 C 15.162 19.181 14.942 19.25 14.75 19.25 C 14.558 19.25 14.338 19.181 13.963 18.867 C 13.57 18.536 13.111 18.025 12.428 17.263 L 11.559 16.292 C 11.282 15.983 10.808 15.957 10.5 16.234 C 10.191 16.51 10.165 16.984 10.441 17.293 L 11.348 18.305 C 11.983 19.015 12.514 19.608 12.998 20.015 C 13.511 20.446 14.064 20.75 14.75 20.75 C 15.436 20.75 15.989 20.446 16.502 20.015 C 16.986 19.608 17.517 19.015 18.152 18.305 L 21.559 14.5 Z" style={{ transformOrigin: "16px 16.9575px" }} className="ri-badge-part" />
        </svg>
      </span>
    );
  }
);
Users8.displayName = "Users8";
