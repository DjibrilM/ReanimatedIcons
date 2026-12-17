"use client";

import React from "react";

interface DemoFloatingControlsProps {
  title?: string;
  children: React.ReactNode;
}

export function DemoFloatingControls({
  title = "Controls",
  children,
}: DemoFloatingControlsProps) {
  return (
    <aside className="fixed left-4 top-1/2 z-40 flex w-[188px] -translate-y-1/2 flex-col gap-2.5 rounded-[26px] bg-white p-3.5 shadow-sm sm:left-6">
      <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
        {title}
      </p>
      {children}
    </aside>
  );
}
