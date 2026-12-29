// Runs before each build: unpacks site.json into the website's folders.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"; import { dirname, resolve, sep } from "node:path";
const root = process.cwd(), files = JSON.parse(readFileSync("site.json", "utf8"));
for (const [name, data] of Object.entries(files)) {
  const to = resolve(root, name); if (!to.startsWith(root + sep)) throw new Error("Unexpected path: " + name);
  mkdirSync(dirname(to), { recursive: true }); writeFileSync(to, typeof data === "string" ? data : Buffer.from(data.base64, "base64"));
}
console.log("AI and English Coaching: unpacked " + Object.keys(files).length + " files.");
