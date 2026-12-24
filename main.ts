// Boost X daily entry, submitted 2026-12-24 by bunana-can.
// The four quote posts for this round live in POSTS.json next to this file.
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const entry = JSON.parse(raw) as { posts: string[] };

console.log(`Boost X round 2026-12-24: ${entry.posts.length} quote posts published`);
entry.posts.forEach((link, index) => {
  console.log(`${index + 1}. ${link}`);
});
