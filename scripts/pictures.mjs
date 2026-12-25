// npm run pictures -- <id> [<id> ...]
// Photographs a template for the homepage carousel (shots), the demo form (thumbs) and the scroll story (cards).
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createServer } from "vite";

const root = path.join(import.meta.dirname, ".."), assets = path.join(root, "public/assets");
const browsers = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/chromium",
];
const sizes = [
  { file: (id) => `shots/${id}.jpg`, format: "jpeg", width: 1280, height: 800, scale: 1, mobile: false },
  { file: (id) => `thumbs/${id}.webp`, format: "webp", width: 1280, height: 800, scale: 0.25, mobile: false },
  { file: (id) => `cards/${id}.webp`, format: "webp", width: 390, height: 515, scale: 1.436, mobile: true },
];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function takePictures(ids) {
  const exe = browsers.find((b) => b && fs.existsSync(b));
  if (!exe) throw new Error("Edge or Chrome was not found. Set BROWSER_PATH to its location and try again.");
  const server = await createServer({ root, server: { port: 5190, strictPort: false }, logLevel: "error" });
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "scalex-pictures-"));
  let browser;
  try {
    await server.listen();
    const site = server.resolvedUrls.local[0];
    browser = spawn(exe, ["--headless=new", "--hide-scrollbars", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
    const portFile = path.join(profile, "DevToolsActivePort");
    for (let i = 0; i < 60 && !fs.existsSync(portFile); i++) await wait(250);
    await wait(200);
    const api = `http://127.0.0.1:${fs.readFileSync(portFile, "utf8").split("\n")[0]}/json`;

    for (const id of ids) {
      const tab = await fetch(`${api}/new?about:blank`, { method: "PUT" }).then((r) => r.json());
      const ws = new WebSocket(tab.webSocketDebuggerUrl);
      await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
      let n = 0;
      const open = {};
      ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) d.error ? open[d.id][1](new Error(d.error.message)) : open[d.id][0](d.result); };
      const send = (method, params = {}) => new Promise((ok, no) => { open[++n] = [ok, no]; ws.send(JSON.stringify({ id: n, method, params })); });
      for (const s of sizes) {
        await send("Emulation.setDeviceMetricsOverride", { width: s.width, height: s.height, deviceScaleFactor: 1, mobile: s.mobile });
        await send("Page.navigate", { url: `${site}demo.html?bare=1&template=${id}` });
        await wait(2500);
        const found = await send("Runtime.evaluate", { expression: `document.fonts.ready.then(() => Object.hasOwn(Templates.list, ${JSON.stringify(id)}))`, awaitPromise: true });
        if (!found.result.value) throw new Error(`"${id}" did not load. Check public/assets/designs/${id}/template.js and catalog.js.`);
        await wait(1500);
        const { data } = await send("Page.captureScreenshot", { format: s.format, quality: 80, clip: { x: 0, y: 0, width: s.width, height: s.height, scale: s.scale } });
        fs.writeFileSync(path.join(assets, s.file(id)), Buffer.from(data, "base64"));
      }
      ws.close();
      console.log(`Pictures ready: ${id}`);
    }
  } finally {
    browser?.kill();
    await server.close();
    await wait(600);
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const ids = process.argv.slice(2);
  if (!ids.length || ids.some((id) => !/^[a-z0-9-]{2,30}$/.test(id))) { console.error("Example: npm run pictures -- travel"); process.exit(1); }
  await takePictures(ids).catch((e) => { console.error(e.message); process.exitCode = 1; });
  process.exit();
}
