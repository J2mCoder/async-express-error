const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const distDir = join(__dirname, "..", "dist");

/**
 * Indique à Node le format de chaque build.
 * Nécessaire pour que dist/esm soit interprété comme des modules ES.
 */
const builds = [
  { directory: "cjs", type: "commonjs" },
  { directory: "esm", type: "module" },
];

for (const { directory, type } of builds) {
  const buildDir = join(distDir, directory);
  mkdirSync(buildDir, { recursive: true });
  writeFileSync(
    join(buildDir, "package.json"),
    `${JSON.stringify({ type }, null, 2)}\n`,
    "utf8"
  );
}
