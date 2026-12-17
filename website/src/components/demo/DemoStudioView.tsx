"use client";

import React, { useState } from "react";
import { PhoneNavScene } from "@/components/demo/PhoneNavScene";
import { YouTubeSkeletonScene } from "@/components/demo/YouTubeSkeletonScene";
import { FireSquareScene } from "@/components/demo/FireSquareScene";
import { IconGridScene } from "@/components/demo/IconGridScene";
import { PlayPauseDemoScene } from "@/components/demo/PlayPauseDemoScene";
import { SideMenuPhoneScene } from "@/components/demo/SideMenuPhoneScene";
import { ThemePhoneScene } from "@/components/demo/ThemePhoneScene";
import { cn } from "@/lib/cn";

type SceneId =
  | "phone"
  | "youtube"
  | "fire"
  | "grid"
  | "play-pause"
  | "side-menu"
  | "theme";

const SCENES: Array<{ id: SceneId; label: string }> = [
  { id: "phone", label: "1. Phone Nav" },
  { id: "youtube", label: "2. YouTube" },
  { id: "fire", label: "3. Fire Square" },
  { id: "grid", label: "4. Icon Grid" },
  { id: "play-pause", label: "5. Play / Pause" },
  { id: "side-menu", label: "6. Side Menu" },
  { id: "theme", label: "7. Light / Dark" },
];

export function DemoStudioView() {
  const [scene, setScene] = useState<SceneId>("phone");

  return (
    <div className="space-y-4">
      {/* Compact Scene Switcher for Recording */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-white p-1.5">
        {SCENES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setScene(s.id)}
            className={cn(
              "cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
              scene === s.id
                ? "bg-brand-text text-white"
                : "text-brand-muted hover:text-brand-text"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Active Scene Stage */}
      <div className="flex min-h-[calc(100dvh-10rem)] items-center justify-center overflow-hidden">
        {scene === "phone" && <PhoneNavScene />}
        {scene === "youtube" && <YouTubeSkeletonScene />}
        {scene === "fire" && <FireSquareScene />}
        {scene === "grid" && <IconGridScene />}
        {scene === "play-pause" && <PlayPauseDemoScene />}
        {scene === "side-menu" && <SideMenuPhoneScene />}
        {scene === "theme" && <ThemePhoneScene />}
      </div>
    </div>
  );
}
