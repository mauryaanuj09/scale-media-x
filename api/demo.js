import { DEMO_SECONDS, demoLink, json, limited, mailLead, makeSlug, readDemo, redis, validSlug } from "../lib/server.js";

// Create a demo and email the lead.
export async function POST(request) {
  const body = await request.json().catch(() => null);
  // Hidden field that only bots fill in.
  if (body?.website) return json({ error: "Please try again." }, 400);
  const { demo, error } = readDemo(body);
  if (error) return json({ error }, 400);

  try {
    if (await limited(request, "create", 10)) return json({ error: "Too many demos from this connection. Please try again in an hour." }, 429);
    const slug = makeSlug(demo.name);
    demo.expires = Date.now() + DEMO_SECONDS * 1000;
    await redis("SET", `demo:${slug}`, JSON.stringify(demo), "EX", DEMO_SECONDS);
    // The visitor still gets the demo if the email fails; the error shows in Vercel logs.
    await mailLead(`New demo: ${demo.name}`, demo, demoLink(request, slug)).catch((e) => console.error("Lead email failed", slug, e));
    return json({ slug });
  } catch (e) {
    console.error(e);
    return json({ error: "Your demo could not be created. Please try again, or message us on WhatsApp." }, 500);
  }
}

// Load a demo for its shareable link.
export async function GET(request) {
  const slug = new URL(request.url, "https://localhost").searchParams.get("slug");
  if (!validSlug(slug)) return json({ error: "Not found" }, 404);
  try {
    const saved = await redis("GET", `demo:${slug}`);
    return saved ? json(JSON.parse(saved)) : json({ error: "Not found" }, 404);
  } catch (e) {
    console.error(e);
    return json({ error: "This demo could not be loaded." }, 500);
  }
}
