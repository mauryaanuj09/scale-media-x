// Checks that every service and template is complete, so a half-added one is caught before going live.
import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { services } from "../src/services.ts";

globalThis.window = globalThis;
await import("../public/assets/catalog.js");
await import("../public/assets/templates.js");
const { templates } = window.CATALOG;
const assets = new URL("../public/assets/", import.meta.url);
const has = (file) => assert.ok(fs.existsSync(new URL(file, assets)), `Missing file: public/assets/${file}`);
const unique = (list, what) => assert.equal(new Set(list).size, list.length, `Two entries share the same ${what}: ${list}`);

test("services are complete", () => {
  unique(services.map((s) => s.id), "id");
  for (const s of services) {
    assert.ok(s.id && s.name && s.line && s.includes.length, `Service "${s.name || s.id}" needs id, name, line and includes`);
    assert.ok(s.name.length <= 40, `Service name is too long for the contact form: ${s.name}`);
    if (s.photo?.startsWith("/assets/")) has(s.photo.slice(8));
  }
});

test("template ids and carousel positions are not repeated", () => {
  unique(templates.map((t) => t.id), "id");
  unique(templates.filter((t) => t.home).map((t) => t.home), "home position");
});

for (const t of templates) test(`template ${t.id} is complete`, async () => {
  assert.match(t.id, /^[a-z0-9-]{2,30}$/);
  assert.ok(t.title, "title is missing");
  assert.ok(t.words?.split(",").every((w) => w.trim()), "words are missing, or there is an extra comma");
  if (!t.small) { has(`designs/${t.id}/style.css`); has(`designs/${t.id}/template.js`); await import(`../public/assets/designs/${t.id}/template.js`); }
  has(`shots/${t.id}.jpg`);
  has(`thumbs/${t.id}.webp`);
  const design = window.Templates.list[t.id];
  assert.ok(design, `template.js must call Templates.add("${t.id}", ...)`);
  assert.ok(!design.render(window.Templates.details(t.id)).includes("Write the main promise here."), "The starter text is still there. Finish the design first.");
  const evil ="<img src=x onerror=alert(1)>";
  const html = design.render(window.Templates.details(t.id, { name: evil, contact: evil, email: evil, headline: evil, services: [evil] }));
  assert.ok(!html.includes("<img src=x"), "A visitor's detail is not wrapped in e()");
});

test("no design folder is left out of the catalog", () => {
  const folders = fs.readdirSync(new URL("designs/", assets), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  for (const f of folders) assert.ok(templates.some((t) => t.id === f), `designs/${f} is not in catalog.js`);
});
