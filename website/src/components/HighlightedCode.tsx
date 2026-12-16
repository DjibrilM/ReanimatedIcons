"use client";

import React from "react";

interface HighlightedCodeProps {
  code: string;
  language?: "tsx" | "bash";
}

const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "default",
  "function",
  "return",
  "const",
  "let",
  "type",
  "interface",
  "boolean",
  "string",
  "number",
  "true",
  "false",
]);

const HEX_COLOR_RE = /^"#[0-9a-fA-F]{3,8}"$/;

function tokenizeTsxLine(line: string, lineIdx: number): React.ReactNode[] {
  // Tokenize strings, comments, JSX tags, props, numbers, identifiers, and punctuation
  const regex =
    /(\/\/.*$|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+(?:\.\d+)?\b|<\/?[A-Za-z][A-Za-z0-9]*|\/>|[A-Za-z_][A-Za-z0-9_]*(?==)|\b[A-Za-z_][A-Za-z0-9_]*\b|[{}()[\].,:;=<>/])/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokIdx = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${lineIdx}-${tokIdx++}`;

    if (token.startsWith("//")) {
      nodes.push(
        <span key={key} className="text-[#64748B] italic">
          {token}
        </span>
      );
    } else if (token.startsWith('"') || token.startsWith("'")) {
      const isHex = HEX_COLOR_RE.test(token);
      nodes.push(
        <span key={key} className="text-[#6EE7B7]">
          {isHex && (
            <span
              className="mr-1 inline-block h-2 w-2 rounded-full align-middle"
              style={{ backgroundColor: token.slice(1, -1) }}
            />
          )}
          {token}
        </span>
      );
    } else if (token.startsWith("<")) {
      const prefix = token.startsWith("</") ? "</" : "<";
      const tagName = token.slice(prefix.length);
      nodes.push(
        <React.Fragment key={key}>
          <span className="text-[#94A3B8]">{prefix}</span>
          <span className="text-[#60A5FA]">{tagName}</span>
        </React.Fragment>
      );
    } else if (token === "/>" || /^[{}()[\].,:;=<>/]$/.test(token)) {
      nodes.push(
        <span key={key} className="text-[#94A3B8]">
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      nodes.push(
        <span key={key} className="text-[#FB923C]">
          {token}
        </span>
      );
    } else if (line[match.index + token.length] === "=") {
      // JSX prop name
      nodes.push(
        <span key={key} className="text-[#FCD34D]">
          {token}
        </span>
      );
    } else if (KEYWORDS.has(token)) {
      nodes.push(
        <span key={key} className="text-[#C084FC]">
          {token}
        </span>
      );
    } else if (/^[A-Z]/.test(token)) {
      // Component / Type identifier
      nodes.push(
        <span key={key} className="text-[#60A5FA]">
          {token}
        </span>
      );
    } else {
      nodes.push(
        <span key={key} className="text-[#E2E8F0]">
          {token}
        </span>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes;
}

function renderBash(code: string) {
  const parts = code.trim().split(/\s+/);
  return (
    <>
      <span className="select-none text-[#64748B]">$ </span>
      {parts.map((part, i) => {
        const cls =
          i === 0
            ? "text-[#38BDF8]"
            : i === 1
            ? "text-[#C084FC]"
            : part.startsWith("-")
            ? "text-[#FCD34D]"
            : "text-[#6EE7B7]";
        return (
          <React.Fragment key={i}>
            {i > 0 && " "}
            <span className={cls}>{part}</span>
          </React.Fragment>
        );
      })}
    </>
  );
}

export function HighlightedCode({
  code,
  language = "tsx",
}: HighlightedCodeProps) {
  if (language === "bash") {
    return <code>{renderBash(code)}</code>;
  }

  const lines = code.split("\n");
  return (
    <code>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {tokenizeTsxLine(line, i)}
          {i < lines.length - 1 ? "\n" : null}
        </React.Fragment>
      ))}
    </code>
  );
}
