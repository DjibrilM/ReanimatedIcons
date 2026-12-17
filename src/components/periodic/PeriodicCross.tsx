"use client";

import React from "react";

export function PeriodicCross({
  visible,
  cx = 12,
  cy = 12,
  half = 2.6,
  strokeWidth = 1.8,
}: {
  visible: boolean;
  cx?: number;
  cy?: number;
  half?: number;
  strokeWidth?: number;
}) {
  return (
    <>
      <line
        x1={cx - half}
        y1={cy - half}
        x2={cx + half}
        y2={cy + half}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        pathLength={100}
        style={{
          strokeDasharray: 100,
          strokeDashoffset: visible ? 0 : 100,
          opacity: visible ? 1 : 0,
          transition:
            "stroke-dashoffset 260ms cubic-bezier(0.22, 1, 0.36, 1) 50ms, opacity 160ms ease 30ms",
        }}
      />
      <line
        x1={cx + half}
        y1={cy - half}
        x2={cx - half}
        y2={cy + half}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        pathLength={100}
        style={{
          strokeDasharray: 100,
          strokeDashoffset: visible ? 0 : 100,
          opacity: visible ? 1 : 0,
          transition:
            "stroke-dashoffset 260ms cubic-bezier(0.22, 1, 0.36, 1) 130ms, opacity 160ms ease 100ms",
        }}
      />
    </>
  );
}
