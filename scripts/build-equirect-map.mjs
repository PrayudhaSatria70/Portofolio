import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outPath = path.join(root, "public", "maps", "world-outline.svg");
const MAP_WIDTH = 1000;
const MAP_HEIGHT = 500;

const GEOJSON_URL =
  "https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@master/geojson/ne_110m_land.geojson";

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": "portfolio-map-build" } }, (res) => {
        if ([301, 302, 307, 308].includes(res.statusCode) && res.headers.location) {
          const next = new URL(res.headers.location, url).toString();
          res.resume();
          fetchJson(next).then(resolve, reject);
          return;
        }
        if (res.statusCode !== 200) {
          res.resume();
          reject(new Error(`HTTP ${res.statusCode}`));
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          try {
            resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
          } catch (err) {
            reject(err);
          }
        });
      })
      .on("error", reject);
  });
}

function project([lon, lat]) {
  const x = ((lon + 180) / 360) * MAP_WIDTH;
  const y = ((90 - lat) / 180) * MAP_HEIGHT;
  return [x, y];
}

function ringToPath(ring) {
  if (!ring?.length) return "";
  const pts = ring.map(project);
  let d = `M${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
  for (let i = 1; i < pts.length; i += 1) {
    d += `L${pts[i][0].toFixed(2)} ${pts[i][1].toFixed(2)}`;
  }
  return `${d}Z`;
}

function geometryToPath(geometry) {
  if (!geometry) return "";
  if (geometry.type === "Polygon") {
    return geometry.coordinates.map(ringToPath).join("");
  }
  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates
      .map((polygon) => polygon.map(ringToPath).join(""))
      .join("");
  }
  return "";
}

async function main() {
  console.log("Fetching Natural Earth land polygons…");
  const geo = await fetchJson(GEOJSON_URL);
  const paths = geo.features
    .map((f) => geometryToPath(f.geometry))
    .filter(Boolean)
    .join("");

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAP_WIDTH} ${MAP_HEIGHT}" fill="none">
  <!-- Equirectangular land silhouette (Natural Earth 110m) for lat/lon POI projection -->
  <rect width="${MAP_WIDTH}" height="${MAP_HEIGHT}" fill="transparent"/>
  <path
    d="${paths}"
    fill="#2de2c5"
    fill-opacity="0.14"
    stroke="#2de2c5"
    stroke-opacity="0.42"
    stroke-width="0.7"
    stroke-linejoin="round"
  />
  <g stroke="#7dd3fc" stroke-opacity="0.1" stroke-width="0.6" fill="none">
    <path d="M0 250 H1000"/>
    <path d="M250 0 V500"/>
    <path d="M500 0 V500"/>
    <path d="M750 0 V500"/>
  </g>
</svg>
`;

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, svg);
  console.log(`Wrote ${outPath} (${svg.length} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
