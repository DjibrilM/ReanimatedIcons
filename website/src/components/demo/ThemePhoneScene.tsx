"use client";

import React, { useState } from "react";
import { AnimatedPairIcon } from "reanimated-icons/pairs";
import { ICON_PAIRS } from "@library/lib/icon-pairs";
import { useAccentColor } from "@/components/ColorContext";
import { DemoFloatingControls } from "@/components/demo/DemoFloatingControls";
import { cn } from "@/lib/cn";

const THEME_PAIR = ICON_PAIRS.find((p) => p.id === "day-night")!;

export function ThemePhoneScene() {
  const { accentColor } = useAccentColor();
  const [dark, setDark] = useState(false);

  const isDefaultDarkAccent =
    accentColor.toLowerCase() === "#181818" ||
    accentColor.toLowerCase() === "#000000";
  const iconColor = dark && isDefaultDarkAccent ? "#FFFFFF" : accentColor;

  return (
    <>
      <DemoFloatingControls title="Theme Mode">
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setDark(false)}
            className={cn(
              "flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-colors",
              !dark
                ? "text-white"
                : "bg-brand-bg text-brand-text hover:bg-brand-hover-subtle"
            )}
            style={!dark ? { backgroundColor: accentColor } : undefined}
          >
            <span>Light</span>
            {!dark && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
          </button>

          <button
            type="button"
            onClick={() => setDark(true)}
            className={cn(
              "flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-colors",
              dark
                ? "text-white"
                : "bg-brand-bg text-brand-text hover:bg-brand-hover-subtle"
            )}
            style={dark ? { backgroundColor: accentColor } : undefined}
          >
            <span>Dark</span>
            {dark && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setDark((v) => !v)}
          className="cursor-pointer rounded-2xl bg-brand-bg px-3.5 py-2.5 text-xs font-bold text-brand-text transition-colors hover:bg-brand-hover-subtle"
        >
          Toggle Theme
        </button>
      </DemoFloatingControls>

      <div
        className={cn(
          "mx-auto flex h-[800px] w-[400px] max-w-full flex-col overflow-hidden transition-colors duration-500",
          dark ? "bg-[#0F0F12]" : "bg-brand-bg"
        )}
      >
        {/* Dynamic Island */}
        <div className="flex h-10 shrink-0 items-center justify-center">
          <div
            className={cn(
              "h-5 w-24 rounded-full transition-colors duration-500",
              dark ? "bg-[#2E2E36]" : "bg-brand-text"
            )}
          />
        </div>

        {/* Top Bar with Theme Toggle */}
        <header className="flex items-center justify-between px-5 pb-3 pt-2">
          <div className="space-y-1.5">
            <div
              className={cn(
                "h-4 w-28 rounded-full transition-colors duration-500",
                dark ? "bg-white/30" : "bg-black/10"
              )}
            />
            <div
              className={cn(
                "h-2.5 w-16 rounded-full transition-colors duration-500",
                dark ? "bg-white/16" : "bg-black/6"
              )}
            />
          </div>

          <button
            type="button"
            onClick={() => setDark((v) => !v)}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className={cn(
              "flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl transition-colors duration-500 active:scale-95",
              dark ? "bg-[#222228]" : "bg-white"
            )}
          >
            <AnimatedPairIcon
              pair={THEME_PAIR}
              toggled={dark}
              iconStyle="solid"
              size={22}
              color={iconColor}
            />
          </button>
        </header>

        {/* Static Screen Skeleton Content */}
        <div className="flex-1 space-y-3.5 overflow-hidden px-5 pb-6 pt-1">
          {/* Featured Theme Card */}
          <button
            type="button"
            onClick={() => setDark((v) => !v)}
            className={cn(
              "flex w-full cursor-pointer items-center justify-between rounded-[26px] p-4 text-left transition-colors duration-500",
              dark ? "bg-[#222228]" : "bg-white"
            )}
          >
            <div className="space-y-2">
              <div
                className={cn(
                  "h-3.5 w-28 rounded-full transition-colors duration-500",
                  dark ? "bg-white/30" : "bg-black/10"
                )}
              />
              <div
                className={cn(
                  "h-2.5 w-20 rounded-full transition-colors duration-500",
                  dark ? "bg-white/16" : "bg-black/6"
                )}
              />
            </div>

            <div
              className={cn(
                "flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-500",
                dark ? "bg-[#303038]" : "bg-brand-bg"
              )}
            >
              <AnimatedPairIcon
                pair={THEME_PAIR}
                toggled={dark}
                iconStyle="solid"
                size={30}
                color={iconColor}
              />
            </div>
          </button>

          {/* Main Hero Card Skeleton */}
          <div
            className={cn(
              "rounded-[26px] p-4 transition-colors duration-500",
              dark ? "bg-[#222228]" : "bg-white"
            )}
          >
            <div
              className={cn(
                "h-44 w-full rounded-[20px] transition-colors duration-500",
                dark ? "bg-[#303038]" : "bg-brand-bg"
              )}
            />
            <div
              className={cn(
                "mt-3.5 h-3.5 w-3/4 rounded-full transition-colors duration-500",
                dark ? "bg-white/30" : "bg-black/10"
              )}
            />
            <div
              className={cn(
                "mt-2 h-3 w-1/2 rounded-full transition-colors duration-500",
                dark ? "bg-white/16" : "bg-black/6"
              )}
            />
          </div>

          {/* Two Small Cards */}
          <div className="grid grid-cols-2 gap-3.5">
            <div
              className={cn(
                "rounded-[24px] p-3.5 transition-colors duration-500",
                dark ? "bg-[#222228]" : "bg-white"
              )}
            >
              <div
                className={cn(
                  "h-16 rounded-[16px] transition-colors duration-500",
                  dark ? "bg-[#303038]" : "bg-brand-bg"
                )}
              />
              <div
                className={cn(
                  "mt-3 h-3 w-4/5 rounded-full transition-colors duration-500",
                  dark ? "bg-white/30" : "bg-black/10"
                )}
              />
            </div>
            <div
              className={cn(
                "rounded-[24px] p-3.5 transition-colors duration-500",
                dark ? "bg-[#222228]" : "bg-white"
              )}
            >
              <div
                className={cn(
                  "h-16 rounded-[16px] transition-colors duration-500",
                  dark ? "bg-[#303038]" : "bg-brand-bg"
                )}
              />
              <div
                className={cn(
                  "mt-3 h-3 w-3/5 rounded-full transition-colors duration-500",
                  dark ? "bg-white/30" : "bg-black/10"
                )}
              />
            </div>
          </div>

          {/* Bottom List Item Skeleton */}
          <div
            className={cn(
              "flex items-center gap-3 rounded-[24px] p-3.5 transition-colors duration-500",
              dark ? "bg-[#222228]" : "bg-white"
            )}
          >
            <div
              className={cn(
                "h-12 w-12 shrink-0 rounded-2xl transition-colors duration-500",
                dark ? "bg-[#303038]" : "bg-brand-bg"
              )}
            />
            <div className="flex-1 space-y-2">
              <div
                className={cn(
                  "h-3 w-2/3 rounded-full transition-colors duration-500",
                  dark ? "bg-white/30" : "bg-black/10"
                )}
              />
              <div
                className={cn(
                  "h-2.5 w-2/5 rounded-full transition-colors duration-500",
                  dark ? "bg-white/16" : "bg-black/6"
                )}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
