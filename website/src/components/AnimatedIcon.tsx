"use client";

import React, { useId } from "react";
import * as MotionIcons from "reanimated-icons/motions";
import type { MotionIconHandle, MotionIconProps } from "reanimated-icons/motions";
import { ICON_BY_CODE, type IconEntry } from "@library/lib/icon-catalog";
import { PRESET_MAP, type IconAnimationPreset } from "@library/lib/animations";
import { decomposeIconPaths } from "@library/lib/svg-parts";
import { cn } from "@/lib/cn";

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
  inactiveColor = "#8E8E93",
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
  const hasSparkles = Boolean(presetMeta?.hasSparkles);
  const hasRingBubbles = Boolean(presetMeta?.hasRingBubbles);
  const hasSlashLine = Boolean(presetMeta?.hasSlashLine);
  const hasDollarWrite = Boolean(presetMeta?.hasDollarWrite);
  const hasLoveSparkles = Boolean(presetMeta?.hasLoveSparkles);
  const hasBadgePart = Boolean(presetMeta?.hasBadgePart);
  const hasStrokeDraw = Boolean(presetMeta?.hasStrokeDraw);
  const hasVoiceWaves = Boolean(presetMeta?.hasVoiceWaves);
  const hasPadlockSplit = Boolean(presetMeta?.hasPadlockSplit);
  const usesMaskParts = Boolean(presetMeta?.usesMaskParts);

  // Exact bottom-left -> top-right separator line coordinates per slashed icon
  const slashConfig = (() => {
    switch (entry.codeName) {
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
  })();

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

  // Determine origin anchor mode for cutout animations
  const cutoutOrigin = (p: {
    cx: number;
    cy: number;
    minX: number;
    maxY: number;
  }) => {
    if (presetId === "chart-bars") return `${p.cx}px ${p.maxY}px`;
    if (presetId === "lines-type") return `${p.minX}px ${p.cy}px`;
    return `${p.cx}px ${p.cy}px`;
  };

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className
      )}
      style={{ width: size, height: size }}
    >
      {/* Outline Layer (inactive state; smoothly drains above waterline on water presets) */}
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
                  (presetId === "head-shake" || presetId === "thumb-down") && "ri-shake-sync"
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
        {hasDollarWrite && decomposed ? (
          <>
            <defs>
              <mask id={maskId}>
                <rect x="-6" y="-6" width="36" height="36" fill="white" />
                {/* Handwritten S stroke */}
                <path
                  d="M 14.8 8.7 C 14.6 7.4 13.4 6.6 12 6.6 C 10.4 6.6 9.3 7.4 9.3 8.8 C 9.3 10.4 10.7 11.1 12 11.5 C 13.4 11.9 14.8 12.6 14.8 14.3 C 14.8 15.8 13.5 16.8 12 16.8 C 10.5 16.8 9.4 16 9.2 14.6"
                  fill="none"
                  stroke="black"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ri-dollar-s"
                />
                {/* Vertical crossbar strike */}
                <line
                  x1="12"
                  y1="4.8"
                  x2="12"
                  y2="19.2"
                  stroke="black"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  className="ri-dollar-bar"
                />
              </mask>
            </defs>
            {/* Outer coin/square container with handwritten $ mask */}
            <g mask={`url(#${maskId})`} className="ri-dollar-coin">
              {decomposed.solidParts
                .filter((p) => p.area > 40)
                .map((part, idx) => (
                  <path key={idx} d={part.d} />
                ))}
            </g>
          </>
        ) : decomposed?.hasMaskCutouts ? (
          <>
            <defs>
              <mask id={maskId}>
                <rect x="-6" y="-6" width="36" height="36" fill="white" />
                {decomposed.cutoutParts.map((part, idx) => (
                  <path
                    key={idx}
                    d={part.d}
                    fill="black"
                    style={{ transformOrigin: cutoutOrigin(part) }}
                    className={`ri-cutout ri-cutout-${idx + 1}`}
                  />
                ))}
              </mask>
            </defs>
            <g mask={`url(#${maskId})`} className="ri-container">
              {decomposed.maskedContainerParts.map((part, idx) => (
                <path key={idx} d={part.d} className={`ri-solid-${idx + 1}`} />
              ))}
            </g>
            {/* Standalone solid shapes (e.g. sun inside frame, loupe handle) render unmasked on top */}
            {decomposed.standaloneSolidParts.map((part, idx) => (
              <path
                key={`st-${idx}`}
                d={part.d}
                style={{ transformOrigin: `${part.cx}px ${part.cy}px` }}
                className={`ri-standalone ri-standalone-${idx + 1} ri-solid-${decomposed.maskedContainerParts.length + idx + 1}`}
              />
            ))}
          </>
        ) : hasSparkles ? (
          <>
            <g className="ri-main-shape">
              {entry.solidPaths.map((p, i) => (
                <path
                  key={i}
                  d={p.d}
                  fillRule={p.fillRule}
                  clipRule={p.clipRule}
                />
              ))}
            </g>
            <path
              d="M22 -0.5L22.8 1.7L25 2.5L22.8 3.3L22 5.5L21.2 3.3L19 2.5L21.2 1.7Z"
              className="ri-sparkle-1 opacity-0"
            />
            <path
              d="M1.5 3.3L2.1 4.9L3.7 5.5L2.1 6.1L1.5 7.7L0.9 6.1L-0.7 5.5L0.9 4.9Z"
              className="ri-sparkle-2 opacity-0"
            />
            <path
              d="M23 11L23.55 12.45L25 13L23.55 13.55L23 15L22.45 13.55L21 13L22.45 12.45Z"
              className="ri-sparkle-3 opacity-0"
            />
          </>
        ) : hasRingBubbles ? (
          <>
            <g className="ri-main-shape">
              {entry.solidPaths.map((p, i) => (
                <path
                  key={i}
                  d={p.d}
                  fillRule={p.fillRule}
                  clipRule={p.clipRule}
                />
              ))}
            </g>
            <path
              d="M14.5 4.2C16.9 4.7 18.8 6.6 19.3 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="ri-ring-wave-1 opacity-0"
            />
            <path
              d="M15.4 1.4C19.1 2.2 21.8 4.9 22.6 8.6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              className="ri-ring-wave-2 opacity-0"
            />
          </>
        ) : hasPadlockSplit ? (
          <>
            {/* Top Shackle Arch (clipped above the lock body top edge) */}
            <g className="ri-lock-shackle">
              {entry.solidPaths.map((p, i) => (
                <path
                  key={`sh-${i}`}
                  d={p.d}
                  fillRule={p.fillRule}
                  clipRule={p.clipRule}
                />
              ))}
            </g>
            {/* Bottom Padlock Body (catches the mechanical clunk on latch) */}
            <g className="ri-lock-body">
              {entry.solidPaths.map((p, i) => (
                <path
                  key={`bd-${i}`}
                  d={p.d}
                  fillRule={p.fillRule}
                  clipRule={p.clipRule}
                />
              ))}
            </g>
          </>
        ) : hasStrokeDraw ? (
          <>
            {entry.linearPaths.map((p, i) => (
              <path
                key={i}
                d={p.d}
                pathLength={100}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="ri-stroke-draw-path"
              />
            ))}
          </>
        ) : hasVoiceWaves ? (
          <>
            <g className="ri-mic-body">
              {entry.solidPaths.map((p, i) => (
                <path
                  key={i}
                  d={p.d}
                  fillRule={p.fillRule}
                  clipRule={p.clipRule}
                />
              ))}
            </g>
            {/* Left & Right symmetric voice-recording wave arcs */}
            <path
              d="M4.8 6.5C3.5 8 3.5 11 4.8 12.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="ri-voice-l1 opacity-0"
            />
            <path
              d="M2.2 4.5C0.2 7 0.2 12 2.2 14.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              className="ri-voice-l2 opacity-0"
            />
            <path
              d="M19.2 6.5C20.5 8 20.5 11 19.2 12.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="ri-voice-r1 opacity-0"
            />
            <path
              d="M21.8 4.5C23.8 7 23.8 12 21.8 14.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              className="ri-voice-r2 opacity-0"
            />
          </>
        ) : hasSlashLine ? (
          <>
            <defs>
              <mask id={maskId}>
                <rect x="-6" y="-6" width="36" height="36" fill="white" />
                {/* Symmetrical transparent channel on BOTH sides of the slash line */}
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
            {/* Top half drops in from top (masked in local space so baked-in bar stays hidden & symmetrical) */}
            {entry.solidPaths[0] && (
              <g className="ri-slash-top-half">
                <path
                  d={entry.solidPaths[0].d}
                  fillRule={entry.solidPaths[0].fillRule}
                  clipRule={entry.solidPaths[0].clipRule}
                  mask={`url(#${maskId})`}
                />
              </g>
            )}
            {/* Bottom half rises in from bottom (also masked for even margin on both sides) */}
            {entry.solidPaths.slice(1).map((p, i) => (
              <g key={i + 1} className="ri-slash-bottom-half">
                <path
                  d={p.d}
                  fillRule={p.fillRule}
                  clipRule={p.clipRule}
                  mask={`url(#${maskId})`}
                />
              </g>
            ))}
            {/* Centered separator line draws in & stays with equal margin on both sides */}
            <line
              x1={slashConfig.x1}
              y1={slashConfig.y1}
              x2={slashConfig.x2}
              y2={slashConfig.y2}
              pathLength={100}
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              className="ri-slash-blade"
            />
          </>
        ) : hasLoveSparkles ? (
          <>
            <g className="ri-main-shape">
              {entry.solidPaths.map((p, i) => (
                <path
                  key={i}
                  d={p.d}
                  fillRule={p.fillRule}
                  clipRule={p.clipRule}
                />
              ))}
            </g>
            {/* Flying mini-hearts & love sparkles */}
            <path
              d="M19.5 3.6c-.5-.7-1.6-.7-2.1 0-.4.6-.3 1.4.2 1.9l1.9 1.7 1.9-1.7c.5-.5.6-1.3.2-1.9-.5-.7-1.6-.7-2.1 0Z"
              className="ri-love-float-1 opacity-0"
            />
            <path
              d="M4.6 4.8c-.4-.6-1.2-.6-1.6 0-.3.4-.2 1 .2 1.4l1.4 1.3 1.4-1.3c.4-.4.5-1 .2-1.4-.4-.6-1.2-.6-1.6 0Z"
              className="ri-love-float-2 opacity-0"
            />
            <path
              d="M12 -0.8L12.55 0.65L14 1.2L12.55 1.75L12 3.2L11.45 1.75L10 1.2L11.45 0.65Z"
              className="ri-love-spark-1 opacity-0"
            />
            <path
              d="M22.2 10.2L22.65 11.35L23.8 11.8L22.65 12.25L22.2 13.4L21.75 12.25L20.6 11.8L21.75 11.35Z"
              className="ri-love-spark-2 opacity-0"
            />
          </>
        ) : hasBadgePart && decomposed ? (
          (() => {
            // Identify the rightmost badge path (+, -, x, check) by highest cx
            let badgeIdx = 0;
            for (let i = 1; i < decomposed.solidParts.length; i++) {
              if (decomposed.solidParts[i].cx > decomposed.solidParts[badgeIdx].cx) {
                badgeIdx = i;
              }
            }
            return decomposed.solidParts.map((part, idx) => (
              <path
                key={idx}
                d={part.d}
                style={
                  idx === badgeIdx
                    ? { transformOrigin: `${part.cx}px ${part.cy}px` }
                    : undefined
                }
                className={
                  idx === badgeIdx
                    ? "ri-badge-part"
                    : `ri-user-body ri-part-${idx + 1}`
                }
              />
            ));
          })()
        ) : (
          entry.solidPaths.map((p, i) => (
            <path
              key={i}
              d={p.d}
              fillRule={p.fillRule}
              clipRule={p.clipRule}
              className={`ri-part ri-part-${i + 1}`}
            />
          ))
        )}
      </svg>
    </span>
  );
}
