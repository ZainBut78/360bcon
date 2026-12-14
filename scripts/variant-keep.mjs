import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const base = path.join(root, "out");
const html = fs.readFileSync(path.join(base, "index.html"), "utf8");

const mainStart = html.indexOf('<main id="main"');
const mainOpenEnd = html.indexOf(">", mainStart) + 1;
const mainEnd = html.indexOf("</main>", mainOpenEnd);
const mainInner = html.slice(mainOpenEnd, mainEnd);
const sections = mainInner.match(/<section[\s\S]*?<\/section>/g) || [];
console.log("sections", sections.length);

for (const keep of [10, 11, 12]) {
  const name = `keep${keep}`;
  const dest = path.join(root, ".lighthouse", name);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(base, dest, { recursive: true });
  const out =
    html.slice(0, mainOpenEnd) + sections.slice(0, keep).join("\n") + html.slice(mainEnd);
  fs.writeFileSync(path.join(dest, "index.html"), out);
  console.log("wrote", name, out.length);
}
