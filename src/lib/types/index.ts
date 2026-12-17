import type { SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "color"> {
  size?: number;
  color?: string;
  className?: string;
}

export interface MotionIconProps {
  /** When true, transitions from outline to animated solid */
  active?: boolean;
  /** Increment to force-replay the active animation */
  replayKey?: number;
  /** Icon width/height in px */
  size?: number;
  /** Destination / active color (alias for toColor; supports CSS variables) */
  color?: string;
  /** Initial / inactive color (alias for fromColor; supports CSS variables) */
  inactiveColor?: string;
  /** Initial (inactive/outline) color — supports hex, rgb, or CSS variables e.g. "var(--icon-from)" */
  fromColor?: string;
  /** Destination (active/fill) color — supports hex, rgb, or CSS variables e.g. "var(--primary)" */
  toColor?: string;
  className?: string;
}

export interface PlayOptions {
  /** Target active state (defaults to true) */
  active?: boolean;
  /** Optional ms delay before automatically resetting back to inactive */
  resetAfterMs?: number;
  /** Optional destination color override for this animation */
  color?: string;
  /** Optional initial color override */
  fromColor?: string;
  /** Optional destination color override */
  toColor?: string;
}

export interface MotionIconHandle {
  /** Play / replay the icon animation on demand with optional params */
  play: (options?: PlayOptions) => void;
  /** Reset back to the inactive outline state */
  reset: () => void;
  /** Toggle between active (fill) and inactive (outline), or force a boolean state */
  toggle: (force?: boolean) => void;
  /** Returns whether the icon is currently in its active state */
  isActive: () => boolean;
}

export interface PairToggleOptions {
  /** Force a specific state (true = State B, false = State A); omit to flip */
  toggled?: boolean;
  /** Optional ms delay before automatically reverting to the previous state */
  resetAfterMs?: number;
}

export interface PairIconHandle {
  /** Toggle between State A and State B (accepts a boolean or options object) */
  toggle: (options?: boolean | PairToggleOptions) => void;
  /** Transition to State B (or specified state) with optional auto-reset */
  play: (options?: PairToggleOptions) => void;
  /** Reset back to State A */
  reset: () => void;
  /** Returns whether the pair is currently in State B */
  isToggled: () => boolean;
}

export type PeriodicIconPhase = "initial" | "loading" | "completed" | "failed";

export interface PeriodicIconProps {
  /** Current lifecycle phase of the periodic icon */
  phase?: PeriodicIconPhase;
  /** Icon width/height in px */
  size?: number;
  /** Primary color (used for loading & completed unless overridden) */
  color?: string;
  /** Color during the initial phase */
  initialColor?: string;
  /** Color during the loading phase */
  loadingColor?: string;
  /** Color during the completed phase */
  completedColor?: string;
  /** Color during the failed phase */
  failedColor?: string;
  /** Optional per-phase color map override */
  phaseColors?: Partial<Record<PeriodicIconPhase, string>>;
  className?: string;
}
