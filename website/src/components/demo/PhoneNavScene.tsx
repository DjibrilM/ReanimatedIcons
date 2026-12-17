"use client";

import React, { useState } from "react";
import { Essential11, Essential20, Fire } from "reanimated-icons";
import { useAccentColor } from "@/components/ColorContext";
import { DemoFloatingControls } from "@/components/demo/DemoFloatingControls";
import { cn } from "@/lib/cn";

type PhoneTab = "home" | "flame" | "bookmarks";

const TABS: Array<{
  id: PhoneTab;
  label: string;
  Icon: typeof Essential11;
}> = [
  { id: "home", label: "Home", Icon: Essential11 },
  { id: "flame", label: "Trending", Icon: Fire },
  { id: "bookmarks", label: "Saved", Icon: Essential20 },
];

export function PhoneNavScene() {
  const { accentColor } = useAccentColor();
  const [tab, setTab] = useState<PhoneTab>("home");
  const [replay, setReplay] = useState(0);

  return (
    <>
      <DemoFloatingControls title="Trigger Tab">
        <div className="flex flex-col gap-1.5">
          {TABS.map(({ id, label }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTab(id);
                  setReplay((k) => k + 1);
                }}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-colors",
                  active
                    ? "text-white"
                    : "bg-brand-bg text-brand-text hover:bg-brand-hover-subtle"
                )}
                style={active ? { backgroundColor: accentColor } : undefined}
              >
                <span>{label}</span>
                {active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setReplay((k) => k + 1)}
          className="cursor-pointer rounded-2xl bg-brand-bg px-3.5 py-2.5 text-xs font-bold text-brand-text transition-colors hover:bg-brand-hover-subtle"
        >
          Replay Active
        </button>
      </DemoFloatingControls>

      <div className="mx-auto flex h-[800px] w-[400px] max-w-full flex-col overflow-hidden bg-brand-bg">
      {/* Dynamic Island Only */}
      <div className="flex h-10 shrink-0 items-center justify-center">
        <div className="h-5 w-24 rounded-full bg-brand-text" />
      </div>

      {/* Static Skeleton Content (no shimmer/pulse animation) */}
      <div className="flex flex-1 flex-col gap-3 overflow-hidden px-4 pb-3 pt-1">
        {tab === "home" && (
          <>
            <div className="h-6 w-28 rounded-full bg-black/8" />
            <div className="h-36 w-full rounded-[22px] bg-white p-4">
              <div className="h-3 w-20 rounded-full bg-black/8" />
              <div className="mt-3 h-5 w-40 rounded-full bg-black/10" />
              <div className="mt-2 h-3 w-32 rounded-full bg-black/6" />
              <div className="mt-6 h-8 w-24 rounded-full bg-black/8" />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="h-24 rounded-[20px] bg-white p-3.5">
                <div className="h-7 w-7 rounded-xl bg-black/8" />
                <div className="mt-3 h-3 w-16 rounded-full bg-black/10" />
                <div className="mt-1.5 h-2.5 w-10 rounded-full bg-black/6" />
              </div>
              <div className="h-24 rounded-[20px] bg-white p-3.5">
                <div className="h-7 w-7 rounded-xl bg-black/8" />
                <div className="mt-3 h-3 w-14 rounded-full bg-black/10" />
                <div className="mt-1.5 h-2.5 w-12 rounded-full bg-black/6" />
              </div>
            </div>
            <div className="flex-1 rounded-[22px] bg-white p-4">
              <div className="h-3 w-24 rounded-full bg-black/8" />
              <div className="mt-3 space-y-2.5">
                <div className="h-3 w-full rounded-full bg-black/6" />
                <div className="h-3 w-4/5 rounded-full bg-black/6" />
              </div>
            </div>
          </>
        )}

        {tab === "flame" && (
          <>
            <div className="h-6 w-32 rounded-full bg-black/8" />
            <div className="h-44 w-full rounded-[22px] bg-white p-4">
              <div className="h-24 w-full rounded-[14px] bg-black/6" />
              <div className="mt-3 h-4 w-36 rounded-full bg-black/10" />
              <div className="mt-2 h-3 w-24 rounded-full bg-black/6" />
            </div>
            {[1, 2].map((n) => (
              <div
                key={n}
                className="flex items-center gap-3 rounded-[20px] bg-white p-3.5"
              >
                <div className="h-11 w-11 shrink-0 rounded-[14px] bg-black/8" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-28 rounded-full bg-black/10" />
                  <div className="h-2.5 w-20 rounded-full bg-black/6" />
                </div>
              </div>
            ))}
          </>
        )}

        {tab === "bookmarks" && (
          <>
            <div className="h-6 w-24 rounded-full bg-black/8" />
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="flex items-center justify-between gap-3 rounded-[20px] bg-white p-3.5"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 rounded-[12px] bg-black/8" />
                  <div className="space-y-2">
                    <div className="h-3.5 w-28 rounded-full bg-black/10" />
                    <div className="h-2.5 w-16 rounded-full bg-black/6" />
                  </div>
                </div>
                <div className="h-6 w-6 rounded-full bg-black/6" />
              </div>
            ))}
          </>
        )}
      </div>

      {/* Flush Bottom Navigation Bar (no top border) */}
      <nav
        aria-label="Phone demo navigation"
        className="grid w-full shrink-0 grid-cols-3 bg-white px-2 pb-4 pt-2"
      >
        {TABS.map(({ id, label, Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                setReplay((k) => k + 1);
              }}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-1 py-1.5 transition-colors",
                active ? "text-brand-text" : "text-brand-muted hover:text-brand-text"
              )}
            >
              <Icon
                active={active}
                replayKey={active ? replay : 0}
                size={22}
                color={accentColor}
                inactiveColor="var(--brand-muted)"
              />
              <span
                className="text-[10px] font-bold"
                style={{ color: active ? accentColor : undefined }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </nav>
      </div>
    </>
  );
}
