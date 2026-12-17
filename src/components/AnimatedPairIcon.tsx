"use client";

import React, {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { ICON_BY_CODE, type SvgPathDef } from "../lib/icon-catalog";
import type { IconPairEntry } from "../lib/icon-pairs";
import type {
  MotionIconProps,
  PairIconHandle,
  PairToggleOptions,
} from "../lib/types";
import { cn } from "../lib/cn";
import { LikeSupport3 } from "./icons/LikeSupport3";
import { LikeSupport5 } from "./icons/LikeSupport5";
import { LikeSupport6 } from "./icons/LikeSupport6";
import { LikeSupport8 } from "./icons/LikeSupport8";
import { Essential20 } from "./icons/Essential20";
import { Essential21 } from "./icons/Essential21";
import { Security7 } from "./icons/Security7";
import { Security8 } from "./icons/Security8";
import { Security9 } from "./icons/Security9";
import { Security10 } from "./icons/Security10";
import { Security11 } from "./icons/Security11";
import { Security12 } from "./icons/Security12";
import { Security7 as Security7Outline } from "./icons/outline/Security7";
import { Security8 as Security8Outline } from "./icons/outline/Security8";
import { Security9 as Security9Outline } from "./icons/outline/Security9";
import { Security10 as Security10Outline } from "./icons/outline/Security10";
import { Security11 as Security11Outline } from "./icons/outline/Security11";
import { Security12 as Security12Outline } from "./icons/outline/Security12";

const MOTION_ICONS: Record<
  string,
  React.ForwardRefExoticComponent<MotionIconProps>
> = {
  LikeSupport3,
  LikeSupport5,
  LikeSupport6,
  LikeSupport8,
  Essential20,
  Essential21,
  Security7,
  Security8,
  Security9,
  Security10,
  Security11,
  Security12,
};

const OUTLINE_PADLOCKS: Record<
  string,
  React.ComponentType<{ size?: number; color?: string }>
> = {
  Security7: Security7Outline,
  Security8: Security8Outline,
  Security9: Security9Outline,
  Security10: Security10Outline,
  Security11: Security11Outline,
  Security12: Security12Outline,
};

export interface AnimatedPairIconProps {
  pair: IconPairEntry;
  /** false = state A (`pair.from`), true = state B (`pair.to`) */
  toggled?: boolean;
  /** Render style for two-icon pairs: filled solid (animated) or outline */
  iconStyle?: "solid" | "outline";
  /** Icon width/height in px */
  size?: number;
  /** Fallback foreground color for both states (supports CSS variables) */
  color?: string;
  /** Initial / State A color — supports hex, rgb, or CSS variables e.g. "var(--foreground)" */
  fromColor?: string;
  /** Destination / State B color — supports hex, rgb, or CSS variables e.g. "var(--primary)" */
  toColor?: string;
  className?: string;
}

/**
 * Human-like morphing face for Happy (LikeSupport12) ↔ Sad (LikeSupport13):
 * - Mouth smoothly bends from smile (M 7 14 Q 12 20 17 14) through neutral to frown (M 7 17 Q 12 11 17 17)
 * - Eyes naturally blink mid-transition and droop/lift with the expression
 * - Head gently shakes side-to-side with 3D facial parallax when turning sad, and lifts brightly when turning happy
 */
function MorphingFacePair({
  sad,
  iconStyle,
  size,
  color,
  className,
}: {
  sad: boolean;
  iconStyle: "solid" | "outline";
  size: number;
  color: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  // p = 0 (Happy) → 1 (Sad)
  const [p, setP] = useState(sad ? 1 : 0);
  // phase in [0, 1] tracks the active transition progress for blink + head shake/nod
  const [phase, setPhase] = useState(1);
  const [direction, setDirection] = useState<"to-sad" | "to-happy" | "idle">("idle");
  const pRef = useRef(sad ? 1 : 0);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      const initial = sad ? 1 : 0;
      pRef.current = initial;
      setP(initial);
      setPhase(1);
      return;
    }

    const from = pRef.current;
    const to = sad ? 1 : 0;
    const duration = sad ? 640 : 520;
    const start = performance.now();
    setDirection(sad ? "to-sad" : "to-happy");

    let rafId = 0;
    const tick = (now: number) => {
      const raw = Math.min(1, (now - start) / duration);
      // Smooth cubic ease-in-out with gentle organic settle
      const eased =
        raw < 0.5
          ? 4 * raw * raw * raw
          : 1 - Math.pow(-2 * raw + 2, 3) / 2;

      const currentP = from + (to - from) * eased;
      pRef.current = currentP;
      setP(currentP);
      setPhase(raw);

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDirection("idle");
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [sad]);

  // ── Mouth Bezier Interpolation ──────────────────────────────────────────────
  // Happy (p=0): M 7 14 Q 12 20 17 14
  // Sad   (p=1): M 7 17 Q 12 11 17 17
  const endY = 14 + 3 * p;
  const ctrlY = 20 - 9 * p;
  const mouthD = `M 7 ${endY.toFixed(2)} Q 12 ${ctrlY.toFixed(2)} 17 ${endY.toFixed(2)}`;

  // ── Human Eye Motion: mid-transition blink + droop when sad / lift when happy ─
  // Natural blink peaks around phase = 0.36
  const blinkFactor =
    direction === "idle"
      ? 0
      : Math.exp(-Math.pow((phase - 0.36) / 0.14, 2));
  const baseEyeY = 8 + 0.75 * p;
  const eyeRy = Math.max(0.22, (1.06 - 0.14 * p) * (1 - 0.78 * blinkFactor));
  const eyeRx = 1.0 + 0.12 * blinkFactor + 0.05 * p;
  const eyeTilt = 14 * p; // subtle sad inner droop on elliptical eyes

  // ── Head Motion & 3D Facial Parallax ────────────────────────────────────────
  let headX = 0;
  let headY = 0;
  let headRot = 0;
  let faceParallaxX = 0;
  let faceParallaxY = 0;

  if (direction === "to-sad") {
    // Damped side-to-side human head shake as mouth turns into a frown
    const envelope = Math.sin(Math.PI * phase) * Math.pow(1 - phase, 0.35);
    const wave = Math.sin(phase * Math.PI * 3.5);
    headX = -2.4 * wave * envelope;
    headRot = -8.5 * wave * envelope;
    headY = 0.9 * Math.sin(Math.PI * phase);
    faceParallaxX = -1.6 * wave * envelope;
    faceParallaxY = 0.45 * Math.sin(Math.PI * phase);
  } else if (direction === "to-happy") {
    // Bright cheerful lift / nod when smiling
    const lift = Math.sin(Math.PI * phase);
    headY = -1.5 * lift;
    headRot = 4 * Math.sin(phase * Math.PI * 2) * (1 - phase);
    faceParallaxY = -0.7 * lift;
  }

  const maskId = `face-morph-mask-${uid}`;

  const facialFeatures = (fillColor: string) => (
    <g
      transform={`translate(${faceParallaxX.toFixed(2)}, ${faceParallaxY.toFixed(2)})`}
    >
      {/* Left Eye */}
      <ellipse
        cx="9"
        cy={baseEyeY.toFixed(2)}
        rx={eyeRx.toFixed(2)}
        ry={eyeRy.toFixed(2)}
        fill={fillColor}
        transform={
          eyeTilt > 0.1
            ? `rotate(${(-eyeTilt).toFixed(1)} 9 ${baseEyeY.toFixed(2)})`
            : undefined
        }
      />
      {/* Right Eye */}
      <ellipse
        cx="15"
        cy={baseEyeY.toFixed(2)}
        rx={eyeRx.toFixed(2)}
        ry={eyeRy.toFixed(2)}
        fill={fillColor}
        transform={
          eyeTilt > 0.1
            ? `rotate(${eyeTilt.toFixed(1)} 15 ${baseEyeY.toFixed(2)})`
            : undefined
        }
      />
      {/* Bending Mouth Line */}
      <path
        d={mouthD}
        fill="none"
        stroke={fillColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className
      )}
      style={{ width: size, height: size, color }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          overflow: "visible",
          transform: `translate(${headX.toFixed(2)}px, ${headY.toFixed(2)}px) rotate(${headRot.toFixed(2)}deg)`,
          transformOrigin: "50% 60%",
        }}
      >
        {iconStyle === "outline" ? (
          <>
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            {facialFeatures("currentColor")}
          </>
        ) : (
          <>
            <defs>
              <mask
                id={maskId}
                maskUnits="userSpaceOnUse"
                x="-2"
                y="-2"
                width="28"
                height="28"
              >
                <rect x="-2" y="-2" width="28" height="28" fill="white" />
                {facialFeatures("black")}
              </mask>
            </defs>
            <circle
              cx="12"
              cy="12"
              r="10"
              fill="currentColor"
              mask={`url(#${maskId})`}
            />
          </>
        )}
      </svg>
    </span>
  );
}

