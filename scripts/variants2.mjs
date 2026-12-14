import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const base = path.join(root, ".lighthouse", "v4");

function copyVariant(name, transformHtml, transformCss) {
  const dest = path.join(root, ".lighthouse", name);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(base, dest, { recursive: true });
  const htmlPath = path.join(dest, "index.html");
  fs.writeFileSync(htmlPath, transformHtml(fs.readFileSync(htmlPath, "utf8")));
  if (transformCss) {
    const chunks = path.join(dest, "_next", "static", "chunks");
    for (const file of fs.readdirSync(chunks)) {
      if (!file.endsWith(".css")) continue;
      const p = path.join(chunks, file);
      const before = fs.readFileSync(p, "utf8");
      const after = transformCss(before);
      if (after !== before) fs.writeFileSync(p, after);
    }
  }
  console.log("wrote", name);
}

copyVariant(
  "v5",
  (html) => html,
  (css) => css.replace(/font-display:swap/g, "font-display:optional"),
);

copyVariant(
  "v6",
  (html) =>
    html.replace(/<link\b[^>]*rel="preload"[^>]*as="font"[^>]*>/gi, ""),
  (css) =>
    css
      .replace(/font-display:swap/g, "font-display:optional")
      .replace(/@font-face\{[^}]*\}/g, ""),
);
