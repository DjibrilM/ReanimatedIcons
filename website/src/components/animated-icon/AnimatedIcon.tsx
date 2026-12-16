"use client";

import React, { useId } from "react";
import * as MotionIcons from "reanimated-icons/motions";
import type { MotionIconHandle, MotionIconProps } from "reanimated-icons/motions";
import { ICON_BY_CODE, type IconEntry } from "@library/lib/icon-catalog";
import { PRESET_MAP, type IconAnimationPreset } from "@library/lib/animations";
import { decomposeIconPaths } from "@library/lib/svg-parts";
import { cn } from "@/lib/cn";
import { AnimatedIconSolidContent } from "@/components/animated-icon/AnimatedIconSolidContent";

export interface SlashLineConfig {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

function getSlashLineConfig(codeName: string): SlashLineConfig {
  switch (codeName) {
    case "Call5":
      return { x1: 3.1, y1: 20.0, x2: 19.5, y2: 3.6 };
    case "Security35":
      return { x1: 2.0, y1: 20.0, x2: 22.0, y2: 4.0 };
    case "Multimedia9":
      return { x1: 2.0, y1: 21.0, x2: 19.0, y2: 4.0 };
    case "Multimedia32":
    case "Multimedia33":
      return { x1: 2.0, y1: 22.4, x2: 22.0, y2: 2.6 };
    case "Multimedia55":
      return { x1: 4.4, y1: 15.9, x2: 19.7, y2: 0.7 };
    case "Multimedia64":
    case "Multimedia65":
      return { x1: 4.5, y1: 20.2, x2: 20.7, y2: 4.0 };
    default:
      return { x1: 3.0, y1: 21.0, x2: 21.0, y2: 3.0 };
  }
}

type MotionIconComponent = React.ForwardRefExoticComponent<
  MotionIconProps & React.RefAttributes<MotionIconHandle>
>;

const MOTION_ICON_MAP = MotionIcons as unknown as Record<
  string,
  MotionIconComponent
>;

export type IconRenderVariant = "animated" | "solid" | "outline" | "linear";

export interface AnimatedIconProps {
  /** Icon codeName from catalog (e.g. "Essential11", "Arrows2", "Messages33") */
  name: string;
  /** Optional pre-resolved IconEntry for zero-lookup rendering in grids */
  entry?: IconEntry;
  /** When true (in animated mode), transitions from outline to animated solid */
  active?: boolean;
  /** Increment to force-replay the active animation */
  replayKey?: number;
  /** Motion preset (defaults to the icon's context-based defaultAnimation) */
  animation?: IconAnimationPreset;
  /** Display mode */
  variant?: IconRenderVariant;
  /** Icon width/height in px */
  size?: number;
  /** Active/foreground color (defaults to live --accent CSS variable) */
  color?: string;
  /** Inactive outline color */
  inactiveColor?: string;
  className?: string;
}

export function AnimatedIcon({
  name,
  entry: propEntry,
  active = false,
  replayKey = 0,
  animation,
  variant = "animated",
  size = 24,
  color = "var(--accent)",
  inactiveColor = "var(--brand-muted)",
  className,
}: AnimatedIconProps) {
  const uid = useId().replace(/:/g, "");

  if (variant === "animated" && !animation) {
    const LibIcon = MOTION_ICON_MAP[name];
    if (LibIcon) {
      return (
        <LibIcon
          active={active}
          replayKey={replayKey}
          size={size}
          toColor={color}
          fromColor={inactiveColor}
          className={className}
        />
      );
    }
  }

  const entry = propEntry ?? ICON_BY_CODE[name];
  if (!entry) return null;

  const presetId: IconAnimationPreset = animation ?? entry.defaultAnimation;
  const presetMeta = PRESET_MAP[presetId];
  const usesWaterDrain = Boolean(presetMeta?.usesWaterDrain);
  const usesSideDrain = Boolean(presetMeta?.usesSideDrain);
  const usesScanDrain = Boolean(presetMeta?.usesScanDrain);
  const hasSlashLine = Boolean(presetMeta?.hasSlashLine);
  const hasBadgePart = Boolean(presetMeta?.hasBadgePart);
  const usesMaskParts = Boolean(presetMeta?.usesMaskParts);

  const slashConfig = getSlashLineConfig(entry.codeName);

  // Static modes (Solid / Outline / Linear)
  if (variant !== "animated") {
    const isLinear = variant === "linear";
    const paths =
      variant === "solid"
        ? entry.solidPaths
        : variant === "outline"
        ? entry.outlinePaths
        : entry.linearPaths;

    return (
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center",
          className
        )}
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={isLinear ? "none" : "currentColor"}
          stroke={isLinear ? "currentColor" : undefined}
          strokeWidth={isLinear ? 1.5 : undefined}
          strokeLinecap={isLinear ? "round" : undefined}
          strokeLinejoin={isLinear ? "round" : undefined}
          style={{ color }}
          overflow="visible"
        >
          {paths.map((p, i) => (
            <path
              key={i}
              d={p.d}
              fillRule={p.fillRule}
              clipRule={p.clipRule}
            />
          ))}
        </svg>
      </span>
    );
  }

  const decomposed =
    usesMaskParts || hasBadgePart
      ? decomposeIconPaths(entry.codeName, entry.solidPaths)
      : null;
  const maskId = `ri-m-${uid}-${replayKey}`;

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className
      )}
      style={{ width: size, height: size }}
    >
      {/* Outline Layer */}
      <svg
        key={`out-${replayKey}-${active ? "on" : "off"}`}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        overflow="visible"
        style={{ color: inactiveColor }}
        className={cn(
          "absolute inset-0 transition-opacity duration-150 ease-out",
          active
            ? usesWaterDrain
              ? cn(
                  "ri-outline-drain",
                  presetId === "home-door" && "ri-sway-sync",
                  (presetId === "head-shake" || presetId === "thumb-down") &&
                    "ri-shake-sync"
                )
              : usesSideDrain
              ? "ri-outline-side-drain"
              : usesScanDrain
              ? "ri-outline-scan-drain"
              : "opacity-0"
            : "opacity-100"
        )}
      >
        {hasSlashLine ? (
          <>
            <defs>
              <mask id={`${maskId}-out`}>
                <rect x="-6" y="-6" width="36" height="36" fill="white" />
                <line
                  x1={slashConfig.x1}
                  y1={slashConfig.y1}
                  x2={slashConfig.x2}
                  y2={slashConfig.y2}
                  stroke="black"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                />
              </mask>
            </defs>
            <g mask={`url(#${maskId}-out)`}>
              {entry.outlinePaths.map((p, i) => (
                <path
                  key={i}
                  d={p.d}
                  fillRule={p.fillRule}
                  clipRule={p.clipRule}
                />
              ))}
            </g>
            <line
              x1={slashConfig.x1}
              y1={slashConfig.y1}
              x2={slashConfig.x2}
              y2={slashConfig.y2}
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
          </>
        ) : (
          entry.outlinePaths.map((p, i) => (
            <path
              key={i}
              d={p.d}
              fillRule={p.fillRule}
              clipRule={p.clipRule}
            />
          ))
        )}
      </svg>

      {/* Solid Animated Layer */}
      <svg
        key={`sol-${replayKey}-${active ? "on" : "off"}`}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        overflow="visible"
        style={{ color }}
        className={cn(
          "absolute inset-0 transition-opacity duration-150 ease-out",
          active ? "opacity-100" : "opacity-0",
          active && `ri-anim-${presetId}`,
          active && decomposed?.hasMaskCutouts && "ri-has-cutouts"
        )}
      >
        <AnimatedIconSolidContent
          entry={entry}
          presetId={presetId}
          maskId={maskId}
          slashConfig={slashConfig}
          decomposed={decomposed}
          flags={{
            hasSparkles: Boolean(presetMeta?.hasSparkles),
            hasRingBubbles: Boolean(presetMeta?.hasRingBubbles),
            hasSlashLine,
            hasDollarWrite: Boolean(presetMeta?.hasDollarWrite),
            hasLoveSparkles: Boolean(presetMeta?.hasLoveSparkles),
            hasBadgePart,
            hasStrokeDraw: Boolean(presetMeta?.hasStrokeDraw),
            hasVoiceWaves: Boolean(presetMeta?.hasVoiceWaves),
            hasPadlockSplit: Boolean(presetMeta?.hasPadlockSplit),
          }}
        />
      </svg>
    </span>
  );
}
