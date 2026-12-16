"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { AnimatedPairIcon } from "reanimated-icons/pairs";
import { useAccentColor } from "@/components/ColorContext";
import { PairInspectorModal } from "@/components/PairInspectorModal";
import { ScrollableCategoryBar } from "@/components/ScrollableCategoryBar";
import {
  ICON_PAIRS,
  PAIR_CATEGORIES,
  type IconPairEntry,
} from "@library/lib/icon-pairs";
import { ICON_BY_CODE } from "@library/lib/icon-catalog";
import { cn } from "@/lib/cn";

export default function PairsPage() {
  const { accentColor } = useAccentColor();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof PAIR_CATEGORIES)[number]>("All");
  const [iconStyle, setIconStyle] = useState<"solid" | "outline">("solid");
  const [toggledMap, setToggledMap] = useState<Record<string, boolean>>({});
  const [allToggled, setAllToggled] = useState(false);
  const [inspectedPair, setInspectedPair] = useState<IconPairEntry | null>(
    null
  );

  useEffect(() => {
    const pairParam = new URLSearchParams(window.location.search).get("pair");
    if (!pairParam) return;
    const match = ICON_PAIRS.find(
      (p) => p.id.toLowerCase() === pairParam.toLowerCase()
    );
    if (match) {
      setInspectedPair(match);
    }
  }, []);

  const openPairInspector = (pair: IconPairEntry) => {
    setInspectedPair(pair);
    window.history.replaceState(
      null,
      "",
      `/pairs?pair=${encodeURIComponent(pair.id)}`
    );
  };

  const closePairInspector = () => {
    setInspectedPair(null);
    window.history.replaceState(null, "", "/pairs");
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: ICON_PAIRS.length };
    for (const pair of ICON_PAIRS) {
      counts[pair.category] = (counts[pair.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ICON_PAIRS.filter((pair) => {
      if (category !== "All" && pair.category !== category) return false;
      if (!q) return true;
      const haystack = [
        pair.name,
        pair.category,
        pair.from.label,
        pair.to.label,
        pair.from.codeName,
        pair.to.codeName,
        pair.transition,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [search, category]);

  const toggleSingle = (id: string) => {
    setToggledMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleAll = () => {
    const next = !allToggled;
    setAllToggled(next);
    const updated: Record<string, boolean> = {};
    for (const pair of ICON_PAIRS) {
      updated[pair.id] = next;
    }
    setToggledMap(updated);
  };

  return (
    <div className="space-y-5">
      {/* Header + Controls Bento Frame */}
      <section className="space-y-4 rounded-[34px] bg-white p-4 sm:p-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E8E93]">
            Two-State Transitions
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#181818]">
            Interactive Icon Pairs ({ICON_PAIRS.length})
          </h1>
        </div>

        {/* Search + Style Toggle + Toggle All */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
              <AnimatedIcon
                name="Essential16"
                variant="outline"
                size={17}
                color="#8E8E93"
              />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pairs (e.g. Lock, Eye, Happy, Play, Mic, Theme)..."
              className="h-11 w-full rounded-full bg-[#F8F8F8] pl-11 pr-4 text-[13px] font-medium text-[#181818] outline-none placeholder:text-[#8E8E93] focus:bg-[#F2F2F2]"
            />
          </div>

          {/* Fill / Outline set switch */}
          <div className="inline-flex h-11 shrink-0 items-center rounded-full bg-[#F8F8F8] p-1">
            <button
              type="button"
              onClick={() => setIconStyle("solid")}
              className={cn(
                "h-9 cursor-pointer rounded-full px-4 text-xs font-bold transition-colors",
                iconStyle === "solid"
                  ? "bg-white text-[#181818]"
                  : "text-[#8E8E93] hover:text-[#181818]"
              )}
            >
              Fill
            </button>
            <button
              type="button"
              onClick={() => setIconStyle("outline")}
              className={cn(
                "h-9 cursor-pointer rounded-full px-4 text-xs font-bold transition-colors",
                iconStyle === "outline"
                  ? "bg-white text-[#181818]"
                  : "text-[#8E8E93] hover:text-[#181818]"
              )}
            >
              Outline
            </button>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="h-11 shrink-0 cursor-pointer rounded-full px-5 text-xs font-bold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: accentColor }}
          >
            {allToggled ? "Reset All to State A" : "Toggle All States"}
          </button>
        </div>

        {/* Category Filter Pills */}
        <ScrollableCategoryBar
          items={PAIR_CATEGORIES.map((cat) => ({
            id: cat,
            label: cat,
            count: categoryCounts[cat] ?? 0,
          }))}
          selectedId={category}
          onSelect={(id) =>
            setCategory(id as (typeof PAIR_CATEGORIES)[number])
          }
          accentColor={accentColor}
        />
      </section>

      {/* Pairs Grid Bento Frame */}
      <section className="rounded-[34px] bg-white p-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 pb-3 pt-2">
          <p className="text-xs font-bold text-[#8E8E93]">
            Showing <span className="text-[#181818]">{filtered.length}</span> of{" "}
            <span className="text-[#181818]">{ICON_PAIRS.length}</span> pairs ·
            Click any card to toggle state
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-[24px] bg-[#F8F8F8] py-16 text-center">
            <p className="text-sm font-bold text-[#181818]">
              No pairs match &ldquo;{search}&rdquo;
            </p>
            <p className="mt-1 text-xs font-medium text-[#8E8E93]">
              Try searching for Lock, Visibility, Happy, Play, or Notifications.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((pair: IconPairEntry) => {
              const toggled = Boolean(toggledMap[pair.id]);
              const activeCode = toggled
                ? pair.to.codeName
                : pair.from.codeName;
              const activeAnim =
                ICON_BY_CODE[activeCode]?.defaultAnimation ?? pair.category;
              return (
                <button
                  key={pair.id}
                  type="button"
                  onClick={() => toggleSingle(pair.id)}
                  aria-pressed={toggled}
                  className="group flex cursor-pointer flex-col items-center justify-between gap-4 rounded-[24px] bg-[#F8F8F8] p-4 text-center transition-colors hover:bg-[#F2F2F2] active:scale-[0.99]"
                >
                  {/* Top row: active icon animation badge + info button */}
                  <div className="flex w-full items-center justify-between">
                    <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#8E8E93]">
                      {activeAnim}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${pair.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          openPairInspector(pair);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            e.stopPropagation();
                            openPairInspector(pair);
                          }
                        }}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#8E8E93] transition-colors hover:text-[#181818]"
                      >
                        <AnimatedIcon
                          name="Essential43"
                          variant="outline"
                          size={13}
                          color="currentColor"
                        />
                      </span>
                      <span
                        className="h-2 w-2 rounded-full transition-colors duration-300"
                        style={{
                          backgroundColor: toggled ? accentColor : "#D1D1D6",
                        }}
                      />
                    </div>
                  </div>

                  {/* Center Icon Stage */}
                  <div className="flex h-20 w-20 items-center justify-center rounded-[24px] bg-white transition-transform duration-200 group-hover:scale-[1.03]">
                    <AnimatedPairIcon
                      pair={pair}
                      toggled={toggled}
                      iconStyle={iconStyle}
                      size={36}
                      color={accentColor}
                    />
                  </div>

                  {/* Name & State A ↔ State B pill */}
                  <div className="w-full space-y-2">
                    <p className="truncate text-[13px] font-bold text-[#181818]">
                      {pair.name}
                    </p>

                    <div className="grid grid-cols-2 items-center gap-1 rounded-full bg-white p-1 text-[11px] font-bold">
                      <span
                        className={cn(
                          "truncate rounded-full px-2 py-1 transition-colors duration-200",
                          !toggled ? "text-white" : "text-[#8E8E93]"
                        )}
                        style={
                          !toggled
                            ? { backgroundColor: accentColor }
                            : undefined
                        }
                      >
                        {pair.from.label}
                      </span>
                      <span
                        className={cn(
                          "truncate rounded-full px-2 py-1 transition-colors duration-200",
                          toggled ? "text-white" : "text-[#8E8E93]"
                        )}
                        style={
                          toggled
                            ? { backgroundColor: accentColor }
                            : undefined
                        }
                      >
                        {pair.to.label}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {inspectedPair && (
        <PairInspectorModal
          pair={inspectedPair}
          initialToggled={Boolean(toggledMap[inspectedPair.id])}
          initialStyle={iconStyle}
          onClose={closePairInspector}
        />
      )}
    </div>
  );
}
