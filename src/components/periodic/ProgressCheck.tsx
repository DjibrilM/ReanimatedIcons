"use client";

import React, { useId } from "react";
import type { PeriodicIconProps } from "../../lib/types";
import { cn } from "../../lib/cn";
import { resolvePeriodicColor } from "./periodic-utils";
import { PeriodicCross } from "./PeriodicCross";
import "../../styles/LoadingCheck.css";
import "../../styles/Periodic.css";

export interface ProgressCheckProps extends PeriodicIconProps {
  /** Optional 0–100 progress percentage during loading (defaults to indeterminate shimmer) */
  progress?: number;
}

/**
 * ProgressCheck — 4-phase periodic progress bar (`initial` → `loading` → `completed` | `failed`).
 */
export function ProgressCheck(props: ProgressCheckProps) {
  const { phase = "initial", progress, size = 24, className } = props;
  const uid = useId().replace(/:/g, "");
  const clipId = `ri-prog-${uid}`;
  const isLoading = phase === "loading";
  const isCompleted = phase === "completed";
  const isFailed = phase === "failed";
  const isDone = isCompleted || isFailed;

  const activeColor = resolvePeriodicColor(phase, props);
  const clamped =
    typeof progress === "number"
      ? Math.max(0, Math.min(100, progress))
      : undefined;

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
          <clipPath id={clipId}>
            <rect x="2.5" y="9.2" width="19" height="5.6" rx="2.8" />
          </clipPath>
        </defs>

        <g
          style={{
            opacity: isDone ? 0 : 1,
            transform: isDone ? "scale(0.65)" : "scale(1)",
            transformOrigin: "12px 12px",
            transition:
              "opacity 200ms ease, transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <rect
            x="2.5"
            y="9.2"
            width="19"
            height="5.6"
            rx="2.8"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          {isLoading && (
            <g clipPath={`url(#${clipId})`}>
              {typeof clamped === "number" ? (
                <rect
                  x="2.5"
                  y="9.2"
                  width={(19 * clamped) / 100}
                  height="5.6"
                  fill="currentColor"
                  style={{ transition: "width 240ms ease" }}
                />
              ) : (
                <rect
                  x="2.5"
                  y="9.2"
                  width="9"
                  height="5.6"
                  rx="2.8"
                  fill="currentColor"
                  className="ri-periodic-bar-shimmer"
                />
              )}
            </g>
          )}
        </g>

        <circle
          cx="12"
          cy="12"
          r="8.5"
          stroke="currentColor"
          strokeWidth="1.75"
          fill="currentColor"
          fillOpacity={0.12}
          style={{
            opacity: isDone ? 1 : 0,
            transform: isDone ? "scale(1)" : "scale(0.6)",
            transformOrigin: "12px 12px",
            transition:
              "opacity 220ms ease 60ms, transform 320ms cubic-bezier(0.34, 1.5, 0.64, 1) 60ms",
          }}
        />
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
              "stroke-dashoffset 320ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, opacity 180ms ease 80ms",
          }}
        />

        <PeriodicCross visible={isFailed} cx={12} cy={12} half={2.7} />
      </svg>
    </span>
  );
}
