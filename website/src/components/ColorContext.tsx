"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface ColorSwatch {
  name: string;
  hex: string;
}

export const COLOR_SWATCHES: ColorSwatch[] = [
  { name: "Obsidian", hex: "#181818" },
  { name: "Twende Red", hex: "#EE3B41" },
  { name: "Emerald", hex: "#10B981" },
  { name: "Cobalt", hex: "#2563EB" },
  { name: "Violet", hex: "#7C3AED" },
  { name: "Amber", hex: "#F59E0B" },
];

interface ColorContextValue {
  accentColor: string;
  setAccentColor: (hex: string) => void;
}

const ColorContext = createContext<ColorContextValue>({
  accentColor: "#181818",
  setAccentColor: () => {},
});

function hexToSoftRgba(hex: string, alpha = 0.12): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return `rgba(24, 24, 24, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return `rgba(24, 24, 24, ${alpha})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function ColorProvider({ children }: { children: React.ReactNode }) {
  const [accentColor, setAccentColorState] = useState("#181818");

  useEffect(() => {
    const saved = window.localStorage.getItem("ri-accent-color-v2");
    if (saved && /^#[0-9a-fA-F]{6}$/.test(saved)) {
      setAccentColorState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accentColor);
    document.documentElement.style.setProperty(
      "--accent-soft",
      hexToSoftRgba(accentColor, 0.12)
    );
  }, [accentColor]);

  const setAccentColor = (hex: string) => {
    setAccentColorState(hex);
    if (/^#[0-9a-fA-F]{6}$/.test(hex)) {
      window.localStorage.setItem("ri-accent-color-v2", hex);
    }
  };

  return (
    <ColorContext.Provider value={{ accentColor, setAccentColor }}>
      {children}
    </ColorContext.Provider>
  );
}

export function useAccentColor() {
  return useContext(ColorContext);
}
