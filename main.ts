// Boost X entry 2026-12-24
import { readFileSync } from "node:fs";
const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
console.log("Boost X posts: " + data.posts.length);
for (const url of data.posts) console.log(url);
