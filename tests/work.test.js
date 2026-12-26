import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { count, pictures, work } from "../src/work.ts";

const has = (src) => assert.ok(fs.existsSync(`public${src}`), `Missing picture: public${src}`);

test("every project has its pictures", () => {
  for (const p of work) {
    pictures(p).forEach(({ src }) => has(src));
    if (p.home) has(`/assets/work/${p.id}.webp`);
  }
});

test("projects are complete and their ids are different", () => {
  assert.equal(new Set(work.map((p) => p.id)).size, work.length);
  for (const p of work) {
    assert.match(p.id, /^[a-z0-9-]+$/);
    assert.ok(p.name && p.tags.length && p.done.length && p.pieces.length && p.cover, `${p.id} is missing something`);
    if (p.layout) assert.equal(p.layout.spots.length, p.pieces.length, `${p.id}: one spot for each piece`);
  }
  assert.ok(count);
});
