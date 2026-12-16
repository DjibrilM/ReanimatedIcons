"use client";

import React from "react";

const SOCIALS = [
  {
    label: "jibrilm.com",
    href: "https://jibrilm.com",
    icon: (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    label: "@djibril_mg",
    href: "https://x.com/djibril_mg",
    icon: (
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/DjibrilM",
    icon: (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.65 3.01 8.58 7.18 9.97.52.1.72-.23.72-.5v-1.78c-2.92.64-3.54-1.41-3.54-1.41-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.08 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.26-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.26-.47-1.33.1-2.77 0 0 .88-.28 2.89 1.08a10.04 10.04 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.44.21 2.51.1 2.77.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.72.97.72 1.96v2.91c0 .27.19.6.73.5A10.5 10.5 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-3 rounded-[28px] bg-white p-1.5 sm:flex-row sm:items-center sm:pr-3">
        <div className="flex items-center gap-3 text-xs font-semibold text-brand-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/jibril-avatar.webp"
            alt="Jibril M"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-full object-cover"
          />
          <span>
            Built by{" "}
            <a
              href="https://jibrilm.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-brand-text hover:underline"
            >
              Jibril M
            </a>{" "}
            · Zero-dependency animated SVG icons
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SOCIALS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-bg px-3.5 py-1.5 text-xs font-bold text-brand-text transition-colors hover:bg-brand-hover"
            >
              {item.icon}
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
