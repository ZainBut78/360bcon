import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const base = path.join(root, ".lighthouse", "v4");
const html = fs.readFileSync(path.join(base, "index.html"), "utf8");

const mainStart = html.indexOf('<main id="main"');
const mainOpenEnd = html.indexOf(">", mainStart) + 1;
const mainEnd = html.indexOf("</main>", mainOpenEnd);

const dest = path.join(root, ".lighthouse", "chromeonly");
fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(base, dest, { recursive: true });
fs.writeFileSync(
  path.join(dest, "index.html"),
  html.slice(0, mainOpenEnd) + html.slice(mainEnd),
);
console.log("wrote chromeonly");
