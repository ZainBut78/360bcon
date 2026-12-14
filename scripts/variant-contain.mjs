import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const base = path.join(root, "out");

function clone(name, css) {
  const dest = path.join(root, ".lighthouse", name);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(base, dest, { recursive: true });
  const p = path.join(dest, "index.html");
  const html = fs.readFileSync(p, "utf8");
  fs.writeFileSync(p, html.replace("</head>", `<style>${css}</style></head>`));
  console.log("wrote", name);
}

clone("contain-layout", "main>section{contain:layout}");
clone("contain-both", "main>section{contain:layout paint}");
clone("cv-test", "main>section{content-visibility:auto;contain-intrinsic-size:auto 640px}");
clone("no-shadow", "main *{box-shadow:none!important}");
