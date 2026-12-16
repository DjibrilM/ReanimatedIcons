import React, { useMemo, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import * as MotionIcons from "../components/icons";
import { ICON_CATALOG, ICON_CATEGORIES } from "../lib/icon-catalog";
import type { MotionIconHandle, MotionIconProps } from "../lib/types";

const SWATCHES = [
  "#181818",
  "#EE3B41",
  "#10B981",
  "#2563EB",
  "#7C3AED",
  "#F59E0B",
];

type MotionIconComponent = React.ForwardRefExoticComponent<
  MotionIconProps & React.RefAttributes<MotionIconHandle>
>;

const ICON_MAP = MotionIcons as unknown as Record<string, MotionIconComponent>;

function MotionExplorerGrid({
  initialFromColor = "#181818",
  initialToColor = "#EE3B41",
  initialSize = 26,
}: {
  initialFromColor?: string;
  initialToColor?: string;
  initialSize?: number;
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [fromColor, setFromColor] = useState(initialFromColor);
  const [toColor, setToColor] = useState(initialToColor);
  const [size, setSize] = useState(initialSize);
  const [activeMap, setActiveMap] = useState<Record<string, boolean>>({});
  const refs = useRef<Record<string, MotionIconHandle | null>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ICON_CATALOG.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (q && !item.searchText.includes(q)) return false;
      return true;
    });
  }, [search, category]);

  const handlePlayAll = () => {
    for (const item of filtered) {
      refs.current[item.codeName]?.play({ resetAfterMs: 1200 });
    }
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
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#8E8E93",
              }}
            >
              Motion Explorer
            </div>
            <h1
              style={{
                margin: "2px 0 0",
                fontSize: 22,
                fontWeight: 800,
                color: "#181818",
              }}
            >
              Animated Icons ({filtered.length})
            </h1>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#8E8E93" }}>
                From
              </span>
              {SWATCHES.map((hex) => (
                <button
                  key={`from-${hex}`}
                  type="button"
                  aria-label={`From color ${hex}`}
                  onClick={() => setFromColor(hex)}
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 999,
                    border:
                      fromColor === hex
                        ? "2px solid #181818"
                        : "2px solid transparent",
                    background: hex,
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>

            <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#8E8E93" }}>
                To
              </span>
              {SWATCHES.map((hex) => (
                <button
                  key={`to-${hex}`}
                  type="button"
                  aria-label={`To color ${hex}`}
                  onClick={() => setToColor(hex)}
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 999,
                    border:
                      toColor === hex
                        ? "2px solid #181818"
                        : "2px solid transparent",
                    background: hex,
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>

            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                fontWeight: 700,
                color: "#8E8E93",
              }}
            >
              {size}px
              <input
                type="range"
                min={18}
                max={48}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
              />
            </label>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search icons (e.g. Home, Bell, Heart, Lock)..."
            style={{
              flex: 1,
              minWidth: 220,
              height: 40,
              borderRadius: 999,
              border: "none",
              background: "#F8F8F8",
              padding: "0 16px",
              fontSize: 13,
              fontWeight: 500,
              color: "#181818",
              outline: "none",
            }}
          />
          <button
            type="button"
            onClick={handlePlayAll}
            style={{
              height: 40,
              padding: "0 18px",
              borderRadius: 999,
              border: "none",
              background: toColor,
              color: "#FFFFFF",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Play All
          </button>
        </div>

        <div
          style={{
            display: "flex",
            gap: 6,
            overflowX: "auto",
            paddingBottom: 2,
          }}
        >
          <button
            type="button"
            onClick={() => setCategory("All")}
            style={{
              flexShrink: 0,
              borderRadius: 999,
              border: "none",
              padding: "6px 14px",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
              background: category === "All" ? toColor : "#F8F8F8",
              color: category === "All" ? "#FFFFFF" : "#8E8E93",
            }}
          >
            All ({ICON_CATALOG.length})
          </button>
          {ICON_CATEGORIES.map((cat) => {
            const selected = category === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setCategory(cat.name)}
                style={{
                  flexShrink: 0,
                  borderRadius: 999,
                  border: "none",
                  padding: "6px 14px",
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                  background: selected ? toColor : "#F8F8F8",
                  color: selected ? "#FFFFFF" : "#8E8E93",
                }}
              >
                {cat.name} ({cat.count})
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          background: "#FFFFFF",
          borderRadius: 28,
          padding: 12,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(136px, 1fr))",
          gap: 10,
        }}
      >
        {filtered.map((item) => {
          const Comp = ICON_MAP[item.codeName];
          if (!Comp) return null;
          const isActive = Boolean(activeMap[item.codeName]);
          return (
            <button
              key={item.codeName}
              type="button"
              onMouseEnter={() =>
                setActiveMap((prev) => ({ ...prev, [item.codeName]: true }))
              }
              onMouseLeave={() =>
                setActiveMap((prev) => ({ ...prev, [item.codeName]: false }))
              }
              onClick={() => refs.current[item.codeName]?.toggle()}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
                padding: 16,
                borderRadius: 20,
                border: "none",
                background: "#F8F8F8",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Comp
                  ref={(el) => {
                    refs.current[item.codeName] = el;
                  }}
                  active={isActive}
                  size={size}
                  fromColor={fromColor}
                  toColor={toColor}
                />
              </div>
              <div style={{ textAlign: "center", width: "100%" }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#181818",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item.name}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 500,
                    color: "#8E8E93",
                    marginTop: 2,
                  }}
                >
                  {item.codeName}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const meta: Meta<typeof MotionExplorerGrid> = {
  title: "Explorer/Motion Icons",
  component: MotionExplorerGrid,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof MotionExplorerGrid>;

export const AllIcons: Story = {};
