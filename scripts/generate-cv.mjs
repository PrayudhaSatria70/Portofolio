import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import PDFDocument from "pdfkit";
import { cvByLocale } from "./cv-data.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "public", "cv");
const fontDir = path.join(root, "assets", "fonts");

const files = {
  en: "Muhamad_Sandhy_Satria_Prayudha_CV_EN.pdf",
  id: "Muhamad_Sandhy_Satria_Prayudha_CV_ID.pdf",
  ja: "Muhamad_Sandhy_Satria_Prayudha_CV_JA.pdf",
  zh: "Muhamad_Sandhy_Satria_Prayudha_CV_ZH.pdf",
};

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
  if (missing.length) {
    throw new Error(`Missing font files:\n${missing.join("\n")}`);
  }

  return { regular, bold, jpRegular, jpBold, scRegular, scBold };
}

function fontsForLocale(locale, fonts) {
  if (locale === "ja") {
    return { regular: fonts.jpRegular, bold: fonts.jpBold };
  }
  if (locale === "zh") {
    return { regular: fonts.scRegular, bold: fonts.scBold };
  }
  return { regular: fonts.regular, bold: fonts.bold };
}

function writeCv(locale, content, fonts) {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(outDir, { recursive: true });
    const outPath = path.join(outDir, files[locale]);
    const doc = new PDFDocument({
      margin: 48,
      size: "A4",
      info: {
        Title: `${content.name} CV`,
        Author: content.name,
      },
    });

    const stream = fs.createWriteStream(outPath);
    doc.pipe(stream);

    const localeFonts = fontsForLocale(locale, fonts);
    doc.registerFont("Body", localeFonts.regular);
    doc.registerFont("Heading", localeFonts.bold);

    const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;

    const ensureSpace = (needed = 72) => {
      if (doc.y + needed > doc.page.height - doc.page.margins.bottom) {
        doc.addPage();
      }
    };

    const sectionTitle = (title) => {
      ensureSpace(40);
      doc.moveDown(0.6);
      doc.font("Heading").fontSize(11).fillColor("#0f172a").text(title, {
        width: pageWidth,
      });
      doc
        .moveTo(doc.page.margins.left, doc.y + 2)
        .lineTo(doc.page.margins.left + pageWidth, doc.y + 2)
        .strokeColor("#14b8a6")
        .lineWidth(1)
        .stroke();
      doc.moveDown(0.5);
    };

    doc.font("Heading").fontSize(16).fillColor("#0f172a").text(content.name, {
      width: pageWidth,
      align: "center",
    });
    doc.moveDown(0.25);
    doc
      .font("Body")
      .fontSize(9)
      .fillColor("#334155")
      .text(content.contactLine, { width: pageWidth, align: "center" });
    doc.text(content.location, { width: pageWidth, align: "center" });

    sectionTitle(content.summaryTitle);
    doc.font("Body").fontSize(9.5).fillColor("#1e293b").text(content.summary, {
      width: pageWidth,
      align: "justify",
      lineGap: 1.5,
    });

    sectionTitle(content.experienceTitle);
    for (const job of content.experience) {
      ensureSpace(90);
      doc
        .font("Heading")
        .fontSize(10)
        .fillColor("#0f172a")
        .text(`${job.company}  ·  ${job.location}`, { width: pageWidth });
      doc
        .font("Body")
        .fontSize(9.5)
        .fillColor("#0f172a")
        .text(`${job.role}  |  ${job.period}`, { width: pageWidth });
      for (const bullet of job.bullets) {
        doc.font("Body").fontSize(9.5).fillColor("#1e293b").text(`•  ${bullet}`, {
          width: pageWidth,
          indent: 8,
          lineGap: 1,
        });
      }
      doc.moveDown(0.35);
    }

    sectionTitle(content.leadershipTitle);
    for (const item of content.leadership) {
      ensureSpace(60);
      doc.font("Heading").fontSize(10).fillColor("#0f172a").text(item.org);
      doc
        .font("Body")
        .fontSize(9.5)
        .fillColor("#0f172a")
        .text(`${item.role}  |  ${item.period}`);
      for (const bullet of item.bullets) {
        doc.font("Body").fontSize(9.5).fillColor("#1e293b").text(`•  ${bullet}`, {
          width: pageWidth,
          indent: 8,
        });
      }
      doc.moveDown(0.3);
    }

    sectionTitle(content.educationTitle);
    for (const edu of content.education) {
      doc
        .font("Body")
        .fontSize(9.5)
        .fillColor("#1e293b")
        .text(`${edu.school}  —  ${edu.period}`, { width: pageWidth });
    }

    sectionTitle(content.skillsTitle);
    doc.font("Body").fontSize(9.5).fillColor("#1e293b").text(content.skills.technical, {
      width: pageWidth,
      lineGap: 1,
    });
    doc.text(content.skills.tools, { width: pageWidth, lineGap: 1 });
    doc.text(content.skills.professional, { width: pageWidth, lineGap: 1 });

    doc.end();
    stream.on("finish", () => resolve(outPath));
    stream.on("error", reject);
  });
}

async function main() {
  const fonts = ensureFonts();

  for (const locale of ["en", "id", "ja", "zh"]) {
    const out = await writeCv(locale, cvByLocale[locale], fonts);
    console.log(`Generated ${out}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
