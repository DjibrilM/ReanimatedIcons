"use client";

import React, { useEffect, useState } from "react";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { ColorPicker } from "@/components/ColorPicker";
import { CopyButton } from "@/components/CopyButton";
import { HighlightedCode } from "@/components/HighlightedCode";
import { useAccentColor } from "@/components/ColorContext";
import { PRESET_MAP } from "@library/lib/animations";
import {
  buildReactSnippet,
  buildSvgMarkup,
  type IconEntry,
} from "@library/lib/icon-catalog";

export function IconInspectorModal({
  entry,
  onClose,
}: {
  entry: IconEntry;
  onClose: () => void;
}) {
  const { accentColor } = useAccentColor();
  const animation = entry.defaultAnimation;
  const motionMeta = PRESET_MAP[animation];
  const [size, setSize] = useState<number>(56);
  const [active, setActive] = useState<boolean>(true);
  const [replayKey, setReplayKey] = useState<number>(1);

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

  const triggerReplay = () => {
    setActive(true);
    setReplayKey((k) => k + 1);
  };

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
              <h2 className="break-words text-lg font-extrabold tracking-tight text-brand-text sm:text-xl">
                {entry.name}
              </h2>
              <span className="rounded-full bg-brand-bg px-2.5 py-0.5 text-[11px] font-bold text-brand-muted">
                {entry.category}
              </span>
            </div>
            {entry.name !== entry.codeName && (
              <p className="truncate text-xs font-medium text-brand-muted">
                {entry.codeName}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <CopyButton
              text={
                typeof window !== "undefined"
                  ? `${window.location.origin}/explorer?icon=${encodeURIComponent(entry.codeName)}`
                  : `https://reanimated-icons.jibrilm.com/explorer?icon=${encodeURIComponent(entry.codeName)}`
              }
              label="Share Icon"
              copiedLabel="Link Copied!"
              size="sm"
              variant="gray"
            />
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-brand-bg text-sm font-bold text-brand-text hover:bg-brand-hover"
              aria-label="Close inspector"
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
              onClick={() => triggerReplay()}
              className="group flex h-44 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-[26px] bg-brand-bg transition-colors hover:bg-brand-hover-subtle sm:h-56"
            >
              <AnimatedIcon
                name={entry.codeName}
                entry={entry}
                active={active}
                replayKey={replayKey}
                animation={animation}
                size={size}
                color={accentColor}
              />
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-brand-muted group-hover:text-brand-text">
                Click to replay
              </span>
            </button>

            {/* Size & Outline/Fill Toggle */}
            <div className="space-y-3 rounded-[24px] bg-brand-bg p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold text-brand-muted">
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

              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-brand-muted">
                  State
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActive((a) => !a);
                    setReplayKey((k) => k + 1);
                  }}
                  className="cursor-pointer rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-brand-text hover:bg-brand-hover"
                >
                  {active ? "Filled (Active)" : "Outline (Inactive)"}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Color, Presets & Copy */}
          <div className="flex min-w-0 flex-col justify-between gap-3 md:col-span-7">
            <div className="space-y-2.5 rounded-[24px] bg-brand-bg p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                  Color
                </span>
              </div>
              <ColorPicker className="bg-white" />
            </div>

            <div className="space-y-2 rounded-[24px] bg-brand-bg p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                  Signature Motion
                </span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: accentColor,
                  }}
                >
                  {motionMeta?.label ?? animation}
                </span>
              </div>
              <p className="text-xs font-medium leading-relaxed text-brand-muted">
                {motionMeta?.description}
              </p>
            </div>

            <div className="min-w-0 overflow-hidden rounded-[24px] bg-brand-text p-4">
              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-white/90">
                <HighlightedCode
                  code={buildReactSnippet(entry, accentColor)}
                  language="tsx"
                />
              </pre>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <CopyButton
                text={buildReactSnippet(entry, accentColor)}
                label="Copy React TSX"
                copiedLabel="Copied TSX"
                size="lg"
                variant="accent"
              />
              <CopyButton
                text={buildSvgMarkup(
                  entry,
                  active ? "solid" : "outline",
                  accentColor,
                  size
                )}
                label="Copy Raw SVG"
                copiedLabel="Copied SVG"
                size="lg"
                variant="dark"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
