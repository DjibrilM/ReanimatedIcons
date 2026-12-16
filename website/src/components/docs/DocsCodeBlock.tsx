"use client";

import React from "react";
import { CopyButton } from "@/components/CopyButton";
import { HighlightedCode } from "@/components/HighlightedCode";

export function DocsCodeBlock({
  filename,
  code,
  language = "tsx",
}: {
  filename: string;
  code: string;
  language?: "tsx" | "bash";
}) {
  return (
    <div className="rounded-[22px] bg-brand-text p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium text-brand-muted">
          {filename}
        </span>
        <CopyButton
          text={code}
          label="Copy"
          copiedLabel="Copied!"
          size="sm"
          variant="dark"
          className="bg-white/10 hover:bg-white/15"
        />
      </div>
      <pre className="overflow-x-auto font-mono text-[12px] leading-relaxed text-white/90 sm:text-[13px]">
        <HighlightedCode code={code} language={language} />
      </pre>
    </div>
  );
}
