"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security18.css";

/**
 * `Security18`
 *
 * - Category: `Security`
 * - Animation preset: `inner-pop`
 */
export const Security18 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security18(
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
        <path d="M 12 7.25 C 10.481 7.25 9.25 8.481 9.25 10 C 9.25 11.259 10.096 12.32 11.25 12.646 V 16 C 11.25 16.414 11.586 16.75 12 16.75 C 12.414 16.75 12.75 16.414 12.75 16 V 12.646 C 13.904 12.32 14.75 11.259 14.75 10 C 14.75 8.481 13.519 7.25 12 7.25 Z M 10.75 10 C 10.75 9.31 11.31 8.75 12 8.75 C 12.69 8.75 13.25 9.31 13.25 10 C 13.25 10.69 12.69 11.25 12 11.25 C 11.31 11.25 10.75 10.69 10.75 10 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 9.563 1.25 C 8.021 1.25 6.771 2.5 6.771 4.042 C 6.771 4.755 6.193 5.333 5.48 5.333 H 5.171 C 3.595 5.333 2.191 6.553 2.276 8.246 C 2.378 10.257 2.824 13.392 4.454 16.361 C 4.91 17.192 5.519 18.009 6.178 18.77 L 6.228 18.828 C 7.175 19.923 7.965 20.836 8.815 21.458 C 9.729 22.127 10.704 22.461 12 22.461 C 13.296 22.461 14.272 22.127 15.185 21.458 C 16.035 20.836 16.825 19.923 17.773 18.828 L 17.822 18.77 C 18.481 18.009 19.09 17.192 19.547 16.361 C 21.23 13.293 21.65 9.827 21.732 7.666 C 21.797 5.98 20.403 4.75 18.818 4.75 H 18.229 C 17.677 4.75 17.229 4.302 17.229 3.75 C 17.229 2.369 16.11 1.25 14.729 1.25 H 9.563 Z M 8.271 4.042 C 8.271 3.328 8.85 2.75 9.563 2.75 H 14.729 C 15.281 2.75 15.729 3.198 15.729 3.75 C 15.729 5.131 16.848 6.25 18.229 6.25 H 18.818 C 19.656 6.25 20.262 6.873 20.234 7.608 C 20.154 9.673 19.752 12.869 18.232 15.639 C 17.843 16.348 17.304 17.077 16.688 17.789 C 15.678 18.956 14.996 19.737 14.299 20.248 C 13.651 20.722 12.989 20.961 12 20.961 C 11.011 20.961 10.349 20.722 9.701 20.248 C 9.004 19.737 8.322 18.956 7.312 17.789 C 6.696 17.077 6.158 16.348 5.769 15.639 C 4.29 12.945 3.87 10.062 3.774 8.171 C 3.738 7.451 4.331 6.833 5.171 6.833 H 5.48 C 7.021 6.833 8.271 5.583 8.271 4.042 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-pop ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 12 7.25 C 10.481 7.25 9.25 8.481 9.25 10 C 9.25 11.259 10.096 12.32 11.25 12.646 V 16 C 11.25 16.414 11.586 16.75 12 16.75 C 12.414 16.75 12.75 16.414 12.75 16 V 12.646 C 13.904 12.32 14.75 11.259 14.75 10 C 14.75 8.481 13.519 7.25 12 7.25 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 6.771 4.042 C 6.771 2.5 8.021 1.25 9.563 1.25 H 14.729 C 16.11 1.25 17.229 2.369 17.229 3.75 C 17.229 4.302 17.677 4.75 18.229 4.75 H 18.818 C 20.403 4.75 21.797 5.98 21.732 7.666 C 21.65 9.827 21.23 13.293 19.547 16.361 C 19.09 17.192 18.481 18.009 17.822 18.77 L 17.773 18.828 C 16.825 19.923 16.035 20.836 15.185 21.458 C 14.272 22.127 13.296 22.461 12 22.461 C 10.704 22.461 9.729 22.127 8.815 21.458 C 7.965 20.836 7.175 19.923 6.228 18.828 L 6.178 18.77 C 5.519 18.009 4.91 17.192 4.454 16.361 C 2.824 13.392 2.378 10.257 2.276 8.246 C 2.191 6.553 3.595 5.333 5.171 5.333 H 5.48 C 6.193 5.333 6.771 4.755 6.771 4.042 Z" className="ri-solid-1" />
        </g>
        <path d="M 10.75 10 C 10.75 9.31 11.31 8.75 12 8.75 C 12.69 8.75 13.25 9.31 13.25 10 C 13.25 10.69 12.69 11.25 12 11.25 C 11.31 11.25 10.75 10.69 10.75 10 Z" style={{ transformOrigin: "12px 10px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        </svg>
      </span>
    );
  }
);
Security18.displayName = "Security18";
