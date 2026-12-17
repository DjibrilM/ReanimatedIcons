import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const manifest = JSON.parse(
  fs.readFileSync(path.join(root, "src/lib/data/manifest.json"), "utf8")
);
const animTs = fs.readFileSync(path.join(root, "src/lib/animations.ts"), "utf8");

// ── 1. Parse preset flags & icon default animations from animations.ts ───────
const presetFlags = {};
const presetRegex = /\{\s*id:\s*"([^"]+)"([\s\S]*?)\},/g;
const presetsSection = animTs.slice(
  animTs.indexOf("ANIMATION_PRESETS"),
  animTs.indexOf("PRESET_MAP")
);
for (const m of presetsSection.matchAll(presetRegex)) {
  const id = m[1];
  const body = m[2];
  presetFlags[id] = {
    usesWaterDrain: /usesWaterDrain:\s*true/.test(body),
    usesSideDrain: /usesSideDrain:\s*true/.test(body),
    usesScanDrain: /usesScanDrain:\s*true/.test(body),
    hasSparkles: /hasSparkles:\s*true/.test(body),
    hasRingBubbles: /hasRingBubbles:\s*true/.test(body),
    hasSlashLine: /hasSlashLine:\s*true/.test(body),
    hasDollarWrite: /hasDollarWrite:\s*true/.test(body),
    hasLoveSparkles: /hasLoveSparkles:\s*true/.test(body),
    hasBadgePart: /hasBadgePart:\s*true/.test(body),
    hasStrokeDraw: /hasStrokeDraw:\s*true/.test(body),
    hasVoiceWaves: /hasVoiceWaves:\s*true/.test(body),
    hasPadlockSplit: /hasPadlockSplit:\s*true/.test(body),
    usesMaskParts: /usesMaskParts:\s*true/.test(body),
  };
}

const animMap = {};
const mapBlock = animTs.slice(
  animTs.indexOf("VISUAL_INTENT_MAP"),
  animTs.indexOf("export function getDefaultAnimation")
);
for (const m of mapBlock.matchAll(/(\w+):\s*"([^"]+)"/g)) {
  animMap[m[1]] = m[2];
}

function getSlashCoords(codeName) {
  switch (codeName) {
    case "Call5":
      return { x1: 3.1, y1: 20.0, x2: 19.5, y2: 3.6 };
    case "Security35":
      return { x1: 2.0, y1: 20.0, x2: 22.0, y2: 4.0 };
    case "Multimedia9":
      return { x1: 2.0, y1: 21.0, x2: 19.0, y2: 4.0 };
    case "Multimedia32":
    case "Multimedia33":
      return { x1: 2.0, y1: 22.4, x2: 22.0, y2: 2.6 };
    case "Multimedia55":
      return { x1: 4.4, y1: 15.9, x2: 19.7, y2: 0.7 };
    case "Multimedia64":
    case "Multimedia65":
      return { x1: 4.5, y1: 20.2, x2: 20.7, y2: 4.0 };
    default:
      return { x1: 3.0, y1: 21.0, x2: 21.0, y2: 3.0 };
  }
}

