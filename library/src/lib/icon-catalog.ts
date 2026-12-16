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
  return `import { AnimatedIcon } from "reanimated-icons";

export function Example() {
  const [active, setActive] = useState(false);

  return (
    <button onClick={() => setActive((v) => !v)}>
      <AnimatedIcon
        name="${entry.codeName}"
        active={active}
        color="${color}"
        size={24}
      />
    </button>
  );
}`;
}
