"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security16.css";

/**
 * `Security16`
 *
 * - Category: `Security`
 * - Animation preset: `inner-spin-pop`
 */
export const Security16 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security16(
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
        <path d="M 14.895 10.652 C 15.187 10.359 15.187 9.884 14.895 9.591 C 14.602 9.298 14.127 9.298 13.834 9.591 L 12.243 11.182 L 10.652 9.591 C 10.359 9.298 9.884 9.298 9.591 9.591 C 9.298 9.884 9.298 10.359 9.591 10.652 L 11.182 12.243 L 9.591 13.834 C 9.298 14.127 9.298 14.601 9.591 14.894 C 9.884 15.187 10.359 15.187 10.652 14.894 L 12.243 13.303 L 13.834 14.894 C 14.127 15.187 14.602 15.187 14.895 14.894 C 15.187 14.601 15.187 14.127 14.895 13.834 L 13.304 12.243 L 14.895 10.652 Z" />
        <path d="M 9.563 1.25 C 8.021 1.25 6.771 2.5 6.771 4.042 C 6.771 4.755 6.193 5.333 5.48 5.333 H 5.171 C 3.595 5.333 2.191 6.553 2.276 8.246 C 2.378 10.257 2.825 13.392 4.454 16.361 C 4.91 17.192 5.519 18.009 6.178 18.77 L 6.228 18.828 C 7.175 19.923 7.966 20.836 8.815 21.458 C 9.729 22.127 10.704 22.461 12 22.461 C 13.297 22.461 14.272 22.127 15.185 21.458 C 16.035 20.836 16.825 19.923 17.773 18.828 L 17.822 18.77 C 18.481 18.009 19.09 17.192 19.547 16.361 C 21.23 13.293 21.65 9.827 21.733 7.666 C 21.797 5.98 20.403 4.75 18.818 4.75 H 18.229 C 17.677 4.75 17.229 4.302 17.229 3.75 C 17.229 2.369 16.11 1.25 14.729 1.25 H 9.563 Z M 8.271 4.042 C 8.271 3.328 8.85 2.75 9.563 2.75 H 14.729 C 15.281 2.75 15.729 3.198 15.729 3.75 C 15.729 5.131 16.848 6.25 18.229 6.25 H 18.818 C 19.656 6.25 20.262 6.873 20.234 7.608 C 20.155 9.673 19.752 12.869 18.232 15.639 C 17.843 16.348 17.304 17.077 16.688 17.789 C 15.678 18.956 14.996 19.737 14.299 20.248 C 13.651 20.722 12.989 20.961 12 20.961 C 11.011 20.961 10.349 20.722 9.702 20.248 C 9.005 19.737 8.322 18.956 7.312 17.789 C 6.696 17.077 6.158 16.348 5.769 15.639 C 4.29 12.945 3.87 10.062 3.775 8.171 C 3.738 7.451 4.331 6.833 5.171 6.833 H 5.48 C 7.022 6.833 8.271 5.583 8.271 4.042 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-inner-spin-pop ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 14.895 10.652 C 15.187 10.359 15.187 9.884 14.895 9.591 C 14.602 9.298 14.127 9.298 13.834 9.591 L 12.243 11.182 L 10.652 9.591 C 10.359 9.298 9.884 9.298 9.591 9.591 C 9.298 9.884 9.298 10.359 9.591 10.652 L 11.182 12.243 L 9.591 13.834 C 9.298 14.127 9.298 14.601 9.591 14.894 C 9.884 15.187 10.359 15.187 10.652 14.894 L 12.243 13.303 L 13.834 14.894 C 14.127 15.187 14.602 15.187 14.895 14.894 C 15.187 14.601 15.187 14.127 14.895 13.834 L 13.304 12.243 L 14.895 10.652 Z" fill="black" style={{ transformOrigin: "12.2425px 12.2425px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 6.771 4.042 C 6.771 2.5 8.021 1.25 9.563 1.25 H 14.729 C 16.11 1.25 17.229 2.369 17.229 3.75 C 17.229 4.302 17.677 4.75 18.229 4.75 H 18.818 C 20.403 4.75 21.797 5.98 21.733 7.666 C 21.65 9.827 21.23 13.293 19.547 16.361 C 19.09 17.192 18.481 18.009 17.822 18.77 L 17.773 18.828 C 16.825 19.923 16.035 20.836 15.185 21.458 C 14.272 22.127 13.297 22.461 12 22.461 C 10.704 22.461 9.729 22.127 8.815 21.458 C 7.966 20.836 7.175 19.923 6.228 18.828 L 6.178 18.77 C 5.519 18.009 4.91 17.192 4.454 16.361 C 2.825 13.392 2.378 10.257 2.276 8.246 C 2.191 6.553 3.595 5.333 5.171 5.333 H 5.48 C 6.193 5.333 6.771 4.755 6.771 4.042 Z" className="ri-solid-1" />
        </g>
        </svg>
      </span>
    );
  }
);
Security16.displayName = "Security16";
