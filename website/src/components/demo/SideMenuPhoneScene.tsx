"use client";

import React, { useState } from "react";
import {
  Essential11,
  Essential20,
  Fire,
  Security1,
  Users1,
} from "reanimated-icons";
import { AnimatedPairIcon } from "reanimated-icons/pairs";
import { ICON_PAIRS } from "@library/lib/icon-pairs";
import { useAccentColor } from "@/components/ColorContext";
import { DemoFloatingControls } from "@/components/demo/DemoFloatingControls";
import { cn } from "@/lib/cn";

type DrawerItemId = "home" | "trending" | "saved" | "profile" | "privacy";

const MENU_PAIR = ICON_PAIRS.find((p) => p.id === "menu-cross")!;

const DRAWER_ITEMS: Array<{
  id: DrawerItemId;
  label: string;
  Icon: typeof Essential11;
}> = [
  { id: "home", label: "Home", Icon: Essential11 },
  { id: "trending", label: "Trending", Icon: Fire },
  { id: "saved", label: "Saved", Icon: Essential20 },
  { id: "profile", label: "Profile", Icon: Users1 },
  { id: "privacy", label: "Privacy", Icon: Security1 },
];

export function SideMenuPhoneScene() {
  const { accentColor } = useAccentColor();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<DrawerItemId>("home");
  const [replay, setReplay] = useState(0);

  const selectItem = (id: DrawerItemId) => {
    setActiveItem(id);
    setReplay((k) => k + 1);
  };

  return (
    <>
      <DemoFloatingControls title="Side Menu">
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className={cn(
              "flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-colors",
              menuOpen
                ? "text-white"
                : "bg-brand-bg text-brand-text hover:bg-brand-hover-subtle"
            )}
            style={menuOpen ? { backgroundColor: accentColor } : undefined}
          >
            <span>Open Menu</span>
            {menuOpen && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className={cn(
              "flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-colors",
              !menuOpen
                ? "text-white"
                : "bg-brand-bg text-brand-text hover:bg-brand-hover-subtle"
            )}
            style={!menuOpen ? { backgroundColor: accentColor } : undefined}
          >
            <span>Close Menu</span>
            {!menuOpen && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="cursor-pointer rounded-2xl bg-brand-bg px-3.5 py-2.5 text-xs font-bold text-brand-text transition-colors hover:bg-brand-hover-subtle"
        >
          Toggle Drawer
        </button>

        <div className="mt-1 flex flex-col gap-1">
          {DRAWER_ITEMS.map(({ id, label }) => {
            const active = activeItem === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setMenuOpen(true);
                  selectItem(id);
                }}
                className={cn(
                  "cursor-pointer rounded-xl px-3 py-1.5 text-left text-[11px] font-bold transition-colors",
                  active
                    ? "bg-brand-bg text-brand-text"
                    : "text-brand-muted hover:bg-brand-bg hover:text-brand-text"
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </DemoFloatingControls>

      <div className="relative mx-auto flex h-[800px] w-[400px] max-w-full flex-col overflow-hidden bg-brand-bg">
        {/* Dynamic Island */}
        <div className="z-20 flex h-10 shrink-0 items-center justify-center">
          <div className="h-5 w-24 rounded-full bg-brand-text" />
        </div>

        {/* Floating Menu Toggle Button — slides right alongside the drawer */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close side menu" : "Open side menu"}
          className={cn(
            "absolute left-4 top-11 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl bg-white transition-transform duration-300 ease-out active:scale-95",
            menuOpen ? "translate-x-[270px]" : "translate-x-0"
          )}
        >
          <AnimatedPairIcon
            pair={MENU_PAIR}
            toggled={menuOpen}
            iconStyle="solid"
            size={20}
            color={accentColor}
          />
        </button>

        {/* Top Bar */}
        <header className="z-20 flex items-center justify-between px-4 pb-3 pt-1">
          <div className="h-10 w-10" aria-hidden="true" />
          <div className="h-4 w-24 rounded-full bg-black/10" />
          <div className="h-9 w-9 rounded-full bg-white" />
        </header>

        {/* Static Screen Skeleton Content */}
        <div className="flex-1 space-y-3 overflow-hidden px-4 pb-4">
          <div className="rounded-[24px] bg-white p-3.5">
            <div className="h-36 w-full rounded-[18px] bg-brand-bg" />
            <div className="mt-3 h-3.5 w-3/4 rounded-full bg-black/10" />
            <div className="mt-2 h-3 w-1/2 rounded-full bg-black/6" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[22px] bg-white p-3">
              <div className="h-16 rounded-[14px] bg-brand-bg" />
              <div className="mt-2.5 h-3 w-4/5 rounded-full bg-black/10" />
            </div>
            <div className="rounded-[22px] bg-white p-3">
              <div className="h-16 rounded-[14px] bg-brand-bg" />
              <div className="mt-2.5 h-3 w-3/5 rounded-full bg-black/10" />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-[22px] bg-white p-3">
            <div className="h-11 w-11 shrink-0 rounded-2xl bg-brand-bg" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-2/3 rounded-full bg-black/10" />
              <div className="h-2.5 w-2/5 rounded-full bg-black/6" />
            </div>
          </div>
        </div>

        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={cn(
            "absolute inset-0 z-30 bg-black/15 transition-opacity duration-300",
            menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
          )}
        />

        {/* Slide-out Side Menu Drawer */}
        <nav
          aria-label="Phone side menu"
          className={cn(
            "absolute inset-y-0 left-0 z-40 flex w-[270px] flex-col bg-white px-4 pb-6 pt-12 transition-transform duration-300 ease-out",
            menuOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {/* Drawer Header Skeleton */}
          <div className="mb-6 flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-full bg-brand-bg" />
            <div className="space-y-1.5">
              <div className="h-3 w-20 rounded-full bg-black/12" />
              <div className="h-2.5 w-14 rounded-full bg-black/6" />
            </div>
          </div>

          {/* Drawer Items */}
          <div className="flex flex-1 flex-col gap-1.5">
            {DRAWER_ITEMS.map(({ id, label, Icon }) => {
              const active = activeItem === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => selectItem(id)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-2xl px-3.5 py-3 text-left text-xs font-bold transition-colors",
                    active
                      ? "bg-brand-bg text-brand-text"
                      : "text-brand-muted hover:bg-brand-bg/60 hover:text-brand-text"
                  )}
                >
                  <Icon
                    active={active}
                    replayKey={active ? replay : 0}
                    size={20}
                    color={accentColor}
                    inactiveColor="var(--brand-muted)"
                  />
                  <span style={{ color: active ? accentColor : undefined }}>
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Static Drawer Footer Skeleton */}
          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-brand-bg p-3">
            <div className="h-8 w-8 rounded-xl bg-white" />
            <div className="flex-1 space-y-1.5">
              <div className="h-2.5 w-20 rounded-full bg-black/10" />
              <div className="h-2 w-12 rounded-full bg-black/6" />
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
