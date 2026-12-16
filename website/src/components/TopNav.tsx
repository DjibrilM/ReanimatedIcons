"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { ColorPicker } from "@/components/ColorPicker";
import { ICON_PAIRS } from "@/lib/icon-pairs";
import { cn } from "@/lib/cn";

type NavTab = "home" | "explorer" | "pairs";

function getTabFromPath(pathname: string): NavTab {
  if (pathname.startsWith("/pairs")) return "pairs";
  if (pathname.startsWith("/explorer")) return "explorer";
  return "home";
}

export function TopNav() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<NavTab>(() =>
    getTabFromPath(pathname)
  );
  const [replayKey, setReplayKey] = useState(0);

  // Sync optimistic state with external route changes (e.g. browser back/forward or CTA links)
  useEffect(() => {
    const next = getTabFromPath(pathname);
    setActiveTab((prev) => {
      if (prev !== next) {
        setReplayKey((k) => k + 1);
      }
      return next;
    });
  }, [pathname]);

  const activeIndex =
    activeTab === "home" ? 0 : activeTab === "explorer" ? 1 : 2;

  const handleTabClick = (tab: NavTab) => {
    setActiveTab(tab);
    setReplayKey((k) => k + 1);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F8F8]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => handleTabClick("home")}
          aria-label="reanimated-icons"
          className="group inline-flex items-center py-1 text-[17px] font-extrabold tracking-tight text-[#181818] active:scale-[0.98]"
        >
          {"reanimated-icons".split("").map((char, i) => (
            <span
              key={i}
              className="relative inline-block overflow-hidden py-0.5 leading-[1.25]"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
              }}
            >
              <span
                className="block transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                style={{ transitionDelay: `${i * 18}ms` }}
              >
                {char}
              </span>
              <span
                aria-hidden
                className="absolute inset-x-0 top-0.5 block translate-y-full transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                style={{ transitionDelay: `${i * 18}ms` }}
              >
                {char}
              </span>
            </span>
          ))}
        </Link>

        {/* Center Navigation Pill with Instant Optimistic Sliding Indicator */}
        <nav
          aria-label="Primary"
          className="relative inline-grid grid-cols-3 items-center rounded-full bg-white p-1"
        >
          {/* Sliding Active Pill */}
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-1 left-1 top-1 w-[calc(33.3333%-2.67px)] rounded-full bg-[#F8F8F8] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />

          <Link
            href="/"
            prefetch
            onClick={() => handleTabClick("home")}
            className={cn(
              "relative z-10 inline-flex h-9 w-32 sm:w-36 items-center justify-center gap-2 rounded-full px-3 text-[13px] font-bold transition-colors",
              activeTab === "home"
                ? "text-[#181818]"
                : "text-[#8E8E93] hover:text-[#181818]"
            )}
          >
            <AnimatedIcon
              name="Essential11"
              active={activeTab === "home"}
              replayKey={activeTab === "home" ? replayKey : 0}
              animation="home-door"
              size={16}
            />
            <span>Home</span>
          </Link>

          <Link
            href="/explorer"
            prefetch
            onClick={() => handleTabClick("explorer")}
            className={cn(
              "relative z-10 inline-flex h-9 w-32 sm:w-36 items-center justify-center gap-1.5 rounded-full px-3 text-[13px] font-bold transition-colors",
              activeTab === "explorer"
                ? "text-[#181818]"
                : "text-[#8E8E93] hover:text-[#181818]"
            )}
          >
            <AnimatedIcon
              name="Essential16"
              active={activeTab === "explorer"}
              replayKey={activeTab === "explorer" ? replayKey : 0}
              animation="search-lens"
              size={16}
            />
            <span>Explorer</span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#8E8E93]">
              467
            </span>
          </Link>

          <Link
            href="/pairs"
            prefetch
            onClick={() => handleTabClick("pairs")}
            className={cn(
              "relative z-10 inline-flex h-9 w-32 sm:w-36 items-center justify-center gap-1.5 rounded-full px-3 text-[13px] font-bold transition-colors",
              activeTab === "pairs"
                ? "text-[#181818]"
                : "text-[#8E8E93] hover:text-[#181818]"
            )}
          >
            <AnimatedIcon
              name="Arrows2"
              active={activeTab === "pairs"}
              replayKey={activeTab === "pairs" ? replayKey : 0}
              animation="swap-vertical"
              size={16}
            />
            <span>Pairs</span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#8E8E93]">
              {ICON_PAIRS.length}
            </span>
          </Link>
        </nav>

        {/* Live Color Picker */}
        <div className="hidden md:block">
          <ColorPicker className="bg-white" />
        </div>
      </div>
    </header>
  );
}
