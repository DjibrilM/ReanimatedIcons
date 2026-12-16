"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Security17.css";

/**
 * `Security17`
 *
 * - Category: `Security`
 * - Animation preset: `check-draw`
 */
export const Security17 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Security17(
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
        <path d="M 15.584 10.471 C 15.844 10.148 15.793 9.676 15.471 9.416 C 15.148 9.156 14.676 9.207 14.416 9.529 L 12.395 12.038 C 11.98 12.553 11.718 12.876 11.5 13.079 C 11.397 13.175 11.332 13.217 11.294 13.236 C 11.266 13.25 11.256 13.25 11.251 13.25 H 11.249 C 11.244 13.25 11.234 13.25 11.206 13.236 C 11.169 13.217 11.103 13.175 11.001 13.079 C 10.783 12.876 10.521 12.553 10.106 12.038 L 9.584 11.391 C 9.324 11.068 8.852 11.018 8.53 11.278 C 8.207 11.537 8.156 12.01 8.416 12.332 L 8.97 13.02 C 9.343 13.482 9.671 13.89 9.977 14.175 C 10.305 14.482 10.712 14.75 11.25 14.75 C 11.788 14.75 12.196 14.482 12.524 14.175 C 12.829 13.89 13.158 13.482 13.53 13.02 L 15.584 10.471 Z" />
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
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-check-draw ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 15.584 10.471 C 15.844 10.148 15.793 9.676 15.471 9.416 C 15.148 9.156 14.676 9.207 14.416 9.529 L 12.395 12.038 C 11.98 12.553 11.718 12.876 11.5 13.079 C 11.397 13.175 11.332 13.217 11.294 13.236 C 11.266 13.25 11.256 13.25 11.251 13.25 H 11.249 C 11.244 13.25 11.234 13.25 11.206 13.236 C 11.168 13.217 11.103 13.175 11.001 13.079 C 10.783 12.876 10.521 12.553 10.106 12.038 L 9.584 11.391 C 9.324 11.068 8.852 11.018 8.53 11.278 C 8.207 11.537 8.156 12.01 8.416 12.332 L 8.97 13.02 C 9.343 13.482 9.671 13.89 9.977 14.175 C 10.305 14.482 10.712 14.75 11.25 14.75 C 11.788 14.75 12.196 14.482 12.524 14.175 C 12.829 13.89 13.158 13.482 13.53 13.02 L 15.584 10.471 Z" fill="black" style={{ transformOrigin: "12px 11.953px" }} className="ri-cutout ri-cutout-1" />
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
Security17.displayName = "Security17";
