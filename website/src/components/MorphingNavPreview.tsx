"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { useAccentColor } from "@/components/ColorContext";
import type { IconAnimationPreset } from "@library/lib/animations";
import { cn } from "@/lib/cn";

interface DemoNavItem {
  id: string;
  label: string;
  shortLabel: string;
  icon: string;
  animation: IconAnimationPreset;
  subtitle: string;
  metricA: { label: string; value: string };
  metricB: { label: string; value: string };
}

const DEMO_NAV_ITEMS: DemoNavItem[] = [
  {
    id: "home",
    label: "Overview",
    shortLabel: "Home",
    icon: "Essential11",
    animation: "home-door",
    subtitle: "Water fill + base sway + hinged door swing",
    metricA: { label: "Active Sessions", value: "2,480" },
    metricB: { label: "Frame Rate", value: "60 fps" },
  },
  {
    id: "cities",
    label: "Cities",
    shortLabel: "Cities",
    icon: "Location1",
    animation: "pin-sparkle",
    subtitle: "Pin drop with 3 expanding 4-point sparkles",
    metricA: { label: "Active Hubs", value: "14" },
    metricB: { label: "Live Pins", value: "98.4%" },
  },
  {
    id: "alerts",
    label: "Notifications",
    shortLabel: "Alerts",
    icon: "Essential12",
    animation: "bell",
    subtitle: "Dome crown swing with lagging clapper physics",
    metricA: { label: "Delivered", value: "18.2k" },
    metricB: { label: "Open Rate", value: "74%" },
  },
  {
    id: "wallet",
    label: "Payments",
    shortLabel: "Wallet",
    icon: "Money7",
    animation: "wallet",
    subtitle: "Top flap lift with magnetic side clasp click",
    metricA: { label: "Settled", value: "$42.8k" },
    metricB: { label: "Payouts", value: "128" },
  },
  {
    id: "waitlist",
    label: "Waitlist",
    shortLabel: "Mail",
    icon: "Messages33",
    animation: "envelope",
    subtitle: "Wide flap open with counter-breath and snappy close",
    metricA: { label: "Subscribers", value: "6,912" },
    metricB: { label: "Conversion", value: "31.5%" },
  },
];

