import type { PeriodicIconPhase, PeriodicIconProps } from "../../lib/types";

export function resolvePeriodicColor(
  phase: PeriodicIconPhase,
  {
    color = "var(--ri-to-color, var(--accent, #181818))",
    initialColor = "var(--ri-from-color, #8E8E93)",
    loadingColor,
    completedColor,
    failedColor = "var(--ri-failed-color, #EF4444)",
    phaseColors,
  }: PeriodicIconProps
): string {
  const override = phaseColors?.[phase];
  if (override) return override;
  switch (phase) {
    case "initial":
      return initialColor;
    case "loading":
      return loadingColor ?? color;
    case "completed":
      return completedColor ?? color;
    case "failed":
      return failedColor;
  }
}
