import { rm } from "node:fs/promises";
import { join } from "node:path/posix";
import { globIterate } from "glob";

const directories = ["apps", "packages"];
const targets = ["dist", "*.tsbuildinfo"];
let removedCount = 0;

for (const directory of directories) {
  const globIterator = globIterate(
    targets.map((target) => join(directory, "**", target)),
    { withFileTypes: true },
  );

  for await (const path of globIterator) {
    console.log(`[clean] ${path.fullpath()}`);

    removedCount++;

    await rm(path.fullpath(), {
      force: true,
      recursive: path.isDirectory(),
    });
  }
}

if (removedCount === 0) {
  console.log("[clean] no files cleaned");
}
