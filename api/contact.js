import { contactProblem, json, limited, sendMail, text } from "../lib/server.js";

// The contact form at the bottom of the homepage.
export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return json({ error: "Please fill in the form." }, 400);
  if (body.website) return json({ ok: true }); // hidden field: only bots fill it
  const name = text(body.name, 60);
  const phone = text(body.phone, 20);
  const email = text(body.email, 120);
  const service = text(body.service, 40);
  const message = text(body.message, 800);
  if (name.length < 2) return json({ error: "Please enter your name." }, 400);
  const problem = contactProblem(phone, email);
  if (problem) return json({ error: problem }, 400);
  try {
    if (await limited(request, "contact", 5)) return json({ error: "We already have your message." }, 429);
    await sendMail(`New enquiry: ${name}`, email, [
      ["Name", name],
      ["Phone", phone],
      ["Email", email],
      ["Needs", service || "Not given"],
      ["Message", message || "Not given"],
    ]);
    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return json({ error: "That did not send. Please message us on WhatsApp instead." }, 502);
  }
}
