"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { ColorPicker } from "@/components/ColorPicker";
import { ICON_PAIRS } from "@library/lib/icon-pairs";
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
    <header className="sticky top-0 z-40 w-full bg-brand-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => handleTabClick("home")}
          aria-label="reanimated-icons"
          className="group inline-flex items-center gap-2 py-1 text-[17px] font-extrabold tracking-tight text-brand-text active:scale-[0.98]"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-110"
          >
            <defs>
              <radialGradient id="ri-panda-head" cx="50%" cy="40%" r="58%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="72%" stopColor="#F7F7FA" />
                <stop offset="100%" stopColor="#E2E3E8" />
              </radialGradient>
              <linearGradient id="ri-panda-fur" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2B2B2E" />
                <stop offset="100%" stopColor="#141416" />
              </linearGradient>
              <radialGradient id="ri-panda-iris" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#6AC475" />
                <stop offset="100%" stopColor="#357A40" />
              </radialGradient>
            </defs>
            <circle cx="7.6" cy="8.2" r="4.6" fill="url(#ri-panda-fur)" />
            <circle cx="7.9" cy="8.5" r="2.2" fill="#3A3A3F" fillOpacity="0.55" />
            <circle cx="24.4" cy="8.2" r="4.6" fill="url(#ri-panda-fur)" />
            <circle cx="24.1" cy="8.5" r="2.2" fill="#3A3A3F" fillOpacity="0.55" />
            <path
              d="M16 5.4C21.8 5.4 25.8 8.6 26.7 13.5C27.9 16.2 28.4 19.6 26.8 22.8C25 26.3 21 28.4 16 28.4C11 28.4 7 26.3 5.2 22.8C3.6 19.6 4.1 16.2 5.3 13.5C6.2 8.6 10.2 5.4 16 5.4Z"
              fill="url(#ri-panda-head)"
              stroke="#181818"
              strokeWidth="1.35"
            />
            <ellipse cx="16" cy="21.5" rx="6.4" ry="4.4" fill="#FFFFFF" fillOpacity="0.85" />
            <path
              d="M8.1 14.5C8.6 11.8 11.4 11.1 13.4 12.6C14.7 13.6 14.5 16.4 13 18C11.2 19.8 8.5 19 8 16.7C7.8 15.9 7.9 15.1 8.1 14.5Z"
              fill="url(#ri-panda-fur)"
            />
            <path
              d="M23.9 14.5C23.4 11.8 20.6 11.1 18.6 12.6C17.3 13.6 17.5 16.4 19 18C20.8 19.8 23.5 19 24 16.7C24.2 15.9 24.1 15.1 23.9 14.5Z"
              fill="url(#ri-panda-fur)"
            />
            <ellipse cx="11.6" cy="15.2" rx="1.9" ry="2.1" fill="#FFFFFF" />
            <circle cx="11.8" cy="15.3" r="1.2" fill="url(#ri-panda-iris)" />
            <circle cx="11.85" cy="15.3" r="0.65" fill="#111113" />
            <circle cx="12.3" cy="14.7" r="0.48" fill="#FFFFFF" />
            <ellipse cx="20.4" cy="15.2" rx="1.9" ry="2.1" fill="#FFFFFF" />
            <circle cx="20.2" cy="15.3" r="1.2" fill="url(#ri-panda-iris)" />
            <circle cx="20.15" cy="15.3" r="0.65" fill="#111113" />
            <circle cx="20.65" cy="14.7" r="0.48" fill="#FFFFFF" />
            <path
              d="M9.6 12Q11.6 11.2 13.6 12.3"
              stroke="#3E3E42"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
            <path
              d="M22.4 12Q20.4 11.2 18.4 12.3"
              stroke="#3E3E42"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
            <path
              d="M13.6 19C13.6 18 18.4 18 18.4 19C18.4 20.1 17 21.1 16 21.1C15 21.1 13.6 20.1 13.6 19Z"
              fill="url(#ri-panda-fur)"
            />
            <ellipse cx="15.3" cy="18.85" rx="0.95" ry="0.35" fill="#FFFFFF" fillOpacity="0.45" />
            <path
              d="M16 21V22.4M12.3 22.7Q14.2 24.4 16 22.4Q17.8 24.4 19.7 22.7"
              stroke="#181818"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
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
          className="relative grid w-full grid-cols-4 items-center rounded-full bg-white p-1 md:inline-grid md:w-auto"
        >
          {/* Sliding Active Pill */}
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-1 left-1 top-1 w-[calc(25%-2px)] rounded-full bg-brand-bg transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />

          <Link
            href="/"
            prefetch
            onClick={() => handleTabClick("home")}
            className={cn(
              "relative z-10 inline-flex h-9 w-full md:w-28 items-center justify-center gap-1 sm:gap-1.5 rounded-full px-1.5 sm:px-2.5 text-[12px] sm:text-[13px] font-bold transition-colors",
              activeTab === "home"
                ? "text-brand-text"
                : "text-brand-muted hover:text-brand-text"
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
              "relative z-10 inline-flex h-9 w-full md:w-28 items-center justify-center gap-1 sm:gap-1.5 rounded-full px-1.5 sm:px-2.5 text-[12px] sm:text-[13px] font-bold transition-colors",
              activeTab === "explorer"
                ? "text-brand-text"
                : "text-brand-muted hover:text-brand-text"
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
              "relative z-10 inline-flex h-9 w-full md:w-28 items-center justify-center gap-1 sm:gap-1.5 rounded-full px-1.5 sm:px-2.5 text-[12px] sm:text-[13px] font-bold transition-colors",
              activeTab === "pairs"
                ? "text-brand-text"
                : "text-brand-muted hover:text-brand-text"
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
            <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-brand-muted">
              {ICON_PAIRS.length}
            </span>
          </Link>

          <Link
            href="/docs"
            prefetch
            onClick={() => handleTabClick("docs")}
            className={cn(
              "relative z-10 inline-flex h-9 w-full md:w-28 items-center justify-center gap-1 sm:gap-1.5 rounded-full px-1.5 sm:px-2.5 text-[12px] sm:text-[13px] font-bold transition-colors",
              activeTab === "docs"
                ? "text-brand-text"
                : "text-brand-muted hover:text-brand-text"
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
