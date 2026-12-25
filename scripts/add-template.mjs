// npm run add-template -- <id> "<Title>" "<words visitors may type>"
import fs from "node:fs";
import path from "node:path";
import { takePictures } from "./pictures.mjs";

const [id, title, words] = process.argv.slice(2).map((s) => s.trim());
const stop = (message) => { console.error(message); process.exit(1); };
if (!id || !title) stop('Example: npm run add-template -- travel "Travel" "travel*, tour*, holiday*"');
if (!/^[a-z][a-z0-9]{1,29}$/.test(id)) stop("The id may only use small letters and numbers, for example: travel");

const assets = path.join(import.meta.dirname, "../public/assets");
const folder = path.join(assets, "designs", id), listFile = path.join(assets, "catalog.js");
const list = fs.readFileSync(listFile, "utf8"), marker = "    // New templates are added above this line.";
if (!list.includes(marker)) stop(`This line is missing from catalog.js:\n${marker}`);
if (fs.existsSync(folder) || list.includes(`id: "${id}"`)) stop(`"${id}" already exists. Choose another id.`);

const next = Math.max(0, ...[...list.matchAll(/home: (\d+),/g)].map((m) => +m[1])) + 1;
fs.mkdirSync(folder);
for (const file of ["template.js", "style.css"]) {
  fs.writeFileSync(path.join(folder, file), fs.readFileSync(path.join(import.meta.dirname, "starter", file), "utf8").replaceAll("__ID__", id));
}
const row = `    { id: ${JSON.stringify(id)}, title: ${JSON.stringify(title)}, home: ${next},\n      words: ${JSON.stringify((words || title).toLowerCase())} },\n`;
fs.writeFileSync(listFile, list.replace(marker, () => row + marker));
console.log(`Added "${title}". Now change the design in public/assets/designs/${id}/`);

await takePictures([id]).catch((e) => {
  console.error(`${e.message}\nThe template is added, only its pictures are missing. Try again with: npm run pictures -- ${id}`);
  process.exitCode = 1;
});
process.exit();
