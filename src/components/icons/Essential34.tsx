"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential34.css";

/**
 * `Essential34`
 *
 * - Category: `Essential`
 * - Animation preset: `battery-charge`
 */
export const Essential34 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential34(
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
        <path d="M 6.665 9.329 C 7.035 9.144 7.486 9.294 7.671 9.665 L 7.776 9.876 C 8.445 11.213 8.445 12.787 7.776 14.124 L 7.671 14.335 C 7.486 14.706 7.035 14.856 6.665 14.671 C 6.294 14.486 6.144 14.035 6.329 13.665 L 6.435 13.453 C 6.892 12.538 6.892 11.462 6.435 10.547 L 6.329 10.335 C 6.144 9.965 6.294 9.514 6.665 9.329 Z" />
        <path d="M 10.665 9.329 C 11.035 9.144 11.486 9.294 11.671 9.665 L 11.776 9.876 C 12.445 11.213 12.445 12.787 11.776 14.124 L 11.671 14.335 C 11.486 14.706 11.035 14.856 10.665 14.671 C 10.294 14.486 10.144 14.035 10.329 13.665 L 10.435 13.453 C 10.892 12.538 10.892 11.462 10.435 10.547 L 10.329 10.335 C 10.144 9.965 10.294 9.514 10.665 9.329 Z" />
        <path d="M 14.665 9.329 C 15.035 9.144 15.486 9.294 15.671 9.665 L 15.776 9.876 C 16.445 11.213 16.445 12.787 15.776 14.124 L 15.671 14.335 C 15.486 14.706 15.035 14.856 14.665 14.671 C 14.294 14.486 14.144 14.035 14.329 13.665 L 14.435 13.453 C 14.892 12.538 14.892 11.462 14.435 10.547 L 14.329 10.335 C 14.144 9.965 14.294 9.514 14.665 9.329 Z" />
        <path d="M 8.919 5.25 C 8.946 5.25 8.973 5.25 9 5.25 H 13 C 13.027 5.25 13.054 5.25 13.081 5.25 C 13.933 5.25 14.452 5.25 14.9 5.321 C 16.698 5.606 18.213 6.714 19.05 8.25 H 20 C 21.519 8.25 22.75 9.481 22.75 11 V 13 C 22.75 14.519 21.519 15.75 20 15.75 H 19.05 C 18.213 17.286 16.698 18.394 14.9 18.679 C 14.452 18.75 13.933 18.75 13.081 18.75 H 8.919 C 8.067 18.75 7.548 18.75 7.1 18.679 C 4.64 18.29 2.71 16.36 2.321 13.9 C 2.25 13.452 2.25 12.933 2.25 12.081 C 2.25 12.054 2.25 12.027 2.25 12 C 2.25 11.973 2.25 11.946 2.25 11.919 C 2.25 11.067 2.25 10.548 2.321 10.101 C 2.71 7.64 4.64 5.71 7.1 5.321 C 7.548 5.25 8.067 5.25 8.919 5.25 Z M 19.613 14.25 H 20 C 20.69 14.25 21.25 13.69 21.25 13 V 11 C 21.25 10.31 20.69 9.75 20 9.75 H 19.613 C 19.638 9.866 19.66 9.982 19.679 10.101 C 19.75 10.548 19.75 11.067 19.75 11.919 V 12.081 C 19.75 12.933 19.75 13.452 19.679 13.9 C 19.66 14.018 19.638 14.134 19.613 14.25 Z M 9 6.75 C 8.042 6.75 7.651 6.752 7.335 6.802 C 5.517 7.09 4.09 8.517 3.802 10.335 C 3.752 10.651 3.75 11.042 3.75 12 C 3.75 12.958 3.752 13.349 3.802 13.665 C 4.09 15.483 5.517 16.91 7.335 17.198 C 7.651 17.248 8.042 17.25 9 17.25 H 13 C 13.958 17.25 14.349 17.248 14.665 17.198 C 16.12 16.967 17.325 16.007 17.896 14.7 C 18.037 14.375 18.14 14.028 18.198 13.665 C 18.248 13.349 18.25 12.958 18.25 12 C 18.25 11.042 18.248 10.651 18.198 10.335 C 18.14 9.972 18.037 9.625 17.896 9.3 C 17.325 7.993 16.12 7.033 14.665 6.802 C 14.349 6.752 13.958 6.75 13 6.75 H 9 Z" fillRule="evenodd" clipRule="evenodd" />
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
            <path d="M 9.665 9.329 C 10.035 9.144 10.486 9.294 10.671 9.665 L 10.776 9.876 C 11.445 11.213 11.445 12.787 10.776 14.124 L 10.671 14.335 C 10.486 14.706 10.035 14.856 9.665 14.671 C 9.294 14.486 9.144 14.035 9.329 13.665 L 9.435 13.453 C 9.892 12.538 9.892 11.462 9.435 10.547 L 9.329 10.335 C 9.144 9.965 9.294 9.514 9.665 9.329 Z" fill="black" style={{ transformOrigin: "10.2945px 12px" }} className="ri-cutout ri-cutout-2" />
            <path d="M 14.671 9.665 C 14.486 9.294 14.035 9.144 13.665 9.329 C 13.294 9.514 13.144 9.965 13.329 10.335 L 13.435 10.547 C 13.892 11.462 13.892 12.538 13.435 13.453 L 13.329 13.665 C 13.144 14.035 13.294 14.486 13.665 14.671 C 14.035 14.856 14.486 14.706 14.671 14.335 L 14.776 14.124 C 15.445 12.787 15.445 11.213 14.776 9.876 L 14.671 9.665 Z" fill="black" style={{ transformOrigin: "14.2945px 12px" }} className="ri-cutout ri-cutout-3" />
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
Essential34.displayName = "Essential34";
