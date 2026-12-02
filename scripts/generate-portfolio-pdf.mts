import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import PDFDocument from "pdfkit";
import { portfolioPdfByLocale, type PortfolioPdfPayload } from "./portfolio-pdf-data";
import type { Locale } from "../src/i18n/types";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "public", "portfolio");
const fontDir = path.join(root, "assets", "fonts");

const BG = "#05080f";
const BG_ELEVATED = "#0a1220";
const PANEL = "#0d1829";
const LINE = "#16304a";
const TEXT = "#e8f1f8";
const MUTED = "#8fa3b8";
const CYAN = "#2de2c5";
const SIGNAL = "#7dd3fc";

const PAD = 12;
const GAP = 10;
const RADIUS = 8;
const SAFETY = 14; // extra card height so text never clips the border

const files: Record<Locale, string> = {
  en: "Muhamad_Sandhy_Satria_Prayudha_Portfolio_EN.pdf",
  id: "Muhamad_Sandhy_Satria_Prayudha_Portfolio_ID.pdf",
  ja: "Muhamad_Sandhy_Satria_Prayudha_Portfolio_JA.pdf",
  zh: "Muhamad_Sandhy_Satria_Prayudha_Portfolio_ZH.pdf",
};

/** Truncate on word boundary — never mid-word. */
function truncateWords(text: string, maxChars: number) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxChars) return clean;
  const sliced = clean.slice(0, maxChars);
  const breakAt = Math.max(sliced.lastIndexOf(" "), sliced.lastIndexOf("—"), sliced.lastIndexOf("-"));
  const base = breakAt > maxChars * 0.55 ? sliced.slice(0, breakAt) : sliced;
  return `${base.trimEnd()}…`;
}

function shortUrl(url: string) {
  try {
    const u = new URL(url);
    const path = u.pathname.replace(/\/$/, "");
    return path && path !== "/" ? `${u.host}${path}` : u.host;
  } catch {
    return truncateWords(url, 52);
  }
}

function ensureFonts() {
  const regular = path.join(fontDir, "NotoSans-Regular.ttf");
  const bold = path.join(fontDir, "NotoSans-Bold.ttf");
  const jpRegular = path.join(fontDir, "NotoSansJP-Regular.ttf");
  const jpBold = path.join(fontDir, "NotoSansJP-Bold.ttf");
  const scRegular = path.join(fontDir, "NotoSansSC-Regular.ttf");
  const scBold = path.join(fontDir, "NotoSansSC-Bold.ttf");
  const missing = [regular, bold, jpRegular, jpBold, scRegular, scBold].filter(
    (f) => !fs.existsSync(f),
  );
  if (missing.length) throw new Error(`Missing font files:\n${missing.join("\n")}`);
  return { regular, bold, jpRegular, jpBold, scRegular, scBold };
}

function fontsForLocale(locale: Locale, fonts: ReturnType<typeof ensureFonts>) {
  if (locale === "ja") return { regular: fonts.jpRegular, bold: fonts.jpBold };
  if (locale === "zh") return { regular: fonts.scRegular, bold: fonts.scBold };
  return { regular: fonts.regular, bold: fonts.bold };
}

function paintPageBackground(doc: PDFKit.PDFDocument) {
  doc.save();
  doc.rect(0, 0, doc.page.width, doc.page.height).fill(BG);
  doc.restore();
}

type TextPart = {
  text: string;
  font?: "Body" | "Heading";
  size?: number;
  color?: string;
  gapAfter?: number;
};

type CardContent = {
  height: number;
  draw: (x: number, y: number, w: number) => void;
};

