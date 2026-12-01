// post-x-the-agent-builds-a-game-from-20261201-0800 — entrypoint (Node 22, stdlib only).
// The entry is the X post itself: this program only copies POST.json from the
// repository root into the output directory, where the house reads it and
// writes its own reading of the post's counts next to it.
// Run locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Read first so a missing or malformed POST.json fails loudly instead of
// silently copying a bad file; the copy itself stays byte-for-byte.
const post = JSON.parse(readFileSync(join(botDir, "POST.json"), "utf8"));
if (typeof post?.url !== "string" || !post.url.startsWith("https://")) {
  throw new Error("POST.json must hold an https post url");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
