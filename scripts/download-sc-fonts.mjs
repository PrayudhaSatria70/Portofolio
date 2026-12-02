import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import https from "https";
import http from "http";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fontDir = path.resolve(__dirname, "..", "assets", "fonts");

const targets = [
  {
    out: "NotoSansSC-Regular.ttf",
    urls: [
      "https://cdn.jsdelivr.net/gh/googlefonts/noto-cjk@main/Sans/OTF/SimplifiedChinese/NotoSansSC-Regular.otf",
      "https://github.com/googlefonts/noto-cjk/raw/main/Sans/OTF/SimplifiedChinese/NotoSansSC-Regular.otf",
      "https://cdn.jsdelivr.net/fontsource/fonts/noto-sans-sc@5.2.5/chinese-simplified-400-normal.ttf",
    ],
  },
  {
    out: "NotoSansSC-Bold.ttf",
    urls: [
      "https://cdn.jsdelivr.net/gh/googlefonts/noto-cjk@main/Sans/OTF/SimplifiedChinese/NotoSansSC-Bold.otf",
      "https://github.com/googlefonts/noto-cjk/raw/main/Sans/OTF/SimplifiedChinese/NotoSansSC-Bold.otf",
      "https://cdn.jsdelivr.net/fontsource/fonts/noto-sans-sc@5.2.5/chinese-simplified-700-normal.ttf",
    ],
  },
];

function fetchBuffer(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 5) {
      reject(new Error(`Too many redirects for ${url}`));
      return;
    }
    const client = url.startsWith("https") ? https : http;
    client
      .get(url, { headers: { "User-Agent": "portfolio-cv-font-fetch" } }, (res) => {
        if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
          const next = new URL(res.headers.location, url).toString();
          res.resume();
          fetchBuffer(next, redirects + 1).then(resolve, reject);
          return;
        }
        if (res.statusCode !== 200) {
          res.resume();
          reject(new Error(`HTTP ${res.statusCode} for ${url}`));
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks)));
      })
      .on("error", reject);
  });
}

async function downloadOne(target) {
  const outPath = path.join(fontDir, target.out);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 10000) {
    console.log(`Exists: ${target.out}`);
    return;
  }

  let lastError;
  for (const url of target.urls) {
    try {
      console.log(`Trying ${url}`);
      const buf = await fetchBuffer(url);
      if (buf.length < 10000) {
        throw new Error(`File too small (${buf.length} bytes)`);
      }
      fs.mkdirSync(fontDir, { recursive: true });
      fs.writeFileSync(outPath, buf);
      console.log(`Saved ${target.out} (${buf.length} bytes)`);
      return;
    } catch (err) {
      lastError = err;
      console.warn(`Failed: ${err.message}`);
    }
  }
  throw lastError ?? new Error(`Could not download ${target.out}`);
}

async function main() {
  for (const target of targets) {
    await downloadOne(target);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