// ── 2. SVG Subpath Decomposition (pre-computed at build time) ────────────────
function measureSubpath(d) {
  const nums = d.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  let minX = Infinity,
    maxX = -Infinity,
    minY = Infinity,
    maxY = -Infinity;
  const tokens = d.match(/[A-Za-z]|-?\d+(?:\.\d+)?/g) ?? [];
  let cmd = "",
    i = 0,
    curX = 12,
    curY = 12;
  const pushPoint = (x, y) => {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  };
  while (i < tokens.length) {
    const t = tokens[i];
    if (/^[A-Za-z]$/.test(t)) {
      cmd = t;
      i++;
      continue;
    }
    const n = Number(t);
    if (cmd === "H") {
      curX = n;
      pushPoint(curX, curY);
      i++;
    } else if (cmd === "V") {
      curY = n;
      pushPoint(curX, curY);
      i++;
    } else if (cmd === "M" || cmd === "L" || cmd === "T") {
      curX = n;
      curY = Number(tokens[i + 1] ?? curY);
      pushPoint(curX, curY);
      i += 2;
    } else if (cmd === "C") {
      pushPoint(n, Number(tokens[i + 1] ?? curY));
      pushPoint(Number(tokens[i + 2] ?? curX), Number(tokens[i + 3] ?? curY));
      curX = Number(tokens[i + 4] ?? curX);
      curY = Number(tokens[i + 5] ?? curY);
      pushPoint(curX, curY);
      i += 6;
    } else if (cmd === "S" || cmd === "Q") {
      pushPoint(n, Number(tokens[i + 1] ?? curY));
      curX = Number(tokens[i + 2] ?? curX);
      curY = Number(tokens[i + 3] ?? curY);
      pushPoint(curX, curY);
      i += 4;
    } else {
      i++;
    }
  }
  if (!Number.isFinite(minX)) {
    minX = nums[0] ?? 0;
    maxX = minX;
    minY = nums[1] ?? 0;
    maxY = minY;
  }
  const w = Math.max(0.1, maxX - minX);
  const h = Math.max(0.1, maxY - minY);
  return {
    d: d.trim(),
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2,
    minX,
    maxX,
    minY,
    maxY,
    area: w * h,
  };
}

function splitSubpaths(d) {
  const raw = d.match(/M[^M]+/g);
  if (!raw || raw.length <= 1) return [measureSubpath(d)];
  return raw.map(measureSubpath);
}

function isContainedInside(inner, outer) {
  const eps = 0.5;
  return (
    inner.minX >= outer.minX - eps &&
    inner.maxX <= outer.maxX + eps &&
    inner.minY >= outer.minY - eps &&
    inner.maxY <= outer.maxY + eps
  );
}

function decomposeIconPaths(paths) {
  const solidParts = [];
  const maskedContainerParts = [];
  const standaloneSolidParts = [];
  const cutoutParts = [];

  for (const p of paths) {
    if (p.fillRule === "evenodd") {
      const subs = splitSubpaths(p.d);
      if (subs.length >= 2) {
        let maxIdx = 0;
        for (let i = 1; i < subs.length; i++) {
          if (subs[i].area > subs[maxIdx].area) maxIdx = i;
        }
        const outer = subs[maxIdx];
        let hadCutout = false;
        for (let i = 0; i < subs.length; i++) {
          if (i === maxIdx) continue;
          if (isContainedInside(subs[i], outer)) {
            cutoutParts.push(subs[i]);
            hadCutout = true;
          } else {
            solidParts.push(subs[i]);
            standaloneSolidParts.push(subs[i]);
          }
        }
        solidParts.push(outer);
        if (hadCutout) maskedContainerParts.push(outer);
        else standaloneSolidParts.push(outer);
        continue;
      }
    }
    const measured = measureSubpath(p.d);
    solidParts.push(measured);
    standaloneSolidParts.push(measured);
  }

  cutoutParts.sort((a, b) =>
    Math.abs(a.cx - b.cx) > 1.5 ? a.cx - b.cx : a.cy - b.cy
  );

  return {
    hasMaskCutouts: cutoutParts.length > 0,
    solidParts,
    maskedContainerParts,
    standaloneSolidParts,
    cutoutParts,
  };
}

function pathAttrs(p, extra = "") {
  const fr = p.fillRule ? ` fillRule="${p.fillRule}"` : "";
  const cr = p.clipRule ? ` clipRule="${p.clipRule}"` : "";
  return `<path d="${p.d}"${fr}${cr}${extra} />`;
}

