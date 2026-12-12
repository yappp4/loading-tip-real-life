// SPDX-License-Identifier: MIT
// Funniest Loading Screen Tip for Real Life Wins — make.fun entry.
// Writes exactly one loading-screen tip to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const TIP =
  "Tip: keep 1 chair for laundry; once it holds 14 shirts, it legally becomes your second wardrobe.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return resolve(fromEnv);
  return "/output";
}

function main(): void {
  const words = TIP.trim().split(/\s+/).length;
  if (words > 25) throw new Error(`tip is ${words} words, cap is 25`);
  if (TIP.length > 160) throw new Error(`tip is ${TIP.length} chars, cap is 160`);

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, TIP + "\n", { encoding: "utf8", mode: 0o644 });

  const here = dirname(fileURLToPath(import.meta.url));
  console.log(`wrote ${target} (${TIP.length} chars, ${words} words) from ${here}`);
}

main();
