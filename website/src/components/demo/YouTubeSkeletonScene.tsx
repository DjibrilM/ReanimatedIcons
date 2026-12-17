"use client";

import React, { useState } from "react";
import { LikeSupport1, LikeSupport2 } from "reanimated-icons";
import { useAccentColor } from "@/components/ColorContext";
import { DemoFloatingControls } from "@/components/demo/DemoFloatingControls";
import { cn } from "@/lib/cn";

type Vote = "none" | "like" | "dislike";

export function YouTubeSkeletonScene() {
  const { accentColor } = useAccentColor();
  const [vote, setVote] = useState<Vote>("none");
  const [likeReplay, setLikeReplay] = useState(0);
  const [dislikeReplay, setDislikeReplay] = useState(0);

  const likes = (vote === "like" ? 24801 : 24800).toLocaleString();

  return (
    <>
      <DemoFloatingControls title="Vote Controls">
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => {
              setVote("like");
              setLikeReplay((k) => k + 1);
            }}
            className={cn(
              "flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-colors",
              vote === "like"
                ? "text-white"
                : "bg-brand-bg text-brand-text hover:bg-brand-hover-subtle"
            )}
            style={vote === "like" ? { backgroundColor: accentColor } : undefined}
          >
            <span>Like</span>
            {vote === "like" && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setVote("dislike");
              setDislikeReplay((k) => k + 1);
            }}
            className={cn(
              "flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-colors",
              vote === "dislike"
                ? "text-white"
                : "bg-brand-bg text-brand-text hover:bg-brand-hover-subtle"
            )}
            style={vote === "dislike" ? { backgroundColor: accentColor } : undefined}
          >
            <span>Dislike</span>
            {vote === "dislike" && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
          </button>
          <button
            type="button"
            onClick={() => setVote("none")}
            className="cursor-pointer rounded-2xl bg-brand-bg px-3.5 py-2.5 text-left text-xs font-bold text-brand-muted transition-colors hover:bg-brand-hover-subtle hover:text-brand-text"
          >
            Reset
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            if (vote === "dislike") {
              setDislikeReplay((k) => k + 1);
            } else {
              setVote("like");
              setLikeReplay((k) => k + 1);
            }
          }}
          className="cursor-pointer rounded-2xl bg-brand-bg px-3.5 py-2.5 text-xs font-bold text-brand-text transition-colors hover:bg-brand-hover-subtle"
        >
          Replay
        </button>
      </DemoFloatingControls>

      <div className="mx-auto w-full max-w-xl overflow-hidden bg-white p-4 sm:p-5">
      {/* Static 16:9 Video Player Skeleton */}
      <div className="relative flex aspect-video w-full items-center justify-center rounded-[22px] bg-brand-bg">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-xs">
          <div className="ml-1 h-0 w-0 border-y-[8px] border-l-[14px] border-y-transparent border-l-black/25" />
        </div>
        <div className="absolute inset-x-4 bottom-3 h-1.5 overflow-hidden rounded-full bg-black/8">
          <div className="h-full w-2/5 rounded-full bg-black/20" />
        </div>
      </div>

      {/* Video Title Skeleton */}
      <div className="mt-4 space-y-2">
        <div className="h-5 w-4/5 rounded-full bg-black/10" />
        <div className="h-4 w-2/5 rounded-full bg-black/6" />
      </div>

      {/* Channel Row + Interactive Like / Dislike Pill */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 rounded-full bg-black/10" />
          <div className="space-y-1.5">
            <div className="h-3.5 w-24 rounded-full bg-black/10" />
            <div className="h-2.5 w-16 rounded-full bg-black/6" />
          </div>
          <div className="ml-2 h-9 w-24 rounded-full bg-brand-text/90" />
        </div>

        {/* Live Like / Dislike Segmented Control */}
        <div className="inline-flex items-center overflow-hidden rounded-full bg-brand-bg p-1">
          <button
            type="button"
            onClick={() => {
              setVote((v) => (v === "like" ? "none" : "like"));
              setLikeReplay((k) => k + 1);
            }}
            aria-label="Like"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors hover:bg-white active:scale-[0.97]"
          >
            <LikeSupport1
              active={vote === "like"}
              replayKey={likeReplay}
              size={20}
              color={accentColor}
              inactiveColor="var(--brand-text)"
            />
            <span
              className="tabular-nums"
              style={{ color: vote === "like" ? accentColor : "var(--brand-text)" }}
            >
              {likes}
            </span>
          </button>

          <span className="h-5 w-px bg-black/10" aria-hidden="true" />

          <button
            type="button"
            onClick={() => {
              setVote((v) => (v === "dislike" ? "none" : "dislike"));
              setDislikeReplay((k) => k + 1);
            }}
            aria-label="Dislike"
            className="inline-flex cursor-pointer items-center justify-center rounded-full px-4 py-2 transition-colors hover:bg-white active:scale-[0.97]"
          >
            <LikeSupport2
              active={vote === "dislike"}
              replayKey={dislikeReplay}
              size={20}
              color={accentColor}
              inactiveColor="var(--brand-text)"
            />
          </button>
        </div>
      </div>

      {/* Static Description Skeleton */}
      <div className="mt-4 space-y-2 rounded-[20px] bg-brand-bg p-4">
        <div className="h-3 w-1/3 rounded-full bg-black/10" />
        <div className="h-3 w-full rounded-full bg-black/6" />
        <div className="h-3 w-5/6 rounded-full bg-black/6" />
      </div>
      </div>
    </>
  );
}
