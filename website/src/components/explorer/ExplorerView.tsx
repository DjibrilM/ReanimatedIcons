"use client";

import React, { useEffect, useMemo, useReducer, useRef } from "react";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { useAccentColor } from "@/components/ColorContext";
import { IconInspectorModal } from "@/components/IconInspectorModal";
import { ScrollableCategoryBar } from "@/components/ScrollableCategoryBar";
import {
  ICON_BY_CODE,
  ICON_CATALOG,
  ICON_CATEGORIES,
  type IconEntry,
} from "@library/lib/icon-catalog";

const PAGE_SIZE = 60;

interface ExplorerState {
  search: string;
  category: string;
  page: number;
  hoveredCode: string | null;
  allActive: boolean;
  globalReplay: number;
  inspected: IconEntry | null;
}

export function ExplorerView() {
  const { accentColor } = useAccentColor();
  const [
    { search, category, page, hoveredCode, allActive, globalReplay, inspected },
    dispatch,
  ] = useReducer(
    (prev: ExplorerState, next: Partial<ExplorerState>) => ({
      ...prev,
      ...next,
    }),
    {
      search: "",
      category: "All",
      page: 1,
      hoveredCode: null,
      allActive: false,
      globalReplay: 0,
      inspected: null,
    }
  );
  const replayTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const iconParam = new URLSearchParams(window.location.search).get("icon");
    if (!iconParam) return;
    const match =
      ICON_BY_CODE[iconParam] ??
      ICON_CATALOG.find(
        (i) => i.codeName.toLowerCase() === iconParam.toLowerCase()
      );
    if (match) {
      dispatch({ inspected: match });
    }
  }, []);

  const openInspector = (entry: IconEntry) => {
    dispatch({ inspected: entry });
    window.history.replaceState(
      null,
      "",
      `/explorer?icon=${encodeURIComponent(entry.codeName)}`
    );
  };

  const closeInspector = () => {
    dispatch({ inspected: null });
    window.history.replaceState(null, "", "/explorer");
  };

  useEffect(() => {
    return () => {
      if (replayTimerRef.current !== null) {
        window.clearTimeout(replayTimerRef.current);
      }
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ICON_CATALOG.filter((icon) => {
      if (category !== "All" && icon.category !== category) return false;
      if (q && !icon.searchText.includes(q)) return false;
      return true;
    });
  }, [search, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  const handleReplayVisible = () => {
    if (replayTimerRef.current !== null) {
      window.clearTimeout(replayTimerRef.current);
      replayTimerRef.current = null;
    }
    const wasAllActive = allActive;
    dispatch({ allActive: true, globalReplay: globalReplay + 1 });

    if (!wasAllActive) {
      replayTimerRef.current = window.setTimeout(() => {
        dispatch({ allActive: false });
        replayTimerRef.current = null;
      }, 1150);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header + Controls Bento Frame */}
      <section className="space-y-4 rounded-[34px] bg-white p-4 sm:p-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
            Icon Explorer
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-brand-text">
            Browse &amp; Customize All {ICON_CATALOG.length} Icons
          </h1>
        </div>

        {/* Search & Replay Controls */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
              <AnimatedIcon
                name="Essential16"
                variant="outline"
                size={17}
                color="var(--brand-muted)"
              />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) =>
                dispatch({ search: e.target.value, page: 1 })
              }
              placeholder="Search icons (e.g. Home, Bell, Money, Security)..."
              className="h-11 w-full rounded-full bg-brand-bg pl-11 pr-4 text-[13px] font-medium text-brand-text outline-none placeholder:text-brand-muted focus:bg-brand-hover-subtle"
            />
          </div>

          <button
            type="button"
            onClick={handleReplayVisible}
            className="h-11 shrink-0 cursor-pointer rounded-full px-5 text-xs font-bold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: accentColor }}
          >
            Replay All
          </button>
        </div>

        {/* Category Filter Pills */}
        <ScrollableCategoryBar
          items={[
            { id: "All", label: "All", count: ICON_CATALOG.length },
            ...ICON_CATEGORIES.map((cat) => ({
              id: cat.name,
              label: cat.name,
              count: cat.count,
            })),
          ]}
          selectedId={category}
          onSelect={(id) => dispatch({ category: id, page: 1 })}
          accentColor={accentColor}
        />
      </section>

      {/* Results Grid Bento Frame */}
      <section className="rounded-[34px] bg-white p-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 pb-3 pt-2">
          <p className="text-xs font-bold text-brand-muted">
            Showing{" "}
            <span className="text-brand-text">{pageItems.length}</span> of{" "}
            <span className="text-brand-text">{filtered.length}</span> icons ·
            Hover to animate, click to inspect &amp; copy
          </p>

          <button
            type="button"
            onClick={() => {
              if (replayTimerRef.current !== null) {
                window.clearTimeout(replayTimerRef.current);
                replayTimerRef.current = null;
              }
              dispatch({ allActive: !allActive, globalReplay: globalReplay + 1 });
            }}
            className="cursor-pointer rounded-full bg-brand-bg px-3 py-1 text-[11px] font-bold text-brand-text hover:bg-brand-hover"
          >
            {allActive ? "Switch Grid to Outline" : "Animate Grid to Fill"}
          </button>
        </div>

        {pageItems.length === 0 ? (
          <div className="rounded-[24px] bg-brand-bg py-16 text-center">
            <p className="text-sm font-bold text-brand-text">
              No icons match &ldquo;{search}&rdquo;
            </p>
            <p className="mt-1 text-xs font-medium text-brand-muted">
              Try searching by category like Essential, Messages, Money, or Users.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
            {pageItems.map((icon) => {
              const isHovered = hoveredCode === icon.codeName;
              const isActive = allActive || isHovered;

              return (
                <button
                  key={icon.codeName}
                  type="button"
                  onMouseEnter={() => dispatch({ hoveredCode: icon.codeName })}
                  onMouseLeave={() =>
                    dispatch({
                      hoveredCode:
                        hoveredCode === icon.codeName ? null : hoveredCode,
                    })
                  }
                  onClick={() => openInspector(icon)}
                  className="group flex cursor-pointer flex-col items-center justify-between gap-2.5 rounded-[22px] bg-brand-bg p-4 text-center transition-colors hover:bg-brand-hover-subtle"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-white">
                    <AnimatedIcon
                      name={icon.codeName}
                      entry={icon}
                      active={isActive}
                      replayKey={globalReplay + (isHovered ? 1 : 0)}
                      size={24}
                      color={accentColor}
                    />
                  </div>
                  <div className="w-full min-w-0">
                    <p className="truncate text-xs font-bold text-brand-text">
                      {icon.name}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] font-medium text-brand-muted">
                      {icon.name !== icon.codeName
                        ? `${icon.codeName} · ${icon.defaultAnimation}`
                        : icon.defaultAnimation}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-3 flex items-center justify-between px-3 pb-1.5 pt-2">
            <span className="text-xs font-bold text-brand-muted">
              Page {safePage} of {totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => dispatch({ page: Math.max(1, safePage - 1) })}
                className="h-9 cursor-pointer rounded-full bg-brand-bg px-4 text-xs font-bold text-brand-text disabled:cursor-not-allowed disabled:opacity-40"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() =>
                  dispatch({ page: Math.min(totalPages, safePage + 1) })
                }
                className="h-9 cursor-pointer rounded-full bg-brand-bg px-4 text-xs font-bold text-brand-text disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      {inspected && (
        <IconInspectorModal entry={inspected} onClose={closeInspector} />
      )}
    </div>
  );
}
