import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "..");
const sourceRoot = path.join(root, "packages/core/src");
const adapterRoot = path.join(sourceRoot, "adapters/mui");
const distRoot = path.join(root, "packages/core/dist");
const privateAdapterDist = path.join(distRoot, "adapters/mui");
const privateThemeDist = path.join(distRoot, "core/theme");
const failures = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

for (const file of walk(sourceRoot).filter((name) => name.endsWith(".ts") || name.endsWith(".tsx"))) {
  if (file.startsWith(adapterRoot + path.sep)) continue;
  const source = fs.readFileSync(file, "utf8");
  const hasMUIImport = source.includes('from "@mui/') || source.includes("from '@mui/") ||
    source.includes('import("@mui/') || source.includes("import('@mui/");
  if (hasMUIImport) failures.push("Direct MUI import outside private adapter: " + path.relative(root, file));
}

for (const file of walk(distRoot).filter((name) => name.endsWith(".d.ts"))) {
  if (file.startsWith(privateAdapterDist + path.sep) || file.startsWith(privateThemeDist + path.sep)) continue;
  const declaration = fs.readFileSync(file, "utf8");
  if (declaration.includes("@mui/") || declaration.includes("SxProps") ||
      declaration.includes("SystemProps") || /Mui[A-Z]/.test(declaration)) {
    failures.push("MUI type leaked into published declaration: " + path.relative(root, file));
  }
}

const core = JSON.parse(fs.readFileSync(path.join(root, "packages/core/package.json"), "utf8"));
if (Object.keys(core.peerDependencies ?? {}).some((name) => name.startsWith("@mui/"))) {
  failures.push("MUI packages must not be public peer dependencies.");
}
if (failures.length) {
  console.error(failures.join(String.fromCharCode(10)));
  process.exit(1);
}
console.log("BAAB public API boundary check passed.");
