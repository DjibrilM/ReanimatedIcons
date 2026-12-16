"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Money1.css";

/**
 * Card (`Money1`)
 *
 * - Category: `Money`
 * - Animation preset: `ticket-tear`
 * - Aliases: CreditCard
 */
export const Money1 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Money1(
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
          className={cn("ri-layer", isActive ? "ri-hidden" : "ri-visible")}
        >
        <path d="M 6.444 3.25 C 3.576 3.25 1.25 5.576 1.25 8.444 C 1.25 9.276 1.727 10.034 2.477 10.394 L 2.964 10.628 C 4.115 11.181 4.115 12.819 2.964 13.372 L 2.477 13.606 C 1.727 13.966 1.25 14.724 1.25 15.556 C 1.25 18.424 3.576 20.75 6.444 20.75 H 17.556 C 20.424 20.75 22.75 18.424 22.75 15.556 C 22.75 14.724 22.273 13.966 21.523 13.606 L 21.036 13.372 C 19.885 12.819 19.885 11.181 21.036 10.628 L 21.523 10.394 C 22.273 10.034 22.75 9.276 22.75 8.444 C 22.75 5.576 20.424 3.25 17.556 3.25 H 6.444 Z M 2.75 8.444 C 2.75 6.404 4.404 4.75 6.444 4.75 H 17.556 C 19.596 4.75 21.25 6.404 21.25 8.444 C 21.25 8.699 21.104 8.932 20.874 9.042 L 20.387 9.276 C 18.101 10.373 18.101 13.627 20.387 14.724 L 20.874 14.958 C 21.104 15.068 21.25 15.301 21.25 15.556 C 21.25 17.596 19.596 19.25 17.556 19.25 H 6.444 C 4.404 19.25 2.75 17.596 2.75 15.556 C 2.75 15.301 2.896 15.068 3.126 14.958 L 3.613 14.724 C 5.899 13.627 5.899 10.373 3.613 9.276 L 3.126 9.042 C 2.896 8.932 2.75 8.699 2.75 8.444 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 14.75 4.75 C 14.75 4.75 14.434 4.75 14.019 4.75 C 13.605 4.75 13.25 4.75 13.25 4.75 V 5.067 C 13.25 5.481 13.586 5.817 14 5.817 C 14.414 5.817 14.75 5.481 14.75 5.067 V 4.75 Z" />
        <path d="M 14.75 8.267 C 14.75 7.852 14.414 7.517 14 7.517 C 13.586 7.517 13.25 7.852 13.25 8.267 V 10.4 C 13.25 10.814 13.586 11.15 14 11.15 C 14.414 11.15 14.75 10.814 14.75 10.4 V 8.267 Z" />
        <path d="M 14.75 13.6 C 14.75 13.186 14.414 12.85 14 12.85 C 13.586 12.85 13.25 13.186 13.25 13.6 V 15.733 C 13.25 16.148 13.586 16.483 14 16.483 C 14.414 16.483 14.75 16.148 14.75 15.733 V 13.6 Z" />
        <path d="M 14.75 18.933 C 14.75 18.519 14.414 18.183 14 18.183 C 13.586 18.183 13.25 18.519 13.25 18.933 V 19.25 H 14 H 14.75 V 18.933 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-ticket-tear ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 14 7.517 C 14.414 7.517 14.75 7.852 14.75 8.267 V 10.4 C 14.75 10.814 14.414 11.15 14 11.15 C 13.586 11.15 13.25 10.814 13.25 10.4 V 8.267 C 13.25 7.852 13.586 7.517 14 7.517 Z" fill="black" style={{ transformOrigin: "14px 9.3335px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 14.75 13.6 C 14.75 13.186 14.414 12.85 14 12.85 C 13.586 12.85 13.25 13.186 13.25 13.6 V 15.733 C 13.25 16.148 13.586 16.483 14 16.483 C 14.414 16.483 14.75 16.148 14.75 15.733 V 13.6 Z" fill="black" style={{ transformOrigin: "14px 14.6665px" }} className="ri-cutout ri-cutout-2" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 13.25 3.25 V 5.067 C 13.25 5.481 13.586 5.817 14 5.817 C 14.414 5.817 14.75 5.481 14.75 5.067 V 3.25 H 17.556 C 20.424 3.25 22.75 5.576 22.75 8.444 C 22.75 9.276 22.273 10.034 21.523 10.394 L 21.036 10.628 C 19.885 11.181 19.885 12.819 21.036 13.372 L 21.523 13.606 C 22.273 13.966 22.75 14.724 22.75 15.556 C 22.75 18.424 20.424 20.75 17.556 20.75 H 14.75 V 18.933 C 14.75 18.519 14.414 18.183 14 18.183 C 13.586 18.183 13.25 18.519 13.25 18.933 V 20.75 H 6.444 C 3.576 20.75 1.25 18.424 1.25 15.556 C 1.25 14.724 1.727 13.966 2.477 13.606 L 2.964 13.372 C 4.115 12.819 4.115 11.181 2.964 10.628 L 2.477 10.394 C 1.727 10.034 1.25 9.276 1.25 8.444 C 1.25 5.576 3.576 3.25 6.444 3.25 H 13.25 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Money1.displayName = "Money1";
