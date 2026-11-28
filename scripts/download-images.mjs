// Downloads every photo listed in data/images.ts into public/images/<key>.jpg
// Usage: npm run images   — then set `localImages: true` in config/site.ts
import { readFile, mkdir, writeFile } from "node:fs/promises";

const src = await readFile(new URL("../data/images.ts", import.meta.url), "utf8");
const entries = [...src.matchAll(/(\w+):\s*\{\s*id:\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]);
const out = new URL("../public/images/", import.meta.url);
await mkdir(out, { recursive: true });

for (const [key, id] of entries) {
  const url = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=80&fm=jpg`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(new URL(`${key}.jpg`, out), Buffer.from(await res.arrayBuffer()));
    console.log("✔", key);
  } catch (e) {
    console.log("✖", key, e.message);
  }
}
console.log(`\nDone. Now set localImages: true in config/site.ts`);
