import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const base = path.join(root, ".lighthouse", "nojs");
const variants = {
  v2: (html) => html.replace(/\bcv-auto\b\s*/g, ""),
  v3: (html) =>
    html.replace(
      "</head>",
      "<style>*{animation:none!important;transition:none!important}</style></head>",
    ),
  v4: (html) =>
    html
      .replace(/\bcv-auto\b\s*/g, "")
      .replace(
        "</head>",
        "<style>*{animation:none!important;transition:none!important}</style></head>",
      ),
};

for (const [name, transform] of Object.entries(variants)) {
  const dest = path.join(root, ".lighthouse", name);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(base, dest, { recursive: true });
  const p = path.join(dest, "index.html");
  fs.writeFileSync(p, transform(fs.readFileSync(p, "utf8")));
  console.log("wrote", name);
}
