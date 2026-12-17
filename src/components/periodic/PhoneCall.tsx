"use client";

import React from "react";
import type { PeriodicIconProps } from "../../lib/types";
import { cn } from "../../lib/cn";
import { resolvePeriodicColor } from "./periodic-utils";
import { PeriodicCross } from "./PeriodicCross";
import "../../styles/LoadingCheck.css";
import "../../styles/Periodic.css";

export interface PhoneCallProps extends PeriodicIconProps {
  /** Show radiating call waves during the loading/ringing phase */
  showWaves?: boolean;
}

/**
 * PhoneCall — 4-phase periodic phone icon (`initial` → `loading` → `completed` | `failed`).
 */
export function PhoneCall(props: PhoneCallProps) {
  const { phase = "initial", showWaves = true, size = 24, className } = props;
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
        <g className={isLoading ? "ri-periodic-phone-ring" : undefined}>
          <path
            d="M 5.6 3.5 H 8.4 C 9 3.5 9.5 3.9 9.7 4.5 L 10.5 7.2 C 10.6 7.7 10.4 8.3 10 8.6 L 8.4 9.8 C 9.4 12.1 11.4 14.1 13.7 15.1 L 14.9 13.5 C 15.2 13.1 15.8 12.9 16.3 13 L 19 13.8 C 19.6 14 20 14.5 20 15.1 V 17.9 C 20 19.1 19 20 17.8 19.9 C 10.1 19.2 4.3 13.4 3.6 5.7 C 3.5 4.5 4.4 3.5 5.6 3.5 Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={isDone ? "currentColor" : "none"}
            fillOpacity={isDone ? 0.14 : 0}
          />
        </g>

        {showWaves && (
          <g
            style={{
              opacity: isLoading ? 1 : 0,
              transition: "opacity 160ms ease",
            }}
          >
            <path
              d="M 14.5 5.2 C 16.6 5.7 18.3 7.4 18.8 9.5"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              className={isLoading ? "ri-periodic-wave-1" : undefined}
            />
            <path
              d="M 15.2 2.5 C 18.6 3.2 21.1 5.7 21.8 9.1"
              stroke="currentColor"
              strokeWidth="1.45"
              strokeLinecap="round"
              className={isLoading ? "ri-periodic-wave-2" : undefined}
            />
          </g>
        )}

        <path
          d="M 14.2 6.8 L 16.1 8.7 L 20.1 4.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          style={{
            strokeDasharray: 100,
            strokeDashoffset: isCompleted ? 0 : 100,
            opacity: isCompleted ? 1 : 0,
            transition:
              "stroke-dashoffset 320ms cubic-bezier(0.22, 1, 0.36, 1) 80ms, opacity 180ms ease",
          }}
        />

        <PeriodicCross
          visible={isFailed}
          cx={17}
          cy={6.8}
          half={2.2}
          strokeWidth={1.75}
        />
      </svg>
    </span>
  );
}
