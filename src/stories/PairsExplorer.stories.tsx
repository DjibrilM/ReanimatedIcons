import React, { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { AnimatedPairIcon } from "../components/AnimatedPairIcon";
import { ICON_PAIRS, PAIR_CATEGORIES } from "../lib/icon-pairs";

const SWATCHES = [
  "#181818",
  "#EE3B41",
  "#10B981",
  "#2563EB",
  "#7C3AED",
  "#F59E0B",
];

function PairsExplorerGrid() {
  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState<(typeof PAIR_CATEGORIES)[number]>("All");
  const [fromColor, setFromColor] = useState("#181818");
  const [toColor, setToColor] = useState("#EE3B41");
  const [iconStyle, setIconStyle] = useState<"solid" | "outline">("solid");
  const [toggledMap, setToggledMap] = useState<Record<string, boolean>>({});
  const [allToggled, setAllToggled] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ICON_PAIRS.filter((pair) => {
      if (category !== "All" && pair.category !== category) return false;
      if (!q) return true;
      return `${pair.name} ${pair.category} ${pair.from.label} ${pair.to.label}`
        .toLowerCase()
        .includes(q);
    });
  }, [search, category]);

  const handleToggleAll = () => {
    const next = !allToggled;
    setAllToggled(next);
    const updated: Record<string, boolean> = {};
    for (const pair of ICON_PAIRS) updated[pair.id] = next;
    setToggledMap(updated);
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
              Pairs Explorer
            </div>
            <h1
              style={{
                margin: "2px 0 0",
                fontSize: 22,
                fontWeight: 800,
                color: "#181818",
              }}
            >
              Interactive Pairs ({filtered.length})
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
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pairs (e.g. Lock, Eye, Happy, Play, Menu)..."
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

          <div
            style={{
              display: "inline-flex",
              background: "#F8F8F8",
              borderRadius: 999,
              padding: 4,
            }}
          >
            {(["solid", "outline"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setIconStyle(st)}
                style={{
                  border: "none",
                  borderRadius: 999,
                  padding: "6px 14px",
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                  background: iconStyle === st ? "#FFFFFF" : "transparent",
                  color: iconStyle === st ? "#181818" : "#8E8E93",
                }}
              >
                {st === "solid" ? "Fill" : "Outline"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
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
            {allToggled ? "Reset All" : "Toggle All"}
          </button>
        </div>

        <div style={{ display: "flex", gap: 6, overflowX: "auto" }}>
          {PAIR_CATEGORIES.map((cat) => {
            const selected = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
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
                {cat}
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
          gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
          gap: 10,
        }}
      >
        {filtered.map((pair) => {
          const toggled = Boolean(toggledMap[pair.id]);
          return (
            <button
              key={pair.id}
              type="button"
              onClick={() =>
                setToggledMap((prev) => ({ ...prev, [pair.id]: !prev[pair.id] }))
              }
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                padding: 16,
                borderRadius: 22,
                border: "none",
                background: "#F8F8F8",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 22,
                  background: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AnimatedPairIcon
                  pair={pair}
                  toggled={toggled}
                  iconStyle={iconStyle}
                  size={34}
                  fromColor={fromColor}
                  toColor={toColor}
                />
              </div>

              <div style={{ width: "100%", textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#181818",
                    marginBottom: 8,
                  }}
                >
                  {pair.name}
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 4,
                    background: "#FFFFFF",
                    borderRadius: 999,
                    padding: 4,
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  <span
                    style={{
                      borderRadius: 999,
                      padding: "4px 6px",
                      background: !toggled ? fromColor : "transparent",
                      color: !toggled ? "#FFFFFF" : "#8E8E93",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {pair.from.label}
                  </span>
                  <span
                    style={{
                      borderRadius: 999,
                      padding: "4px 6px",
                      background: toggled ? toColor : "transparent",
                      color: toggled ? "#FFFFFF" : "#8E8E93",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {pair.to.label}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const meta: Meta<typeof PairsExplorerGrid> = {
  title: "Explorer/Pairs",
  component: PairsExplorerGrid,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof PairsExplorerGrid>;

export const AllPairs: Story = {};
