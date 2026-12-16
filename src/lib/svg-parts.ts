import type { SvgPathDef } from "@/lib/icon-catalog";

export interface SubpathPart {
  d: string;
  cx: number;
  cy: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  area: number;
}

export interface DecomposedSvg {
  /** True when the icon has an outer container path with inner evenodd cutouts */
  hasMaskCutouts: boolean;
  /** Paths rendered as solid shapes (container + any standalone paths) */
  solidParts: SubpathPart[];
  /** Outer evenodd container paths that should receive the cutout <mask> */
  maskedContainerParts: SubpathPart[];
  /** Standalone solid paths (e.g. sun inside an image frame) that must NOT be masked */
  standaloneSolidParts: SubpathPart[];
  /** Inner cutout paths rendered inside an SVG <mask> so they animate independently */
  cutoutParts: SubpathPart[];
}

function measureSubpath(d: string): SubpathPart {
  // Extract numeric pairs from absolute SVG commands (all manifest paths use absolute coords)
  const nums = d.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  // Walk token-by-token so H (x-only) and V (y-only) don't skew pairs
  const tokens = d.match(/[A-Za-z]|-?\d+(?:\.\d+)?/g) ?? [];
  let cmd = "";
  let i = 0;
  let curX = 12;
  let curY = 12;

  const pushPoint = (x: number, y: number) => {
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

export function splitSubpaths(d: string): SubpathPart[] {
  const raw = d.match(/M[^M]+/g);
  if (!raw || raw.length <= 1) {
    return [measureSubpath(d)];
  }
  return raw.map(measureSubpath);
}

const cache = new Map<string, DecomposedSvg>();

function isContainedInside(inner: SubpathPart, outer: SubpathPart): boolean {
  const eps = 0.5;
  return (
    inner.minX >= outer.minX - eps &&
    inner.maxX <= outer.maxX + eps &&
    inner.minY >= outer.minY - eps &&
    inner.maxY <= outer.maxY + eps
  );
}

/**
 * Decomposes an icon's solid paths into outer container(s) and independently
 * animatable inner cutout subpaths (for evenodd compound icons).
 * A subpath is ONLY treated as a mask cutout if its bounding box lies strictly
 * inside the outer container — sibling solid shapes are kept in `solidParts`.
 */
export function decomposeIconPaths(
  cacheKey: string,
  paths: SvgPathDef[]
): DecomposedSvg {
  const hit = cache.get(cacheKey);
  if (hit) return hit;

  const solidParts: SubpathPart[] = [];
  const maskedContainerParts: SubpathPart[] = [];
  const standaloneSolidParts: SubpathPart[] = [];
  const cutoutParts: SubpathPart[] = [];

  for (const p of paths) {
    if (p.fillRule === "evenodd") {
      const subs = splitSubpaths(p.d);
      if (subs.length >= 2) {
        // Largest bounding box is the candidate container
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
            // Sibling solid shape (e.g. Arrows3/Arrows4 arrow sticking above tray)
            solidParts.push(subs[i]);
            standaloneSolidParts.push(subs[i]);
          }
        }
        solidParts.push(outer);
        if (hadCutout) {
          maskedContainerParts.push(outer);
        } else {
          standaloneSolidParts.push(outer);
        }
        continue;
      }
    }
    const measured = measureSubpath(p.d);
    solidParts.push(measured);
    standaloneSolidParts.push(measured);
  }

  // Sort cutouts deterministically: left-to-right, then top-to-bottom
  cutoutParts.sort((a, b) =>
    Math.abs(a.cx - b.cx) > 1.5 ? a.cx - b.cx : a.cy - b.cy
  );

  // If no cutouts and multiple solid parts, keep original order (so nth-of-type
  // choreography like Home door, Bell clapper, Envelope flap stays exact)
  const result: DecomposedSvg = {
    hasMaskCutouts: cutoutParts.length > 0,
    solidParts,
    maskedContainerParts,
    standaloneSolidParts,
    cutoutParts,
  };

  cache.set(cacheKey, result);
  return result;
}
