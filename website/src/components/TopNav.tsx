"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatedIcon } from "@/components/AnimatedIcon";
import { ColorPicker } from "@/components/ColorPicker";
import { ICON_PAIRS } from "@/lib/icon-pairs";
import { cn } from "@/lib/cn";

type NavTab = "home" | "explorer" | "pairs" | "docs";

function getTabFromPath(pathname: string): NavTab {
  if (pathname.startsWith("/docs")) return "docs";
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
    activeTab === "home"
      ? 0
      : activeTab === "explorer"
      ? 1
      : activeTab === "pairs"
      ? 2
      : 3;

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
          className="group inline-flex items-center gap-2 py-1 text-[17px] font-extrabold tracking-tight text-[#181818] active:scale-[0.98]"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-110"
          >
            <circle cx="8.5" cy="9" r="4.5" fill="#181818" />
            <circle cx="23.5" cy="9" r="4.5" fill="#181818" />
            <ellipse
              cx="16"
              cy="17.5"
              rx="11.2"
              ry="9.8"
              fill="#FFFFFF"
              stroke="#181818"
              strokeWidth="1.6"
            />
            <ellipse
              cx="11.3"
              cy="16.4"
              rx="2.8"
              ry="3.4"
              transform="rotate(-18 11.3 16.4)"
              fill="#181818"
            />
            <ellipse
              cx="20.7"
              cy="16.4"
              rx="2.8"
              ry="3.4"
              transform="rotate(18 20.7 16.4)"
              fill="#181818"
            />
            <circle cx="11.7" cy="15.6" r="1.05" fill="#FFFFFF" />
            <circle cx="20.3" cy="15.6" r="1.05" fill="#FFFFFF" />
            <ellipse cx="16" cy="20.1" rx="1.9" ry="1.3" fill="#181818" />
            <path
              d="M14 22.3Q16 23.8 18 22.3"
              stroke="#181818"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <span className="inline-flex items-center">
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
          </span>
        </Link>

        {/* Center Navigation Pill with Instant Optimistic Sliding Indicator */}
        <nav
          aria-label="Primary"
          className="relative inline-grid grid-cols-4 items-center rounded-full bg-white p-1"
        >
          {/* Sliding Active Pill */}
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-1 left-1 top-1 w-[calc(25%-2px)] rounded-full bg-[#F8F8F8] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />

          <Link
            href="/"
            prefetch
            onClick={() => handleTabClick("home")}
            className={cn(
              "relative z-10 inline-flex h-9 w-24 sm:w-28 items-center justify-center gap-1.5 rounded-full px-2.5 text-[13px] font-bold transition-colors",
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
              size={15}
            />
            <span>Home</span>
          </Link>

          <Link
            href="/explorer"
            prefetch
            onClick={() => handleTabClick("explorer")}
            className={cn(
              "relative z-10 inline-flex h-9 w-24 sm:w-28 items-center justify-center gap-1.5 rounded-full px-2.5 text-[13px] font-bold transition-colors",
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
              size={15}
            />
            <span>Explorer</span>
          </Link>

          <Link
            href="/pairs"
            prefetch
            onClick={() => handleTabClick("pairs")}
            className={cn(
              "relative z-10 inline-flex h-9 w-24 sm:w-28 items-center justify-center gap-1.5 rounded-full px-2.5 text-[13px] font-bold transition-colors",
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
              size={15}
            />
            <span>Pairs</span>
            <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#8E8E93]">
              {ICON_PAIRS.length}
            </span>
          </Link>

          <Link
            href="/docs"
            prefetch
            onClick={() => handleTabClick("docs")}
            className={cn(
              "relative z-10 inline-flex h-9 w-24 sm:w-28 items-center justify-center gap-1.5 rounded-full px-2.5 text-[13px] font-bold transition-colors",
              activeTab === "docs"
                ? "text-[#181818]"
                : "text-[#8E8E93] hover:text-[#181818]"
            )}
          >
            <AnimatedIcon
              name="FilesContent14"
              active={activeTab === "docs"}
              replayKey={activeTab === "docs" ? replayKey : 0}
              animation="doc-flip"
              size={15}
            />
            <span>Docs</span>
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