function getSlashCoords(toCodeName: string) {
  switch (toCodeName) {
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

const STAR_SPARKLES = [
  { x: 12, y: 12, sx: "-9px", sy: "-9px", sd: "20ms" },
  { x: 12, y: 12, sx: "9px", sy: "-9px", sd: "60ms" },
  { x: 12, y: 12, sx: "-9px", sy: "9px", sd: "90ms" },
  { x: 12, y: 12, sx: "9px", sy: "9px", sd: "40ms" },
];

function renderSvgPaths(paths: SvgPathDef[]) {
  return paths.map((p, idx) => (
    <path
      key={idx}
      d={p.d}
      fill="currentColor"
      fillRule={p.fillRule}
      clipRule={p.clipRule}
    />
  ));
}

function useHasInteracted(toggled: boolean): boolean {
  const [hasInteracted, setHasInteracted] = useState(false);
  const initialRef = useRef(toggled);

  useEffect(() => {
    if (toggled !== initialRef.current) {
      setHasInteracted(true);
    }
  }, [toggled]);

  return hasInteracted;
}

function TwoIconTransitionPair({
  pair,
  toggled,
  iconStyle,
  size,
  color,
  className,
}: {
  pair: IconPairEntry;
  toggled: boolean;
  iconStyle: "solid" | "outline";
  size: number;
  color: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const hasInteracted = useHasInteracted(toggled);
  const fromEntry = ICON_BY_CODE[pair.from.codeName];
  const toEntry = ICON_BY_CODE[pair.to.codeName];
  if (!fromEntry || !toEntry) return null;

  const fromPaths =
    iconStyle === "outline" ? fromEntry.outlinePaths : fromEntry.solidPaths;
  const toPaths =
    iconStyle === "outline" ? toEntry.outlinePaths : toEntry.solidPaths;

  // 1. Slash Cut (Eye, Mic, Video, Photo, Audio, Speaker, Call Mute)
  if (pair.transition === "slash") {
    const slash = getSlashCoords(pair.to.codeName);
    const maskId = `pair-slash-mask-${uid}`;
    const bladeWidth = iconStyle === "outline" ? 1.65 : 1.8;

    return (
      <span
        className={cn(
          "ri-pair-stage relative inline-flex shrink-0 items-center justify-center",
          className
        )}
        style={{ width: size, height: size, color }}
        aria-hidden="true"
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: "visible" }}
        >
          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="-2"
              y="-2"
              width="28"
              height="28"
            >
              <rect x="-2" y="-2" width="28" height="28" fill="white" />
              <line
                x1={slash.x1}
                y1={slash.y1}
                x2={slash.x2}
                y2={slash.y2}
                stroke="black"
                strokeWidth="4.4"
                strokeLinecap="round"
                pathLength={100}
                className="ri-pair-slash-channel"
                style={{
                  strokeDashoffset: toggled ? 0 : 102,
                  opacity: toggled ? 1 : 0,
                }}
              />
            </mask>
          </defs>

          <g
            key={toggled ? "on" : "off"}
            className="ri-pair-slash-base ri-pair-slash-recoil"
          >
            <g mask={`url(#${maskId})`}>{renderSvgPaths(fromPaths)}</g>
          </g>

          <line
            x1={slash.x1}
            y1={slash.y1}
            x2={slash.x2}
            y2={slash.y2}
            stroke="currentColor"
            strokeWidth={bladeWidth}
            strokeLinecap="round"
            pathLength={100}
            className="ri-pair-slash-blade"
            style={{
              strokeDashoffset: toggled ? 0 : 102,
              opacity: toggled ? 1 : 0,
            }}
          />
        </svg>
      </span>
    );
  }

  // 2. Padlock Shackle Latch (Locked ↔ Unlocked)
  if (pair.transition === "shackle") {
    return (
      <span
        className={cn(
          "ri-pair-stage relative inline-flex shrink-0 items-center justify-center",
          className
        )}
        style={{ width: size, height: size, color }}
        aria-hidden="true"
      >
        <span
          key={toggled ? "unlocked-body" : "locked-body"}
          className="ri-pair-layer ri-pair-shackle-body ri-pair-shackle-click"
          style={{ clipPath: "inset(29.5% -25% -25% -25%)" }}
        >
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            {renderSvgPaths(fromPaths)}
          </svg>
        </span>

        <span
          className="ri-pair-layer ri-pair-shackle-top"
          style={{
            clipPath: "inset(-35% -25% 70% -25%)",
            opacity: toggled ? 0 : 1,
            transform: toggled
              ? "translateY(-3.5px) rotate(-14deg) scale(0.92)"
              : "translateY(0) rotate(0deg) scale(1)",
          }}
        >
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            style={{ overflow: "visible" }}
          >
            {renderSvgPaths(fromPaths)}
          </svg>
        </span>

        <span
          className="ri-pair-layer ri-pair-shackle-top"
          style={{
            clipPath: "inset(-35% -25% 70% -25%)",
            opacity: toggled ? 1 : 0,
            transform: toggled
              ? "translateY(0) rotate(0deg) scale(1)"
              : "translateY(3px) rotate(12deg) scale(0.9)",
          }}
        >
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            style={{ overflow: "visible" }}
          >
            {renderSvgPaths(toPaths)}
          </svg>
        </span>
      </span>
    );
  }

  // 3. Horizon Rise & Set (Sun ↔ Moon, Midday ↔ Sunset)
  if (pair.transition === "horizon") {
    return (
      <span
        className={cn(
          "ri-pair-stage relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg",
          className
        )}
        style={{ width: size, height: size, color }}
        aria-hidden="true"
      >
        <span
          className="ri-pair-layer ri-pair-horizon-layer"
          style={{
            opacity: toggled ? 0 : 1,
            transform: toggled
              ? "translateY(13px) scale(0.72)"
              : "translateY(0) scale(1)",
          }}
        >
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            {renderSvgPaths(fromPaths)}
          </svg>
        </span>

        <span
          className="ri-pair-layer ri-pair-horizon-layer"
          style={{
            opacity: toggled ? 1 : 0,
            transform: toggled
              ? "translateY(0) scale(1)"
              : "translateY(13px) scale(0.72)",
          }}
        >
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            {renderSvgPaths(toPaths)}
          </svg>
        </span>
      </span>
    );
  }

  // 4. Battery Charge Sweep
  if (pair.transition === "battery-charge") {
    return (
      <span
        className={cn(
          "ri-pair-stage relative inline-flex shrink-0 items-center justify-center",
          className
        )}
        style={{ width: size, height: size, color }}
        aria-hidden="true"
      >
        <span
          className="ri-pair-layer ri-pair-battery-layer"
          style={{
            opacity: toggled ? 0.2 : 1,
            transform: toggled ? "scale(0.96)" : "scale(1)",
          }}
        >
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            {renderSvgPaths(fromPaths)}
          </svg>
        </span>

        <span
          className="ri-pair-layer ri-pair-battery-layer"
          style={{
            clipPath: toggled ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
            opacity: toggled ? 1 : 0,
            transform: toggled ? "scale(1.03)" : "scale(0.96)",
          }}
        >
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            {renderSvgPaths(toPaths)}
          </svg>
        </span>
      </span>
    );
  }

  // 5. Badge Ping (Bell, Chat, Mail, Incoming Call)
  if (pair.transition === "badge-ping") {
    return (
      <span
        className={cn(
          "ri-pair-stage relative inline-flex shrink-0 items-center justify-center",
          className
        )}
        style={{ width: size, height: size, color }}
        aria-hidden="true"
      >
        <span
          className="ri-pair-layer transition-all duration-250"
          style={{
            opacity: toggled ? 0 : 1,
            transform: toggled ? "scale(0.9)" : "scale(1)",
          }}
        >
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            {renderSvgPaths(fromPaths)}
          </svg>
        </span>

        {toggled && (
          <span className="ri-pair-layer ri-pair-ping-on">
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill="none"
              style={{ overflow: "visible" }}
            >
              {renderSvgPaths(toPaths)}
              <circle
                cx="18.5"
                cy="5.5"
                r="2.4"
                stroke="currentColor"
                strokeWidth="1.4"
                fill="none"
                className="ri-pair-ping-ring"
              />
            </svg>
          </span>
        )}
      </span>
    );
  }

  // 6. Star Sparkle Unlock (Medal, Ribbon, Trophy)
  if (pair.transition === "star-burst") {
    return (
      <span
        className={cn(
          "ri-pair-stage relative inline-flex shrink-0 items-center justify-center",
          className
        )}
        style={{ width: size, height: size, color }}
        aria-hidden="true"
      >
        <span
          className="ri-pair-layer transition-all duration-300"
          style={{
            opacity: toggled ? 0 : 1,
            transform: toggled ? "scale(0.75)" : "scale(1)",
          }}
        >
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            {renderSvgPaths(fromPaths)}
          </svg>
        </span>

        {toggled && (
          <span className="ri-pair-layer ri-pair-star-on">
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill="none"
              style={{ overflow: "visible" }}
            >
              {renderSvgPaths(toPaths)}
              {STAR_SPARKLES.map((s, i) => (
                <path
                  key={i}
                  d={`M${s.x} ${s.y - 2.2} L${s.x + 0.6} ${s.y - 0.6} L${s.x + 2.2} ${s.y} L${s.x + 0.6} ${s.y + 0.6} L${s.x} ${s.y + 2.2} L${s.x - 0.6} ${s.y + 0.6} L${s.x - 2.2} ${s.y} L${s.x - 0.6} ${s.y - 0.6} Z`}
                  fill="currentColor"
                  className="ri-pair-spark"
                  style={
                    {
                      "--sx": s.sx,
                      "--sy": s.sy,
                      "--sd": s.sd,
                    } as React.CSSProperties
                  }
                />
              ))}
            </svg>
          </span>
        )}
      </span>
    );
  }

  // 7. Dual-Layer Physics Transitions
  const getLayer = (isActiveLayer: boolean, isToLayer: boolean) => {
    switch (pair.transition) {
      case "slide-x":
        return {
          cls: "ri-pair-slide-layer",
          transform: isActiveLayer
            ? "translateX(0) scale(1)"
            : isToLayer
            ? "translateX(-9px) scale(0.86)"
            : "translateX(9px) scale(0.86)",
        };
      case "slide-y":
        return {
          cls: "ri-pair-slide-layer",
          transform: isActiveLayer
            ? "translateY(0) scale(1)"
            : isToLayer
            ? "translateY(9px) scale(0.86)"
            : "translateY(-9px) scale(0.86)",
        };
      case "flip-y":
        return {
          cls: "ri-pair-flipy-layer",
          transform: isActiveLayer
            ? "rotateX(0deg) scale(1)"
            : isToLayer
            ? "rotateX(-90deg) scale(0.82)"
            : "rotateX(90deg) scale(0.82)",
        };
      case "flip-x":
        return {
          cls: "ri-pair-flipx-layer",
          transform: isActiveLayer
            ? "rotateY(0deg) scale(1)"
            : isToLayer
            ? "rotateY(-90deg) scale(0.82)"
            : "rotateY(90deg) scale(0.82)",
        };
      case "stamp":
        return {
          cls: "ri-pair-stamp-layer",
          transform: isActiveLayer
            ? "scale(1) translateY(0)"
            : isToLayer
            ? "scale(1.26) translateY(-2px)"
            : "scale(0.62) translateY(2px)",
        };
      case "rotate-morph":
        return {
          cls: "ri-pair-rotate-layer",
          transform: isActiveLayer
            ? "rotate(0deg) scale(1)"
            : isToLayer
            ? "rotate(-90deg) scale(0.48)"
            : "rotate(90deg) scale(0.48)",
        };
      case "twist-45":
        return {
          cls: "ri-pair-twist-layer",
          transform: isActiveLayer
            ? "rotate(0deg) scale(1)"
            : isToLayer
            ? "rotate(-45deg) scale(0.75)"
            : "rotate(45deg) scale(0.75)",
        };
      case "mood":
        return {
          cls: "ri-pair-mood-layer",
          transform: isActiveLayer
            ? "translateY(0) scale(1)"
            : isToLayer
            ? "translateY(4px) scale(0.7)"
            : "translateY(-4px) scale(0.7)",
        };
      case "morph-scale":
      default:
        return {
          cls: "ri-pair-morph-layer",
          transform: isActiveLayer
            ? "scaleX(1) scaleY(1)"
            : isToLayer
            ? "scaleX(0.55) scaleY(1.22)"
            : "scaleX(1.22) scaleY(0.55)",
        };
    }
  };

  const fromVisual = getLayer(!toggled, false);
  const toVisual = getLayer(toggled, true);
  const showLikeSparkles =
    pair.id === "thumb-vote" && !toggled && hasInteracted;

  return (
    <span
      className={cn(
        "ri-pair-stage relative inline-flex shrink-0 items-center justify-center",
        className
      )}
      style={{ width: size, height: size, color }}
      aria-hidden="true"
    >
      <span
        className={cn("ri-pair-layer", fromVisual.cls)}
        style={{
          opacity: toggled ? 0 : 1,
          transform: fromVisual.transform,
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          style={{ overflow: "visible" }}
        >
          {renderSvgPaths(fromPaths)}
          {showLikeSparkles && (
            <>
              <path
                d="M22 -0.5L22.8 1.7L25 2.5L22.8 3.3L22 5.5L21.2 3.3L19 2.5L21.2 1.7Z"
                fill="currentColor"
                className="ri-pair-spark"
                style={
                  {
                    "--sx": "2.2px",
                    "--sy": "-2.4px",
                    "--sd": "70ms",
                  } as React.CSSProperties
                }
              />
              <path
                d="M1.5 3.3L2.1 4.9L3.7 5.5L2.1 6.1L1.5 7.7L0.9 6.1L-0.7 5.5L0.9 4.9Z"
                fill="currentColor"
                className="ri-pair-spark"
                style={
                  {
                    "--sx": "-2.2px",
                    "--sy": "-1.8px",
                    "--sd": "140ms",
                  } as React.CSSProperties
                }
              />
              <path
                d="M23 11L23.55 12.45L25 13L23.55 13.55L23 15L22.45 13.55L21 13L22.45 12.45Z"
                fill="currentColor"
                className="ri-pair-spark"
                style={
                  {
                    "--sx": "2.4px",
                    "--sy": "1px",
                    "--sd": "200ms",
                  } as React.CSSProperties
                }
              />
            </>
          )}
        </svg>
      </span>

      <span
        className={cn("ri-pair-layer", toVisual.cls)}
        style={{
          opacity: toggled ? 1 : 0,
          transform: toVisual.transform,
        }}
      >
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          {renderSvgPaths(toPaths)}
        </svg>
      </span>
    </span>
  );
}

function MorphingMenuCrossPair({
  open,
  size,
  color,
  className,
}: {
  open: boolean;
  size: number;
  color: string;
  className?: string;
}) {
  const barTransition =
    "transform 420ms cubic-bezier(0.34, 1.45, 0.64, 1), opacity 220ms ease";

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className
      )}
      style={{ width: size, height: size, color }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: "visible" }}
      >
        {/* Top bar → glides to center & rotates +45° */}
        <line
          x1="5"
          y1="6"
          x2="19"
          y2="6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{
            transformOrigin: "12px 6px",
            transition: barTransition,
            transform: open
              ? "translateY(6px) rotate(45deg)"
              : "translateY(0px) rotate(0deg)",
          }}
        />
        {/* Middle bar → compresses horizontally & fades out */}
        <line
          x1="5"
          y1="12"
          x2="19"
          y2="12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{
            transformOrigin: "12px 12px",
            transition: barTransition,
            transform: open ? "scaleX(0)" : "scaleX(1)",
            opacity: open ? 0 : 1,
          }}
        />
        {/* Bottom bar → glides to center & rotates -45° */}
        <line
          x1="5"
          y1="18"
          x2="19"
          y2="18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{
            transformOrigin: "12px 18px",
            transition: barTransition,
            transform: open
              ? "translateY(-6px) rotate(-45deg)"
              : "translateY(0px) rotate(0deg)",
          }}
        />
      </svg>
    </span>
  );
}

