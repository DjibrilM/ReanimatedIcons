"use client";

import React from "react";
import type { IconEntry } from "@library/lib/icon-catalog";
import type { IconAnimationPreset } from "@library/lib/animations";
import type { DecomposedSvg } from "@library/lib/svg-parts";
import type { SlashLineConfig } from "@/components/animated-icon/AnimatedIcon";

function getCutoutOrigin(
  presetId: IconAnimationPreset,
  p: { cx: number; cy: number; minX: number; maxY: number }
) {
  if (presetId === "chart-bars") return `${p.cx}px ${p.maxY}px`;
  if (presetId === "lines-type") return `${p.minX}px ${p.cy}px`;
  return `${p.cx}px ${p.cy}px`;
}

export interface AnimatedIconSolidContentProps {
  entry: IconEntry;
  presetId: IconAnimationPreset;
  maskId: string;
  slashConfig: SlashLineConfig;
  decomposed: DecomposedSvg | null;
  flags: {
    hasSparkles: boolean;
    hasRingBubbles: boolean;
    hasSlashLine: boolean;
    hasDollarWrite: boolean;
    hasLoveSparkles: boolean;
    hasBadgePart: boolean;
    hasStrokeDraw: boolean;
    hasVoiceWaves: boolean;
    hasPadlockSplit: boolean;
  };
}

export function AnimatedIconSolidContent({
  entry,
  presetId,
  maskId,
  slashConfig,
  decomposed,
  flags,
}: AnimatedIconSolidContentProps) {
  const {
    hasSparkles,
    hasRingBubbles,
    hasSlashLine,
    hasDollarWrite,
    hasLoveSparkles,
    hasBadgePart,
    hasStrokeDraw,
    hasVoiceWaves,
    hasPadlockSplit,
  } = flags;

  if (hasDollarWrite && decomposed) {
    return (
      <>
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path
              d="M 14.8 8.7 C 14.6 7.4 13.4 6.6 12 6.6 C 10.4 6.6 9.3 7.4 9.3 8.8 C 9.3 10.4 10.7 11.1 12 11.5 C 13.4 11.9 14.8 12.6 14.8 14.3 C 14.8 15.8 13.5 16.8 12 16.8 C 10.5 16.8 9.4 16 9.2 14.6"
              fill="none"
              stroke="black"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ri-dollar-s"
            />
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
        <g mask={`url(#${maskId})`} className="ri-dollar-coin">
          {decomposed.solidParts
            .filter((p) => p.area > 40)
            .map((part, idx) => (
              <path key={idx} d={part.d} />
            ))}
        </g>
      </>
    );
  }

  if (decomposed?.hasMaskCutouts) {
    return (
      <>
        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            {decomposed.cutoutParts.map((part, idx) => (
              <path
                key={idx}
                d={part.d}
                fill="black"
                style={{ transformOrigin: getCutoutOrigin(presetId, part) }}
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
        {decomposed.standaloneSolidParts.map((part, idx) => (
          <path
            key={`st-${idx}`}
            d={part.d}
            style={{ transformOrigin: `${part.cx}px ${part.cy}px` }}
            className={`ri-standalone ri-standalone-${idx + 1} ri-solid-${decomposed.maskedContainerParts.length + idx + 1}`}
          />
        ))}
      </>
    );
  }

  if (hasSparkles) {
    return (
      <>
        <g className="ri-main-shape">
          {entry.solidPaths.map((p, i) => (
            <path key={i} d={p.d} fillRule={p.fillRule} clipRule={p.clipRule} />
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
    );
  }

  if (hasRingBubbles) {
    return (
      <>
        <g className="ri-main-shape">
          {entry.solidPaths.map((p, i) => (
            <path key={i} d={p.d} fillRule={p.fillRule} clipRule={p.clipRule} />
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
    );
  }

  if (hasPadlockSplit) {
    return (
      <>
        <g className="ri-lock-shackle">
          {entry.solidPaths.map((p, i) => (
            <path key={`sh-${i}`} d={p.d} fillRule={p.fillRule} clipRule={p.clipRule} />
          ))}
        </g>
        <g className="ri-lock-body">
          {entry.solidPaths.map((p, i) => (
            <path key={`bd-${i}`} d={p.d} fillRule={p.fillRule} clipRule={p.clipRule} />
          ))}
        </g>
      </>
    );
  }

  if (hasStrokeDraw) {
    return (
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
    );
  }

  if (hasVoiceWaves) {
    return (
      <>
        <g className="ri-mic-body">
          {entry.solidPaths.map((p, i) => (
            <path key={i} d={p.d} fillRule={p.fillRule} clipRule={p.clipRule} />
          ))}
        </g>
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
    );
  }

  if (hasSlashLine) {
    return (
      <>
        <defs>
          <mask id={maskId}>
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
    );
  }

  if (hasLoveSparkles) {
    return (
      <>
        <g className="ri-main-shape">
          {entry.solidPaths.map((p, i) => (
            <path key={i} d={p.d} fillRule={p.fillRule} clipRule={p.clipRule} />
          ))}
        </g>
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
    );
  }

  if (hasBadgePart && decomposed) {
    let badgeIdx = 0;
    for (let i = 1; i < decomposed.solidParts.length; i++) {
      if (decomposed.solidParts[i].cx > decomposed.solidParts[badgeIdx].cx) {
        badgeIdx = i;
      }
    }
    return (
      <>
        {decomposed.solidParts.map((part, idx) => (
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
        ))}
      </>
    );
  }

  return (
    <>
      {entry.solidPaths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fillRule={p.fillRule}
          clipRule={p.clipRule}
          className={`ri-part ri-part-${i + 1}`}
        />
      ))}
    </>
  );
}
