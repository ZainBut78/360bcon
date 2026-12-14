import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const src = path.join(root, "out");
const dest = path.join(root, ".lighthouse", "nojs");

fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(src, dest, { recursive: true });

for (const file of ["index.html"]) {
  const p = path.join(dest, file);
  let html = fs.readFileSync(p, "utf8");
  const before = html.length;
  html = html.replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gi, "");
  html = html.replace(/<link\b[^>]*rel="preload"[^>]*as="script"[^>]*>/gi, "");
  fs.writeFileSync(p, html);
  console.log(file, before, "->", html.length, "scripts left:", (html.match(/<script/g) || []).length);
}
