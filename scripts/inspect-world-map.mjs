import fs from "fs";

const s = fs.readFileSync("public/maps/world-outline.svg", "utf8");
const gStyles = [...s.matchAll(/<g\b([^>]*)>/g)]
  .map((m) => m[1])
  .filter((attrs) => /style=|fill=/.test(attrs))
  .slice(0, 20);
console.log("styled groups", gStyles);
console.log("class attrs", (s.match(/class="/g) || []).length);
const styleTag = s.match(/<style[\s\S]*?<\/style>/);
console.log("style tag", styleTag ? styleTag[0].slice(0, 500) : "none");
console.log("path with style", (s.match(/<path[^>]*style=/g) || []).length);
console.log("path near end", s.slice(-800));
