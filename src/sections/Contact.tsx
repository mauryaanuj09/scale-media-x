import { useState, type FormEvent } from "react";
import { HoverButton } from "../components/HoverButton";
import { Logo } from "../components/Logo";
import { contact, preview, whatsapp } from "../data";
import { services } from "../services";

// preview: a copy without a server (GitHub Pages), so the message opens in WhatsApp instead.
const local = ["localhost", "127.0.0.1"].includes(location.hostname);
const field = "mt-1.5 block w-full rounded-lg border-3 border-transparent bg-paper px-4 py-3 font-medium text-ink focus:border-yellow focus:outline-none";

export function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const send = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = Object.fromEntries(new FormData(ev.currentTarget));
    setError("");
    if (preview) {
      window.open(whatsapp(["Hi Scale Media X, I filled in your contact form.", `Name: ${data.name}`, `Phone: ${data.phone}`, `Email: ${data.email}`, `Needs: ${data.service}`, data.message && `Message: ${data.message}`].filter(Boolean).join("\n")), "_blank", "noopener");
      return setState("sent");
    }
    setState("sending");
    try {
      if (!local) {
        const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error);
      }
      setState("sent");
    } catch (e) {
      setState("idle");
      setError((!(e instanceof TypeError) && (e as Error).message) || "That did not send. Please try again or message us on WhatsApp.");
    }
  };

  return (
    <footer id="contact" className="on-dark bg-ink">
      <div className="wrap grid gap-12 pt-[clamp(4.5rem,9vw,9rem)] pb-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <h2 className="display text-[clamp(2.2rem,5.4vw,5.6rem)]">What&rsquo;s stuck <em>in your head?</em></h2>
          <p className="mt-6 max-w-[30em] text-lg">A shop, a side project, a cause, or a name on a napkin. Send it as it is. We will reply with what we would build first and why.</p>
          <div className="mt-8"><HoverButton external href={whatsapp("Hi Scale Media X, I have something in mind and would like to talk.")}>Chat on WhatsApp</HoverButton></div>
        </div>
        {state === "sent" ? (
          <p role="status" className="display self-center text-4xl">{preview ? <>Almost done. <em>Press send in WhatsApp.</em></> : local ? "Preview only: no email was sent." : <>Got it. <em>We will be in touch.</em></>}</p>
        ) : (
          <form onSubmit={send} className="grid gap-4 font-bold">
            <label>Your name<input name="name" required maxLength={60} autoComplete="name" className={field} /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>Phone<input name="phone" type="tel" required minLength={7} maxLength={20} autoComplete="tel" className={field} /></label>
              <label>Email<input name="email" type="email" required maxLength={120} autoComplete="email" className={field} /></label>
            </div>
            <label>What do you need?<select name="service" className={field}>{services.map((s) => <option key={s.id}>{s.name}</option>)}<option>Not sure yet</option></select></label>
            <label>What do you have in mind? <span className="font-normal">(optional)</span><textarea name="message" rows={3} maxLength={800} className={field} /></label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
            {error && <p role="alert" className="text-yellow">{error}</p>}
            <div><HoverButton type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send"}</HoverButton></div>
          </form>
        )}
      </div>
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/25 py-7">
        <Logo />
        <p className="mr-auto font-bold">We build systems that grow businesses.</p>
        <a href={`tel:+${contact.whatsapp}`} className="text-inherit underline-offset-4">{contact.phoneLabel}</a>
        <a href={`mailto:${contact.email}`} className="text-inherit underline-offset-4">{contact.email}</a>
        {contact.instagram && <a href={contact.instagram} className="text-inherit underline-offset-4">Instagram</a>}
      </div>
    </footer>
  );
}
