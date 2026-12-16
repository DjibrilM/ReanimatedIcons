"use client";

import React, { createContext, useContext, useState } from "react";
import type { IconAnimationPreset } from "@library/lib/animations";

interface SelectedDemo {
  icon: string;
  animation: IconAnimationPreset;
}

interface HomeDemoContextValue {
  selectedDemo: SelectedDemo;
  setSelectedDemo: (demo: SelectedDemo) => void;
}

const DEFAULT_DEMO: SelectedDemo = {
  icon: "Essential11",
  animation: "home-door",
};

const HomeDemoContext = createContext<HomeDemoContextValue>({
  selectedDemo: DEFAULT_DEMO,
  setSelectedDemo: () => { },
});

export function HomeDemoProvider({ children }: { children: React.ReactNode }) {
  const [selectedDemo, setSelectedDemo] = useState<SelectedDemo>(DEFAULT_DEMO);
  return (
    <HomeDemoContext.Provider value={{ selectedDemo, setSelectedDemo }}>
      {children}
    </HomeDemoContext.Provider>
  );
}

export function useHomeDemo() {
  return useContext(HomeDemoContext);
}
