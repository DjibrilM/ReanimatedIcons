"use client";

import React, { useState } from "react";
import { AnimatedIcon } from "@/components/animated-icon/AnimatedIcon";
import { useAccentColor } from "@/components/ColorContext";
import { cn } from "@/lib/cn";

type VoteState = "none" | "like" | "dislike";

export function YoutubeLikeDemo() {
  const { accentColor } = useAccentColor();
  const [vote, setVote] = useState<VoteState>("none");
  const [likeReplay, setLikeReplay] = useState(0);
  const [dislikeReplay, setDislikeReplay] = useState(0);

  const baseLikes = 12400;
  const displayLikes = (vote === "like" ? baseLikes + 1 : baseLikes).toLocaleString();

  const handleLike = () => {
    setVote((prev) => (prev === "like" ? "none" : "like"));
    setLikeReplay((k) => k + 1);
  };

  const handleDislike = () => {
    setVote((prev) => (prev === "dislike" ? "none" : "dislike"));
    setDislikeReplay((k) => k + 1);
  };

  return (
    <section className="rounded-[34px] bg-white p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-xl space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-muted">
            Interactive Pattern
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-text">
            Like &amp; Dislike
          </h2>
          <p className="text-sm font-medium leading-relaxed text-brand-muted">
            Click Like for celebratory sparkles on{" "}
            <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
              LikeSupport1
            </code>
            , or Dislike for a liquid water-fill and shake on{" "}
            <code className="rounded bg-brand-bg px-1.5 py-0.5 text-xs text-brand-text">
              LikeSupport2
            </code>
            .
          </p>
        </div>

        {/* Segmented pill */}
        <div className="flex flex-wrap items-center gap-3 rounded-[24px] bg-brand-bg p-3 sm:p-4">
          <div className="inline-flex items-center overflow-hidden rounded-full bg-white shadow-xs">
            <button
              type="button"
              onClick={handleLike}
              aria-pressed={vote === "like"}
              aria-label="Like"
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm font-bold transition-colors hover:bg-brand-hover-subtle active:scale-[0.97]",
                vote === "like" ? "text-brand-text" : "text-brand-muted"
              )}
            >
              <AnimatedIcon
                name="LikeSupport1"
                active={vote === "like"}
                replayKey={likeReplay}
                size={20}
                color={accentColor}
                inactiveColor="var(--brand-text)"
              />
              <span
                className="tabular-nums"
                style={{ color: vote === "like" ? accentColor : "#181818" }}
              >
                {displayLikes}
              </span>
            </button>

            <span className="h-5 w-px bg-black/10" aria-hidden="true" />

            <button
              type="button"
              onClick={handleDislike}
              aria-pressed={vote === "dislike"}
              aria-label="Dislike"
              className="inline-flex cursor-pointer items-center justify-center px-4 py-2.5 transition-colors hover:bg-brand-hover-subtle active:scale-[0.97]"
            >
              <AnimatedIcon
                name="LikeSupport2"
                active={vote === "dislike"}
                replayKey={dislikeReplay}
                size={20}
                color={accentColor}
                inactiveColor="var(--brand-text)"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
