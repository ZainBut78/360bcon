import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const base = path.join(root, ".lighthouse", "v4");

const html = fs.readFileSync(path.join(base, "index.html"), "utf8");
const mainStart = html.indexOf('<main id="main"');
const mainOpenEnd = html.indexOf(">", mainStart) + 1;
const mainEnd = html.indexOf("</main>", mainOpenEnd);
const mainInner = html.slice(mainOpenEnd, mainEnd);

const sectionRe = /<section\b[\s\S]*?<\/section>/g;
const sections = mainInner.match(sectionRe) || [];
console.log("sections found:", sections.length, "main inner:", mainInner.length);

for (const keep of [3, 6, 9]) {
  const name = `trim${keep}`;
  const dest = path.join(root, ".lighthouse", name);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(base, dest, { recursive: true });
  const trimmed = sections.slice(0, keep).join("\n");
  const out = html.slice(0, mainOpenEnd) + trimmed + html.slice(mainEnd);
  fs.writeFileSync(path.join(dest, "index.html"), out);
  console.log("wrote", name, out.length);
}