function MorphingShieldPair({
  variant,
  toggled,
  iconStyle,
  size,
  color,
  className,
}: {
  variant: "verdict" | "protect";
  toggled: boolean;
  iconStyle: "solid" | "outline";
  size: number;
  color: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const shieldEntry = ICON_BY_CODE["Security13"];
  const hasInteracted = useHasInteracted(toggled);

  if (!shieldEntry) return null;

  const shieldPaths =
    iconStyle === "outline" ? shieldEntry.outlinePaths : shieldEntry.solidPaths;
  const showCheck = variant === "verdict" ? !toggled : toggled;
  const showCross = variant === "verdict" && toggled;

  const animClass = !hasInteracted
    ? undefined
    : showCross
    ? "ri-shield-deny"
    : showCheck
    ? "ri-shield-approve"
    : undefined;

  const maskId = `shield-morph-mask-${uid}`;

  const renderSymbols = (strokeColor: string) => (
    <>
      {/* Checkmark (drawn left-to-right) */}
      <path
        d="M 9.0 11.8 L 11.25 14.0 L 15.0 9.95"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
        className="ri-shield-stroke"
        style={{
          strokeDashoffset: showCheck ? 0 : 102,
          opacity: showCheck ? 1 : 0,
          transitionDelay: showCheck ? "80ms" : "0ms",
        }}
      />
      {/* Cross stroke 1 */}
      <line
        x1="10.12"
        y1="10.12"
        x2="14.36"
        y2="14.36"
        stroke={strokeColor}
        strokeWidth="1.55"
        strokeLinecap="round"
        pathLength={100}
        className="ri-shield-stroke"
        style={{
          strokeDashoffset: showCross ? 0 : 102,
          opacity: showCross ? 1 : 0,
          transitionDelay: showCross ? "50ms" : "0ms",
        }}
      />
      {/* Cross stroke 2 (staggered) */}
      <line
        x1="14.36"
        y1="10.12"
        x2="10.12"
        y2="14.36"
        stroke={strokeColor}
        strokeWidth="1.55"
        strokeLinecap="round"
        pathLength={100}
        className="ri-shield-stroke"
        style={{
          strokeDashoffset: showCross ? 0 : 102,
          opacity: showCross ? 1 : 0,
          transitionDelay: showCross ? "140ms" : "0ms",
        }}
      />
    </>
  );

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className
      )}
      style={{ width: size, height: size, color }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={animClass}
        style={{ overflow: "visible" }}
      >
        {iconStyle === "outline" ? (
          <>
            {renderSvgPaths(shieldPaths)}
            {renderSymbols("currentColor")}
          </>
        ) : (
          <>
            <defs>
              <mask
                id={maskId}
                maskUnits="userSpaceOnUse"
                x="-2"
                y="-2"
                width="28"
                height="28"
              >
                <rect x="-2" y="-2" width="28" height="28" fill="white" />
                {renderSymbols("black")}
              </mask>
            </defs>
            <g mask={`url(#${maskId})`}>{renderSvgPaths(shieldPaths)}</g>
          </>
        )}
      </svg>
    </span>
  );
}

