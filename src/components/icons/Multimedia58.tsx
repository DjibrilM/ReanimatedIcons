"use client";

import React, { forwardRef } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Multimedia58.css";

/**
 * `Multimedia58`
 *
 * - Category: `Multimedia`
 * - Animation preset: `mic-pulse`
 */
export const Multimedia58 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Multimedia58(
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
        <path d="M 17.77 3.332 C 16.934 3.088 16.132 3.421 15.363 3.907 C 14.59 4.394 13.652 5.168 12.478 6.135 L 11.438 6.992 C 11.239 7.157 11.158 7.223 11.078 7.282 C 10.401 7.787 9.589 8.078 8.746 8.119 C 8.647 8.124 8.542 8.125 8.284 8.125 L 8.242 8.124 C 8.019 8.124 7.848 8.124 7.694 8.142 C 6.418 8.284 5.41 9.292 5.267 10.569 C 5.25 10.722 5.25 10.894 5.25 11.117 V 12.347 C 5.25 12.569 5.25 12.741 5.267 12.895 C 5.41 14.171 6.418 15.179 7.694 15.322 C 7.848 15.339 8.019 15.339 8.242 15.339 L 8.284 15.339 C 8.542 15.339 8.647 15.339 8.746 15.344 C 9.589 15.385 10.401 15.677 11.078 16.181 C 11.158 16.24 11.239 16.307 11.438 16.471 L 12.478 17.328 C 13.652 18.296 14.59 19.069 15.363 19.556 C 16.132 20.042 16.934 20.375 17.77 20.132 C 18.047 20.051 18.309 19.927 18.548 19.765 C 19.267 19.275 19.52 18.444 19.635 17.541 C 19.75 16.635 19.75 15.419 19.75 13.898 V 9.565 C 19.75 8.044 19.75 6.829 19.635 5.922 C 19.52 5.019 19.267 4.188 18.548 3.699 C 18.309 3.536 18.047 3.412 17.77 3.332 Z M 13.388 7.329 C 14.616 6.317 15.481 5.606 16.163 5.176 C 16.858 4.737 17.169 4.719 17.35 4.772 C 17.476 4.808 17.595 4.865 17.704 4.939 C 17.859 5.044 18.043 5.296 18.147 6.111 C 18.249 6.912 18.25 8.031 18.25 9.622 V 13.841 C 18.25 15.432 18.249 16.552 18.147 17.352 C 18.043 18.168 17.859 18.419 17.704 18.525 C 17.595 18.599 17.476 18.655 17.35 18.692 C 17.169 18.744 16.858 18.726 16.163 18.288 C 15.481 17.857 14.616 17.146 13.388 16.134 L 12.376 15.301 C 12.197 15.153 12.087 15.062 11.974 14.978 C 11.058 14.296 9.96 13.901 8.819 13.846 C 8.679 13.839 8.536 13.839 8.304 13.839 H 8.284 C 8 13.839 7.92 13.838 7.861 13.831 C 7.281 13.766 6.823 13.308 6.758 12.728 C 6.751 12.669 6.75 12.589 6.75 12.305 V 11.158 C 6.75 10.874 6.751 10.794 6.758 10.735 C 6.823 10.155 7.281 9.697 7.861 9.632 C 7.92 9.626 8 9.625 8.284 9.625 H 8.304 C 8.536 9.625 8.679 9.625 8.819 9.618 C 9.96 9.562 11.058 9.168 11.974 8.485 C 12.087 8.401 12.197 8.31 12.376 8.163 L 13.388 7.329 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-mic-pulse" : "ri-hidden")}
        >
        <g className="ri-mic-body">
          <path d="M 17.77 3.332 C 16.934 3.088 16.132 3.421 15.363 3.907 C 14.59 4.394 13.652 5.168 12.478 6.135 L 11.438 6.992 C 11.239 7.157 11.158 7.223 11.078 7.282 C 10.401 7.787 9.589 8.078 8.746 8.119 C 8.647 8.124 8.542 8.125 8.284 8.125 L 8.242 8.124 C 8.019 8.124 7.848 8.124 7.694 8.142 C 6.418 8.284 5.41 9.292 5.267 10.569 C 5.25 10.722 5.25 10.894 5.25 11.117 V 12.347 C 5.25 12.569 5.25 12.741 5.267 12.895 C 5.41 14.171 6.418 15.179 7.694 15.322 C 7.848 15.339 8.019 15.339 8.242 15.339 L 8.284 15.339 C 8.542 15.339 8.647 15.339 8.746 15.344 C 9.589 15.385 10.401 15.677 11.078 16.181 C 11.158 16.24 11.239 16.307 11.438 16.471 L 12.478 17.328 C 13.652 18.296 14.59 19.069 15.363 19.556 C 16.132 20.042 16.934 20.375 17.77 20.132 C 18.047 20.051 18.309 19.927 18.548 19.765 C 19.267 19.275 19.52 18.444 19.635 17.541 C 19.75 16.635 19.75 15.419 19.75 13.898 V 9.565 C 19.75 8.044 19.75 6.829 19.635 5.922 C 19.52 5.019 19.267 4.188 18.548 3.699 C 18.309 3.536 18.047 3.412 17.77 3.332 Z" />
        </g>
        <path d="M4.8 6.5C3.5 8 3.5 11 4.8 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="ri-voice-l1" />
        <path d="M2.2 4.5C0.2 7 0.2 12 2.2 14.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="ri-voice-l2" />
        <path d="M19.2 6.5C20.5 8 20.5 11 19.2 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="ri-voice-r1" />
        <path d="M21.8 4.5C23.8 7 23.8 12 21.8 14.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="ri-voice-r2" />
        </svg>
      </span>
    );
  }
);
Multimedia58.displayName = "Multimedia58";
