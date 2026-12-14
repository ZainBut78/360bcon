import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function copyVariant(baseName, name, transformHtml, transformCss) {
  const base = path.join(root, ".lighthouse", baseName);
  const dest = path.join(root, ".lighthouse", name);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(base, dest, { recursive: true });
  const htmlPath = path.join(dest, "index.html");
  fs.writeFileSync(htmlPath, transformHtml(fs.readFileSync(htmlPath, "utf8")));
  const chunks = path.join(dest, "_next", "static", "chunks");
  for (const file of fs.readdirSync(chunks)) {
    if (!file.endsWith(".css")) continue;
    const p = path.join(chunks, file);
    const before = fs.readFileSync(p, "utf8");
    const after = transformCss(before);
    if (after !== before) fs.writeFileSync(p, after);
  }
  console.log("wrote", name);
}

const unwrap = (css) =>
  css.replace(/text-wrap:\s*pretty/g, "text-wrap: wrap").replace(/text-wrap:\s*balance/g, "text-wrap: wrap");

copyVariant("v4", "v7", (h) => h, unwrap);
copyVariant("v6", "v8", (h) => h, unwrap);