function MorphingPeoplePair({
  pairId,
  toggled,
  iconStyle,
  size,
  color,
  className,
}: {
  pairId: "solo-team" | "team-org" | "user-add-remove" | "user-verify-block";
  toggled: boolean;
  iconStyle: "solid" | "outline";
  size: number;
  color: string;
  className?: string;
}) {
  const hasInteracted = useHasInteracted(toggled);

  const personTransition =
    "transform 460ms cubic-bezier(0.34, 1.42, 0.64, 1), opacity 240ms ease";

  // 1. Personal ↔ Team: front person shifts slightly right while companion steps out from behind
  if (pairId === "solo-team") {
    const entry = ICON_BY_CODE["Users9"];
    if (!entry) return null;
    const paths = iconStyle === "outline" ? entry.outlinePaths : entry.solidPaths;
    const front = iconStyle === "outline" ? [paths[0], paths[1]] : [paths[0], paths[2]];
    const back = iconStyle === "outline" ? [paths[2], paths[3]] : [paths[1], paths[3]];

    return (
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center",
          className
        )}
        style={{ width: size, height: size, color }}
        aria-hidden="true"
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          style={{ overflow: "visible" }}
        >
          {/* Back companion steps out from behind the main person */}
          <g
            style={{
              transformOrigin: "10px 13px",
              transition: personTransition,
              transform: toggled
                ? "translateX(0px) scale(1)"
                : "translateX(5.5px) scale(0.68)",
              opacity: toggled ? 1 : 0,
            }}
          >
            {renderSvgPaths(back.filter(Boolean))}
          </g>

          {/* Main front person stays anchored, centering when solo */}
          <g
            style={{
              transformOrigin: "14.75px 13px",
              transition: personTransition,
              transform: toggled
                ? "translateX(0px) scale(1)"
                : "translateX(-2.75px) scale(1.06)",
            }}
          >
            {renderSvgPaths(front.filter(Boolean))}
          </g>
        </svg>
      </span>
    );
  }

  // 2. Small Team ↔ Everyone: 3rd companion steps out from behind the center person
  if (pairId === "team-org") {
    const entry = ICON_BY_CODE["Users11"];
    if (!entry) return null;
    const paths = iconStyle === "outline" ? entry.outlinePaths : entry.solidPaths;
    const center = iconStyle === "outline" ? [paths[0], paths[1]] : [paths[1], paths[3]];
    const left = iconStyle === "outline" ? [paths[2], paths[3]] : [paths[0], paths[4]];
    const right = iconStyle === "outline" ? [paths[4], paths[5]] : [paths[2], paths[5]];

    return (
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center",
          className
        )}
        style={{ width: size, height: size, color }}
        aria-hidden="true"
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          style={{ overflow: "visible" }}
        >
          {/* Right companion steps out from behind center */}
          <g
            style={{
              transformOrigin: "17px 13px",
              transition: personTransition,
              transform: toggled
                ? "translateX(0px) scale(1)"
                : "translateX(-6px) scale(0.66)",
              opacity: toggled ? 1 : 0,
            }}
          >
            {renderSvgPaths(right.filter(Boolean))}
          </g>

          {/* Left companion + Center person glide slightly to rebalance */}
          <g
            style={{
              transformOrigin: "10px 13px",
              transition: personTransition,
              transform: toggled ? "translateX(0px)" : "translateX(2.4px)",
            }}
          >
            {renderSvgPaths(left.filter(Boolean))}
            {renderSvgPaths(center.filter(Boolean))}
          </g>
        </svg>
      </span>
    );
  }

  // 3. Add Member (+) ↔ Remove (-): person anchored, vertical bar of + spins & collapses into -
  if (pairId === "user-add-remove") {
    const entry = ICON_BY_CODE["Users2"];
    if (!entry) return null;
    const paths = iconStyle === "outline" ? entry.outlinePaths : entry.solidPaths;
    const person = [paths[0], paths[2]].filter(Boolean);

    return (
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center",
          className
        )}
        style={{ width: size, height: size, color }}
        aria-hidden="true"
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          style={{ overflow: "visible" }}
        >
          {/* Anchored user silhouette with subtle welcoming / recoil shift */}
          <g
            style={{
              transformOrigin: "9px 14px",
              transition: personTransition,
              transform: toggled
                ? "translateX(-0.6px) scale(0.98)"
                : "translateX(0px) scale(1)",
            }}
          >
            {renderSvgPaths(person)}
          </g>

          {/* Horizontal bar (always present) */}
          <line
            x1="16"
            y1="11.75"
            x2="22"
            y2="11.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Vertical bar collapses & spins 90° cleanly into the horizontal bar */}
          <line
            x1="19"
            y1="8.75"
            x2="19"
            y2="14.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{
              transformOrigin: "19px 11.75px",
              transition:
                "transform 380ms cubic-bezier(0.34, 1.5, 0.64, 1), opacity 200ms ease",
              transform: toggled
                ? "rotate(90deg) scaleY(0)"
                : "rotate(0deg) scaleY(1)",
              opacity: toggled ? 0 : 1,
            }}
          />
        </svg>
      </span>
    );
  }

  // 4. User Verification (✓ ↔ ×): person anchored, Users8 (✓) ↔ Users7 (×) with matching cutouts
  const verifiedEntry = ICON_BY_CODE["Users8"];
  const blockedEntry = ICON_BY_CODE["Users7"];
  if (!verifiedEntry || !blockedEntry) return null;
  const verifiedPaths =
    iconStyle === "outline"
      ? verifiedEntry.outlinePaths
      : verifiedEntry.solidPaths;
  const blockedPaths =
    iconStyle === "outline"
      ? blockedEntry.outlinePaths
      : blockedEntry.solidPaths;

  const showCheck = !toggled;
  const showCross = toggled;
  const animClass = !hasInteracted
    ? undefined
    : showCross
    ? "ri-shield-deny"
    : "ri-shield-approve";

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className
      )}
      style={{ width: size, height: size, color }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={animClass}
        style={{ overflow: "visible" }}
      >
        <g
          style={{
            opacity: showCheck ? 1 : 0,
            transform: showCheck ? "scale(1)" : "scale(0.95)",
            transformOrigin: "12px 12px",
            transition:
              "opacity 220ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {renderSvgPaths(verifiedPaths)}
        </g>

        <g
          style={{
            opacity: showCross ? 1 : 0,
            transform: showCross
              ? "translateX(-1px) scale(1)"
              : "translateX(-1px) scale(0.95)",
            transformOrigin: "12px 12px",
            transition:
              "opacity 220ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {renderSvgPaths(blockedPaths)}
        </g>
      </svg>
    </span>
  );
}

const PIN_SOLID_BODY =
  "M 12 0.25 C 7.117 0.25 3.25 4.493 3.25 9.609 C 3.25 11.249 4.065 13.181 5.091 14.995 C 6.133 16.837 7.463 18.676 8.629 20.163 L 8.668 20.213 C 9.237 20.939 9.722 21.557 10.192 21.984 C 10.705 22.45 11.271 22.755 12 22.755 C 12.729 22.755 13.295 22.45 13.808 21.984 C 14.278 21.557 14.763 20.939 15.332 20.213 L 15.371 20.163 C 16.537 18.676 17.867 16.837 18.909 14.995 C 19.935 13.181 20.75 11.249 20.75 9.609 C 20.75 4.493 16.883 0.25 12 0.25 Z";

const PIN_OUTLINE_BODY =
  "M 12 0.25 C 7.117 0.25 3.25 4.493 3.25 9.609 C 3.25 11.249 4.065 13.181 5.091 14.995 C 6.133 16.837 7.463 18.676 8.629 20.163 L 8.668 20.213 C 9.237 20.939 9.722 21.557 10.192 21.984 C 10.705 22.45 11.271 22.755 12 22.755 C 12.729 22.755 13.295 22.45 13.808 21.984 C 14.278 21.557 14.763 20.939 15.332 20.213 L 15.371 20.163 C 16.537 18.676 17.867 16.837 18.909 14.995 C 19.935 13.181 20.75 11.249 20.75 9.609 C 20.75 4.493 16.883 0.25 12 0.25 Z M 4.75 9.609 C 4.75 5.216 8.047 1.75 12 1.75 C 15.953 1.75 19.25 5.216 19.25 9.609 C 19.25 10.835 18.61 12.476 17.604 14.256 C 16.614 16.006 15.334 17.779 14.191 19.238 C 13.572 20.027 13.164 20.543 12.799 20.874 C 12.466 21.176 12.244 21.255 12 21.255 C 11.756 21.255 11.534 21.176 11.201 20.874 C 10.836 20.543 10.428 20.027 9.809 19.238 C 8.666 17.779 7.386 16.006 6.396 14.256 C 5.39 12.476 4.75 10.835 4.75 9.609 Z";

function MorphingPinPair({
  pairId,
  toggled,
  iconStyle,
  size,
  color,
  className,
}: {
  pairId: "pin-add-remove" | "pin-verify-cancel";
  toggled: boolean;
  iconStyle: "solid" | "outline";
  size: number;
  color: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const hasInteracted = useHasInteracted(toggled);
  const maskId = `ri-pin-pair-${uid}`;
  const isSolid = iconStyle === "solid";
  const innerStroke = isSolid ? "black" : "currentColor";

  const renderInner = () => {
    if (pairId === "pin-add-remove") {
      return (
        <>
          <line
            x1="9"
            y1="10"
            x2="15"
            y2="10"
            stroke={innerStroke}
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <line
            x1="12"
            y1="7"
            x2="12"
            y2="13"
            stroke={innerStroke}
            strokeWidth="1.65"
            strokeLinecap="round"
            style={{
              transformOrigin: "12px 10px",
              transition:
                "transform 380ms cubic-bezier(0.34, 1.5, 0.64, 1), opacity 200ms ease",
              transform: toggled
                ? "rotate(90deg) scaleY(0)"
                : "rotate(0deg) scaleY(1)",
              opacity: toggled ? 0 : 1,
            }}
          />
        </>
      );
    }

    const showCheck = !toggled;
    const showCross = toggled;
    return (
      <>
        <path
          d="M 8.9 10.1 L 11.1 12.1 L 15.1 7.8"
          fill="none"
          stroke={innerStroke}
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          className="ri-shield-stroke"
          style={{
            strokeDashoffset: showCheck ? 0 : 102,
            opacity: showCheck ? 1 : 0,
            transitionDelay: showCheck ? "70ms" : "0ms",
          }}
        />
        <line
          x1="9.6"
          y1="7.6"
          x2="14.4"
          y2="12.4"
          stroke={innerStroke}
          strokeWidth="1.65"
          strokeLinecap="round"
          pathLength={100}
          className="ri-shield-stroke"
          style={{
            strokeDashoffset: showCross ? 0 : 102,
            opacity: showCross ? 1 : 0,
            transitionDelay: showCross ? "40ms" : "0ms",
          }}
        />
        <line
          x1="14.4"
          y1="7.6"
          x2="9.6"
          y2="12.4"
          stroke={innerStroke}
          strokeWidth="1.65"
          strokeLinecap="round"
          pathLength={100}
          className="ri-shield-stroke"
          style={{
            strokeDashoffset: showCross ? 0 : 102,
            opacity: showCross ? 1 : 0,
            transitionDelay: showCross ? "130ms" : "0ms",
          }}
        />
      </>
    );
  };

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className
      )}
      style={{ width: size, height: size, color }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={
          !hasInteracted
            ? undefined
            : toggled
            ? "ri-shield-deny"
            : "ri-shield-approve"
        }
        style={{ overflow: "visible" }}
      >
        {isSolid ? (
          <>
            <defs>
              <mask id={maskId}>
                <rect x="-6" y="-6" width="36" height="36" fill="white" />
                {renderInner()}
              </mask>
            </defs>
            <path
              d={PIN_SOLID_BODY}
              fill="currentColor"
              mask={`url(#${maskId})`}
            />
          </>
        ) : (
          <>
            <path
              d={PIN_OUTLINE_BODY}
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
            />
            {renderInner()}
          </>
        )}
      </svg>
    </span>
  );
}

export const AnimatedPairIcon = forwardRef<
  PairIconHandle,
  AnimatedPairIconProps
>(function AnimatedPairIcon(
  {
    pair,
    toggled = false,
    iconStyle = "solid",
    size = 28,
    color,
    fromColor,
    toColor,
    className,
  },
  ref
) {
  const [override, setOverride] = useState<{
    base: boolean;
    value: boolean;
  } | null>(null);
  const internalToggled =
    override !== null && override.base === toggled ? override.value : toggled;

  const resolvedFromColor =
    fromColor ?? color ?? "var(--ri-from-color, #181818)";
  const resolvedToColor =
    toColor ?? color ?? "var(--ri-to-color, var(--accent, #181818))";
  const activeColor = internalToggled ? resolvedToColor : resolvedFromColor;

  const toggledRef = useRef(internalToggled);
  const basePropRef = useRef(toggled);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    toggledRef.current = internalToggled;
    basePropRef.current = toggled;
  }, [internalToggled, toggled]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useImperativeHandle(
    ref,
    () => ({
      toggle(options?: boolean | PairToggleOptions) {
        clearTimer();
        const prev = toggledRef.current;
        const next =
          typeof options === "boolean"
            ? options
            : typeof options?.toggled === "boolean"
            ? options.toggled
            : !prev;
        toggledRef.current = next;
        setOverride({ base: basePropRef.current, value: next });

        if (
          typeof options === "object" &&
          options?.resetAfterMs &&
          options.resetAfterMs > 0
        ) {
          timerRef.current = window.setTimeout(() => {
            toggledRef.current = prev;
            setOverride({ base: basePropRef.current, value: prev });
            timerRef.current = null;
          }, options.resetAfterMs);
        }
      },
      play(options?: PairToggleOptions) {
        clearTimer();
        const next = options?.toggled ?? true;
        toggledRef.current = next;
        setOverride({ base: basePropRef.current, value: next });

        if (options?.resetAfterMs && options.resetAfterMs > 0) {
          timerRef.current = window.setTimeout(() => {
            toggledRef.current = false;
            setOverride({ base: basePropRef.current, value: false });
            timerRef.current = null;
          }, options.resetAfterMs);
        }
      },
      reset() {
        clearTimer();
        toggledRef.current = false;
        setOverride({ base: basePropRef.current, value: false });
      },
      isToggled() {
        return toggledRef.current;
      },
    }),
    []
  );

  // 1. Human-like continuous morphing face for Happy ↔ Sad
  if (pair.id === "happy-sad") {
    return (
      <MorphingFacePair
        sad={internalToggled}
        iconStyle={iconStyle}
        size={size}
        color={activeColor}
        className={cn("transition-colors duration-300", className)}
      />
    );
  }

  // 1b. Classic Hamburger ↔ Cross morph for Menu Toggle
  if (pair.id === "menu-cross") {
    return (
      <MorphingMenuCrossPair
        open={internalToggled}
        size={size}
        color={activeColor}
        className={cn("transition-colors duration-300", className)}
      />
    );
  }

  // 1c. Shield Verdict (✓ ↔ × with shake) & Shield Protection (Idle ↔ ✓)
  if (pair.id === "shield-status" || pair.id === "shield-protect") {
    return (
      <MorphingShieldPair
        variant={pair.id === "shield-status" ? "verdict" : "protect"}
        toggled={internalToggled}
        iconStyle={iconStyle}
        size={size}
        color={activeColor}
        className={cn("transition-colors duration-300", className)}
      />
    );
  }

  // 1d. People choreography (companion step-out, + ↔ - collapse, ✓ ↔ × shake)
  if (
    pair.id === "solo-team" ||
    pair.id === "team-org" ||
    pair.id === "user-add-remove" ||
    pair.id === "user-verify-block"
  ) {
    return (
      <MorphingPeoplePair
        pairId={pair.id}
        toggled={internalToggled}
        iconStyle={iconStyle}
        size={size}
        color={activeColor}
        className={cn("transition-colors duration-300", className)}
      />
    );
  }

  // 1e. Map Pin choreography (anchored pin, + ↔ − collapse and ✓ ↔ × inside)
  if (pair.id === "pin-add-remove" || pair.id === "pin-verify-cancel") {
    return (
      <MorphingPinPair
        pairId={pair.id}
        toggled={internalToggled}
        iconStyle={iconStyle}
        size={size}
        color={activeColor}
        className={cn("transition-colors duration-300", className)}
      />
    );
  }

  // 2. Outline ↔ Fill pairs (Love, Star, Bookmark): directly use standalone motion components
  if (pair.mode === "outline-to-fill") {
    const MotionComp = MOTION_ICONS[pair.from.codeName];
    if (!MotionComp) return null;
    return (
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center",
          className
        )}
        style={{ width: size, height: size }}
      >
        <MotionComp
          active={internalToggled}
          size={size}
          fromColor={resolvedFromColor}
          toColor={resolvedToColor}
        />
      </span>
    );
  }

  // 2b. Padlocks: directly use standalone padlock components
  if (pair.transition === "shackle") {
    const currentCode = internalToggled ? pair.to.codeName : pair.from.codeName;
    if (iconStyle === "outline") {
      const OutlineComp = OUTLINE_PADLOCKS[currentCode];
      if (!OutlineComp) return null;
      return (
        <span
          className={cn(
            "relative inline-flex shrink-0 items-center justify-center transition-colors duration-300",
            className
          )}
          style={{ width: size, height: size }}
        >
          <OutlineComp key={currentCode} size={size} color={activeColor} />
        </span>
      );
    }
    const MotionComp = MOTION_ICONS[currentCode];
    if (!MotionComp) return null;
    return (
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center",
          className
        )}
        style={{ width: size, height: size }}
      >
        <MotionComp
          key={currentCode}
          active
          size={size}
          fromColor={resolvedFromColor}
          toColor={activeColor}
        />
      </span>
    );
  }

  // 3. All other two-icon pairs: dedicated two-state transitions
  return (
    <TwoIconTransitionPair
      pair={pair}
      toggled={internalToggled}
      iconStyle={iconStyle}
      size={size}
      color={activeColor}
      className={cn("transition-colors duration-300", className)}
    />
  );
});
AnimatedPairIcon.displayName = "AnimatedPairIcon";
