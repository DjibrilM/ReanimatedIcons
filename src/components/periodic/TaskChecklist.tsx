"use client";

import React from "react";
import type { PeriodicIconProps } from "../../lib/types";
import { cn } from "../../lib/cn";
import { resolvePeriodicColor } from "./periodic-utils";
import { PeriodicCross } from "./PeriodicCross";
import "../../styles/LoadingCheck.css";
import "../../styles/Periodic.css";

export interface TaskChecklistProps extends PeriodicIconProps {
  /** Number of task rows to display (2 or 3) */
  taskCount?: 2 | 3;
}

/**
 * TaskChecklist — 4-phase periodic tasks icon (`initial` → `loading` → `completed` | `failed`).
 */
export function TaskChecklist(props: TaskChecklistProps) {
  const { phase = "initial", taskCount = 3, size = 24, className } = props;
  const isLoading = phase === "loading";
  const isCompleted = phase === "completed";
  const isFailed = phase === "failed";
  const isDone = isCompleted || isFailed;

  const activeColor = resolvePeriodicColor(phase, props);
  const rows = taskCount === 2 ? [8.2, 15.8] : [5.2, 12, 18.8];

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
        {rows.map((y, idx) => (
          <g key={y}>
            <circle
              cx="5.2"
              cy={y}
              r="1.65"
              stroke="currentColor"
              strokeWidth="1.5"
              style={{
                opacity: isDone ? 0 : 1,
                transition: "opacity 160ms ease",
              }}
            />
            <path
              d={`M 3.7 ${y + 0.1} L 5.0 ${y + 1.4} L 7.4 ${y - 1.2}`}
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              style={{
                strokeDasharray: 100,
                strokeDashoffset: isCompleted ? 0 : 100,
                opacity: isCompleted ? 1 : 0,
                transition: `stroke-dashoffset 280ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 80}ms, opacity 160ms ease ${idx * 60}ms`,
              }}
            />
            <PeriodicCross
              visible={isFailed}
              cx={5.2}
              cy={y}
              half={1.45}
              strokeWidth={1.65}
            />
            <line
              x1="10.6"
              y1={y}
              x2="20.5"
              y2={y}
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              className={isLoading ? `ri-periodic-line-${idx + 1}` : undefined}
            />
          </g>
        ))}
      </svg>
    </span>
  );
}
