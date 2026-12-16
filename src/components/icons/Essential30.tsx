"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential30.css";

/**
 * `Essential30`
 *
 * - Category: `Essential`
 * - Animation preset: `water-fill`
 */
export const Essential30 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential30(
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
          className={cn("ri-layer", isActive ? "ri-outline-drain" : "ri-visible")}
        >
        <path d="M 12 1.25 C 9.377 1.25 7.25 3.377 7.25 6 V 6.25 H 4 C 3.586 6.25 3.25 6.586 3.25 7 C 3.25 7.414 3.586 7.75 4 7.75 H 20 C 20.414 7.75 20.75 7.414 20.75 7 C 20.75 6.586 20.414 6.25 20 6.25 H 16.75 V 6 C 16.75 3.377 14.623 1.25 12 1.25 Z M 12 2.75 C 13.795 2.75 15.25 4.205 15.25 6 V 6.25 H 8.75 V 6 C 8.75 4.205 10.205 2.75 12 2.75 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 5.747 8.929 C 5.707 8.517 5.341 8.214 4.929 8.253 C 4.517 8.293 4.214 8.659 4.253 9.071 C 4.348 10.065 4.518 11.29 4.737 12.865 L 5.019 14.888 C 5.288 16.823 5.441 17.92 5.771 18.819 C 6.386 20.492 7.482 21.833 8.892 22.428 C 9.658 22.751 10.534 22.751 11.837 22.75 H 12.163 C 13.466 22.751 14.342 22.751 15.108 22.428 C 16.518 21.833 17.614 20.492 18.229 18.819 C 18.559 17.92 18.712 16.823 18.981 14.888 L 19.263 12.865 C 19.482 11.29 19.652 10.065 19.747 9.071 C 19.786 8.659 19.483 8.293 19.071 8.253 C 18.659 8.214 18.293 8.517 18.253 8.929 C 18.162 9.887 17.996 11.08 17.774 12.676 L 17.512 14.561 C 17.221 16.649 17.088 17.574 16.821 18.302 C 16.305 19.706 15.447 20.657 14.525 21.046 C 14.075 21.236 13.529 21.25 12 21.25 C 10.471 21.25 9.925 21.236 9.475 21.046 C 8.553 20.657 7.695 19.706 7.179 18.302 C 6.912 17.574 6.779 16.649 6.488 14.561 L 6.226 12.676 C 6.004 11.08 5.838 9.887 5.747 8.929 Z" />
        <path d="M 10.75 10 C 10.75 9.586 10.414 9.25 10 9.25 C 9.586 9.25 9.25 9.586 9.25 10 V 18 C 9.25 18.414 9.586 18.75 10 18.75 C 10.414 18.75 10.75 18.414 10.75 18 V 10 Z" />
        <path d="M 14.75 10 C 14.75 9.586 14.414 9.25 14 9.25 C 13.586 9.25 13.25 9.586 13.25 10 V 18 C 13.25 18.414 13.586 18.75 14 18.75 C 14.414 18.75 14.75 18.414 14.75 18 V 10 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-water-fill" : "ri-hidden")}
        >
        <path d="M 18.255 14.665 L 18.517 12.779 C 18.598 12.2 18.672 11.669 18.737 11.183 C 18.872 10.183 18.939 9.684 18.641 9.342 C 18.342 9 17.828 9 16.801 9 H 7.199 C 6.172 9 5.658 9 5.359 9.342 C 5.061 9.684 5.128 10.183 5.263 11.183 C 5.328 11.669 5.402 12.199 5.483 12.779 L 5.745 14.665 C 6.03 16.713 6.173 17.738 6.475 18.56 C 7.04 20.099 8.017 21.245 9.184 21.737 C 9.807 22 10.538 22 12 22 C 13.462 22 14.193 22 14.816 21.737 C 15.983 21.245 16.96 20.099 17.525 18.56 C 17.827 17.738 17.97 16.713 18.255 14.665 Z M 10.75 11 C 10.75 10.586 10.414 10.25 10 10.25 C 9.586 10.25 9.25 10.586 9.25 11 V 19 C 9.25 19.414 9.586 19.75 10 19.75 C 10.414 19.75 10.75 19.414 10.75 19 V 11 Z M 14.75 11 C 14.75 10.586 14.414 10.25 14 10.25 C 13.586 10.25 13.25 10.586 13.25 11 V 19 C 13.25 19.414 13.586 19.75 14 19.75 C 14.414 19.75 14.75 19.414 14.75 19 V 11 Z" fillRule="evenodd" clipRule="evenodd" className="ri-part ri-part-1" />
        <path d="M 12 1.25 C 9.377 1.25 7.25 3.377 7.25 6 V 6.25 H 4 C 3.586 6.25 3.25 6.586 3.25 7 C 3.25 7.414 3.586 7.75 4 7.75 H 20 C 20.414 7.75 20.75 7.414 20.75 7 C 20.75 6.586 20.414 6.25 20 6.25 H 16.75 V 6 C 16.75 3.377 14.623 1.25 12 1.25 Z" className="ri-part ri-part-2" />
        </svg>
      </span>
    );
  }
);
Essential30.displayName = "Essential30";
