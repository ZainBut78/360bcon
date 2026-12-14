import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const base = path.join(root, "out");

function clone(name, transformHtml, transformCss) {
  const dest = path.join(root, ".lighthouse", name);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(base, dest, { recursive: true });
  if (transformHtml) {
    const p = path.join(dest, "index.html");
    fs.writeFileSync(p, transformHtml(fs.readFileSync(p, "utf8")));
  }
  if (transformCss) {
    const chunks = path.join(dest, "_next", "static", "chunks");
    for (const file of fs.readdirSync(chunks)) {
      if (!file.endsWith(".css")) continue;
      const p = path.join(chunks, file);
      fs.writeFileSync(p, transformCss(fs.readFileSync(p, "utf8")));
    }
  }
  console.log("wrote", name);
}

const stripFontPreloads = (html) =>
  html.replace(/<link\b[^>]*rel="preload"[^>]*as="font"[^>]*\/?>/gi, "");

clone("foptnopre", stripFontPreloads, (css) =>
  css.replace(/font-display:\s*swap/g, "font-display: optional"),
);

clone("fswapnopre", stripFontPreloads, null);