// ── 3. Group manifest by codeName ────────────────────────────────────────────
const byCode = new Map();
for (const item of manifest) {
  let entry = byCode.get(item.codeName);
  if (!entry) {
    entry = {
      codeName: item.codeName,
      name: item.name || item.codeName,
      category: item.category || "General",
      aliases: Array.isArray(item.aliases) ? item.aliases : [],
      solidPaths: [],
      outlinePaths: [],
      linearPaths: [],
      defaultAnimation: animMap[item.codeName] || "water-fill",
    };
    byCode.set(item.codeName, entry);
  }
  if (item.style === "solid") entry.solidPaths = item.paths;
  if (item.style === "outline") entry.outlinePaths = item.paths;
  if (item.style === "linear") entry.linearPaths = item.paths;
}

const codes = Array.from(byCode.keys()).sort();
const iconsDir = path.join(root, "src/components/icons");
const styles = ["solid", "outline", "linear"];
for (const style of styles) {
  fs.mkdirSync(path.join(iconsDir, style), { recursive: true });
}

const animatedExports = [];
const styleExports = { solid: [], outline: [], linear: [] };

for (const code of codes) {
  const e = byCode.get(code);
  const preset = e.defaultAnimation;
  const f = presetFlags[preset] || {};
  const slash = getSlashCoords(code);
  const decomposed =
    f.usesMaskParts || f.hasBadgePart ? decomposeIconPaths(e.solidPaths) : null;

  const needsMaskId =
    f.hasSlashLine ||
    (f.hasDollarWrite && decomposed) ||
    Boolean(decomposed?.hasMaskCutouts);

  // Outline active class
  const outlineActiveClass = f.usesWaterDrain
    ? preset === "home-door"
      ? "ri-outline-drain ri-sway-sync"
      : preset === "head-shake"
      ? "ri-outline-drain ri-shake-sync"
      : "ri-outline-drain"
    : f.usesSideDrain
    ? "ri-outline-side-drain"
    : f.usesScanDrain
    ? "ri-outline-scan-drain"
    : "ri-hidden";

  // Outline body JSX
  const outlineBody = f.hasSlashLine
    ? `        <defs>
          <mask id={\`\${maskId}-out\`}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <line x1={${slash.x1}} y1={${slash.y1}} x2={${slash.x2}} y2={${slash.y2}} stroke="black" strokeWidth="4.4" strokeLinecap="round" />
          </mask>
        </defs>
        <g mask={\`url(#\${maskId}-out)\`}>
${e.outlinePaths.map((p) => `          ${pathAttrs(p)}`).join("\n")}
        </g>
        <line x1={${slash.x1}} y1={${slash.y1}} x2={${slash.x2}} y2={${slash.y2}} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />`
    : e.outlinePaths.map((p) => `        ${pathAttrs(p)}`).join("\n");

  // Solid body JSX
  let solidBody = "";
  if (f.hasDollarWrite && decomposed) {
    solidBody = `        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <path d="M 14.8 8.7 C 14.6 7.4 13.4 6.6 12 6.6 C 10.4 6.6 9.3 7.4 9.3 8.8 C 9.3 10.4 10.7 11.1 12 11.5 C 13.4 11.9 14.8 12.6 14.8 14.3 C 14.8 15.8 13.5 16.8 12 16.8 C 10.5 16.8 9.4 16 9.2 14.6" fill="none" stroke="black" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="ri-dollar-s" />
            <line x1="12" y1="4.8" x2="12" y2="19.2" stroke="black" strokeWidth="1.65" strokeLinecap="round" className="ri-dollar-bar" />
          </mask>
        </defs>
        <g mask={\`url(#\${maskId})\`} className="ri-dollar-coin">
${decomposed.solidParts
  .filter((p) => p.area > 40)
  .map((part) => `          <path d="${part.d}" />`)
  .join("\n")}
        </g>`;
  } else if (decomposed?.hasMaskCutouts) {
    const cutoutOrigin = (p) => {
      if (preset === "chart-bars") return `${p.cx}px ${p.maxY}px`;
      if (preset === "lines-type") return `${p.minX}px ${p.cy}px`;
      return `${p.cx}px ${p.cy}px`;
    };
    const cutoutsJsx = decomposed.cutoutParts
      .map(
        (part, idx) =>
          `            <path d="${part.d}" fill="black" style={{ transformOrigin: "${cutoutOrigin(part)}" }} className="ri-cutout ri-cutout-${idx + 1}" />`
      )
      .join("\n");
    const maskedJsx = decomposed.maskedContainerParts
      .map(
        (part, idx) =>
          `          <path d="${part.d}" className="ri-solid-${idx + 1}" />`
      )
      .join("\n");
    const standaloneJsx = decomposed.standaloneSolidParts
      .map(
        (part, idx) =>
          `        <path d="${part.d}" style={{ transformOrigin: "${part.cx}px ${part.cy}px" }} className="ri-standalone ri-standalone-${idx + 1} ri-solid-${decomposed.maskedContainerParts.length + idx + 1}" />`
      )
      .join("\n");
    solidBody = `        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
${cutoutsJsx}
          </mask>
        </defs>
        <g mask={\`url(#\${maskId})\`} className="ri-container">
${maskedJsx}
        </g>${standaloneJsx ? "\n" + standaloneJsx : ""}`;
  } else if (f.hasSparkles) {
    solidBody = `        <g className="ri-main-shape">
${e.solidPaths.map((p) => `          ${pathAttrs(p)}`).join("\n")}
        </g>
        <path d="M22 -0.5L22.8 1.7L25 2.5L22.8 3.3L22 5.5L21.2 3.3L19 2.5L21.2 1.7Z" className="ri-sparkle-1" />
        <path d="M1.5 3.3L2.1 4.9L3.7 5.5L2.1 6.1L1.5 7.7L0.9 6.1L-0.7 5.5L0.9 4.9Z" className="ri-sparkle-2" />
        <path d="M23 11L23.55 12.45L25 13L23.55 13.55L23 15L22.45 13.55L21 13L22.45 12.45Z" className="ri-sparkle-3" />`;
  } else if (f.hasRingBubbles) {
    solidBody = `        <g className="ri-main-shape">
${e.solidPaths.map((p) => `          ${pathAttrs(p)}`).join("\n")}
        </g>
        <path d="M14.5 4.2C16.9 4.7 18.8 6.6 19.3 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="ri-ring-wave-1" />
        <path d="M15.4 1.4C19.1 2.2 21.8 4.9 22.6 8.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="ri-ring-wave-2" />`;
  } else if (f.hasPadlockSplit) {
    solidBody = `        <g className="ri-lock-shackle">
${e.solidPaths.map((p) => `          ${pathAttrs(p)}`).join("\n")}
        </g>
        <g className="ri-lock-body">
${e.solidPaths.map((p) => `          ${pathAttrs(p)}`).join("\n")}
        </g>`;
  } else if (f.hasStrokeDraw) {
    solidBody = e.linearPaths
      .map(
        (p) =>
          `        <path d="${p.d}" pathLength={100} fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className="ri-stroke-draw-path" />`
      )
      .join("\n");
  } else if (f.hasVoiceWaves) {
    solidBody = `        <g className="ri-mic-body">
${e.solidPaths.map((p) => `          ${pathAttrs(p)}`).join("\n")}
        </g>
        <path d="M4.8 6.5C3.5 8 3.5 11 4.8 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="ri-voice-l1" />
        <path d="M2.2 4.5C0.2 7 0.2 12 2.2 14.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="ri-voice-l2" />
        <path d="M19.2 6.5C20.5 8 20.5 11 19.2 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="ri-voice-r1" />
        <path d="M21.8 4.5C23.8 7 23.8 12 21.8 14.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="ri-voice-r2" />`;
  } else if (f.hasSlashLine) {
    const topHalf = e.solidPaths[0]
      ? `        <g className="ri-slash-top-half">\n          ${pathAttrs(e.solidPaths[0], ` mask={\`url(#\${maskId})\`}`)}\n        </g>`
      : "";
    const bottomHalves = e.solidPaths
      .slice(1)
      .map(
        (p) =>
          `        <g className="ri-slash-bottom-half">\n          ${pathAttrs(p, ` mask={\`url(#\${maskId})\`}`)}\n        </g>`
      )
      .join("\n");
    solidBody = `        <defs>
          <mask id={maskId}>
            <rect x="-6" y="-6" width="36" height="36" fill="white" />
            <line x1={${slash.x1}} y1={${slash.y1}} x2={${slash.x2}} y2={${slash.y2}} stroke="black" strokeWidth="4.4" strokeLinecap="round" />
          </mask>
        </defs>
${topHalf}${bottomHalves ? "\n" + bottomHalves : ""}
        <line x1={${slash.x1}} y1={${slash.y1}} x2={${slash.x2}} y2={${slash.y2}} pathLength={100} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="ri-slash-blade" />`;
  } else if (f.hasLoveSparkles) {
    solidBody = `        <g className="ri-main-shape">
${e.solidPaths.map((p) => `          ${pathAttrs(p)}`).join("\n")}
        </g>
        <path d="M19.5 3.6c-.5-.7-1.6-.7-2.1 0-.4.6-.3 1.4.2 1.9l1.9 1.7 1.9-1.7c.5-.5.6-1.3.2-1.9-.5-.7-1.6-.7-2.1 0Z" className="ri-love-float-1" />
        <path d="M4.6 4.8c-.4-.6-1.2-.6-1.6 0-.3.4-.2 1 .2 1.4l1.4 1.3 1.4-1.3c.4-.4.5-1 .2-1.4-.4-.6-1.2-.6-1.6 0Z" className="ri-love-float-2" />
        <path d="M12 -0.8L12.55 0.65L14 1.2L12.55 1.75L12 3.2L11.45 1.75L10 1.2L11.45 0.65Z" className="ri-love-spark-1" />
        <path d="M22.2 10.2L22.65 11.35L23.8 11.8L22.65 12.25L22.2 13.4L21.75 12.25L20.6 11.8L21.75 11.35Z" className="ri-love-spark-2" />`;
  } else if (f.hasBadgePart && decomposed) {
    let badgeIdx = 0;
    for (let i = 1; i < decomposed.solidParts.length; i++) {
      if (decomposed.solidParts[i].cx > decomposed.solidParts[badgeIdx].cx) {
        badgeIdx = i;
      }
    }
    solidBody = decomposed.solidParts
      .map((part, idx) =>
        idx === badgeIdx
          ? `        <path d="${part.d}" style={{ transformOrigin: "${part.cx}px ${part.cy}px" }} className="ri-badge-part" />`
          : `        <path d="${part.d}" className="ri-user-body ri-part-${idx + 1}" />`
      )
      .join("\n");
  } else {
    solidBody = e.solidPaths
      .map((p, i) => `        ${pathAttrs(p, ` className="ri-part ri-part-${i + 1}"`)}`)
      .join("\n");
  }

  const solidAnimClass = `ri-visible ri-anim-${preset}${decomposed?.hasMaskCutouts ? " ri-has-cutouts" : ""}`;

  // ── Write standalone animated component (with forwardRef imperative handle) ─
  const reactImport = needsMaskId
    ? `import React, { forwardRef, useId } from "react";`
    : `import React, { forwardRef } from "react";`;
  const maskIdDecl = needsMaskId
    ? `  const uid = useId().replace(/:/g, "");\n  const maskId = \`ri-m-\${uid}-\${keyCount}\`;\n`
    : "";

  const extraAliases = e.aliases.filter((a) => a && a !== e.name && a !== code);
  const aliasLine =
    extraAliases.length > 0 ? `\n * - Aliases: ${extraAliases.join(", ")}` : "";
  const titleLine = e.name && e.name !== code ? `${e.name} (\`${code}\`)` : `\`${code}\``;
  const jsdoc = `/**\n * ${titleLine}\n *\n * - Category: \`${e.category}\`\n * - Animation preset: \`${preset}\`${aliasLine}\n */`;

  const animatedTsx = `"use client";

${reactImport}
import type { MotionIconHandle, MotionIconProps } from "../../lib/types";
import { useMotionIconControl } from "../../hooks/useMotionIconControl";
import { cn } from "../../lib/cn";
import "../../styles/${code}.css";

${jsdoc}
export const ${code} = forwardRef<MotionIconHandle, MotionIconProps>(
  function ${code}(
    {
      active = false,
      replayKey = 0,
      size = 24,
      color,
      inactiveColor,
      fromColor,
      toColor,
      className,
    },
    ref
  ) {
    const { isActive, keyCount, resolvedFromColor, resolvedToColor } =
      useMotionIconControl(ref, {
        active,
        replayKey,
        fromColor: fromColor ?? inactiveColor ?? "var(--ri-from-color, #8E8E93)",
        toColor: toColor ?? color ?? "var(--ri-to-color, var(--accent, #181818))",
      });
${maskIdDecl}    return (
      <span
        className={cn("ri-icon", className)}
        style={{ width: size, height: size }}
      >
        <svg
          key={\`out-\${keyCount}-\${isActive ? "on" : "off"}\`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedFromColor }}
          className={cn("ri-layer", isActive ? "${outlineActiveClass}" : "ri-visible")}
        >
${outlineBody}
        </svg>

        <svg
          key={\`sol-\${keyCount}-\${isActive ? "on" : "off"}\`}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          overflow="visible"
          style={{ color: resolvedToColor }}
          className={cn("ri-layer", isActive ? "${solidAnimClass}" : "ri-hidden")}
        >
${solidBody}
        </svg>
      </span>
    );
  }
);
${code}.displayName = "${code}";
`;
  fs.writeFileSync(path.join(iconsDir, `${code}.tsx`), animatedTsx);
  animatedExports.push(`export { ${code} } from "./${code}";`);

  // ── Write standalone static variants (solid/, outline/, linear/) ───────────
  for (const style of styles) {
    const paths =
      style === "solid"
        ? e.solidPaths
        : style === "outline"
        ? e.outlinePaths
        : e.linearPaths;
    const isLinear = style === "linear";
    const svgAttrs = isLinear
      ? `fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"`
      : `fill="currentColor"`;
    const styleTsx = `import React from "react";
import type { IconProps } from "../../../lib/types";

${jsdoc}
export function ${code}({
  size = 24,
  color = "currentColor",
  className,
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      ${svgAttrs}
      style={{ color }}
      className={className}
      {...props}
    >
${paths.map((p) => `      ${pathAttrs(p)}`).join("\n")}
    </svg>
  );
}
`;
    fs.writeFileSync(path.join(iconsDir, style, `${code}.tsx`), styleTsx);
    styleExports[style].push(`export { ${code} } from "./${code}";`);
  }
}

for (const customCode of ["Fire", "Phone"]) {
  if (fs.existsSync(path.join(iconsDir, `${customCode}.tsx`)) && !codes.includes(customCode)) {
    animatedExports.push(`export { ${customCode} } from "./${customCode}";`);
  }
}
animatedExports.sort();

fs.writeFileSync(
  path.join(iconsDir, "index.ts"),
  animatedExports.join("\n") + "\n"
);
for (const style of styles) {
  fs.writeFileSync(
    path.join(iconsDir, style, "index.ts"),
    styleExports[style].join("\n") + "\n"
  );
}

console.log(
  `Generated ${codes.length} standalone React motion components + solid/, outline/, linear/ components.`
);
