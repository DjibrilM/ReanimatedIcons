import rawManifest from "./data/manifest.json";
import {
  getDefaultAnimation,
  type IconAnimationPreset,
} from "../lib/animations";
import { SEMANTIC_ICON_NAMES } from "../lib/icon-names";

export interface SvgPathDef {
  d: string;
  fillRule?: "evenodd" | "nonzero";
  clipRule?: "evenodd" | "nonzero";
}

interface RawManifestItem {
  id: string;
  name: string;
  codeName: string;
  aliases: string[];
  category: string;
  categoryFile: string;
  style: "solid" | "outline" | "linear";
  paths: SvgPathDef[];
}

export interface IconEntry {
  codeName: string;
  name: string;
  aliases: string[];
  category: string;
  categoryFile: string;
  solidPaths: SvgPathDef[];
  outlinePaths: SvgPathDef[];
  linearPaths: SvgPathDef[];
  defaultAnimation: IconAnimationPreset;
  searchText: string;
}

const map = new Map<string, Partial<IconEntry>>();

for (const item of rawManifest as RawManifestItem[]) {
  let entry = map.get(item.codeName);
  if (!entry) {
    entry = {
      codeName: item.codeName,
      name: item.name,
      aliases: item.aliases ?? [],
      category: item.category,
      categoryFile: item.categoryFile,
      solidPaths: [],
      outlinePaths: [],
      linearPaths: [],
      defaultAnimation: getDefaultAnimation(item.codeName, item.category),
    };
    map.set(item.codeName, entry);
  }
  if (item.style === "solid") entry.solidPaths = item.paths;
  if (item.style === "outline") entry.outlinePaths = item.paths;
  if (item.style === "linear") entry.linearPaths = item.paths;
}

if (!map.has("Phone")) {
  map.set("Phone", {
    codeName: "Phone",
    name: "Mobile Phone",
    aliases: ["mobile", "smartphone", "device", "ring", "shake", "vibrate"],
    category: "Call",
    categoryFile: "call",
    outlinePaths: [
      {
        d: "M 8 1.75 H 16 C 17.519 1.75 18.75 2.981 18.75 4.5 V 19.5 C 18.75 21.019 17.519 22.25 16 22.25 H 8 C 6.481 22.25 5.25 21.019 5.25 19.5 V 4.5 C 5.25 2.981 6.481 1.75 8 1.75 Z M 6.75 4.5 V 19.5 C 6.75 20.19 7.31 20.75 8 20.75 H 16 C 16.69 20.75 17.25 20.19 17.25 19.5 V 4.5 C 17.25 3.81 16.69 3.25 16 3.25 H 8 C 7.31 3.25 6.75 3.81 6.75 4.5 Z M 10.25 4.5 C 9.836 4.5 9.5 4.836 9.5 5.25 C 9.5 5.664 9.836 6 10.25 6 H 13.75 C 14.164 6 14.5 5.664 14.5 5.25 C 14.5 4.836 14.164 4.5 13.75 4.5 H 10.25 Z M 10.5 18.25 C 10.086 18.25 9.75 18.586 9.75 19 C 9.75 19.414 10.086 19.75 10.5 19.75 H 13.5 C 13.914 19.75 14.25 19.414 14.25 19 C 14.25 18.586 13.914 18.25 13.5 18.25 H 10.5 Z",
        fillRule: "evenodd",
        clipRule: "evenodd",
      },
    ],
    solidPaths: [
      {
        d: "M 8 1.75 H 16 C 17.519 1.75 18.75 2.981 18.75 4.5 V 19.5 C 18.75 21.019 17.519 22.25 16 22.25 H 8 C 6.481 22.25 5.25 21.019 5.25 19.5 V 4.5 C 5.25 2.981 6.481 1.75 8 1.75 Z M 10.25 4.5 C 9.836 4.5 9.5 4.836 9.5 5.25 C 9.5 5.664 9.836 6 10.25 6 H 13.75 C 14.164 6 14.5 5.664 14.5 5.25 C 14.5 4.836 14.164 4.5 13.75 4.5 H 10.25 Z M 10.5 18.25 C 10.086 18.25 9.75 18.586 9.75 19 C 9.75 19.414 10.086 19.75 10.5 19.75 H 13.5 C 13.914 19.75 14.25 19.414 14.25 19 C 14.25 18.586 13.914 18.25 13.5 18.25 H 10.5 Z",
        fillRule: "evenodd",
        clipRule: "evenodd",
      },
    ],
    linearPaths: [
      {
        d: "M 8 2.5 H 16 C 17.105 2.5 18 3.395 18 4.5 V 19.5 C 18 20.605 17.105 21.5 16 21.5 H 8 C 6.895 21.5 6 20.605 6 19.5 V 4.5 C 6 3.395 6.895 2.5 8 2.5 Z M 10.25 5.25 H 13.75 M 10.5 19 H 13.5",
      },
    ],
    defaultAnimation: getDefaultAnimation("Phone", "Call"),
  });
}

export const ICON_CATALOG: IconEntry[] = Array.from(map.values())
  .map((e) => {
    const codeName = e.codeName!;
    const semanticName = SEMANTIC_ICON_NAMES[codeName];
    const name =
      semanticName || (e.name && e.name !== codeName ? e.name : codeName);
    const aliases = e.aliases || [];
    const category = e.category!;
    const searchText = [codeName, name, category, ...aliases]
      .join(" ")
      .toLowerCase();
    return {
      codeName,
      name,
      aliases,
      category,
      categoryFile: e.categoryFile!,
      solidPaths: e.solidPaths ?? [],
      outlinePaths: e.outlinePaths ?? [],
      linearPaths: e.linearPaths ?? [],
      defaultAnimation: e.defaultAnimation!,
      searchText,
    };
  })
  .sort((a, b) => a.category.localeCompare(b.category) || a.codeName.localeCompare(b.codeName, undefined, { numeric: true }));

export const ICON_BY_CODE: Record<string, IconEntry> = Object.fromEntries(
  ICON_CATALOG.map((entry) => [entry.codeName, entry])
);

export interface CategorySummary {
  name: string;
  count: number;
}

export const ICON_CATEGORIES: CategorySummary[] = (() => {
  const counts = new Map<string, number>();
  for (const icon of ICON_CATALOG) {
    counts.set(icon.category, (counts.get(icon.category) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
})();

export function buildSvgMarkup(
  entry: IconEntry,
  style: "solid" | "outline" | "linear",
  color: string,
  size = 24
): string {
  const paths =
    style === "solid"
      ? entry.solidPaths
      : style === "outline"
      ? entry.outlinePaths
      : entry.linearPaths;

  const isLinear = style === "linear";
  const pathTags = paths
    .map((p) => {
      const attrs = [`d="${p.d}"`];
      if (p.fillRule) attrs.push(`fill-rule="${p.fillRule}"`);
      if (p.clipRule) attrs.push(`clip-rule="${p.clipRule}"`);
      return `  <path ${attrs.join(" ")} />`;
    })
    .join("\n");

  if (isLinear) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">\n${pathTags}\n</svg>`;
  }

  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" xmlns="http://www.w3.org/2000/svg">\n${pathTags}\n</svg>`;
}

export function buildReactSnippet(
  entry: IconEntry,
  color: string
): string {
  return `import { useState } from "react";
import { ${entry.codeName} } from "reanimated-icons";

export function Example() {
  const [active, setActive] = useState(false);

  return (
    <button onClick={() => setActive((v) => !v)}>
      <${entry.codeName}
        active={active}
        color="${color}"
        size={24}
      />
    </button>
  );
}`;
}
