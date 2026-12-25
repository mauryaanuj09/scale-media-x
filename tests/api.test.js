import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { POST as contact } from "../api/contact.js";
import { GET, POST as create } from "../api/demo.js";
import { POST as interest } from "../api/interest.js";

Object.assign(process.env, { KV_REST_API_URL: "https://redis.test", KV_REST_API_TOKEN: "t", RESEND_API_KEY: "k", LEAD_TO: "owner@example.com" });
console.error = () => {};

let store, mails, mailOk, ttl;
beforeEach(() => { store = new Map(); mails = []; mailOk = true; ttl = {}; });

globalThis.fetch = async (url, init) => {
  const body = JSON.parse(init.body);
  if (String(url).includes("resend")) {
    if (mailOk) mails.push(body);
    return new Response("{}", { status: mailOk ? 200 : 500 });
  }
  const [cmd, key, value, , seconds, nx] = body;
  let result = null;
  if (cmd === "SET" && !(nx === "NX" && store.has(key))) { store.set(key, value); ttl[key] = seconds; result = "OK"; }
  if (cmd === "GET") result = store.get(key) ?? null;
  if (cmd === "INCR") { store.set(key, Number(store.get(key) ?? 0) + 1); result = store.get(key); }
  return Response.json({ result });
};

const post = (body) => new Request("https://scalex.test/api", { method: "POST", headers: { "x-forwarded-host": "scalex.test", "x-forwarded-for": "1.2.3.4" }, body: JSON.stringify(body) });
const enquiry = { name: "Asha", phone: "+91 98000 00000", email: "asha@example.com", service: "SEO", message: "<b>Hi</b>" };
const demo = { template: "cafe", name: "Olive & Co", contact: "+91 98000 00000", email: "a@example.com", services: ["Brunch"], logo: "data:image/png;base64,AAAA", photo: "data:image/jpeg;base64,AAAA", headline: "Fresh every day" };

test("contact sends one email and escapes the message", async () => {
  assert.equal((await contact(post(enquiry))).status, 200);
  assert.equal(mails.length, 1);
  assert.equal(mails[0].reply_to, enquiry.email);
  assert.match(mails[0].html, /&lt;b&gt;Hi/);
});

test("contact rejects bad details", async () => {
  for (const bad of [{ name: "" }, { phone: "abc" }, { email: "nope" }])
    assert.equal((await contact(post({ ...enquiry, ...bad }))).status, 400);
  assert.equal(mails.length, 0);
});

test("contact ignores bots, limits repeats and reports mail failure", async () => {
  assert.equal((await contact(post({ ...enquiry, website: "x" }))).status, 200);
  assert.equal(mails.length, 0);
  for (let i = 0; i < 5; i++) assert.equal((await contact(post(enquiry))).status, 200);
  assert.equal((await contact(post(enquiry))).status, 429);
  store.clear();
  mailOk = false;
  assert.equal((await contact(post(enquiry))).status, 502);
});

test("demo is saved for 7 days, can be opened, and interest sends an email", async () => {
  assert.ok((await create(post(demo))).ok);
  const slug = [...store.keys()].find((k) => k.startsWith("demo:")).slice(5);
  assert.equal(ttl[`demo:${slug}`], 604800);
  const open = (s) => GET(new Request(`https://scalex.test/api/demo?slug=${s}&id=${s}`));
  assert.ok((await open(slug)).ok);
  assert.equal((await open("missing-abc")).status, 404);
  assert.equal((await interest(post({ slug }))).status, 200);
  assert.equal(mails.length, 2);
  assert.equal(mails[0].attachments[0].filename, "logo.png");
  assert.equal(mails[0].attachments[1].filename, "photo.jpg");
  assert.equal(JSON.parse(store.get(`demo:${slug}`)).headline, "Fresh every day");
  assert.match(mails[1].html, /Olive &amp; Co/);
});

test("demo rejects bad details", async () => {
  assert.equal((await create(post({ ...demo, email: "x" }))).status, 400);
  assert.equal((await create(post({ ...demo, photo: "javascript:alert(1)" }))).status, 400);
});