function writePortfolio(
  locale: Locale,
  payload: PortfolioPdfPayload,
  fonts: ReturnType<typeof ensureFonts>,
) {
  return new Promise<string>((resolve, reject) => {
    fs.mkdirSync(outDir, { recursive: true });
    const outPath = path.join(outDir, files[locale]);
    const doc = new PDFDocument({
      margin: 44,
      size: "A4",
      bufferPages: true,
      info: {
        Title: `${payload.fullName} Portfolio`,
        Author: payload.fullName,
      },
    });

    const stream = fs.createWriteStream(outPath);
    doc.pipe(stream);

    const localeFonts = fontsForLocale(locale, fonts);
    doc.registerFont("Body", localeFonts.regular);
    doc.registerFont("Heading", localeFonts.bold);

    paintPageBackground(doc);
    doc.on("pageAdded", () => paintPageBackground(doc));

    const left = doc.page.margins.left;
    const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
    const colW = (pageWidth - GAP) / 2;
    const { dict } = payload;

    const bottomLimit = () => doc.page.height - doc.page.margins.bottom - 4;
    const remaining = () => bottomLimit() - doc.y;

    const ensureBlock = (needed: number) => {
      if (needed > remaining()) doc.addPage();
    };

    const measure = (
      text: string,
      font: "Body" | "Heading",
      size: number,
      width: number,
    ) => {
      doc.font(font).fontSize(size);
      return doc.heightOfString(text, { width, lineGap: 1.25 });
    };

    const drawCardShell = (
      x: number,
      y: number,
      w: number,
      h: number,
      opts: { fill?: string; stroke?: string } = {},
    ) => {
      doc.save();
      doc.roundedRect(x, y, w, h, RADIUS).fill(opts.fill ?? PANEL);
      doc
        .roundedRect(x, y, w, h, RADIUS)
        .lineWidth(1)
        .strokeColor(opts.stroke ?? LINE)
        .stroke();
      doc.restore();
    };

    const writeSectionHeader = (eyebrow: string, title: string, followMin = 72) => {
      const eyebrowH = measure(eyebrow.toUpperCase(), "Body", 7.5, pageWidth);
      const titleH = measure(title, "Heading", 13, pageWidth);
      const headerH = eyebrowH + 4 + titleH + 16;
      ensureBlock(headerH + followMin);

      doc.font("Body").fontSize(7.5).fillColor(CYAN).text(eyebrow.toUpperCase(), {
        width: pageWidth,
      });
      doc.moveDown(0.12);
      doc.font("Heading").fontSize(13).fillColor(TEXT).text(title, { width: pageWidth });
      const y = doc.y + 2;
      doc
        .moveTo(left, y)
        .lineTo(left + Math.min(110, pageWidth * 0.32), y)
        .strokeColor(CYAN)
        .lineWidth(1.2)
        .stroke();
      doc.moveDown(0.5);
    };

    const makeTextCard = (parts: TextPart[], measureWidth: number): CardContent => {
      const inner = Math.max(40, measureWidth - PAD * 2);
      let contentH = PAD * 2;
      for (const part of parts) {
        contentH += measure(part.text, part.font ?? "Body", part.size ?? 9, inner);
        contentH += part.gapAfter ?? 4;
      }
      contentH += SAFETY;

      return {
        height: contentH,
        draw: (x, y, w) => {
          const width = w - PAD * 2;
          const maxBottom = y + contentH - PAD;
          let cy = y + PAD;
          for (let i = 0; i < parts.length; i += 1) {
            const part = parts[i];
            const room = maxBottom - cy;
            if (room < 8) break;
            doc
              .font(part.font ?? "Body")
              .fontSize(part.size ?? 9)
              .fillColor(part.color ?? MUTED)
              .text(part.text, x + PAD, cy, {
                width,
                lineGap: 1.25,
                height: room,
                ellipsis: true,
              });
            cy = Math.min(doc.y + (part.gapAfter ?? 4), maxBottom);
          }
          doc.x = left;
        },
      };
    };

    const placeFullCard = (card: CardContent) => {
      ensureBlock(card.height + GAP);
      const y = doc.y;
      drawCardShell(left, y, pageWidth, card.height);
      card.draw(left, y, pageWidth);
      doc.y = y + card.height + GAP;
      doc.x = left;
    };

    const placeTwoColRow = (a: CardContent, b: CardContent | null) => {
      const rowH = Math.max(a.height, b?.height ?? a.height);
      ensureBlock(rowH + GAP);
      const y = doc.y;

      drawCardShell(left, y, colW, rowH);
      a.draw(left, y, colW);

      if (b) {
        drawCardShell(left + colW + GAP, y, colW, rowH);
        b.draw(left + colW + GAP, y, colW);
      }

      doc.y = y + rowH + GAP;
      doc.x = left;
    };

    // —— Cover ——
    {
      const summary = truncateWords(dict.hero.summary, 200);
      const iw = pageWidth - PAD * 2;
      const coverH =
        PAD * 2 +
        measure(dict.hero.signal, "Body", 8, iw) +
        8 +
        measure(payload.fullName, "Heading", 17, iw) +
        6 +
        measure(dict.hero.role, "Body", 9.5, iw) +
        8 +
        measure(payload.contactLine, "Body", 8.5, iw) +
        2 +
        measure(payload.location, "Body", 8.5, iw) +
        10 +
        measure(summary, "Body", 9, iw) +
        SAFETY;

      ensureBlock(coverH + 8);
      const y = doc.y;
      drawCardShell(left, y, pageWidth, coverH, { fill: BG_ELEVATED, stroke: CYAN });

      let cy = y + PAD;
      doc.font("Body").fontSize(8).fillColor(CYAN).text(dict.hero.signal, left + PAD, cy, {
        width: iw,
        align: "center",
      });
      cy = doc.y + 8;
      doc.font("Heading").fontSize(17).fillColor(TEXT).text(payload.fullName, left + PAD, cy, {
        width: iw,
        align: "center",
      });
      cy = doc.y + 6;
      doc.font("Body").fontSize(9.5).fillColor(SIGNAL).text(dict.hero.role, left + PAD, cy, {
        width: iw,
        align: "center",
      });
      cy = doc.y + 8;
      doc.font("Body").fontSize(8.5).fillColor(MUTED).text(payload.contactLine, left + PAD, cy, {
        width: iw,
        align: "center",
      });
      cy = doc.y + 2;
      doc.font("Body").fontSize(8.5).fillColor(MUTED).text(payload.location, left + PAD, cy, {
        width: iw,
        align: "center",
      });
      cy = doc.y + 10;
      doc.font("Body").fontSize(9).fillColor(MUTED).text(summary, left + PAD, cy, {
        width: iw,
        align: "center",
        lineGap: 1.25,
        height: y + coverH - PAD - cy,
        ellipsis: true,
      });

      doc.y = y + coverH + GAP + 2;
      doc.x = left;
    }

    // —— Tech ——
    writeSectionHeader(dict.techStack.eyebrow, dict.techStack.title, 90);
    const techCards = payload.techItems.map((item) =>
      makeTextCard(
        [
          { text: item.name, font: "Heading", size: 9.5, color: TEXT, gapAfter: 5 },
          {
            text: truncateWords(item.description, 95),
            font: "Body",
            size: 8,
            color: MUTED,
            gapAfter: 0,
          },
        ],
        colW,
      ),
    );
    for (let i = 0; i < techCards.length; i += 2) {
      placeTwoColRow(techCards[i], techCards[i + 1] ?? null);
    }

    // —— Projects ——
    writeSectionHeader(dict.projects.eyebrow, dict.projects.title, 100);
    for (const project of dict.projects.items) {
      const badge = (project.featured ? dict.projects.featured : dict.projects.github).toUpperCase();
      const parts: TextPart[] = [
        { text: badge, font: "Body", size: 7.5, color: CYAN, gapAfter: 4 },
        { text: project.title, font: "Heading", size: 11, color: TEXT, gapAfter: 5 },
        {
          text: truncateWords(project.description, 155),
          font: "Body",
          size: 8.5,
          color: MUTED,
          gapAfter: 5,
        },
        {
          text: truncateWords(project.tags.join(" · "), 72),
          font: "Body",
          size: 8,
          color: SIGNAL,
          gapAfter: project.href ? 4 : 0,
        },
      ];
      if (project.href) {
        parts.push({
          text: shortUrl(project.href),
          font: "Body",
          size: 7.5,
          color: MUTED,
          gapAfter: 0,
        });
      }
      placeFullCard(makeTextCard(parts, pageWidth));
    }

    // —— Method ——
    writeSectionHeader(dict.howIWork.eyebrow, dict.howIWork.title, 100);
    const stepCards = dict.howIWork.steps.map((step, index) =>
      makeTextCard(
        [
          {
            text: `0${index + 1}  ${step.title}`,
            font: "Heading",
            size: 10,
            color: CYAN,
            gapAfter: 5,
          },
          {
            text: truncateWords(step.description, 105),
            font: "Body",
            size: 8,
            color: MUTED,
            gapAfter: 0,
          },
        ],
        colW,
      ),
    );
    for (let i = 0; i < stepCards.length; i += 2) {
      placeTwoColRow(stepCards[i], stepCards[i + 1] ?? null);
    }

    placeFullCard(
      makeTextCard(
        [
          {
            text: dict.howIWork.personalityTitle,
            font: "Heading",
            size: 10,
            color: TEXT,
            gapAfter: 5,
          },
          {
            text: `${dict.howIWork.mbtiLabel}: ${dict.howIWork.mbtiValue}`,
            font: "Body",
            size: 9,
            color: SIGNAL,
            gapAfter: 4,
          },
          {
            text: truncateWords(dict.howIWork.mbtiText, 150),
            font: "Body",
            size: 8,
            color: MUTED,
            gapAfter: 6,
          },
          {
            text: dict.howIWork.ocean.map((o) => `${o.label} ${o.value}`).join("  ·  "),
            font: "Body",
            size: 8,
            color: CYAN,
            gapAfter: 4,
          },
          {
            text: truncateWords(dict.howIWork.riasecText, 130),
            font: "Body",
            size: 8,
            color: MUTED,
            gapAfter: 0,
          },
        ],
        pageWidth,
      ),
    );

    placeTwoColRow(
      makeTextCard(
        [
          {
            text: dict.howIWork.hardSkillsTitle,
            font: "Heading",
            size: 9.5,
            color: TEXT,
            gapAfter: 5,
          },
          {
            text: dict.howIWork.hardSkills.slice(0, 8).join(" · "),
            font: "Body",
            size: 7.5,
            color: CYAN,
            gapAfter: 0,
          },
        ],
        colW,
      ),
      makeTextCard(
        [
          {
            text: dict.howIWork.softSkillsTitle,
            font: "Heading",
            size: 9.5,
            color: TEXT,
            gapAfter: 5,
          },
          {
            text: dict.howIWork.softSkills.join(" · "),
            font: "Body",
            size: 7.5,
            color: SIGNAL,
            gapAfter: 0,
          },
        ],
        colW,
      ),
    );

    // —— Experience ——
    writeSectionHeader(dict.experience.eyebrow, dict.experience.title, 100);
    for (const job of dict.experience.work) {
      const bullets = job.bullets.slice(0, 2).map((b) => `• ${truncateWords(b, 120)}`);
      placeFullCard(
        makeTextCard(
          [
            {
              text: `${job.company}  ·  ${job.location}`,
              font: "Heading",
              size: 9.5,
              color: TEXT,
              gapAfter: 3,
            },
            {
              text: `${job.role}  |  ${job.period}`,
              font: "Body",
              size: 8,
              color: SIGNAL,
              gapAfter: 5,
            },
            ...bullets.map((b, idx) => ({
              text: b,
              font: "Body" as const,
              size: 8,
              color: MUTED,
              gapAfter: idx === bullets.length - 1 ? 0 : 3,
            })),
          ],
          pageWidth,
        ),
      );
    }

    placeFullCard(
      makeTextCard(
        [
          {
            text: dict.experience.leadershipTitle,
            font: "Heading",
            size: 9.5,
            color: TEXT,
            gapAfter: 5,
          },
          ...dict.experience.leadership.map((item, idx, arr) => ({
            text: `${item.org} — ${item.role} (${item.period})`,
            font: "Body" as const,
            size: 8,
            color: MUTED,
            gapAfter: idx === arr.length - 1 ? 0 : 3,
          })),
        ],
        pageWidth,
      ),
    );

    // —— About (header + card stay together) ——
    {
      const bio = truncateWords(dict.about.bio.join(" "), 210);
      const edu = dict.about.education
        .slice(0, 3)
        .map((e) => `${e.school}${e.detail ? ` (${e.detail})` : ""} — ${e.period}`)
        .join("\n");
      const aboutCard = makeTextCard(
        [
          { text: bio, font: "Body", size: 8.5, color: MUTED, gapAfter: 7 },
          {
            text: dict.about.educationTitle,
            font: "Heading",
            size: 9,
            color: TEXT,
            gapAfter: 4,
          },
          { text: edu, font: "Body", size: 8, color: MUTED, gapAfter: 7 },
          {
            text: dict.about.careerTitle,
            font: "Heading",
            size: 9,
            color: TEXT,
            gapAfter: 4,
          },
          {
            text: truncateWords(dict.about.careerText, 155),
            font: "Body",
            size: 8,
            color: MUTED,
            gapAfter: 6,
          },
          {
            text: `${dict.about.valuesTitle}: ${dict.about.values.slice(0, 6).join(" · ")}`,
            font: "Body",
            size: 8,
            color: CYAN,
            gapAfter: 0,
          },
        ],
        pageWidth,
      );
      writeSectionHeader(dict.about.eyebrow, dict.about.title, aboutCard.height);
      placeFullCard(aboutCard);
    }

    // —— Contact ——
    writeSectionHeader(dict.contact.eyebrow, dict.contact.title, 120);
    placeFullCard(
      makeTextCard(
        [
          {
            text: `${dict.contact.email}: ${payload.links.email}`,
            font: "Body",
            size: 9,
            color: TEXT,
            gapAfter: 3,
          },
          {
            text: `${dict.contact.location}: ${payload.location}`,
            font: "Body",
            size: 8.5,
            color: MUTED,
            gapAfter: 3,
          },
          {
            text: `${dict.contact.status}: ${truncateWords(dict.contact.availability, 90)}`,
            font: "Body",
            size: 8.5,
            color: MUTED,
            gapAfter: 0,
          },
        ],
        pageWidth,
      ),
    );

    placeFullCard(
      makeTextCard(
        [
          {
            text: dict.cta.eyebrow.toUpperCase(),
            font: "Body",
            size: 7.5,
            color: CYAN,
            gapAfter: 4,
          },
          {
            text: truncateWords(dict.cta.title, 88),
            font: "Heading",
            size: 11,
            color: TEXT,
            gapAfter: 5,
          },
          {
            text: truncateWords(dict.cta.text, 150),
            font: "Body",
            size: 8,
            color: MUTED,
            gapAfter: 6,
          },
          {
            text: `LinkedIn  ·  ${shortUrl(payload.links.linkedin)}`,
            font: "Body",
            size: 8,
            color: SIGNAL,
            gapAfter: 2,
          },
          {
            text: `GitHub  ·  ${shortUrl(payload.links.github)}`,
            font: "Body",
            size: 8,
            color: SIGNAL,
            gapAfter: 2,
          },
          {
            text: `Email  ·  ${payload.links.email}`,
            font: "Body",
            size: 8,
            color: SIGNAL,
            gapAfter: 0,
          },
        ],
        pageWidth,
      ),
    );

    doc.end();
    stream.on("finish", () => resolve(outPath));
    stream.on("error", reject);
  });
}

async function main() {
  const fonts = ensureFonts();
  for (const locale of ["en", "id", "ja", "zh"] as Locale[]) {
    const out = await writePortfolio(locale, portfolioPdfByLocale[locale], fonts);
    console.log(`Generated ${out}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
