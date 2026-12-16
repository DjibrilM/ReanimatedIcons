"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential93.css";

/**
 * `Essential93`
 *
 * - Category: `Essential`
 * - Animation preset: `gear-spin`
 */
export const Essential93 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential93(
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
        <path d="M 12.75 1 C 12.75 0.586 12.414 0.25 12 0.25 C 11.586 0.25 11.25 0.586 11.25 1 V 3 C 11.25 3.414 11.586 3.75 12 3.75 C 12.414 3.75 12.75 3.414 12.75 3 V 1 Z" />
        <path d="M 4.752 3.691 C 4.459 3.399 3.984 3.399 3.691 3.691 C 3.399 3.984 3.399 4.459 3.691 4.752 L 5.106 6.166 C 5.399 6.459 5.873 6.459 6.166 6.166 C 6.459 5.873 6.459 5.399 6.166 5.106 L 4.752 3.691 Z" />
        <path d="M 20.309 4.752 C 20.601 4.459 20.601 3.984 20.309 3.691 C 20.016 3.399 19.541 3.399 19.248 3.691 L 17.834 5.106 C 17.541 5.399 17.541 5.873 17.834 6.166 C 18.127 6.459 18.601 6.459 18.894 6.166 L 20.309 4.752 Z" />
        <path d="M 12 5.25 C 8.272 5.25 5.25 8.272 5.25 12 C 5.25 15.728 8.272 18.75 12 18.75 C 15.728 18.75 18.75 15.728 18.75 12 C 18.75 8.272 15.728 5.25 12 5.25 Z M 6.75 12 C 6.75 9.101 9.101 6.75 12 6.75 C 14.899 6.75 17.25 9.101 17.25 12 C 17.25 14.899 14.899 17.25 12 17.25 C 9.101 17.25 6.75 14.899 6.75 12 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 1 11.25 C 0.586 11.25 0.25 11.586 0.25 12 C 0.25 12.414 0.586 12.75 1 12.75 H 3 C 3.414 12.75 3.75 12.414 3.75 12 C 3.75 11.586 3.414 11.25 3 11.25 H 1 Z" />
        <path d="M 21 11.25 C 20.586 11.25 20.25 11.586 20.25 12 C 20.25 12.414 20.586 12.75 21 12.75 H 23 C 23.414 12.75 23.75 12.414 23.75 12 C 23.75 11.586 23.414 11.25 23 11.25 H 21 Z" />
        <path d="M 6.166 18.894 C 6.459 18.601 6.459 18.127 6.166 17.834 C 5.873 17.541 5.399 17.541 5.106 17.834 L 3.691 19.248 C 3.399 19.541 3.399 20.016 3.691 20.309 C 3.984 20.601 4.459 20.601 4.752 20.309 L 6.166 18.894 Z" />
        <path d="M 18.894 17.834 C 18.601 17.541 18.127 17.541 17.834 17.834 C 17.541 18.127 17.541 18.601 17.834 18.894 L 19.248 20.309 C 19.541 20.601 20.016 20.601 20.309 20.309 C 20.601 20.016 20.601 19.541 20.309 19.248 L 18.894 17.834 Z" />
        <path d="M 12.75 21 C 12.75 20.586 12.414 20.25 12 20.25 C 11.586 20.25 11.25 20.586 11.25 21 V 23 C 11.25 23.414 11.586 23.75 12 23.75 C 12.414 23.75 12.75 23.414 12.75 23 V 21 Z" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-gear-spin" : "ri-hidden")}
        >
        <path d="M 12.75 1 C 12.75 0.586 12.414 0.25 12 0.25 C 11.586 0.25 11.25 0.586 11.25 1 V 3 C 11.25 3.414 11.586 3.75 12 3.75 C 12.414 3.75 12.75 3.414 12.75 3 V 1 Z" className="ri-part ri-part-1" />
        <path d="M 4.752 3.691 C 4.459 3.399 3.984 3.399 3.691 3.691 C 3.399 3.984 3.399 4.459 3.691 4.752 L 5.106 6.166 C 5.399 6.459 5.873 6.459 6.166 6.166 C 6.459 5.873 6.459 5.399 6.166 5.106 L 4.752 3.691 Z" className="ri-part ri-part-2" />
        <path d="M 20.309 4.752 C 20.601 4.459 20.601 3.984 20.309 3.691 C 20.016 3.399 19.541 3.399 19.248 3.691 L 17.834 5.106 C 17.541 5.399 17.541 5.873 17.834 6.166 C 18.127 6.459 18.601 6.459 18.894 6.166 L 20.309 4.752 Z" className="ri-part ri-part-3" />
        <path d="M 12 5.25 C 8.272 5.25 5.25 8.272 5.25 12 C 5.25 15.728 8.272 18.75 12 18.75 C 15.728 18.75 18.75 15.728 18.75 12 C 18.75 8.272 15.728 5.25 12 5.25 Z" className="ri-part ri-part-4" />
        <path d="M 1 11.25 C 0.586 11.25 0.25 11.586 0.25 12 C 0.25 12.414 0.586 12.75 1 12.75 H 3 C 3.414 12.75 3.75 12.414 3.75 12 C 3.75 11.586 3.414 11.25 3 11.25 H 1 Z" className="ri-part ri-part-5" />
        <path d="M 21 11.25 C 20.586 11.25 20.25 11.586 20.25 12 C 20.25 12.414 20.586 12.75 21 12.75 H 23 C 23.414 12.75 23.75 12.414 23.75 12 C 23.75 11.586 23.414 11.25 23 11.25 H 21 Z" className="ri-part ri-part-6" />
        <path d="M 6.166 18.894 C 6.459 18.601 6.459 18.127 6.166 17.834 C 5.873 17.541 5.399 17.541 5.106 17.834 L 3.691 19.248 C 3.399 19.541 3.399 20.016 3.691 20.309 C 3.984 20.601 4.459 20.601 4.752 20.309 L 6.166 18.894 Z" className="ri-part ri-part-7" />
        <path d="M 18.894 17.834 C 18.601 17.541 18.127 17.541 17.834 17.834 C 17.541 18.127 17.541 18.601 17.834 18.894 L 19.248 20.309 C 19.541 20.601 20.016 20.601 20.309 20.309 C 20.601 20.016 20.601 19.541 20.309 19.248 L 18.894 17.834 Z" className="ri-part ri-part-8" />
        <path d="M 12.75 21 C 12.75 20.586 12.414 20.25 12 20.25 C 11.586 20.25 11.25 20.586 11.25 21 V 23 C 11.25 23.414 11.586 23.75 12 23.75 C 12.414 23.75 12.75 23.414 12.75 23 V 21 Z" className="ri-part ri-part-9" />
        </svg>
      </span>
    );
  }
);
Essential93.displayName = "Essential93";
