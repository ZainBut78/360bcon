import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const base = path.join(root, ".lighthouse", "v4");
const html = fs.readFileSync(path.join(base, "index.html"), "utf8");

const dest = path.join(root, ".lighthouse", "v14");
fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(base, dest, { recursive: true });
const out = html
  .replace(/\s?backdrop-blur\b/g, "")
  .replace(/backdrop-filter:[^;"]+;?/g, "");
fs.writeFileSync(path.join(dest, "index.html"), out);
console.log("wrote v14", out.length);
