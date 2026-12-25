import { demoLink, json, limited, mailLead, redis, validSlug } from "../lib/server.js";

// The visitor pressed "I want this website" on their demo.
export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!validSlug(body?.slug)) return json({ error: "Not found" }, 404);
  try {
    if (await limited(request, "interest", 5)) return json({ error: "We already have your request." }, 429);
    const saved = await redis("GET", `demo:${body.slug}`);
    if (!saved) return json({ error: "This demo has expired." }, 404);
    const demo = JSON.parse(saved);
    await mailLead(`WANTS THE WEBSITE: ${demo.name}`, demo, demoLink(request, body.slug));
    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return json({ error: "That did not send. Please message us on WhatsApp instead." }, 502);
  }
}
