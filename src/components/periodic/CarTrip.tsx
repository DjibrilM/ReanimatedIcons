"use client";

import React, { useId } from "react";
import type { PeriodicIconProps } from "../../lib/types";
import { cn } from "../../lib/cn";
import { resolvePeriodicColor } from "./periodic-utils";
import { PeriodicCross } from "./PeriodicCross";
import "../../styles/LoadingCheck.css";
import "../../styles/Periodic.css";

export interface CarTripProps extends PeriodicIconProps {
  /** Animation speed during the loading/driving phase */
  speed?: "normal" | "fast";
}

/**
 * CarTrip — 4-phase periodic side-profile car icon (`initial` → `loading` → `completed` | `failed`).
 */
export function CarTrip(props: CarTripProps) {
  const { phase = "initial", speed = "normal", size = 24, className } = props;
  const uid = useId().replace(/:/g, "");
  const badgeMaskId = `ri-car-badge-${uid}`;
  const carMaskId = `ri-car-cut-${uid}`;

  const isLoading = phase === "loading";
  const isCompleted = phase === "completed";
  const isFailed = phase === "failed";
  const isDone = isCompleted || isFailed;

  const activeColor = resolvePeriodicColor(phase, props);

  return (
    <span
      className={cn("ri-icon", className)}
      style={{ width: size, height: size, color: activeColor }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        overflow="visible"
        className={
          isCompleted
            ? "ri-periodic-complete"
            : isFailed
            ? "ri-periodic-failed"
            : undefined
        }
      >
        <defs>
          <mask id={carMaskId}>
            <rect x="-4" y="-4" width="32" height="32" fill="white" />
            {isDone && <circle cx="19" cy="5.5" r="4.0" fill="black" />}
          </mask>
          <mask id={badgeMaskId}>
            <rect x="-4" y="-4" width="32" height="32" fill="white" />
            <path
              d="M 17.6 5.6 L 18.6 6.6 L 20.5 4.5"
              stroke="black"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              style={{
                strokeDasharray: 100,
                strokeDashoffset: isCompleted ? 0 : 100,
                opacity: isCompleted ? 1 : 0,
                transition:
                  "stroke-dashoffset 300ms cubic-bezier(0.22, 1, 0.36, 1) 80ms, opacity 140ms ease",
              }}
            />
            <g style={{ color: "black" }}>
              <PeriodicCross
                visible={isFailed}
                cx={19}
                cy={5.5}
                half={1.25}
                strokeWidth={1.35}
              />
            </g>
          </mask>
        </defs>

        {/* Speed lines behind rear bumper during loading */}
        <g
          style={{
            opacity: isLoading ? 1 : 0,
            transition: "opacity 180ms ease",
          }}
        >
          <line
            x1="0.8"
            y1="10.8"
            x2="3.4"
            y2="10.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className={isLoading ? "ri-periodic-speed-1" : undefined}
          />
          <line
            x1="0.5"
            y1="13.5"
            x2="2.8"
            y2="13.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className={isLoading ? "ri-periodic-speed-2" : undefined}
          />
        </g>

        {/* Side-profile sedan silhouette */}
        <g
          mask={`url(#${carMaskId})`}
          className={isLoading ? "ri-periodic-car-drive" : undefined}
          style={
            isLoading && speed === "fast"
              ? { animationDuration: "260ms" }
              : undefined
          }
        >
          {/* Body shell with wheel arch gaps */}
          <path
            d="M 4.6 15.8 H 3.4 C 2.6 15.8 2.0 15.2 2.0 14.4 V 12.2 C 2.0 11.4 2.5 10.7 3.3 10.4 L 5.6 9.6 L 7.8 6.5 C 8.3 5.8 9.0 5.4 9.9 5.4 H 14.4 C 15.3 5.4 16.1 5.9 16.6 6.7 L 18.4 9.6 L 20.6 10.3 C 21.4 10.6 22.0 11.3 22.0 12.2 V 14.4 C 22.0 15.2 21.4 15.8 20.6 15.8 H 19.6 M 9.4 15.8 H 14.6"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={isDone ? "currentColor" : "none"}
            fillOpacity={isDone ? 0.12 : 0}
          />

          {/* Side windows + B-pillar */}
          <path
            d="M 6.8 9.6 H 17.4"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <line
            x1="12"
            y1="5.6"
            x2="12"
            y2="9.6"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
          />

          {/* Wheels + hubcaps */}
          <circle cx="7.0" cy="15.8" r="2.2" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="7.0" cy="15.8" r="0.65" fill="currentColor" />
          <circle cx="17.0" cy="15.8" r="2.2" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="17.0" cy="15.8" r="0.65" fill="currentColor" />
        </g>

        {/* Top-right status badge (✓ / ×) */}
        <circle
          cx="19"
          cy="5.5"
          r="3.1"
          fill="currentColor"
          mask={`url(#${badgeMaskId})`}
          style={{
            opacity: isDone ? 1 : 0,
            transform: isDone ? "scale(1)" : "scale(0.5)",
            transformOrigin: "19px 5.5px",
            transition:
              "opacity 180ms ease, transform 280ms cubic-bezier(0.34, 1.5, 0.64, 1)",
          }}
        />
      </svg>
    </span>
  );
}
