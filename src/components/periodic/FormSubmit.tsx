"use client";

import React from "react";
import type { PeriodicIconProps } from "../../lib/types";
import { cn } from "../../lib/cn";
import { resolvePeriodicColor } from "./periodic-utils";
import { PeriodicCross } from "./PeriodicCross";
import "../../styles/LoadingCheck.css";
import "../../styles/Periodic.css";

export interface FormSubmitProps extends PeriodicIconProps {
  /** Number of visible form rows (2 or 3) */
  lines?: 2 | 3;
}

/**
 * FormSubmit — 4-phase periodic form icon (`initial` → `loading` → `completed` | `failed`).
 */
export function FormSubmit(props: FormSubmitProps) {
  const { phase = "initial", lines = 3, size = 24, className } = props;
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
        <rect
          x="4.5"
          y="3"
          width="15"
          height="18"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.65"
          fill={isDone ? "currentColor" : "none"}
          fillOpacity={isDone ? 0.12 : 0}
        />

        <g
          style={{
            opacity: isDone ? 0 : 1,
            transition: "opacity 180ms ease",
          }}
        >
          <line
            x1="8"
            y1="8.5"
            x2="16"
            y2="8.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            className={isLoading ? "ri-periodic-line-1" : undefined}
          />
          <line
            x1="8"
            y1="12.2"
            x2="16"
            y2="12.2"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            className={isLoading ? "ri-periodic-line-2" : undefined}
          />
          {lines === 3 && (
            <line
              x1="8"
              y1="15.9"
              x2="13"
              y2="15.9"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              className={isLoading ? "ri-periodic-line-3" : undefined}
            />
          )}
        </g>

        <path
          d="M 8.5 12.3 L 10.9 14.7 L 15.8 9.6"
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
              "stroke-dashoffset 320ms cubic-bezier(0.22, 1, 0.36, 1) 80ms, opacity 180ms ease",
          }}
        />

        <PeriodicCross visible={isFailed} cx={12} cy={12} half={2.5} />
      </svg>
    </span>
  );
}
