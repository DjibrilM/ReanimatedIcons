"use client";

import React, { useEffect, useReducer, useRef } from "react";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { useAccentColor } from "@/components/ColorContext";
import { cn } from "@/lib/cn";

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  iconName?: string;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "gray" | "accent" | "dark";
  className?: string;
}

const COPY_SPARKLES = [
  { left: "12%", top: "10%", sx: "-12px", sy: "-15px", sd: "0ms", size: 10 },
  { left: "88%", top: "12%", sx: "13px", sy: "-14px", sd: "45ms", size: 9 },
  { left: "16%", top: "88%", sx: "-13px", sy: "13px", sd: "75ms", size: 8 },
  { left: "85%", top: "86%", sx: "12px", sy: "14px", sd: "35ms", size: 9 },
  { left: "50%", top: "0%", sx: "2px", sy: "-17px", sd: "20ms", size: 8 },
];

interface CopyButtonState {
  copied: boolean;
  copyCount: number;
  hovered: boolean;
  hoverReplay: number;
}

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  iconName = "FilesContent14",
  size = "sm",
  variant = "light",
  className,
}: CopyButtonProps) {
  const { accentColor } = useAccentColor();
  const [{ copied, copyCount, hovered, hoverReplay }, dispatch] = useReducer(
    (prev: CopyButtonState, next: Partial<CopyButtonState>) => ({
      ...prev,
      ...next,
    }),
    {
      copied: false,
      copyCount: 0,
      hovered: false,
      hoverReplay: 0,
    }
  );
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = () => {
    dispatch({ copied: true, copyCount: copyCount + 1 });
    navigator.clipboard?.writeText(text).catch(() => {});
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      dispatch({ copied: false });
      timerRef.current = null;
    }, 1800);
  };

  const isFilledBg = copied || variant === "accent" || variant === "dark";

  const sizeClasses =
    size === "lg"
      ? "h-11 px-5 text-xs gap-2"
      : size === "md"
      ? "h-9 px-4 text-xs gap-1.5"
      : "h-8 px-3 text-[11px] gap-1.5";

  const iconSize = size === "lg" ? 15 : size === "md" ? 14 : 13;

  const baseBg =
    variant === "gray"
      ? "bg-brand-bg text-brand-text hover:bg-brand-hover"
      : variant === "light"
      ? "bg-white text-brand-text hover:bg-brand-hover"
      : "text-white hover:opacity-90";

  const bgStyle: React.CSSProperties | undefined = copied
    ? { backgroundColor: "var(--brand-success)", color: "#FFFFFF" }
    : variant === "accent"
    ? { backgroundColor: accentColor }
    : variant === "dark"
    ? { backgroundColor: "#181818" }
    : undefined;

  return (
    <button
      type="button"
      onClick={handleCopy}
      onMouseEnter={() =>
        dispatch({ hovered: true, hoverReplay: hoverReplay + 1 })
      }
      onMouseLeave={() => dispatch({ hovered: false })}
      className={cn(
        "group relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center overflow-visible whitespace-nowrap rounded-full font-bold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95",
        sizeClasses,
        !copied && baseBg,
        copied && "scale-[1.03]",
        className
      )}
      style={bgStyle}
    >
      {copied &&
        COPY_SPARKLES.map((s, i) => (
          <span
            key={`${copyCount}-${i}`}
            aria-hidden
            className="ri-copy-spark pointer-events-none absolute inline-flex items-center justify-center text-[#10B981]"
            style={
              {
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                marginLeft: -s.size / 2,
                marginTop: -s.size / 2,
                "--sx": s.sx,
                "--sy": s.sy,
                "--sd": s.sd,
              } as React.CSSProperties
            }
          >
            <svg width={s.size} height={s.size} viewBox="0 0 10 10">
              <path
                d="M5 0 L6.2 3.8 L10 5 L6.2 6.2 L5 10 L3.8 6.2 L0 5 L3.8 3.8 Z"
                fill="currentColor"
              />
            </svg>
          </span>
        ))}

      <span className="relative flex items-center justify-center">
        {copied ? (
          <AnimatedIcon
            key="copied-check"
            name="Essential39"
            active
            animation="check-draw"
            size={iconSize}
            color="var(--brand-card)"
          />
        ) : (
          <AnimatedIcon
            key={`idle-${hovered ? "h" : "n"}`}
            name={iconName}
            active={hovered || isFilledBg}
            replayKey={hoverReplay}
            animation="doc-flip"
            size={iconSize}
            color={isFilledBg ? "#FFFFFF" : "#181818"}
            inactiveColor="var(--brand-text)"
          />
        )}
      </span>

      <span className="relative inline-grid place-items-center overflow-hidden">
        <span
          className={cn(
            "col-start-1 row-start-1 transition-all duration-200",
            copied
              ? "-translate-y-2 opacity-0"
              : "translate-y-0 opacity-100"
          )}
        >
          {label}
        </span>
        <span
          className={cn(
            "col-start-1 row-start-1 transition-all duration-200",
            copied
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0"
          )}
        >
          {copiedLabel}
        </span>
      </span>
    </button>
  );
}