export function MorphingNavPreview({
  onSelectDemoIcon,
}: {
  onSelectDemoIcon?: (codeName: string, animation: IconAnimationPreset) => void;
}) {
  const { accentColor } = useAccentColor();
  const [mode, setMode] = useState<"desktop" | "mobile">("desktop");
  const [targetMode, setTargetMode] = useState<"desktop" | "mobile">("desktop");
  const [phase, setPhase] = useState<"idle" | "exiting" | "shifting" | "entering">("idle");
  const [activeId, setActiveId] = useState<string>("home");
  const [replayCount, setReplayCount] = useState(0);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsSmallScreen(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const switchMode = (next: "desktop" | "mobile") => {
    if (next === targetMode) return;
    clearTimers();
    setTargetMode(next);

    // 1. Strictly hide all icons & brand first (150ms + 4*20ms = 230ms)
    setPhase("exiting");

    // 2. Only AFTER all icons have 100% disappeared -> shift shell & nav layout (360ms)
    const t1 = window.setTimeout(() => {
      setMode(next);
      setPhase("shifting");
    }, 260);

    // 3. Only AFTER layout shift is 100% complete -> bring icons back one by one
    const t2 = window.setTimeout(() => {
      setPhase("entering");
      setReplayCount((c) => c + 1);
    }, 260 + 380);

    // 4. Settle back to idle
    const t3 = window.setTimeout(() => {
      setPhase("idle");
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
    setActiveId(item.id);
    setReplayCount((c) => c + 1);
    onSelectDemoIcon?.(item.icon, item.animation);
  };

  return (
    <section className="rounded-[34px] bg-white p-2.5">
      {/* Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 pb-3 pt-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E8E93]">
            Interactive Preview
          </p>
          <h2 className="text-lg font-bold tracking-tight text-[#181818]">
            <span className="md:hidden">Mobile Bottom Nav</span>
            <span className="hidden md:inline">
              Desktop Sidebar ↔ Mobile Bottom Nav
            </span>
          </h2>
        </div>

        <div className="hidden flex-wrap items-center gap-2.5 md:flex">
          {/* Device Morph Toggle */}
          <div className="relative inline-flex items-center rounded-full bg-[#F8F8F8] p-1">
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
                  ? "text-[#181818]"
                  : "text-[#8E8E93] hover:text-[#181818]"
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
                  ? "text-[#181818]"
                  : "text-[#8E8E93] hover:text-[#181818]"
              )}
            >
              <AnimatedIcon
                name="Phone"
                active={isTargetMobile}
                size={15}
              />
              Phone
            </button>
          </div>
        </div>
      </div>

      {/* Stage Area */}
      <div className="flex min-h-[710px] items-center justify-center overflow-hidden rounded-[26px] bg-[#F8F8F8] p-4 sm:p-6">
        {/* SINGLE Morphing Gray Device Shell (Desktop <-> Gray Phone) */}
        <div
          className={cn(
            "relative overflow-hidden bg-[#E9E9EC] transition-[width,height,border-radius,padding] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            isMobile
              ? "h-[680px] w-[390px] max-w-full rounded-[52px] p-3.5"
              : "h-[560px] w-full max-w-[1080px] rounded-[36px] p-3.5"
          )}
        >
          {/* Inner Screen Surface */}
          <div
            className={cn(
              "relative h-full w-full overflow-hidden bg-[#F8F8F8] transition-[border-radius] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              isMobile ? "rounded-[40px]" : "rounded-[26px]"
            )}
          >
            {/* Subtle Phone Status Bar (smoothly fades/expands in place inside the same shell) */}
            <div
              className={cn(
                "pointer-events-none absolute inset-x-0 top-0 z-20 flex h-12 items-center justify-between px-7 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isMobile
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-3 opacity-0"
              )}
            >
              <span className="text-xs font-bold text-[#181818]">9:41</span>
              <div className="h-5 w-20 rounded-full bg-[#E2E2E6]" />
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8E8E93]" />
                <span className="h-2.5 w-4 rounded-[4px] bg-[#8E8E93]" />
              </div>
            </div>

            {/* Main Content Canvas (shifts smoothly as the single nav glides from left -> bottom) */}
            <div
              className={cn(
                "absolute inset-0 flex flex-col justify-between gap-3 p-3.5 transition-[padding] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                isMobile
                  ? "pb-[102px] pl-3.5 pt-12"
                  : "pb-3.5 pl-[260px] pt-3.5"
              )}
            >
              {/* Active Icon Spotlight Card */}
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
                    <h3 className="mt-2 truncate text-2xl font-extrabold tracking-tight text-[#181818]">
                      {activeItem.label}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm font-medium text-[#8E8E93]">
                      {activeItem.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setReplayCount((c) => c + 1)}
                    title="Replay animation"
                    className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-[22px] bg-[#F8F8F8] transition-transform hover:scale-105 active:scale-95"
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

                {/* Concentric Metric Tiles */}
                <div
                  className={cn(
                    "mt-6 grid gap-3 transition-all duration-300",
                    isMobile ? "grid-cols-1" : "grid-cols-2"
                  )}
                >
                  <div className="rounded-[20px] bg-[#F8F8F8] p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E8E93]">
                      {activeItem.metricA.label}
                    </p>
                    <p className="mt-1 text-3xl font-extrabold text-[#181818]">
                      {activeItem.metricA.value}
                    </p>
                  </div>
                  <div className="rounded-[20px] bg-[#F8F8F8] p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E8E93]">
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
              <div className="flex items-center justify-between rounded-[20px] bg-white px-4 py-3 text-xs font-medium text-[#8E8E93]">
                <span className="truncate">
                  {isMobile
                    ? "Tap bottom nav icons to animate"
                    : "Tap sidebar icons to animate"}
                </span>
                <button
                  type="button"
                  onClick={() => setReplayCount((c) => c + 1)}
                  className="shrink-0 cursor-pointer rounded-full bg-[#F8F8F8] px-3.5 py-1.5 text-xs font-bold text-[#181818] hover:bg-[#EFEFEF]"
                >
                  Replay
                </button>
              </div>
            </div>

            {/* SINGLE Morphing Navigation Bar (glides seamlessly from Left Sidebar -> Bottom Nav) */}
            <nav
              aria-label="Morphing navigation preview"
              className={cn(
                "absolute z-10 overflow-hidden bg-white transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                isMobile
                  ? "bottom-3.5 left-3.5 top-[calc(100%-86px)] w-[calc(100%-28px)] rounded-[28px] p-2"
                  : "bottom-3.5 left-3.5 top-3.5 w-[232px] rounded-[24px] p-3"
              )}
            >
              {/* Brand Header (fades out during exiting before sidebar morphs) */}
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
                  <span className="text-sm font-extrabold tracking-tight text-[#181818]">
                    Animated UI
                  </span>
                </div>
              </div>

              {/* Items Track (same 5 buttons rearrange from vertical column to 5-col bottom bar) */}
              <div
                className={cn(
                  "relative grid transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isMobile
                    ? "h-full grid-cols-5 gap-0"
                    : "grid-cols-1 gap-1.5"
                )}
              >
                {/* Single Sliding Active Indicator Pill */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute left-0 top-0 bg-[#F8F8F8] transition-all ease-[cubic-bezier(0.22,1,0.36,1)]",
                    phase === "exiting" ? "duration-150" : "duration-250",
                    isMobile
                      ? "bottom-0 w-1/5 rounded-[20px]"
                      : "right-0 h-11 rounded-[18px]",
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
                      onClick={() => handleSelect(item)}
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
                          ? "font-bold text-[#181818]"
                          : "font-medium text-[#8E8E93] hover:text-[#181818]"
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
                            active
                              ? "scale-100 opacity-100"
                              : "scale-0 opacity-0"
                          )}
                          style={{ backgroundColor: accentColor }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
