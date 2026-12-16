"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential35.css";

/**
 * `Essential35`
 *
 * - Category: `Essential`
 * - Animation preset: `battery-charge`
 */
export const Essential35 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential35(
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
        <path d="M 5.665 9.329 C 6.035 9.144 6.486 9.294 6.671 9.665 L 6.776 9.876 C 7.445 11.213 7.445 12.787 6.776 14.124 L 6.671 14.335 C 6.486 14.706 6.035 14.856 5.665 14.671 C 5.294 14.486 5.144 14.035 5.329 13.665 L 5.435 13.453 C 5.892 12.538 5.892 11.462 5.435 10.547 L 5.329 10.335 C 5.144 9.965 5.294 9.514 5.665 9.329 Z" />
        <path d="M 9.665 9.329 C 10.035 9.144 10.486 9.294 10.671 9.665 L 10.776 9.876 C 11.445 11.213 11.445 12.787 10.776 14.124 L 10.671 14.335 C 10.486 14.706 10.035 14.856 9.665 14.671 C 9.294 14.486 9.144 14.035 9.329 13.665 L 9.435 13.453 C 9.892 12.538 9.892 11.462 9.435 10.547 L 9.329 10.335 C 9.144 9.965 9.294 9.514 9.665 9.329 Z" />
        <path d="M 7.919 5.25 C 7.946 5.25 7.973 5.25 8 5.25 H 12 C 12.027 5.25 12.054 5.25 12.081 5.25 C 12.933 5.25 13.452 5.25 13.9 5.321 C 15.698 5.606 17.213 6.714 18.05 8.25 H 19 C 20.519 8.25 21.75 9.481 21.75 11 V 13 C 21.75 14.519 20.519 15.75 19 15.75 H 18.05 C 17.213 17.286 15.698 18.394 13.9 18.679 C 13.452 18.75 12.933 18.75 12.081 18.75 H 7.919 C 7.067 18.75 6.548 18.75 6.101 18.679 C 3.64 18.29 1.71 16.36 1.321 13.9 C 1.25 13.452 1.25 12.933 1.25 12.081 C 1.25 12.054 1.25 12.027 1.25 12 C 1.25 11.973 1.25 11.946 1.25 11.919 C 1.25 11.067 1.25 10.548 1.321 10.101 C 1.71 7.64 3.64 5.71 6.101 5.321 C 6.548 5.25 7.067 5.25 7.919 5.25 Z M 18.613 14.25 H 19 C 19.69 14.25 20.25 13.69 20.25 13 V 11 C 20.25 10.31 19.69 9.75 19 9.75 H 18.613 C 18.638 9.866 18.661 9.982 18.679 10.101 C 18.75 10.548 18.75 11.067 18.75 11.919 V 12.081 C 18.75 12.933 18.75 13.452 18.679 13.9 C 18.661 14.018 18.638 14.134 18.613 14.25 Z M 8 6.75 C 7.042 6.75 6.651 6.752 6.335 6.802 C 4.517 7.09 3.09 8.517 2.802 10.335 C 2.752 10.651 2.75 11.042 2.75 12 C 2.75 12.958 2.752 13.349 2.802 13.665 C 3.09 15.483 4.517 16.91 6.335 17.198 C 6.651 17.248 7.042 17.25 8 17.25 H 12 C 12.958 17.25 13.349 17.248 13.665 17.198 C 15.12 16.967 16.325 16.007 16.896 14.7 C 17.037 14.375 17.14 14.028 17.198 13.665 C 17.248 13.349 17.25 12.958 17.25 12 C 17.25 11.042 17.248 10.651 17.198 10.335 C 17.14 9.972 17.037 9.625 16.896 9.3 C 16.325 7.993 15.12 7.033 13.665 6.802 C 13.349 6.752 12.958 6.75 12 6.75 H 8 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-battery-charge ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 6.671 9.665 C 6.486 9.294 6.035 9.144 5.665 9.329 C 5.294 9.514 5.144 9.965 5.329 10.335 L 5.435 10.547 C 5.892 11.462 5.892 12.538 5.435 13.453 L 5.329 13.665 C 5.144 14.035 5.294 14.486 5.665 14.671 C 6.035 14.856 6.486 14.706 6.671 14.335 L 6.776 14.124 C 7.445 12.787 7.445 11.213 6.776 9.876 L 6.671 9.665 Z" fill="black" style={{ transformOrigin: "6.2945px 12px" }} className="ri-cutout ri-cutout-1" />
            <path d="M 10.671 9.665 C 10.486 9.294 10.035 9.144 9.665 9.329 C 9.294 9.514 9.144 9.965 9.329 10.335 L 9.435 10.547 C 9.892 11.462 9.892 12.538 9.435 13.453 L 9.329 13.665 C 9.144 14.035 9.294 14.486 9.665 14.671 C 10.035 14.856 10.486 14.706 10.671 14.335 L 10.776 14.124 C 11.445 12.787 11.445 11.213 10.776 9.876 L 10.671 9.665 Z" fill="black" style={{ transformOrigin: "10.2945px 12px" }} className="ri-cutout ri-cutout-2" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 8 6 H 12 C 12.929 6 13.394 6 13.782 6.062 C 15.495 6.333 16.912 7.462 17.583 9 H 19 C 20.105 9 21 9.895 21 11 V 13 C 21 14.105 20.105 15 19 15 H 17.583 C 16.912 16.538 15.495 17.667 13.782 17.938 C 13.394 18 12.929 18 12 18 H 8 C 7.071 18 6.606 18 6.218 17.938 C 4.078 17.6 2.4 15.922 2.062 13.782 C 2 13.394 2 12.929 2 12 C 2 11.071 2 10.606 2.062 10.218 C 2.4 8.078 4.078 6.4 6.218 6.062 C 6.606 6 7.071 6 8 6 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Essential35.displayName = "Essential35";
