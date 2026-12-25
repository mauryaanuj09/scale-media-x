// npm run share
// Builds a copy of the site in share/ that works from any address, with every photo and the video inside it.
// Forms are in preview mode there: nothing is emailed and demos stay in the visitor's own browser.
import fs from "node:fs";
import path from "node:path";
import { build } from "vite";

const root = path.join(import.meta.dirname, ".."), out = path.join(root, "share"), media = path.join(root, "node_modules/.cache/scalex-media");
const files = (dir) => fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => path.join(f.parentPath, f.name));
const isCode = (f) => /\.(tsx?|js|css|html)$/.test(f);

/* 1. Find the outside photos and the video, and keep one copy of each. */
const source = [...files(path.join(root, "src")), ...files(path.join(root, "public"))].filter((f) => isCode(f) && !f.includes("reactbits")).map((f) => fs.readFileSync(f, "utf8")).join("\n");
const cdn = source.match(/const CDN = "([^"]+)"/)[1];
const wanted = new Map();
for (const [id] of source.matchAll(/\b\d{13}-[0-9a-f]{12}\b/g)) wanted.set(`${id}.jpg`, `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`);
for (const [, name] of source.matchAll(/"(hf_[\w-]+\.png)"/g)) wanted.set(name.replace(".png", ".webp"), `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(cdn + name)}&w=1400&q=82`);
for (const [, name] of source.matchAll(/\}(hf_[\w-]+\.mp4)/g)) wanted.set(name, cdn + name);

const kinds = { jpg: "image/jpeg", webp: "image/webp", mp4: "video/mp4" };
fs.mkdirSync(media, { recursive: true });
await Promise.all([...wanted].filter(([name]) => !fs.existsSync(path.join(media, name))).map(async ([name, url]) => {
  const res = await fetch(url), type = res.headers.get("content-type") ?? "";
  if (!res.ok || !type.startsWith(kinds[name.split(".").pop()])) throw new Error(`Could not get ${url} (${res.status} ${type})`);
  fs.writeFileSync(path.join(media, name), Buffer.from(await res.arrayBuffer()));
}));

/* 2. Point the code at those copies, and make every address relative. */
const local = (code) => code
  .replace(/https:\/\/images\.unsplash\.com\/photo-(\$\{\w+\}|[\w-]+)\?[^"'`]*/g, "assets/media/$1.jpg")
  .replace(/`https:\/\/images\.higgs\.ai\/[^`]*`/, '`assets/media/${file.replace(".png", ".webp")}`')
  .replace(cdn, "assets/media/");
await build({
  root, base: "./", logLevel: "error", build: { outDir: out, emptyOutDir: true },
  plugins: [{ name: "share", enforce: "pre", transform: (code, id) => (/[\\/]src[\\/].*\.tsx?$/.test(id) ? local(code).replace(/(["'`])\/(assets\/|create\.html|demo\.html)/g, "$1$2") : null) }],
});
fs.mkdirSync(path.join(out, "assets/media"), { recursive: true });
for (const name of wanted.keys()) fs.copyFileSync(path.join(media, name), path.join(out, "assets/media", name));
for (const f of files(path.join(out, "assets")).filter((f) => /designs[\\/]|templates\.js$/.test(f) && isCode(f))) {
  const here = path.dirname(path.relative(out, f));
  let code = local(fs.readFileSync(f, "utf8"));
  code = f.endsWith(".css")
    ? code.replace(/url\((["']?)\/(assets\/[^"')]+)/g, (_, q, to) => `url(${q}${path.relative(here, to).replaceAll("\\", "/")}`)
    : code.replace(/"\/assets\//g, 'SCALEX.base + "assets/').replace(/([`"])assets\/media\//g, (_, q) => (q === "`" ? "`${SCALEX.base}assets/media/" : 'SCALEX.base + "assets/media/'));
  fs.writeFileSync(f, code);
}
fs.appendFileSync(path.join(out, "assets/config.js"), '\nwindow.SCALEX.preview = true;\nwindow.SCALEX.base = new URL(".", document.baseURI).href;\n');

const index = path.join(out, "index.html");
fs.writeFileSync(index, fs.readFileSync(index, "utf8").replace(/(<title>[^<]*<\/title>)/, `$1\n<meta name="claude:search" content="Preview of the Scale Media X creative marketing agency website. It opens with a short motion film, then a scroll story with cards, a sky and a camera, five services, twelve industries, website template demos and a contact form. Cobalt blue, navy and yellow. Also known as an agency landing page.">`));

// The carousel component has unused sample photos of its own; those are not counted.
const left = files(out).filter((f) => isCode(f)).filter((f) => /images\.unsplash\.com\/photo-|images\.higgs|cloudfront|["'`(]\/(assets|create|demo\.)/.test(fs.readFileSync(f, "utf8").replace(/^\s*\/\/.*$/gm, "")));
if (left.length) { console.error("Still pointing outside:", left.map((f) => path.relative(out, f))); process.exitCode = 1; }
const all = files(out);
console.log(`share/ is ready: ${all.length} files, ${(all.reduce((n, f) => n + fs.statSync(f).size, 0) / 1e6).toFixed(1)} MB`);
