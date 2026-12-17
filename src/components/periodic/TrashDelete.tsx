"use client";

import React from "react";
import type { PeriodicIconProps } from "../../lib/types";
import { cn } from "../../lib/cn";
import { resolvePeriodicColor } from "./periodic-utils";
import { PeriodicCross } from "./PeriodicCross";
import "../../styles/LoadingCheck.css";
import "../../styles/Periodic.css";

export interface TrashDeleteProps extends PeriodicIconProps {
  /** Keep lid slightly lifted during the loading/deleting phase */
  liftLid?: boolean;
}

/**
 * TrashDelete — 4-phase periodic deletion icon (`initial` → `loading` → `completed` | `failed`).
 */
export function TrashDelete(props: TrashDeleteProps) {
  const { phase = "initial", liftLid = true, size = 24, className } = props;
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
        <g className={isLoading ? "ri-periodic-trash-shake" : undefined}>
          <g
            style={{
              transformOrigin: "6px 6.5px",
              transform:
                isLoading && liftLid
                  ? "translateY(-1.4px) rotate(-12deg)"
                  : "translateY(0) rotate(0deg)",
              transition: "transform 260ms cubic-bezier(0.34, 1.5, 0.64, 1)",
            }}
          >
            <path
              d="M 4.5 6.5 H 19.5"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <path
              d="M 9.2 6.5 V 4.8 C 9.2 4.1 9.7 3.6 10.4 3.6 H 13.6 C 14.3 3.6 14.8 4.1 14.8 4.8 V 6.5"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
          </g>

          <path
            d="M 6.5 6.5 L 7.4 18.6 C 7.5 19.7 8.4 20.5 9.5 20.5 H 14.5 C 15.6 20.5 16.5 19.7 16.6 18.6 L 17.5 6.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={isDone ? "currentColor" : "none"}
            fillOpacity={isDone ? 0.14 : 0}
          />

          <g
            style={{
              opacity: isDone ? 0 : 1,
              transition: "opacity 160ms ease",
            }}
          >
            <line
              x1="10.2"
              y1="10.2"
              x2="10.5"
              y2="16.5"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
            />
            <line
              x1="13.8"
              y1="10.2"
              x2="13.5"
              y2="16.5"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
            />
          </g>
        </g>

        <path
          d="M 9.2 13.5 L 11.2 15.4 L 15.1 11.3"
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
          cx={12}
          cy={13.5}
          half={2.2}
          strokeWidth={1.75}
        />
      </svg>
    </span>
  );
}
