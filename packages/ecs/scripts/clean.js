import { rm } from "node:fs/promises";
import { join } from "node:path";
import * as process from "node:process";

const targets = [
  { path: "dist", isDirectory: true },
  { path: "tsconfig.tsbuildinfo", isDirectory: false },
];

for (const { path, isDirectory } of targets) {
  await rm(join(process.cwd(), path), {
    force: true,
    recursive: isDirectory,
  });
}
