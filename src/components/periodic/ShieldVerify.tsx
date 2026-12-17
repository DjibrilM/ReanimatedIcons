"use client";

import React from "react";
import type { PeriodicIconProps } from "../../lib/types";
import { cn } from "../../lib/cn";
import { resolvePeriodicColor } from "./periodic-utils";
import { PeriodicCross } from "./PeriodicCross";
import "../../styles/LoadingCheck.css";
import "../../styles/Periodic.css";

export interface ShieldVerifyProps extends PeriodicIconProps {
  /** Spinner speed during loading */
  scanSpeed?: "normal" | "fast";
}

const SHIELD_PATH =
  "M 12 2.4 L 4.5 5.4 V 11.2 C 4.5 16.0 7.7 20.1 12 21.6 C 16.3 20.1 19.5 16.0 19.5 11.2 V 5.4 L 12 2.4 Z";

/**
 * ShieldVerify — 4-phase periodic security shield icon (`initial` → `loading` → `completed` | `failed`).
 */
export function ShieldVerify(props: ShieldVerifyProps) {
  const { phase = "initial", scanSpeed = "normal", size = 24, className } = props;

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
        {/* Shield outline / soft fill on completion or failure */}
        <path
          d={SHIELD_PATH}
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="currentColor"
          fillOpacity={isDone ? 0.14 : 0}
          style={{ transition: "fill-opacity 220ms ease" }}
        />

        {/* Loading spinner inside the shield */}
        <g
          style={{
            opacity: isLoading ? 1 : 0,
            transition: "opacity 160ms ease",
          }}
        >
          <circle
            cx="12"
            cy="12"
            r="3.8"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity={0.22}
          />
          <g
            className={isLoading ? "ri-periodic-spin" : undefined}
            style={
              isLoading && scanSpeed === "fast"
                ? { animationDuration: "520ms" }
                : undefined
            }
          >
            <circle
              cx="12"
              cy="12"
              r="3.8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={68}
            />
          </g>
        </g>

        {/* Verified checkmark */}
        <path
          d="M 8.6 12.1 L 10.9 14.4 L 15.6 9.6"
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

        {/* Failed cross */}
        <PeriodicCross
          visible={isFailed}
          cx={12}
          cy={12}
          half={2.5}
          strokeWidth={1.8}
        />
      </svg>
    </span>
  );
}
