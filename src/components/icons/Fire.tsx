"use client";

import React, { forwardRef, useId } from "react";
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/Fire.css";

const OUTER_FLAME_PATH =
  "M 12.1 2.2 C 12.5 2.2 12.8 2.4 13.0 2.7 C 14.3 4.8 14.4 7.0 13.7 8.8 C 14.7 8.1 15.4 7.1 15.8 6.0 C 16.0 5.5 16.6 5.4 17.0 5.7 C 18.8 7.3 19.8 9.9 19.8 12.7 C 19.8 17.9 16.4 21.8 12.0 21.8 C 7.6 21.8 4.2 17.9 4.2 12.7 C 4.2 9.4 6.1 6.3 9.0 4.5 C 9.8 4.0 10.9 3.1 11.4 2.5 C 11.6 2.3 11.8 2.2 12.1 2.2 Z";

const INNER_FLAME_PATH =
  "M 12.0 11.4 C 13.4 13.2 14.5 14.7 14.5 16.6 C 14.5 18.1 13.4 19.3 12.0 19.3 C 10.6 19.3 9.5 18.1 9.5 16.6 C 9.5 14.7 10.6 13.2 12.0 11.4 Z";

const OUTLINE_FLAME_PATH =
  "M 12.0 1.4 C 11.5 1.4 11.1 1.6 10.8 2.0 C 10.3 2.6 9.3 3.4 8.6 3.8 C 5.4 5.8 3.4 9.1 3.4 12.7 C 3.4 18.4 7.2 22.6 12.0 22.6 C 16.8 22.6 20.6 18.4 20.6 12.7 C 20.6 9.7 19.5 6.9 17.5 5.1 C 16.7 4.4 15.4 4.7 15.1 5.7 C 14.9 6.2 14.6 6.7 14.3 7.1 C 14.6 5.4 14.3 3.7 13.6 2.3 C 13.3 1.7 12.7 1.4 12.0 1.4 Z M 12.0 3.0 C 13.3 5.2 13.3 7.5 12.2 9.5 C 11.9 10.1 12.6 10.7 13.1 10.4 C 14.7 9.6 15.8 8.3 16.4 6.8 C 18.0 8.2 19.0 10.4 19.0 12.7 C 19.0 17.5 15.9 21.0 12.0 21.0 C 8.1 21.0 5.0 17.5 5.0 12.7 C 5.0 9.6 6.8 6.8 9.4 5.2 C 10.3 4.6 11.3 3.8 12.0 3.0 Z";

/**
 * Fire (`Fire`)
 *
 * - Category: `Essential`
 * - Animation preset: `fire-burn`
 * - Aliases: Flame, Burn, Hot, Trending, Streak
 */
export const Fire = forwardRef<MotionIconHandle, MotionIconProps>(
  function Fire(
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
    const uid = useId().replace(/:/g, "");
    const { isActive, keyCount, resolvedFromColor, resolvedToColor } =
      useMotionIconControl(ref, {
        active,
        replayKey,
        fromColor: fromColor ?? inactiveColor ?? "var(--ri-from-color, #8E8E93)",
        toColor: toColor ?? color ?? "var(--ri-to-color, var(--accent, #181818))",
      });
    const maskId = `ri-fire-${uid}-${keyCount}`;

    return (
      <span
        className={cn("ri-icon", className)}
        style={{ width: size, height: size }}
      >
        {/* Outline Flame */}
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
          <path
            d={OUTLINE_FLAME_PATH}
            fillRule="evenodd"
            clipRule="evenodd"
          />
          <path
            d={INNER_FLAME_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinejoin="round"
          />
        </svg>

        {/* Animated Burning Flame + Rising Embers */}
        <svg
          key={`sol-${keyCount}-${isActive ? "on" : "off"}`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn(
            "ri-layer",
            isActive ? "ri-visible ri-anim-fire-burn" : "ri-hidden"
          )}
        >
          <defs>
            <mask id={maskId}>
              <rect x="-6" y="-6" width="36" height="36" fill="white" />
              <path
                d={INNER_FLAME_PATH}
                fill="black"
                className="ri-fire-core"
              />
            </mask>
          </defs>

          <path
            d={OUTER_FLAME_PATH}
            mask={`url(#${maskId})`}
            className="ri-fire-outer"
          />

          {/* Licking flame branches during burn */}
          <path
            d="M 6.8 11.6 C 5.1 9.8 4.4 7.8 5.2 5.4 C 6.2 6.8 7.5 8.1 8.1 10.4 Z"
            className="ri-fire-branch-left"
          />
          <path
            d="M 17.2 11.4 C 18.8 9.6 19.5 7.4 18.6 5.0 C 17.6 6.5 16.4 7.9 15.8 10.2 Z"
            className="ri-fire-branch-right"
          />

          <circle cx="8.2" cy="6.2" r="1.05" className="ri-fire-ember-1 opacity-0" />
          <circle cx="16.4" cy="4.4" r="0.95" className="ri-fire-ember-2 opacity-0" />
          <circle cx="12.2" cy="1.8" r="0.85" className="ri-fire-ember-3 opacity-0" />
        </svg>
      </span>
    );
  }
);
Fire.displayName = "Fire";
