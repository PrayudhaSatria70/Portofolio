import fs from "fs";

const s = fs.readFileSync("public/maps/world-outline.svg", "utf8");
const pathRe = /<path\b[\s\S]*?\/>/g;
const paths = s.match(pathRe) || [];
const byId = {};

for (const path of paths) {
  const id = (path.match(/\bid="([^"]+)"/) || [])[1];
  const d = (path.match(/\bd="([^"]+)"/) || [])[1];
  if (!id || !d) continue;
  const m = d.match(/M\s*(-?\d*\.?\d+)\s*,\s*(-?\d*\.?\d+)/i);
  if (m) {
    byId[id] = { startX: +(+m[1]).toFixed(1), startY: +(+m[2]).toFixed(1) };
  }
}

const wanted = [
  "java",
  "sumatra",
  "kalimantan",
  "australia",
  "new zealand north island",
  "honshu",
  "hokkaido",
  "south korea",
  "china",
  "india",
  "thailand",
  "egypt",
  "nigeria",
  "south africa",
  "kenya",
  "britain",
  "france",
  "germany",
  "spain",
  "russia",
  "usa",
  "canada",
  "mexico",
  "brazil",
  "argentina",
  "peru",
  "emirates",
  "saudi",
];

for (const id of wanted) {
  console.log(id, byId[id] || "MISSING");
}
