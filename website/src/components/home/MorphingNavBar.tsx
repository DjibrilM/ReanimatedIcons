"use client";

import React from "react";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { cn } from "@/lib/cn";
import { DEMO_NAV_ITEMS, type DemoNavItem } from "@/components/home/morphing-nav-data";

export function MorphingNavBar({
  isMobile,
  itemsHidden,
  phase,
  activeId,
  activeIndex,
  replayCount,
  accentColor,
  onSelect,
}: {
  isMobile: boolean;
  itemsHidden: boolean;
  phase: "idle" | "exiting" | "shifting" | "entering";
  activeId: string;
  activeIndex: number;
  replayCount: number;
  accentColor: string;
  onSelect: (item: DemoNavItem) => void;
}) {
  return (
    <nav
      aria-label="Morphing navigation preview"
      className={cn(
        "absolute z-10 overflow-hidden bg-white transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
        isMobile
          ? "bottom-3.5 left-3.5 top-[calc(100%-86px)] w-[calc(100%-28px)] rounded-[28px] p-2"
          : "bottom-3.5 left-3.5 top-3.5 w-[232px] rounded-[24px] p-3"
      )}
    >
      {/* Brand Header */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isMobile
            ? "mb-0 max-h-0 opacity-0"
            : itemsHidden
            ? "mb-4 max-h-10 opacity-0"
            : "mb-4 max-h-10 opacity-100"
        )}
      >
        <div className="flex items-center gap-2.5 px-3 pt-1">
          <span
            className="h-2.5 w-2.5 rounded-full transition-colors"
            style={{ backgroundColor: accentColor }}
          />
          <span className="text-sm font-extrabold tracking-tight text-brand-text">
            Animated UI
          </span>
        </div>
      </div>

      {/* Items Track */}
      <div
        className={cn(
          "relative grid transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          isMobile ? "h-full grid-cols-5 gap-0" : "grid-cols-1 gap-1.5"
        )}
      >
        {/* Sliding Active Indicator Pill */}
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute left-0 top-0 bg-brand-bg transition-all ease-[cubic-bezier(0.22,1,0.36,1)]",
            phase === "exiting" ? "duration-150" : "duration-250",
            isMobile ? "bottom-0 w-1/5 rounded-[20px]" : "right-0 h-11 rounded-[18px]",
            itemsHidden ? "scale-90 opacity-0" : "scale-100 opacity-100"
          )}
          style={{
            transform: isMobile
              ? `translateX(${activeIndex * 100}%)`
              : `translateY(${activeIndex * 50}px)`,
            transitionDelay:
              phase === "entering" ? `${activeIndex * 60}ms` : "0ms",
          }}
        />

        {DEMO_NAV_ITEMS.map((item, idx) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              style={{
                transitionDelay:
                  phase === "entering"
                    ? `${idx * 60}ms`
                    : phase === "exiting"
                    ? `${idx * 20}ms`
                    : "0ms",
              }}
              className={cn(
                "relative z-10 flex cursor-pointer items-center transition-[opacity,transform,color] ease-[cubic-bezier(0.22,1,0.36,1)]",
                phase === "exiting" ? "duration-150" : "duration-250",
                isMobile
                  ? "h-full flex-col justify-center gap-1 rounded-[20px] px-1"
                  : "h-11 w-full flex-row justify-start gap-3.5 rounded-[18px] px-3.5",
                itemsHidden
                  ? "pointer-events-none translate-y-2 scale-75 opacity-0"
                  : "translate-y-0 scale-100 opacity-100",
                active
                  ? "font-bold text-brand-text"
                  : "font-medium text-brand-muted hover:text-brand-text"
              )}
            >
              <AnimatedIcon
                name={item.icon}
                active={active}
                replayKey={active ? replayCount : 0}
                animation={item.animation}
                size={isMobile ? 22 : 21}
              />
              <span
                className={cn(
                  "truncate transition-all duration-300",
                  isMobile ? "text-[10px] leading-tight" : "text-sm"
                )}
              >
                {isMobile ? item.shortLabel : item.label}
              </span>
              {!isMobile && (
                <span
                  className={cn(
                    "ml-auto h-2 w-2 rounded-full transition-all duration-200",
                    active ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  )}
                  style={{ backgroundColor: accentColor }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
