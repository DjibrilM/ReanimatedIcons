"use client";

import React, { useEffect, useReducer, useRef } from "react";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { useAccentColor } from "@/components/ColorContext";
import { useHomeDemo } from "@/components/home/HomeDemoContext";
import { MorphingNavBar } from "@/components/home/MorphingNavBar";
import { DEMO_NAV_ITEMS, type DemoNavItem } from "@/components/home/morphing-nav-data";
import { cn } from "@/lib/cn";

interface MorphingNavState {
  mode: "desktop" | "mobile";
  targetMode: "desktop" | "mobile";
  phase: "idle" | "exiting" | "shifting" | "entering";
  activeId: string;
  replayCount: number;
  isSmallScreen: boolean;
}

export function MorphingNavPreview() {
  const { accentColor } = useAccentColor();
  const { setSelectedDemo } = useHomeDemo();
  const [
    { mode, targetMode, phase, activeId, replayCount, isSmallScreen },
    dispatch,
  ] = useReducer(
    (prev: MorphingNavState, next: Partial<MorphingNavState>) => ({
      ...prev,
      ...next,
    }),
    {
      mode: "desktop",
      targetMode: "desktop",
      phase: "idle",
      activeId: "home",
      replayCount: 0,
      isSmallScreen: false,
    }
  );
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => dispatch({ isSmallScreen: mq.matches });
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const switchMode = (next: "desktop" | "mobile") => {
    if (next === targetMode) return;
    clearTimers();
    dispatch({ targetMode: next, phase: "exiting" });

    const t1 = window.setTimeout(() => {
      dispatch({ mode: next, phase: "shifting" });
    }, 260);

    const t2 = window.setTimeout(() => {
      dispatch({ phase: "entering", replayCount: replayCount + 1 });
    }, 260 + 380);

    const t3 = window.setTimeout(() => {
      dispatch({ phase: "idle" });
    }, 260 + 380 + 480);

    timersRef.current = [t1, t2, t3];
  };

  const isMobile = isSmallScreen || mode === "mobile";
  const isTargetMobile = isSmallScreen || targetMode === "mobile";
  const itemsHidden = phase === "exiting" || phase === "shifting";
  const activeIndex = Math.max(
    0,
    DEMO_NAV_ITEMS.findIndex((item) => item.id === activeId)
  );
  const activeItem = DEMO_NAV_ITEMS[activeIndex];

  const handleSelect = (item: DemoNavItem) => {
    dispatch({ activeId: item.id, replayCount: replayCount + 1 });
    setSelectedDemo({ icon: item.icon, animation: item.animation });
  };

  return (
    <section className="rounded-[34px] bg-white p-2.5">
      {/* Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 pb-3 pt-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
            Interactive Preview
          </p>
          <h2 className="text-lg font-bold tracking-tight text-brand-text">
            <span className="md:hidden">Mobile Bottom Nav</span>
            <span className="hidden md:inline">
              Desktop Sidebar ↔ Mobile Bottom Nav
            </span>
          </h2>
        </div>

        <div className="hidden flex-wrap items-center gap-2.5 md:flex">
          <div className="relative inline-flex items-center rounded-full bg-brand-bg p-1">
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-1 top-1 w-[calc(50%-4px)] rounded-full bg-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: isTargetMobile ? "translateX(100%)" : "translateX(0%)",
              }}
            />
            <button
              type="button"
              onClick={() => switchMode("desktop")}
              className={cn(
                "relative z-10 flex h-8 w-28 cursor-pointer items-center justify-center gap-1.5 rounded-full text-xs font-bold transition-colors",
                !isTargetMobile
                  ? "text-brand-text"
                  : "text-brand-muted hover:text-brand-text"
              )}
            >
              <AnimatedIcon
                name="Essential26"
                active={!isTargetMobile}
                animation="water-fill"
                size={15}
              />
              Desktop
            </button>
            <button
              type="button"
              onClick={() => switchMode("mobile")}
              className={cn(
                "relative z-10 flex h-8 w-28 cursor-pointer items-center justify-center gap-1.5 rounded-full text-xs font-bold transition-colors",
                isTargetMobile
                  ? "text-brand-text"
                  : "text-brand-muted hover:text-brand-text"
              )}
            >
              <AnimatedIcon name="Phone" active={isTargetMobile} size={15} />
              Phone
            </button>
          </div>
        </div>
      </div>

      {/* Stage Area */}
      <div className="flex min-h-[710px] items-center justify-center overflow-hidden rounded-[26px] bg-brand-bg p-4 sm:p-6">
        <div
          className={cn(
            "relative overflow-hidden bg-[#E9E9EC] transition-[width,height,border-radius,padding] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            isMobile
              ? "h-[680px] w-[390px] max-w-full rounded-[52px] p-3.5"
              : "h-[560px] w-full max-w-[1080px] rounded-[36px] p-3.5"
          )}
        >
          <div
            className={cn(
              "relative h-full w-full overflow-hidden bg-brand-bg transition-[border-radius] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              isMobile ? "rounded-[40px]" : "rounded-[26px]"
            )}
          >
            {/* Phone Status Bar */}
            <div
              className={cn(
                "pointer-events-none absolute inset-x-0 top-0 z-20 flex h-12 items-center justify-between px-7 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isMobile ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
              )}
            >
              <span className="text-xs font-bold text-brand-text">9:41</span>
              <div className="h-5 w-20 rounded-full bg-[#E2E2E6]" />
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8E8E93]" />
                <span className="h-2.5 w-4 rounded-[4px] bg-[#8E8E93]" />
              </div>
            </div>

            {/* Main Content Canvas */}
            <div
              className={cn(
                "absolute inset-0 flex flex-col justify-between gap-3 p-3.5 transition-[padding] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                isMobile ? "pb-[102px] pl-3.5 pt-12" : "pb-3.5 pl-[260px] pt-3.5"
              )}
            >
              <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-[24px] bg-white p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        color: accentColor,
                      }}
                    >
                      {activeItem.animation}
                    </span>
                    <h3 className="mt-2 truncate text-2xl font-extrabold tracking-tight text-brand-text">
                      {activeItem.label}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm font-medium text-brand-muted">
                      {activeItem.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => dispatch({ replayCount: replayCount + 1 })}
                    title="Replay animation"
                    className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-[22px] bg-brand-bg transition-transform hover:scale-105 active:scale-95"
                  >
                    <AnimatedIcon
                      name={activeItem.icon}
                      active
                      replayKey={replayCount}
                      animation={activeItem.animation}
                      size={34}
                    />
                  </button>
                </div>

                <div
                  className={cn(
                    "mt-6 grid gap-3 transition-all duration-300",
                    isMobile ? "grid-cols-1" : "grid-cols-2"
                  )}
                >
                  <div className="rounded-[20px] bg-brand-bg p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                      {activeItem.metricA.label}
                    </p>
                    <p className="mt-1 text-3xl font-extrabold text-brand-text">
                      {activeItem.metricA.value}
                    </p>
                  </div>
                  <div className="rounded-[20px] bg-brand-bg p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                      {activeItem.metricB.label}
                    </p>
                    <p
                      className="mt-1 text-3xl font-extrabold"
                      style={{ color: accentColor }}
                    >
                      {activeItem.metricB.value}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hint / Replay Bar */}
              <div className="flex items-center justify-between rounded-[20px] bg-white px-4 py-3 text-xs font-medium text-brand-muted">
                <span className="truncate">
                  {isMobile
                    ? "Tap bottom nav icons to animate"
                    : "Tap sidebar icons to animate"}
                </span>
                <button
                  type="button"
                  onClick={() => dispatch({ replayCount: replayCount + 1 })}
                  className="shrink-0 cursor-pointer rounded-full bg-brand-bg px-3.5 py-1.5 text-xs font-bold text-brand-text hover:bg-brand-hover"
                >
                  Replay
                </button>
              </div>
            </div>

            <MorphingNavBar
              isMobile={isMobile}
              itemsHidden={itemsHidden}
              phase={phase}
              activeId={activeId}
              activeIndex={activeIndex}
              replayCount={replayCount}
              accentColor={accentColor}
              onSelect={handleSelect}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
