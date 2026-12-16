"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Essential76.css";

/**
 * `Essential76`
 *
 * - Category: `Essential`
 * - Animation preset: `shutter-snap`
 */
export const Essential76 = forwardRef<MotionIconHandle, MotionIconProps>(
  function Essential76(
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
        <path d="M 12.75 1 C 12.75 0.586 12.414 0.25 12 0.25 C 11.586 0.25 11.25 0.586 11.25 1 V 4.25 C 9.884 4.254 8.986 4.283 8.223 4.531 C 6.473 5.1 5.1 6.473 4.531 8.223 C 4.283 8.986 4.254 9.884 4.25 11.25 H 1 C 0.586 11.25 0.25 11.586 0.25 12 C 0.25 12.414 0.586 12.75 1 12.75 H 4.25 C 4.254 14.116 4.283 15.014 4.531 15.777 C 5.1 17.527 6.473 18.9 8.223 19.469 C 8.986 19.717 9.884 19.746 11.25 19.75 V 23 C 11.25 23.414 11.586 23.75 12 23.75 C 12.414 23.75 12.75 23.414 12.75 23 V 19.75 C 14.116 19.746 15.014 19.717 15.777 19.469 C 17.527 18.9 18.9 17.527 19.469 15.777 C 19.717 15.014 19.746 14.116 19.75 12.75 H 23 C 23.414 12.75 23.75 12.414 23.75 12 C 23.75 11.586 23.414 11.25 23 11.25 H 19.75 C 19.746 9.884 19.717 8.986 19.469 8.223 C 18.9 6.473 17.527 5.1 15.777 4.531 C 15.014 4.283 14.116 4.254 12.75 4.25 V 1 Z M 8.687 5.958 C 9.212 5.787 9.862 5.756 11.25 5.751 V 6 C 11.25 6.414 11.586 6.75 12 6.75 C 12.414 6.75 12.75 6.414 12.75 6 V 5.751 C 14.138 5.756 14.788 5.787 15.313 5.958 C 16.607 6.378 17.622 7.393 18.042 8.687 C 18.213 9.212 18.244 9.862 18.249 11.25 H 18 C 17.586 11.25 17.25 11.586 17.25 12 C 17.25 12.414 17.586 12.75 18 12.75 H 18.249 C 18.244 14.138 18.213 14.788 18.042 15.313 C 17.622 16.607 16.607 17.622 15.313 18.042 C 14.788 18.213 14.138 18.244 12.75 18.249 V 18 C 12.75 17.586 12.414 17.25 12 17.25 C 11.586 17.25 11.25 17.586 11.25 18 V 18.249 C 9.862 18.244 9.212 18.213 8.687 18.042 C 7.393 17.622 6.378 16.607 5.958 15.313 C 5.787 14.788 5.756 14.138 5.751 12.75 H 6 C 6.414 12.75 6.75 12.414 6.75 12 C 6.75 11.586 6.414 11.25 6 11.25 H 5.751 C 5.756 9.862 5.787 9.212 5.958 8.687 C 6.378 7.393 7.393 6.378 8.687 5.958 Z" fillRule="evenodd" clipRule="evenodd" />
        <path d="M 9.5 12 C 9.5 13.381 10.619 14.5 12 14.5 C 13.381 14.5 14.5 13.381 14.5 12 C 14.5 10.619 13.381 9.5 12 9.5 C 10.619 9.5 9.5 10.619 9.5 12 Z M 11 12 C 11 12.552 11.448 13 12 13 C 12.552 13 13 12.552 13 12 C 13 11.448 12.552 11 12 11 C 11.448 11 11 11.448 11 12 Z" fillRule="evenodd" clipRule="evenodd" />
        </svg>

        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "ri-visible ri-anim-shutter-snap ri-has-cutouts" : "ri-hidden")}
        >
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 9.5 12 C 9.5 13.381 10.619 14.5 12 14.5 C 13.381 14.5 14.5 13.381 14.5 12 C 14.5 10.619 13.381 9.5 12 9.5 C 10.619 9.5 9.5 10.619 9.5 12 Z" fill="black" style={{ transformOrigin: "12px 12px" }} className="ri-cutout ri-cutout-1" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} className="ri-container">
          <path d="M 5.001 11.25 C 5.005 9.874 5.035 9.099 5.245 8.455 C 5.739 6.933 6.933 5.739 8.455 5.245 C 9.099 5.035 9.874 5.005 11.25 5.001 V 6 C 11.25 6.414 11.586 6.75 12 6.75 C 12.414 6.75 12.75 6.414 12.75 6 V 5.001 C 14.126 5.005 14.901 5.035 15.545 5.245 C 17.067 5.739 18.261 6.933 18.755 8.455 C 18.965 9.099 18.995 9.874 18.999 11.25 H 18 C 17.586 11.25 17.25 11.586 17.25 12 C 17.25 12.414 17.586 12.75 18 12.75 H 18.999 C 18.995 14.126 18.965 14.901 18.755 15.545 C 18.261 17.067 17.067 18.261 15.545 18.755 C 14.901 18.965 14.126 18.995 12.75 18.999 V 18 C 12.75 17.586 12.414 17.25 12 17.25 C 11.586 17.25 11.25 17.586 11.25 18 V 18.999 C 9.874 18.995 9.099 18.965 8.455 18.755 C 6.933 18.261 5.739 17.067 5.245 15.545 C 5.035 14.901 5.005 14.126 5.001 12.75 H 6 C 6.414 12.75 6.75 12.414 6.75 12 C 6.75 11.586 6.414 11.25 6 11.25 H 5.001 Z" className="ri-solid-1" />
        </g>
        <path d="M 12 0.25 C 12.414 0.25 12.75 0.586 12.75 1 V 5.001 C 12.518 5 12.269 5 12 5 C 11.731 5 11.482 5 11.25 5.001 V 1 C 11.25 0.586 11.586 0.25 12 0.25 Z" style={{ transformOrigin: "12px 2.6255px" }} className="ri-standalone ri-standalone-1 ri-solid-2" />
        <path d="M 11 12 C 11 12.552 11.448 13 12 13 C 12.552 13 13 12.552 13 12 C 13 11.448 12.552 11 12 11 C 11.448 11 11 11.448 11 12 Z" style={{ transformOrigin: "12px 12px" }} className="ri-standalone ri-standalone-2 ri-solid-3" />
        <path d="M 5.001 11.25 H 1 C 0.586 11.25 0.25 11.586 0.25 12 C 0.25 12.414 0.586 12.75 1 12.75 H 5.001 C 5 12.518 5 12.269 5 12 C 5 11.731 5 11.482 5.001 11.25 Z" style={{ transformOrigin: "2.6255px 12px" }} className="ri-standalone ri-standalone-3 ri-solid-4" />
        <path d="M 11.25 18.999 V 23 C 11.25 23.414 11.586 23.75 12 23.75 C 12.414 23.75 12.75 23.414 12.75 23 V 18.999 C 12.518 19 12.269 19 12 19 C 11.731 19 11.482 19 11.25 18.999 Z" style={{ transformOrigin: "12px 21.374499999999998px" }} className="ri-standalone ri-standalone-4 ri-solid-5" />
        <path d="M 18.999 12.75 H 23 C 23.414 12.75 23.75 12.414 23.75 12 C 23.75 11.586 23.414 11.25 23 11.25 H 18.999 C 19 11.482 19 11.731 19 12 C 19 12.269 19 12.518 18.999 12.75 Z" style={{ transformOrigin: "21.374499999999998px 12px" }} className="ri-standalone ri-standalone-5 ri-solid-6" />
        </svg>
      </span>
    );
  }
);
Essential76.displayName = "Essential76";
