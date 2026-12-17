import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  CarTrip,
  FormSubmit,
  LoadingCheck,
  PhoneCall,
  ProgressCheck,
  ShieldVerify,
  TaskChecklist,
  TrashDelete,
  type PeriodicIconPhase,
  type PeriodicIconProps,
} from "../periodic";

const PHASES: PeriodicIconPhase[] = [
  "initial",
  "loading",
  "completed",
  "failed",
];

const PERIODIC_ITEMS: Array<{
  id: string;
  name: string;
  description: string;
  Component: React.ComponentType<PeriodicIconProps>;
}> = [
  {
    id: "loading-check",
    name: "LoadingCheck",
    description: "Idle ring → Spinner → Check / Cross",
    Component: LoadingCheck,
  },
  {
    id: "car-trip",
    name: "CarTrip",
    description: "Parked → Driving bounce + speed lines → Arrived / Failed",
    Component: CarTrip,
  },
  {
    id: "phone-call",
    name: "PhoneCall",
    description: "Idle → Ringing + waves → Connected / Missed",
    Component: PhoneCall,
  },
  {
    id: "form-submit",
    name: "FormSubmit",
    description: "Fields → Sequential pulse → Submitted / Error",
    Component: FormSubmit,
  },
  {
    id: "trash-delete",
    name: "TrashDelete",
    description: "Closed → Lid lift + shake → Deleted / Error",
    Component: TrashDelete,
  },
  {
    id: "progress-check",
    name: "ProgressCheck",
    description: "Empty track → Shimmer fill → Circle Check / Error",
    Component: ProgressCheck,
  },
  {
    id: "shield-verify",
    name: "ShieldVerify",
    description: "Idle shield → Scan beam → Verified / Failed",
    Component: ShieldVerify,
  },
  {
    id: "task-checklist",
    name: "TaskChecklist",
    description: "Unchecked → Row pulse → Checked / Failed rows",
    Component: TaskChecklist,
  },
];

function PeriodicExplorerGrid() {
  const [globalPhase, setGlobalPhase] =
    useState<PeriodicIconPhase>("initial");
  const [phaseMap, setPhaseMap] = useState<Record<string, PeriodicIconPhase>>(
    {}
  );
  const [initialColor, setInitialColor] = useState("#8E8E93");
  const [loadingColor, setLoadingColor] = useState("#2563EB");
  const [completedColor, setCompletedColor] = useState("#10B981");
  const [failedColor, setFailedColor] = useState("#EE3B41");
  const [size, setSize] = useState(40);

  const applyAll = (phase: PeriodicIconPhase) => {
    setGlobalPhase(phase);
    const next: Record<string, PeriodicIconPhase> = {};
    for (const item of PERIODIC_ITEMS) next[item.id] = phase;
    setPhaseMap(next);
  };

  const cycleOne = (id: string) => {
    const current = phaseMap[id] ?? globalPhase;
    const next = PHASES[(PHASES.indexOf(current) + 1) % PHASES.length];
    setPhaseMap((prev) => ({ ...prev, [id]: next }));
  };

  return (
    <div
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        background: "#F8F8F8",
        minHeight: "100vh",
        padding: 20,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          background: "#FFFFFF",
          borderRadius: 28,
          padding: 20,
          marginBottom: 16,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: 22, color: "#181818" }}>
              Periodic Icons ({PERIODIC_ITEMS.length})
            </h1>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#8E8E93" }}>
              4-phase lifecycle icons (initial → loading → completed / failed)
              with per-state color controls.
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {PHASES.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => applyAll(p)}
                style={{
                  border: "none",
                  borderRadius: 999,
                  padding: "8px 14px",
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                  background: globalPhase === p ? "#181818" : "#F8F8F8",
                  color: globalPhase === p ? "#FFFFFF" : "#181818",
                }}
              >
                All: {p}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 16,
            fontSize: 12,
            fontWeight: 600,
            color: "#8E8E93",
          }}
        >
          <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
            initialColor
            <input
              type="color"
              value={initialColor}
              onChange={(e) => setInitialColor(e.target.value)}
            />
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
            loadingColor
            <input
              type="color"
              value={loadingColor}
              onChange={(e) => setLoadingColor(e.target.value)}
            />
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
            completedColor
            <input
              type="color"
              value={completedColor}
              onChange={(e) => setCompletedColor(e.target.value)}
            />
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
            failedColor
            <input
              type="color"
              value={failedColor}
              onChange={(e) => setFailedColor(e.target.value)}
            />
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
            Size {size}px
            <input
              type="range"
              min={20}
              max={64}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
            />
          </label>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 12,
        }}
      >
        {PERIODIC_ITEMS.map(({ id, name, description, Component }) => {
          const phase = phaseMap[id] ?? globalPhase;
          return (
            <div
              key={id}
              style={{
                background: "#FFFFFF",
                borderRadius: 24,
                padding: 16,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                textAlign: "center",
              }}
            >
              <button
                type="button"
                onClick={() => cycleOne(id)}
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  border: "none",
                  background: "#F8F8F8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
                title="Click to cycle phase"
              >
                <Component
                  phase={phase}
                  size={size}
                  initialColor={initialColor}
                  loadingColor={loadingColor}
                  completedColor={completedColor}
                  failedColor={failedColor}
                />
              </button>

              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#181818" }}>
                  {name}
                </div>
                <div style={{ fontSize: 11, color: "#8E8E93", marginTop: 2 }}>
                  {description}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: 4,
                }}
              >
                {PHASES.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPhaseMap((prev) => ({ ...prev, [id]: p }))}
                    style={{
                      border: "none",
                      borderRadius: 999,
                      padding: "4px 9px",
                      fontSize: 10,
                      fontWeight: 700,
                      cursor: "pointer",
                      background: phase === p ? "#181818" : "#F8F8F8",
                      color: phase === p ? "#FFFFFF" : "#8E8E93",
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const meta: Meta<typeof PeriodicExplorerGrid> = {
  title: "Explorer/Periodic",
  component: PeriodicExplorerGrid,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof PeriodicExplorerGrid>;

export const AllPeriodicIcons: Story = {};
