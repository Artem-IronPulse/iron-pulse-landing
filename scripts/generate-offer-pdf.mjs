import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const sourcePath = join(root, "lib", "public-offer.ts");
const pdfPath = join(root, "public", "offer.pdf");

const browsers = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
];

function loadOffer() {
  const source = readFileSync(sourcePath, "utf8");
  const start = source.indexOf("{");
  const end = source.lastIndexOf("}");

  if (start < 0 || end < start) {
    throw new Error("Could not read the offer document object.");
  }

  return Function(`"use strict"; return (${source.slice(start, end + 1)});`)();
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderBlock(block) {
  if (block.type === "p") {
    return `<p>${escapeHtml(block.text)}</p>`;
  }

  if (block.type === "ul") {
    const items = block.items
      .map((item) => {
        const nested = item.lines
          ? `<ul>${item.lines.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>`
          : "";
        return `<li>${escapeHtml(item.text)}${nested}</li>`;
      })
      .join("");
    return `<ul>${items}</ul>`;
  }

  const lines = block.lines.map((line) => `<p class="line">${escapeHtml(line)}</p>`).join("");
  return `<div class="requisites">${lines}</div>`;
}

function renderHtml(offer) {
  const sections = offer.sections
    .map(
      (section) =>
        `<section><h2>${escapeHtml(section.title)}</h2>${section.blocks.map(renderBlock).join("")}</section>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(offer.title)}</title>
  <style>
    @page { size: A4; margin: 16mm 15mm 18mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: #161616;
      font-family: "Times New Roman", Times, serif;
      font-size: 12pt;
      line-height: 1.45;
    }
    h1 {
      margin: 0 0 14pt;
      font-size: 15pt;
      line-height: 1.3;
      text-align: center;
    }
    h2 {
      margin: 16pt 0 8pt;
      font-size: 12.5pt;
      line-height: 1.3;
      page-break-after: avoid;
    }
    p { margin: 0 0 8pt; text-align: justify; }
    ul { margin: 0 0 8pt; padding-left: 18pt; }
    li { margin: 0 0 4pt; }
    li ul { margin-top: 4pt; }
    .line { margin: 0 0 2pt; text-align: left; }
    .requisites { margin-top: 2pt; }
  </style>
</head>
<body>
  <h1>${escapeHtml(offer.title)}</h1>
  <p>${escapeHtml(offer.intro)}</p>
  ${sections}
</body>
</html>`;
}

function runBrowser(browser, htmlUrl, outputPath, userDataDir) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(
      browser,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-pdf-header-footer",
        `--user-data-dir=${userDataDir}`,
        `--print-to-pdf=${outputPath}`,
        htmlUrl,
      ],
      { stdio: ["ignore", "pipe", "pipe"] },
    );

    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    const timer = setTimeout(() => {
      child.kill();
      reject(new Error("Browser print timed out."));
    }, 45000);

    child.on("exit", (code) => {
      clearTimeout(timer);
      if (code === 0) {
        resolvePromise();
        return;
      }
      reject(new Error(`Browser exited with code ${code}.\n${stderr}`));
    });
  });
}

const offer = loadOffer();
const html = renderHtml(offer);
const tempDir = await mkdtemp(join(tmpdir(), "iron-pulse-offer-"));
const htmlPath = join(tempDir, "offer.html");
const browser = browsers.find((candidate) => existsSync(candidate));

if (!browser) {
  throw new Error("Edge or Chrome is required to generate offer.pdf.");
}

const draftPath = join(tempDir, "offer.pdf");

await writeFile(htmlPath, html, "utf8");
await runBrowser(browser, pathToFileURL(htmlPath).href, draftPath, join(tempDir, "profile"));

const pdf = await readFile(draftPath);
const pageCount = pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g)?.length ?? 0;

if (!pdf.subarray(0, 5).equals(Buffer.from("%PDF-")) || pdf.length < 20000 || pageCount < 2) {
  throw new Error(`Generated PDF failed checks (size ${pdf.length}, pages ${pageCount}).`);
}

await writeFile(pdfPath, pdf);
await rm(tempDir, { recursive: true, force: true });
console.log(`Wrote ${pdfPath} (${pdf.length} bytes, ${pageCount} pages) via ${browser}`);
