"use client";

import React, { useEffect, useState } from "react";
import { AnimatedPairIcon } from "reanimated-icons/pairs";
import { ColorPicker } from "@/components/ColorPicker";
import { useAccentColor } from "@/components/ColorContext";
import { CopyButton } from "@/components/CopyButton";
import { HighlightedCode } from "@/components/HighlightedCode";
import { ICON_BY_CODE } from "@library/lib/icon-catalog";
import type { IconPairEntry } from "@library/lib/icon-pairs";

export function PairInspectorModal({
  pair,
  initialToggled = false,
  initialStyle = "solid",
  onClose,
}: {
  pair: IconPairEntry;
  initialToggled?: boolean;
  initialStyle?: "solid" | "outline";
  onClose: () => void;
}) {
  const { accentColor } = useAccentColor();
  const [toggled, setToggled] = useState(initialToggled);
  const [iconStyle, setIconStyle] = useState<"solid" | "outline">(initialStyle);
  const [size, setSize] = useState<number>(56);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const activeCode = toggled ? pair.to.codeName : pair.from.codeName;
  const activeIconName = ICON_BY_CODE[activeCode]?.name ?? activeCode;

  const supportsStyleSwitch =
    pair.mode !== "outline-to-fill" && pair.id !== "menu-cross";

  const snippet = supportsStyleSwitch
    ? `import { AnimatedPairIcon } from "reanimated-icons";

<AnimatedPairIcon
  pairId="${pair.id}"
  toggled={${toggled}}
  iconStyle="${iconStyle}"
  color="${accentColor}"
  size={${size}}
/>`
    : `import { AnimatedPairIcon } from "reanimated-icons";

<AnimatedPairIcon
  pairId="${pair.id}"
  toggled={${toggled}}
  color="${accentColor}"
  size={${size}}
/>`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-3 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-x-hidden overflow-y-auto overscroll-contain rounded-[26px] bg-white p-2.5 sm:max-h-[90dvh] sm:rounded-[34px] sm:p-3"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-2 px-2.5 pb-3 pt-2 sm:items-center sm:gap-3 sm:px-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="break-words text-lg font-extrabold tracking-tight text-[#181818] sm:text-xl">
                {pair.name}
              </h2>
              <span className="rounded-full bg-[#F8F8F8] px-2.5 py-0.5 text-[11px] font-bold text-[#8E8E93]">
                {pair.category}
              </span>
            </div>
            <p className="truncate text-xs font-medium text-[#8E8E93]">
              {pair.from.label} ({pair.from.codeName}) ↔ {pair.to.label} (
              {pair.to.codeName})
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <CopyButton
              text={
                typeof window !== "undefined"
                  ? `${window.location.origin}/pairs?pair=${encodeURIComponent(pair.id)}`
                  : `https://reanimated-icons.jibrilm.com/pairs?pair=${encodeURIComponent(pair.id)}`
              }
              label="Share Icon"
              copiedLabel="Link Copied!"
              size="sm"
              variant="gray"
            />
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F8F8F8] text-sm font-bold text-[#181818] hover:bg-[#EFEFEF]"
              aria-label="Close pair inspector"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* Left: Interactive Stage */}
          <div className="flex min-w-0 flex-col justify-between gap-3 md:col-span-5">
            <button
              type="button"
              onClick={() => setToggled((t) => !t)}
              className="group flex h-44 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-[26px] bg-[#F8F8F8] transition-colors hover:bg-[#F1F1F1] sm:h-56"
            >
              <AnimatedPairIcon
                pair={pair}
                toggled={toggled}
                iconStyle={iconStyle}
                size={size}
                color={accentColor}
              />
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#8E8E93] group-hover:text-[#181818]">
                Click to toggle ({toggled ? pair.to.label : pair.from.label})
              </span>
            </button>

            {/* Size & Style Controls */}
            <div className="space-y-3 rounded-[24px] bg-[#F8F8F8] p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold text-[#8E8E93]">
                  Size · {size}px
                </span>
                <input
                  type="range"
                  min={20}
                  max={72}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="w-32 accent-[var(--accent)]"
                />
              </div>

              {supportsStyleSwitch ? (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#8E8E93]">
                    Style
                  </span>
                  <div className="inline-flex rounded-full bg-white p-0.5">
                    <button
                      type="button"
                      onClick={() => setIconStyle("solid")}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                        iconStyle === "solid"
                          ? "bg-[#181818] text-white"
                          : "text-[#8E8E93]"
                      }`}
                    >
                      Fill
                    </button>
                    <button
                      type="button"
                      onClick={() => setIconStyle("outline")}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                        iconStyle === "outline"
                          ? "bg-[#181818] text-white"
                          : "text-[#8E8E93]"
                      }`}
                    >
                      Outline
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#8E8E93]">
                    Mode
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#181818]">
                    {pair.mode === "outline-to-fill"
                      ? "Outline ↔ Fill"
                      : "Stroke"}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Color, Pair Metadata & Copy */}
          <div className="flex min-w-0 flex-col justify-between gap-3 md:col-span-7">
            <div className="space-y-2.5 rounded-[24px] bg-[#F8F8F8] p-3.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E8E93]">
                Color
              </span>
              <ColorPicker className="bg-white" />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="min-w-0 rounded-[20px] bg-[#F8F8F8] p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E8E93]">
                  State A
                </p>
                <p className="mt-1 truncate text-xs font-bold text-[#181818]">
                  {pair.from.label}
                </p>
                <p className="truncate text-[11px] font-medium text-[#8E8E93]">
                  {pair.from.codeName}
                </p>
              </div>
              <div className="min-w-0 rounded-[20px] bg-[#F8F8F8] p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E8E93]">
                  State B
                </p>
                <p className="mt-1 truncate text-xs font-bold text-[#181818]">
                  {pair.to.label}
                </p>
                <p className="truncate text-[11px] font-medium text-[#8E8E93]">
                  {pair.to.codeName}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-[20px] bg-[#F8F8F8] px-4 py-2.5 text-xs">
              <span className="shrink-0 font-bold text-[#8E8E93]">Active Icon</span>
              <span className="truncate text-right font-bold text-[#181818]">
                {activeIconName} ({activeCode})
              </span>
            </div>

            <div className="min-w-0 overflow-hidden rounded-[24px] bg-[#181818] p-4">
              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-white/90">
                <HighlightedCode code={snippet} language="tsx" />
              </pre>
            </div>

            <CopyButton
              text={snippet}
              label="Copy React TSX"
              copiedLabel="Copied TSX!"
              size="lg"
              variant="accent"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
