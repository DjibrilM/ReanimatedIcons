"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { cn } from "@/lib/cn";

export interface CategoryPillItem {
  id: string;
  label: string;
  count?: number;
}

interface ScrollableCategoryBarProps {
  items: CategoryPillItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  accentColor: string;
}

export function ScrollableCategoryBar({
  items,
  selectedId,
  onSelect,
  accentColor,
}: ScrollableCategoryBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;

    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    window.addEventListener("resize", updateScrollState);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [items, updateScrollState]);

  const scrollBy = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.55));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const hasOverflow = canScrollLeft || canScrollRight;

  return (
    <div className="relative flex items-center gap-1.5">
      {hasOverflow && (
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          disabled={!canScrollLeft}
          aria-label="Scroll categories left"
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-bg transition-all",
            canScrollLeft
              ? "cursor-pointer text-brand-text hover:bg-brand-hover active:scale-95"
              : "cursor-not-allowed opacity-35"
          )}
        >
          <AnimatedIcon
            name="Arrows27"
            variant="outline"
            size={14}
            color="var(--brand-text)"
          />
        </button>
      )}

      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto scroll-smooth"
        >
          {items.map((item) => {
            const selected = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={cn(
                  "shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                  selected
                    ? "text-white"
                    : "bg-brand-bg text-brand-muted hover:text-brand-text"
                )}
                style={selected ? { backgroundColor: accentColor } : undefined}
              >
                {item.count !== undefined
                  ? `${item.label} (${item.count})`
                  : item.label}
              </button>
            );
          })}
        </div>

        {canScrollLeft && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white via-white/80 to-transparent"
          />
        )}
        {canScrollRight && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/80 to-transparent"
          />
        )}
      </div>

      {hasOverflow && (
        <button
          type="button"
          onClick={() => scrollBy(1)}
          disabled={!canScrollRight}
          aria-label="Scroll categories right"
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-bg transition-all",
            canScrollRight
              ? "cursor-pointer text-brand-text hover:bg-brand-hover active:scale-95"
              : "cursor-not-allowed opacity-35"
          )}
        >
          <AnimatedIcon
            name="Arrows28"
            variant="outline"
            size={14}
            color="var(--brand-text)"
          />
        </button>
      )}
    </div>
  );
}
