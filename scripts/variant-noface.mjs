import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const base = path.join(root, "out");
const dest = path.join(root, ".lighthouse", "noface");
fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(base, dest, { recursive: true });

const p = path.join(dest, "index.html");
let html = fs.readFileSync(p, "utf8").replace(/<link\b[^>]*as="font"[^>]*\/?>/gi, "");
fs.writeFileSync(p, html);

const chunks = path.join(dest, "_next", "static", "chunks");
for (const file of fs.readdirSync(chunks)) {
  if (!file.endsWith(".css")) continue;
  const f = path.join(chunks, file);
  let css = fs.readFileSync(f, "utf8");
  const before = css.length;
  css = css.replace(/@font-face\{[^}]*\}/g, "");
  fs.writeFileSync(f, css);
  console.log(file, before, "->", css.length);
}
console.log("wrote noface");
