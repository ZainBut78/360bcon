import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const base = path.join(root, ".lighthouse", "v4");
const html = fs.readFileSync(path.join(base, "index.html"), "utf8");

const mainStart = html.indexOf('<main id="main"');
const mainOpenEnd = html.indexOf(">", mainStart) + 1;
const mainEnd = html.indexOf("</main>", mainOpenEnd);
const mainInner = html.slice(mainOpenEnd, mainEnd);
const sections = mainInner.match(/<section\b[\s\S]*?<\/section>/g) || [];

const names = ["heroonly", "statementonly", "statsonly"];
sections.slice(0, 3).forEach((section, index) => {
  const name = names[index];
  const dest = path.join(root, ".lighthouse", name);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(base, dest, { recursive: true });
  let out = html.slice(0, mainOpenEnd) + section + html.slice(mainEnd);
  // Drop header/footer and their wrappers so only the section remains.
  out = out.replace(/<header\b[\s\S]*?<\/header>/gi, "");
  out = out.replace(/<footer\b[\s\S]*?<\/footer>/gi, "");
  fs.writeFileSync(path.join(dest, "index.html"), out);
  console.log("wrote", name, out.length);
});
