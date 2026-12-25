// Shared by the functions in /api. No npm packages needed.

export const DEMO_DAYS = 7;
export const DEMO_SECONDS = DEMO_DAYS * 24 * 60 * 60;

const env = (...names) => names.map((n) => process.env[n]).find(Boolean);

export const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export async function redis(...command) {
  const url = env("KV_REST_API_URL", "UPSTASH_REDIS_REST_URL");
  const token = env("KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_TOKEN");
  if (!url || !token) throw new Error("Redis is not configured");
  const res = await fetch(url, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(command),
  });
  const data = await res.json();
  if (!res.ok || data.error) throw new Error(`Redis: ${data.error || res.status}`);
  return data.result;
}

/** True when this visitor has gone over the limit for the current hour. */
export async function limited(request, bucket, max) {
  const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  const id = [...new Uint8Array(digest)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
  const key = `limit:${bucket}:${id}`;
  // The expiry is set together with the key, so a counter can never get stuck.
  await redis("SET", key, 0, "EX", 3600, "NX");
  return (await redis("INCR", key)) > max;
}

export const text = (v, max) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";

/** Returns a message when the phone or email is not usable. */
export function contactProblem(phone, email) {
  if (!/^\+?[\d\s()-]{7,20}$/.test(phone) || phone.replace(/\D/g, "").length < 7) return "Please enter a valid phone number.";
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(email)) return "Please enter a valid email address.";
  return null;
}

/** Checks what the form sent. Returns { demo } or { error }. */
export function readDemo(body) {
  if (!body || typeof body !== "object") return { error: "Please fill in the form." };
  const demo = {
    template: text(body.template, 30),
    name: text(body.name, 48),
    contact: text(body.contact, 20),
    email: text(body.email, 120),
    services: (Array.isArray(body.services) ? body.services : []).map((s) => text(s, 40)).filter(Boolean).slice(0, 6),
    accent: /^#[0-9a-f]{6}$/i.test(body.accent) ? body.accent : null,
    headline: text(body.headline, 70),
    logo: null,
    photo: null,
  };
  if (!/^[a-z0-9-]{2,30}$/.test(demo.template)) return { error: "Please choose a template." };
  if (demo.name.length < 2) return { error: "Please enter your name or brand." };
  const problem = contactProblem(demo.contact, demo.email);
  if (problem) return { error: problem };
  if (body.logo) {
    if (typeof body.logo !== "string" || body.logo.length > 280000 ||
        !/^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(body.logo))
      return { error: "That logo could not be used. Please try a PNG or JPG." };
    demo.logo = body.logo;
  }
  if (body.photo) {
    if (typeof body.photo !== "string" || body.photo.length > 520000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(body.photo))
      return { error: "That photo could not be used. Please try another." };
    demo.photo = body.photo;
  }
  return { demo };
}

export function makeSlug(name) {
  const base = name.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32).replace(/-+$/, "");
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  const tail = [...crypto.getRandomValues(new Uint8Array(6))].map((n) => chars[n % chars.length]).join("");
  return `${base || "demo"}-${tail}`;
}

export const validSlug = (s) => typeof s === "string" && /^[a-z0-9-]{3,48}$/.test(s);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export async function mailLead(subject, demo, link) {
  const rows = [
    ["Business", demo.name],
    ["Contact", demo.contact],
    ["Email", demo.email],
    ["Industry", demo.template],
    ["Services", demo.services.join(", ") || "Not given"],
    ["Headline", demo.headline || "Not given"],
    ["Logo", demo.logo ? "Attached" : "Not given"],
    ["Photo", demo.photo ? "Attached" : "Not given"],
    ["Demo", link],
  ];
  const attachments = [];
  if (demo.logo) {
    const [, type, content] = demo.logo.match(/^data:image\/(\w+);base64,(.+)$/);
    attachments.push({ filename: `logo.${type === "jpeg" ? "jpg" : type}`, content });
  }
  if (demo.photo) attachments.push({ filename: "photo.jpg", content: demo.photo.split(",")[1] });
  await sendMail(subject, demo.email, rows, attachments);
}

/** Emails a table of [label, value] rows to LEAD_TO. */
export async function sendMail(subject, replyTo, rows, attachments = []) {
  const key = env("RESEND_API_KEY");
  const to = env("LEAD_TO");
  if (!key || !to) throw new Error("Lead email is not configured");
  const payload = {
    from: env("LEAD_FROM") || "Scale Media X <onboarding@resend.dev>",
    to: [to],
    reply_to: replyTo,
    subject,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<table cellpadding="8" style="font:15px sans-serif;border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="color:#666">${k}</td><td><b>${esc(v)}</b></td></tr>`)
      .join("")}</table>`,
  };
  if (attachments.length) payload.attachments = attachments;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend: ${res.status} ${await res.text()}`);
}

export const demoLink = (request, slug) => {
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || new URL(request.url, "https://localhost").host;
  return `https://${host}/demo/${slug}`;
};
