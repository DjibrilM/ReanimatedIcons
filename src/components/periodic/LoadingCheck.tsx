"use client";

import React from "react";
import type { PeriodicIconProps } from "../../lib/types";
import { cn } from "../../lib/cn";
import { resolvePeriodicColor } from "./periodic-utils";
import { PeriodicCross } from "./PeriodicCross";
import "../../styles/LoadingCheck.css";
import "../../styles/Periodic.css";

/**
 * LoadingCheck — 4-phase periodic icon (`initial` → `loading` → `completed` | `failed`).
 */
export function LoadingCheck(props: PeriodicIconProps) {
  const { phase = "initial", size = 24, className } = props;
  const isInitial = phase === "initial";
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
        <circle
          cx="12"
          cy="12"
          r="8.5"
          stroke="currentColor"
          strokeWidth="1.75"
          style={{
            opacity: isLoading ? 0.2 : isInitial ? 1 : 0,
            transition: "opacity 220ms ease",
          }}
        />

        <g className={isLoading ? "ri-periodic-spin" : undefined}>
          <circle
            cx="12"
            cy="12"
            r="8.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            pathLength={100}
            style={{
              strokeDasharray: 100,
              strokeDashoffset: isLoading ? 68 : isDone ? 0 : 100,
              opacity: isInitial ? 0 : 1,
              transition:
                "stroke-dashoffset 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease",
            }}
          />
        </g>

        <path
          d="M 8.4 12.3 L 10.9 14.8 L 15.8 9.7"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          style={{
            strokeDasharray: 100,
            strokeDashoffset: isCompleted ? 0 : 100,
            opacity: isCompleted ? 1 : 0,
            transition:
              "stroke-dashoffset 340ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, opacity 180ms ease 80ms",
          }}
        />

        <PeriodicCross visible={isFailed} cx={12} cy={12} half={2.7} />
      </svg>
    </span>
  );
}
