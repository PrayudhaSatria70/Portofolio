import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const input = path.join(root, "public", "maps", "world-wiki.svg");
const output = path.join(root, "public", "maps", "world-outline.svg");

let svg = fs.readFileSync(input, "utf8");

// Steel/slate palette — intentionally not cyan UI accent
svg = svg
  .replace(/\s(width|height)="[^"]*"/g, "")
  .replace(/fill:#ffffff/gi, "fill:#94a3b8")
  .replace(/fill:#fff\b/gi, "fill:#94a3b8")
  .replace(/fill:#000000/gi, "fill:#94a3b8")
  .replace(/fill:#000\b/gi, "fill:#94a3b8")
  .replace(/stroke:none/gi, "stroke:#64748b")
  .replace(/stroke-width:0\.001/gi, "stroke-width:0.45")
  .replace(/stroke-width:3\.20124/gi, "stroke-width:0.7");

svg = svg.replace(
  /<svg\b([^>]*)>/,
  '<svg$1 fill="#94a3b8" fill-opacity="0.28" stroke="#64748b" stroke-opacity="0.55" stroke-width="0.45">',
);

fs.writeFileSync(output, svg);
console.log(`Prepared ${output} (${fs.statSync(output).size} bytes)`);
