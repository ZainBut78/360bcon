import fs from "node:fs";

const html = fs.readFileSync("out/index.html", "utf8");
const mainStart = html.indexOf('<main id="main"');
const body = html.slice(mainStart, html.indexOf("</main>") + 7);
const sections = body.match(/<section[\s\S]*?<\/section>/g) || [];

sections.forEach((section, index) => {
  const tags = (section.match(/<[a-zA-Z][a-zA-Z0-9-]*/g) || []).length;
  const id =
    (section.match(/<section[^>]*id="([^"]+)"/) || [])[1] ||
    (section.match(/aria-labelledby="([^"]+)"/) || [])[1] ||
    "";
  const heading = (section.match(/<h2[^>]*>([^<]{0,40})/) || [])[1] || "";
  console.log(index, tags, id, heading.slice(0, 40));
});

const total = (html.match(/<[a-zA-Z][a-zA-Z0-9-]*/g) || []).length;
console.log("total tags in document:", total, "html bytes:", html.length);
