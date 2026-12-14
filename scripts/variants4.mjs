import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function clone(baseName, name, transformHtml) {
  const dest = path.join(root, ".lighthouse", name);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(path.join(root, ".lighthouse", baseName), dest, { recursive: true });
  const p = path.join(dest, "index.html");
  fs.writeFileSync(p, transformHtml(fs.readFileSync(p, "utf8")));
  console.log("wrote", name);
}

clone("v4", "v9", (html) =>
  html
    .replace(/<link\b[^>]*rel="stylesheet"[^>]*>/gi, "")
    .replace(/<link\b[^>]*rel="preload"[^>]*as="style"[^>]*>/gi, ""),
);

const cssFile = fs
  .readdirSync(path.join(root, ".lighthouse", "v4", "_next", "static", "chunks"))
  .find((f) => f.endsWith(".css"));
const cssHref = `/_next/static/chunks/${cssFile}`;

const blankDir = path.join(root, ".lighthouse", "blankcss");
fs.rmSync(blankDir, { recursive: true, force: true });
fs.mkdirSync(blankDir, { recursive: true });
fs.copyFileSync(
  path.join(root, ".lighthouse", "v4", "_next", "static", "chunks", cssFile),
  path.join(blankDir, cssHref.replace("/_next/static/chunks/", "")),
);
fs.mkdirSync(path.join(blankDir, "_next", "static", "chunks"), { recursive: true });
fs.copyFileSync(
  path.join(root, ".lighthouse", "v4", "_next", "static", "chunks", cssFile),
  path.join(blankDir, "_next", "static", "chunks", cssFile),
);
fs.writeFileSync(
  path.join(blankDir, "index.html"),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Blank page with site stylesheet</title><meta name="description" content="A blank page with the site stylesheet to calibrate style and layout cost."><link rel="stylesheet" href="${cssHref}"></head><body><main class="container-x py-20"><h1 class="display-page text-navy">Stylesheet calibration page</h1><p class="mt-6 text-muted">This page checks how much style and layout work the stylesheet itself causes.</p></main></body></html>`,
);
console.log("wrote blankcss");
