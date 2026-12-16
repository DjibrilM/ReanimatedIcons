"use client";

import React, { useEffect, useState } from "react";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { useAccentColor } from "@/components/ColorContext";
import { DocsBasicsSections } from "@/components/docs/DocsBasicsSections";
import { DocsAdvancedSections } from "@/components/docs/DocsAdvancedSections";
import { DOC_SECTIONS } from "@/components/docs/docs-data";
import { cn } from "@/lib/cn";

export function DocsView() {
  const { accentColor } = useAccentColor();
  const [activeSection, setActiveSection] = useState<string>("install");

  useEffect(() => {
    const elements = DOC_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -60% 0px", threshold: 0.1 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">
      {/* Sticky Side Menu */}
      <aside className="hidden lg:sticky lg:top-24 lg:block">
        <nav
          aria-label="Documentation sections"
          className="space-y-1 rounded-[28px] bg-white p-2.5"
        >
          <p className="px-3 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-brand-muted">
            On This Page
          </p>
          {DOC_SECTIONS.map((s) => {
            const isActive = activeSection === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => scrollToSection(e, s.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-[18px] px-3 py-2 text-xs font-bold transition-colors",
                  isActive
                    ? "bg-brand-bg text-brand-text"
                    : "text-brand-muted hover:bg-brand-bg/70 hover:text-brand-text"
                )}
              >
                <AnimatedIcon
                  name={s.icon}
                  active={isActive}
                  animation={s.animation}
                  size={15}
                  color={accentColor}
                />
                <span className="truncate">{s.label}</span>
              </a>
            );
          })}
        </nav>
      </aside>

      {/* Single Continuous Article Sheet */}
      <article className="min-w-0 rounded-[34px] bg-white p-6 sm:p-10">
        <div className="mx-auto max-w-3xl space-y-12">
          <header className="space-y-4">
            <h1 className="text-3xl font-extrabold tracking-tight text-brand-text sm:text-4xl">
              Getting Started with reanimated-icons
            </h1>
            <p className="text-sm font-medium leading-relaxed text-brand-muted sm:text-base">
              Every icon is a self-contained React component with its own SVG
              paths, CSS keyframes, and{" "}
              <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
                forwardRef
              </code>{" "}
              controls. Import only what you use, load the stylesheet once, and
              animate via props or refs.
            </p>
            <p className="text-xs font-semibold text-brand-muted">
              Website:{" "}
              <a
                href="https://reanimated-icons.jibrilm.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-text underline decoration-black/20 underline-offset-4 hover:decoration-black"
              >
                https://reanimated-icons.jibrilm.com/
              </a>
            </p>

            {/* Mobile Section Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1 lg:hidden">
              {DOC_SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={(e) => scrollToSection(e, s.id)}
                  className="rounded-full bg-brand-bg px-3.5 py-1.5 text-xs font-bold text-brand-text"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </header>

          <DocsBasicsSections />
          <DocsAdvancedSections />
        </div>
      </article>
    </div>
  );
}
