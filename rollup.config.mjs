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
      fs.copyFileSync(
        path.resolve("src/styles/global.css"),
        path.resolve("dist/styles.css")
      );
    },
  };
}

function ignoreCssImportsPlugin() {
  return {
    name: "ignore-css-imports",
    resolveId(source) {
      if (source.endsWith(".css")) {
        return { id: source, external: true };
      }
      return null;
    },
  };
}

const external = ["react", "react-dom", "react/jsx-runtime"];

function createBundle(input, outBase) {
  return [
    {
      input,
      external,
      output: [
        {
          file: `dist/${outBase}.js`,
          format: "esm",
          sourcemap: true,
        },
        {
          file: `dist/${outBase}.cjs`,
          format: "cjs",
          sourcemap: true,
          exports: "named",
        },
      ],
      plugins: [
        ignoreCssImportsPlugin(),
        resolve(),
        commonjs(),
        json(),
        typescript({
          tsconfig: "./tsconfig.json",
        }),
        ...(outBase === "motions/index" ? [copyStylesPlugin()] : []),
      ],
    },
    {
      input,
      external,
      output: {
        file: `dist/${outBase}.d.ts`,
        format: "esm",
      },
      plugins: [
        ignoreCssImportsPlugin(),
        dts({
          tsconfig: "./tsconfig.json",
        }),
      ],
    },
  ];
}

export default [
  ...createBundle("src/motions/index.ts", "motions/index"),
  ...createBundle("src/pairs/index.ts", "pairs/index"),
];
