/* IT & AI (Corelytic). Figma node 5:43. */
(() => {
  const e = Templates.escape;
  const dir = "/assets/designs/ai/";
  const icon = (n, cls, size) => `<img class="${cls}" src="${dir}${n}.svg" width="${size}" height="${size}" alt="">`;
  const name = (b) => `<span data-name>${e(b.name)}</span>`;
  const brand = (b) => `<a class="ai-brand" href="#ai-top">${b.logo ? `<img class="ai-logo" src="${e(b.logo)}" alt="">` : icon("logo", "ai-mark", 28)}<span class="ai-brand-name" data-name>${e(b.name)}</span></a>`;
  const links = [["Platform", "platform"], ["Solutions", "solutions"], ["Security", "security"], ["Pricing", "faq"]].map(([t, to]) => `<a href="#ai-${to}">${t}</a>`).join("");
  const field = (label, attrs) => `<label class="ai-field"><span>${label}</span><input ${attrs}></label>`;

  const agents = [
    { t: "Customer support agent", d: "Answers on chat, email and WhatsApp from your own help docs, and hands over to a person when it is unsure." },
    { t: "Finance agent", d: "Reads invoices, matches them to purchase orders and flags only the exceptions." },
    { t: "Sales agent", d: "Qualifies every enquiry in minutes and books meetings on your team’s calendar." },
    { t: "Internal helpdesk", d: "Handles leave, access and policy questions for HR and IT." },
  ];
  // True for any IT service, so they can sit under a visitor's own service names.
  const lines = [
    "Shaped around how your team works today, with a clear plan before anything is built.",
    "Set up inside the tools you already use.",
    "One point of contact, from the first call to handover.",
    "Reviewed with you at every stage.",
    "Tested with real work before it goes live.",
    "Clear reporting, so you can see what changed.",
  ];

  Templates.add("ai", {
    design: true, label: "IT & AI", sample: "Corelytic", accent: "#7c4dff",
    fonts: "family=Familjen+Grotesk:wght@500;700&family=Onest:wght@400;500;600",
    cover: "/assets/designs/ai/glow.webp",
    services: agents.map((a) => a.t),
    render(b) {
      const own = b.ownServices;
      // An AI company keeps the copy about agents; any other IT business gets the general version.
      const isAi = !own || b.services.some((s) => /\bAI\b|\bagents?\b|chatbot|automat|machine learning/i.test(s));
      const t = (agent, general) => (isAi ? agent : general);
      const title = b.headline || t("Give your busiest team an AI teammate", "Give your busiest team a smarter way to work");
      const items = own ? b.services.map((s, i) => ({ t: s, d: lines[i % 6] })) : agents;
      const side = items.slice(1, items.length > 4 ? 3 : 4), more = items.slice(1 + side.length);
      const card = (s, i) => `<article class="ai-card">${icon(["database", "bot", "workflow"][i % 3], "ai-card-icon", 28)}<div><h3>${e(s.t)}</h3><p>${s.d}</p></div></article>`;
      const chat = own
        ? [`Can you help us with ${e(items[0].t)}?`, "Yes. Tell me a little about your team and I will suggest a first step.", "Sounds good", "Great. Shall we book a 30-minute call?"]
        : ["Where is my order #48213?", "It left our Pune hub this morning and arrives tomorrow before 6 pm. Want SMS updates?", "Yes please", "Done. Anything else I can help with?"];
      const rows = own
        ? b.services.slice(0, 4).map((s, i) => [e(s), i === 3 ? "Needs approval" : "On track", i === 3 ? "Review" : "Live"]).concat([["New requests", "All answered", "Live"], ["Support desk", "On track", "Live"], ["Weekly report", "Ready to read", "Review"]]).slice(0, 4)
        : [["Support agent", "1,204 today", "Live"], ["Invoice agent", "386 today", "Live"], ["Lead qualifier", "92 today", "Live"], ["HR helpdesk", "Needs approval", "Review"]];
      const stats = `<div class="ai-stats">${[[t("Tickets resolved", "Requests resolved"), "18,420", "+24%"], ["Hours saved", "2,960", "+31%"], ["Avg. first reply", "11 sec", "−82%"]].map(([l, v, c]) => `<div class="ai-stat"><p>${l}</p><b>${v}</b><i>${c}</i></div>`).join("")}</div>`;
      const steps = [
        ["Week 1", "Pick one workflow", "We sit with your team and choose the process with the clearest payback."],
        ["Weeks 2 to 4", "Build and connect", t("Agents are trained on your documents and plugged into your CRM, ERP and inbox.", "We set everything up with your team and connect it to the tools you already run on.")],
        ["Week 5", "Pilot with real work", t("Your team reviews every answer. We tune until accuracy meets the target you set.", "Your team tries it on live work. We tune until it meets the target you set.")],
        ["Week 6", "Go live", t("Dashboards, audit logs and a named engineer stay with you after launch.", "Clear reporting and a named engineer stay with you after launch.")],
      ];
      const faqs = [
        ["Which tools do you connect to?", "Most CRMs, ERPs, helpdesks and messaging apps, plus anything with an API."],
        t(["What if the agent gets it wrong?", "Low-confidence answers go to a person. You set the threshold for each workflow."], ["What if something goes wrong?", "A person on our team looks into it and keeps you posted until it is fixed."]),
        ["How is pricing worked out?", "A fixed build fee, then a monthly plan based on volume. You see both before you sign."],
      ];
      const tel = e(b.contact.replace(/[^\d+]/g, ""));

      return `<header class="ai-hero" id="ai-top">
        <div class="ai-nav">${brand(b)}<nav class="ai-links" aria-label="Main">${links}</nav><a class="ai-btn ai-nav-btn" href="#ai-demo">Book a demo</a>
          <details class="ai-menu"><summary aria-label="Menu"><i></i><i></i></summary><nav aria-label="Menu">${links}<a href="#ai-demo">Book a demo</a></nav></details></div>
        <div class="ai-copy" style="--hs:${Math.max(0.5, Math.min(1, 48 / title.length)).toFixed(2)}">
          <h1>${e(title)}</h1>
          <p class="ai-lead">${name(b)} ${!own ? "builds and runs AI agents that answer customers, process invoices and qualify leads inside the tools you already use." : isAi ? "builds and runs AI that takes the slow, repeat work off your team, inside the tools you already use." : "takes the slow, repeat work off your team and gets it done inside the tools you already use."}</p>
          <div class="ai-ctas"><a class="ai-btn" href="#ai-demo">Book a 30-minute demo</a><a class="ai-btn ai-btn-2" href="#ai-how">${own ? "See how it works" : "Watch 2-minute tour"}</a></div>
        </div>
        <div class="ai-stage" id="ai-platform"><div class="ai-glow"></div>
          <div class="ai-dash">
            <aside class="ai-side"><div class="ai-brand">${b.logo ? `<img class="ai-logo" src="${e(b.logo)}" alt="">` : icon("logo", "ai-mark", 28)}<span class="ai-brand-name" data-name>${e(b.name)}</span></div>
              <ul>${["Overview", t("Agents", "Services"), "Workflows", "Knowledge", "Integrations", "Audit log"].map((x) => `<li>${x}</li>`).join("")}</ul></aside>
            <div class="ai-main"><div class="ai-main-top"><p class="ai-main-title">Overview</p><p class="ai-range">Last 30 days</p></div>
              ${b.photo ? `<div class="ai-photo"><img src="${e(b.photo)}" alt="">${stats}</div>` : `${stats}
              <div class="ai-panels"><div class="ai-chart"><p><b>${t("Resolved by agents", "Resolved requests")}</b><span>${t("Human queue, dashed", "Open queue, dashed")}</span></p><img src="${dir}chart.svg" width="520" height="195" alt=""></div>
              <ul class="ai-list">${rows.map(([n, d, s]) => `<li><div><b>${n}</b><span>${d}</span></div><i class="${s === "Live" ? "ai-live" : "ai-review"}">${s}</i></li>`).join("")}</ul></div>`}
            </div>
          </div></div>
      </header>
      <section class="ai-clients"><p>Trusted by operations teams at</p>${["Northpeak", "ZYNTRA", "halden", "Orbix Labs", "MERIDIO"].map((c) => `<b>${c}</b>`).join("")}</section>
      <section class="ai-sec" id="ai-solutions"><h2 class="ai-h2">${own ? t("Where we can help you first", "What we can take off your plate") : "Four agents most companies start with"}</h2>
        <div class="ai-solutions">
          <div class="ai-bento${side.length ? "" : " ai-solo"}">
            <article class="ai-feature"><div><h3>${e(items[0].t)}</h3><p>${items[0].d}</p></div>
              <div class="ai-chat">${chat.map((m, i) => `<p class="${i % 2 ? "ai-bot" : "ai-user"}">${m}</p>`).join("")}</div></article>
            ${side.length ? `<div class="ai-stack">${side.map(card).join("")}</div>` : ""}
          </div>
          ${more.length ? `<div class="ai-more">${more.map((s, i) => card(s, i + 2)).join("")}</div>` : ""}
        </div></section>
      <section class="ai-sec ai-how" id="ai-how"><h2 class="ai-h2">Live in six weeks, not six quarters</h2>
        <ol class="ai-steps">${steps.map(([w, h, d]) => `<li><span>${w}</span><h3>${h}</h3><p>${d}</p></li>`).join("")}</ol></section>
      <section class="ai-sec ai-results">
        <figure class="ai-quote"><blockquote>${t("“We stopped hiring for the night shift. The agent clears the queue before we log in.”", "“We stopped hiring for the night shift. The queue is clear before we log in.”")}</blockquote><figcaption><b>Riya Deshmukh</b>Head of Support, Northpeak</figcaption></figure>
        <ul class="ai-nums"><li><b>64%</b>${t("of tickets closed without a person", "of requests closed on first contact")}</li><li><b>3.1x</b>return in the first year</li><li><b>99.9%</b>${t("uptime across all agents", "uptime across all systems")}</li></ul></section>
      <section class="ai-sec ai-security" id="ai-security"><div><h2 class="ai-h2">Your data stays yours</h2><p class="ai-lead">${t(`Run ${name(b)} in your own cloud. Nothing is used to train public models.`, `Work with ${name(b)} inside your own cloud. Nothing is used to train public models.`)}</p></div>
        <ul>${["Private cloud or on-premise deployment", "Role-based access and single sign-on", t("Full audit log of every agent action", "Full audit log of every change"), "Human approval on sensitive steps"].map((x) => `<li>${icon("shield", "ai-shield", 22)}${x}</li>`).join("")}</ul></section>
      <section class="ai-sec ai-faq" id="ai-faq"><h2 class="ai-h2">Questions buyers ask first</h2>
        <div>${faqs.map(([q, a]) => `<details open><summary><h3>${q}</h3>${icon("plus", "ai-plus", 24)}</summary><p>${a}</p></details>`).join("")}</div></section>
      <section class="ai-sec ai-demo" id="ai-demo"><div class="ai-glow"></div>
        <div class="ai-demo-copy"><h2>${t("See your own workflow, automated", "See your own workflow, made simple")}</h2><p class="ai-lead">${t("Tell us one task your team repeats every day. We will show it running in the demo.", "Tell us one job that slows your team down. We will show you how we would fix it.")}</p></div>
        <form class="ai-form">${field("Full name", 'type="text" name="name" autocomplete="name" placeholder="Your name" required')}${field("Work email", 'type="email" name="email" autocomplete="email" placeholder="you@company.com" required')}${field("Phone", 'type="tel" name="phone" autocomplete="tel" placeholder="+91"')}
          ${own ? `<label class="ai-field"><span>What do you need?</span><select name="service">${b.services.map((s) => `<option>${e(s)}</option>`).join("")}</select></label>` : field("Task to automate", 'type="text" name="task" placeholder="e.g. order status queries"')}
          <button class="ai-btn" type="submit">Book my demo</button><p class="ai-note">We reply within one working day.${b.own ? `<span>Or reach us on <a href="tel:${tel}">${e(b.contact)}</a> or <a href="mailto:${e(b.email)}">${e(b.email)}</a></span>` : ""}</p></form></section>
      <footer class="ai-foot">${brand(b)}<nav aria-label="Footer"><a href="#ai-security">Privacy</a><a href="#ai-faq">Terms</a><a href="#ai-security">Security</a><a href="#ai-demo">Contact</a></nav><p>© ${new Date().getFullYear()} ${name(b)}</p></footer>`;
    },
    init(root) {
      const menu = root.querySelector(".ai-menu");
      menu.addEventListener("click", (ev) => { if (ev.target.closest("a")) menu.open = false; });
    },
  });
})();
