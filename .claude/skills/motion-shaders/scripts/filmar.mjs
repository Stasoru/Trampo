#!/usr/bin/env node
// Filma uma página web quadro a quadro com relógio virtual (nada depende da velocidade do PC).
// node filmar.mjs <pagina.html | url> <saida.mp4 | pasta/> [--fps 30] [--seg 4] [--w 1080] [--h 1920]
//                 [--espera 1500] [--so 0,45,90] [--roteiro roteiro.mjs]
// --so      grava só esses quadros, em JPG, numa pasta (para conferir antes de renderizar)
// --roteiro módulo com `export default async (page, segundo, quadro) => {}`, chamado antes de cada quadro
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { once } from "node:events";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [alvo, saida, ...resto] = process.argv.slice(2);
if (!alvo || !saida) { console.error("uso: filmar.mjs <pagina> <saida> [opções]"); process.exit(1); }
const op = { fps: 30, seg: 4, w: 1080, h: 1920, espera: 1500 };
for (let i = 0; i < resto.length; i += 2) {
  const k = resto[i].replace(/^--/, "");
  op[k] = k in op ? Number(resto[i + 1]) : resto[i + 1];
}

let playwright;
for (const base of [process.cwd() + "/", import.meta.url]) {
  try { playwright = createRequire(base)("playwright"); break; } catch {}
}
if (!playwright) { console.error("Falta o Playwright: npm i playwright"); process.exit(1); }

// Servidor local: módulos ES e texturas não carregam por file://
const tipos = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp",
  ".woff2": "font/woff2", ".json": "application/json", ".mp4": "video/mp4" };
let url = alvo, servidor;
if (!/^https?:/.test(alvo)) {
  const raiz = path.dirname(path.resolve(alvo));
  servidor = createServer(async (req, res) => {
    const f = path.join(raiz, decodeURIComponent(new URL(req.url, "http://x").pathname));
    try {
      if (!f.startsWith(raiz + path.sep)) throw 0;
      const b = await readFile(f);
      res.writeHead(200, { "content-type": tipos[path.extname(f)] ?? "application/octet-stream" }).end(b);
    } catch { res.writeHead(404).end(); }
  }).listen(0, "127.0.0.1");
  await once(servidor, "listening");
  url = `http://127.0.0.1:${servidor.address().port}/${encodeURIComponent(path.basename(alvo))}`;
}

const navegador = await playwright.chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
const page = await navegador.newPage({ viewport: { width: op.w, height: op.h }, deviceScaleFactor: 1 });
page.on("pageerror", (e) => console.error("[erro na página]", e.message));
page.on("console", (m) => m.type() === "error" && console.error("[console]", m.text()));

// Relógio virtual: rAF e performance.now/Date.now só andam em __passo(ms). setTimeout segue real.
await page.addInitScript(() => {
  let t = 0, id = 0, fila = new Map();
  const base = Date.now();
  performance.now = () => t;
  Date.now = () => base + t;
  window.requestAnimationFrame = (f) => (fila.set(++id, f), id);
  window.cancelAnimationFrame = (i) => fila.delete(i);
  // Canvas WebGL precisa guardar o buffer para sair no screenshot.
  const pega = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (tipo, a) {
    return pega.call(this, tipo, /webgl/.test(tipo) ? { ...a, preserveDrawingBuffer: true } : a);
  };
  window.__passo = (ms) => {
    t += ms;
    const agora = fila; fila = new Map();
    for (const f of agora.values()) { try { f(t); } catch (e) { console.error(String(e)); } }
    for (const a of document.getAnimations()) { a.pause(); a.currentTime = (a.currentTime ?? 0) + ms; }
  };
});

await page.goto(url, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
// Aquecimento: deixa texturas e componentes montarem (tempo real, com o relógio quase parado).
for (let i = 0; i < 10; i++) { await page.waitForTimeout(op.espera / 10); await page.evaluate(() => __passo(1)); }

const roteiro = op.roteiro ? (await import(pathToFileURL(path.resolve(op.roteiro)))).default : null;
const so = op.so ? new Set(op.so.split(",").map(Number)) : null;
const total = so ? Math.max(...so) + 1 : Math.round(op.fps * op.seg);
let ff;
if (so) await mkdir(saida, { recursive: true });
else ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", String(op.fps), "-i", "-",
  "-c:v", "libx264", "-crf", "17", "-pix_fmt", "yuv420p", "-movflags", "+faststart", saida], { stdio: ["pipe", "inherit", "inherit"] });

for (let q = 0; q < total; q++) {
  if (roteiro) await roteiro(page, q / op.fps, q);
  await page.evaluate((ms) => __passo(ms), 1000 / op.fps);
  if (so && !so.has(q)) continue;
  const img = await page.screenshot({ type: "jpeg", quality: 95 });
  if (so) await writeFile(path.join(saida, `q${String(q).padStart(4, "0")}.jpg`), img);
  else if (!ff.stdin.write(img)) await once(ff.stdin, "drain");
}
let codigo = 0;
if (ff) { ff.stdin.end(); [codigo] = await once(ff, "close"); }
await navegador.close();
servidor?.close();
console.log(codigo ? "ffmpeg falhou" : `pronto: ${saida}`);
process.exit(codigo);
