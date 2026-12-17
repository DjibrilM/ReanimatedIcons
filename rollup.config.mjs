import fs from "node:fs";
import path from "node:path";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import json from "@rollup/plugin-json";
import typescript from "@rollup/plugin-typescript";
import dts from "rollup-plugin-dts";

function copyStylesPlugin() {
  return {
    name: "copy-styles",
    writeBundle() {
      fs.mkdirSync("dist", { recursive: true });
      const stylesDir = path.resolve("src/styles");
      const globalCss = fs.readFileSync(path.join(stylesDir, "global.css"), "utf8").trim();
      const seen = new Set();
      const chunks = [globalCss];

      for (const file of fs.readdirSync(stylesDir).sort()) {
        if (!file.endsWith(".css") || file === "global.css") continue;
        const content = fs.readFileSync(path.join(stylesDir, file), "utf8").trim();
        if (!content || seen.has(content)) continue;
        seen.add(content);
        chunks.push(content);
      }

      fs.writeFileSync(path.resolve("dist/styles.css"), chunks.join("\n\n") + "\n");
    },
  };
}

function stripCssImportsPlugin() {
  return {
    name: "strip-css-imports",
    resolveId(source) {
      if (source.endsWith(".css")) {
        return "\0empty-css";
      }
      return null;
    },
    load(id) {
      if (id === "\0empty-css") {
        return "";
      }
      return null;
    },
  };
}

const external = ["react", "react-dom", "react/jsx-runtime"];

const onwarn = (warning, warn) => {
  if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
  warn(warning);
};

function createDtsBundle(input, outBase) {
  return {
    input,
    external,
    onwarn,
    output: {
      file: `dist/${outBase}.d.ts`,
      format: "esm",
    },
    plugins: [
      stripCssImportsPlugin(),
      dts({
        tsconfig: "./tsconfig.json",
      }),
    ],
  };
}

export default [
  {
    input: {
      "motions/index": "src/motions/index.ts",
      "pairs/index": "src/pairs/index.ts",
      "periodic/index": "src/periodic/index.ts",
    },
    external,
    onwarn,
    output: [
      {
        dir: "dist/esm",
        format: "esm",
        sourcemap: false,
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
        banner: '"use client";',
      },
      {
        dir: "dist/cjs",
        format: "cjs",
        sourcemap: false,
        exports: "named",
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].cjs",
        banner: '"use client";',
      },
    ],
    plugins: [
      stripCssImportsPlugin(),
      resolve(),
      commonjs(),
      json(),
      typescript({
        tsconfig: "./tsconfig.json",
      }),
      copyStylesPlugin(),
    ],
  },
  createDtsBundle("src/motions/index.ts", "motions/index"),
  createDtsBundle("src/pairs/index.ts", "pairs/index"),
  createDtsBundle("src/periodic/index.ts", "periodic/index"),
];
