(() => {
  const e = Templates.escape, dir = "/assets/designs/finance/", green = "#0c4a36";
  const name = (b) => `<span data-name>${e(b.name)}</span>`;
  const tel = (b) => `tel:${e(b.contact.replace(/[^\d+]/g, ""))}`;
  const logo = (b) => `<a class="finance-logo" href="#finance-top">${b.logo ? `<img src="${e(b.logo)}" alt="">` : `<img class="finance-mark" src="${dir}logo.svg" width="34" height="34" alt="">`}${name(b)}</a>`;
  const btn = (label, href, cls = "", more = "") => `<a class="finance-btn ${cls}" href="${href}" ${more}>${label}</a>`;
  const icon = (f) => `<i class="finance-icon" style="--i:url(${dir}${f}.svg)" aria-hidden="true"></i>`;

  /** Largest font size (in design pixels) at which a headline fits a box. */
  const size = (text, w, h, max, lead, wide = 0.46) => {
    const words = text.split(/\s+/);
    for (let s = max; s > 28; s -= 2) {
      const line = Math.floor(w / (s * wide));
      let lines = 1, at = 0;
      for (const x of words) { if (at && at + 1 + x.length > line) { lines++; at = x.length; } else at += x.length + (at ? 1 : 0); }
      if (Math.max(...words.map((x) => x.length)) <= line && lines * s * lead <= h) return s;
    }
    return 28;
  };

  const loans = [
    ["Home loan", "Buy, build or move your existing loan", "Up to ₹3 crore", "from 8.6%", "house"],
    ["Business loan", "Stock, machines or a second branch", "Up to ₹75 lakh", "from 13%", "store"],
    ["Personal loan", "Wedding, travel, medical or any need", "Up to ₹25 lakh", "from 10.5%", "briefcase"],
    ["Vehicle loan", "New or used, car or commercial", "Up to ₹40 lakh", "from 9.2%", "car"],
  ];
  const isLoan = (s) => /loan|\bfinance\b|\bemis?\b|credit|mortgage|lending/i.test(s);
  const iconFor = (s) => /home|house|property|mortgage/i.test(s) ? "house" : /vehicle|\bcars?\b|bike|auto|motor|two.?wheeler/i.test(s) ? "car" : /business|shop|msme|merchant|working capital/i.test(s) ? "store" : /insur|health|life|term plan|protect|cover/i.test(s) ? "shield" : "briefcase";

  // Calculator stops: small steps for small loans, bigger steps later. The defaults are the figures in the design.
  const lakhs = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20, 25, 30, 35, 40, 50, 60, 75, 100, 125, 150, 175, 200, 250, 300];
  const terms = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 10, 12, 15, 20, 25, 30];
  const rupees = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
  const slider = (key, label, value, min, max, step, at) => `<label class="finance-slide"><span>${label}<output data-out="${key}">${value}</output></span><input type="range" aria-label="${label}" data-in="${key}" min="${min}" max="${max}" step="${step}" value="${at}" aria-valuetext="${value}" style="--p:${(at - min) / (max - min)}"></label>`;
  const calculator = `<div class="finance-calc" id="finance-calculator"><div class="finance-ask"><h2>See your EMI first</h2>
      ${slider("amount", "Loan amount", "₹10,00,000", 0, lakhs.length - 1, 1, lakhs.indexOf(10))}${slider("rate", "Interest rate, per year", "10.5%", 7.5, 17.5, 0.1, 10.5)}${slider("term", "Repay over", "5 years", 0, terms.length - 1, 1, terms.indexOf(5))}</div>
    <div class="finance-answer"><p>Your monthly EMI</p><strong data-emi aria-live="polite">₹21,494</strong><dl><div><dt>Total interest</dt><dd data-interest>₹2,89,634</dd></div><div><dt>Total you repay</dt><dd data-total>₹12,89,634</dd></div></dl>${btn("Apply with this EMI", "#finance-apply", "", "data-use")}</div></div>`;
  // For businesses without loans: pick a need and a time, and see the call being planned.
  const chips = (key, title, list) => `<fieldset><legend>${title}</legend><div>${list.map((s, i) => `<label class="finance-chip"><input type="radio" name="finance-${key}" value="${s}" data-pick="${key}" ${i ? "" : "checked"}><span>${s}</span></label>`).join("")}</div></fieldset>`;
  const planner = (b) => `<div class="finance-calc" id="finance-calculator"><div class="finance-ask"><h2>Start with one question</h2>${chips("need", "I want to talk about", b.services.map(e))}${chips("time", "Call me in the", ["Morning", "Afternoon", "Evening"])}</div>
    <div class="finance-answer"><p>Your first call</p><strong>15 min</strong><dl><div><dt>About</dt><dd data-show="need">${e(b.services[0])}</dd></div><div><dt>When</dt><dd data-show="time">Morning</dd></div></dl>${btn("Ask for this call", "#finance-apply")}</div></div>`;

  Templates.add("finance", {
    design: true, label: "Finance", sample: "Dhanvia", accent: green, cover: dir + "hero.webp",
    fonts: "family=Gloock&family=Manrope:wght@500;700",
    services: loans.map(([n]) => n),
    render(b) {
      const own = b.ownServices, calc = !own || b.services.some(isLoan), loan = !own || b.services.every(isLoan);
      const h1 = b.headline || (loan ? "Borrow for the big thing. Keep your calm." : "Plan for the big thing. Keep your calm.");
      const cta = loan ? "Check my eligibility" : "Talk to an advisor";
      const nav = [[loan ? "Loans" : "Services", "services"], ...(calc ? [["Calculator", "calculator"]] : []), ["Charges", "charges"], ["Help", "faq"]].map(([l, a]) => `<a href="#finance-${a}">${l}</a>`).join("");
      const rows = own
        ? b.services.map((s) => `<li><a href="#finance-apply" data-need="${e(s)}"><span class="finance-disc">${icon(iconFor(s))}</span><span><h3>${e(s)}</h3><p>Tell us your need and we will explain your options</p></span><b class="finance-wide">Ask us</b>${icon("arrow")}</a></li>`).join("")
        : loans.map(([n, d, up, from, f]) => `<li><a href="#finance-apply" data-need="${n}"><span class="finance-disc">${icon(f)}</span><span><h3>${n}</h3><p>${d}</p></span><small>${up}</small><b>${from}</b>${icon("arrow")}</a></li>`).join("");
      const charges = loan
        ? ["Four charges. That is the full list.", "If it is not on this page, we cannot bill you for it. The same list is on page one of your agreement.", [["Processing fee", "1%"], ["Late payment, per month", "2%"], ["Closing the loan early", "₹0"], ["Statements and letters", "₹0"]]]
        : ["Talking to us costs nothing.", "Every other charge is given to you in writing, before you sign. If you do not see it there, ask us.", [["First conversation", "₹0"], ["Help with your papers", "₹0"], ["A second opinion", "₹0"], ["Changing the time of a meeting", "₹0"]]];
      const quote = loan ? "“The shop next door came up for rent on Monday. By Friday I had the loan and the keys.”" : "“They explained it twice, drew it on paper, and never once rushed me to sign.”";
      const steps = loan
        ? ["Money in your account within 48 hours", [["2 min", "Check eligibility", "Share your PAN and income. See your limit instantly."], ["10 min", "Upload documents", "Aadhaar, PAN and six months of bank statements."], ["24 hrs", "Get a decision", "A loan officer calls to confirm rate and EMI."], ["48 hrs", "Receive the money", "Sign online. The amount reaches your bank account."]]]
        : ["Your first answer within one working day", [["2 min", "Send your question", "One short form. No documents needed yet."], ["15 min", "Talk it through", "An advisor calls and listens first."], ["24 hrs", "See it in writing", "Your options, side by side, with every charge."], ["48 hrs", "Decide and begin", "Sign when you are ready. We handle the papers."]]];
      const faq = loan
        ? ["Before you borrow", [["What credit score do I need?", "Usually 700 or more. Lower scores can apply with a co-applicant."], ["I am self-employed. Can I apply?", "Yes. Two years of ITR or GST returns work as income proof."], ["Can I pay the loan off early?", "Yes, any time after three EMIs, with no charge."]]]
        : ["Before you decide", [["Do I have to decide on the first call?", "No. The first call is only to understand what you need."], ["Which papers should I keep ready?", "PAN, Aadhaar and a recent bank statement are enough for most first meetings."], ["Can you check a plan I already have?", "Yes. Bring it along and we will go through it with you."]]];
      const field = (label, input) => `<label>${label}${input}</label>`;
      const select = `<select data-need-field><option value="">Choose one</option>${b.services.map((s) => `<option>${e(s)}</option>`).join("")}</select>`;
      return `<div class="${b.accent.toLowerCase() === green ? "" : "finance-tinted"}"><section class="finance-hero" id="finance-top">
        <div class="finance-pic ${b.photo ? "finance-own" : ""}"><img src="${b.photo ? e(b.photo) : dir + "hero.webp"}" alt="${b.photo ? "" : "Growing stacks of gold coins beside a small golden house"}"></div>
        <header class="finance-nav">${logo(b)}<nav class="finance-links" aria-label="Main">${nav}</nav><div class="finance-call"><a href="${tel(b)}">${e(b.contact)}</a>${btn(loan ? "Apply now" : "Talk to us", "#finance-apply")}</div><details class="finance-menu"><summary aria-label="Menu"><i></i></summary><nav aria-label="Menu">${nav}<a href="${tel(b)}">${e(b.contact)}</a></nav></details></header>
        <div class="finance-copy"><h1 style="--h:${size(h1, 760, 330, 104, 1)};--hm:${size(h1, 335, 230, 58, 1)}${own || b.headline ? ";text-wrap:balance" : ""}">${e(h1)}</h1>
          <p>${!own ? "Home, business and personal loans with every charge shown before you sign." : loan ? `Loans from ${name(b)}, explained in plain words, with every charge shown before you sign.` : `Clear advice from ${name(b)}, in plain words, with every charge shown before you sign.`}</p>
          <div class="finance-row">${btn(cta, "#finance-apply")}<small>${loan ? "Takes 2 minutes. No effect<br>on your credit score." : "Takes 2 minutes. No pressure<br>to decide anything."}</small></div></div></section>

      <section class="finance-calcwrap" aria-label="${calc ? "EMI calculator" : "Plan your first call"}">${calc ? calculator : planner(b)}</section>

      <section class="finance-services" id="finance-services"><h2>${loan ? "What is the money for?" : "What do you need help with?"}</h2><ul>${rows}</ul></section>

      <section class="finance-charges" id="finance-charges"><div><h2>${charges[0]}</h2><p>${charges[1]}</p></div><dl>${charges[2].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></section>

      <section class="finance-story"><div class="finance-storypic"><img src="${dir}shop.webp" alt="Green shop doors open to rails of clothes and warm lights" loading="lazy"></div>
        <div><figure><blockquote>${quote}</blockquote><figcaption><b>Lakshmi Narayan</b><span>Boutique owner, Coimbatore${own ? "" : ". Business loan of ₹12 lakh"}</span></figcaption></figure>${btn(!own ? "See business loans" : loan ? "See our loans" : "See how we help", "#finance-services", "finance-green")}</div></section>

      <section class="finance-steps"><h2>${steps[0]}</h2><ol>${steps[1].map(([t, h, p]) => `<li><b>${t}</b><div><h3>${h}</h3><p>${p}</p></div></li>`).join("")}</ol></section>

      <section class="finance-faq" id="finance-faq"><h2>${faq[0]}</h2><div>${faq[1].map(([q, a]) => `<details open><summary><h3>${q}</h3>${icon("plus")}</summary><p>${a}</p></details>`).join("")}</div></section>

      <section class="finance-apply" id="finance-apply"><div><h2>${loan ? "See what you qualify for" : "Let us work it out together"}</h2><p>${loan ? "No branch visit, no agent. A loan officer calls within one working hour." : "Leave your number. An advisor calls you within one working hour."}</p><p class="finance-safe"><img src="${dir}shield.svg" width="24" height="24" alt="">Your details are encrypted and never sold.</p>${own ? `<p class="finance-ways"><a href="${tel(b)}">${e(b.contact)}</a><a href="mailto:${e(b.email)}">${e(b.email)}</a></p>` : ""}</div>
        <form><div>${field("Full name", `<input type="text" autocomplete="name" placeholder="${loan ? "As on PAN" : "Your name"}" required>`)}${field("Phone", `<input type="tel" autocomplete="tel" placeholder="+91" required>`)}</div>
          ${field(loan ? "Loan type" : "What do you need", select)}
          <div>${loan ? field("Loan amount", `<input type="text" inputmode="numeric" placeholder="₹" data-amount>`) + field("Monthly income", `<input type="text" inputmode="numeric" placeholder="₹">`) : field("Email", `<input type="email" autocomplete="email" placeholder="you@mail.com">`) + field("Best time to call", `<select data-time-field><option>Morning</option><option>Afternoon</option><option>Evening</option></select>`)}</div>
          ${field("City", `<input type="text" autocomplete="address-level2" placeholder="City">`)}
          <button class="finance-btn" type="submit">${cta}</button><small>By continuing you agree to our terms and privacy policy.</small></form></section>

      <footer class="finance-foot"><div>${logo(b)}<p>© ${new Date().getFullYear()} ${name(b)}</p></div><p>${loan ? "RBI registration no. here. Registered office address line, City 000000. Loans are subject to approval." : `RBI, IRDAI, SEBI or AMFI registration no. here. Registered office address line, City 000000. ${calc ? "Loans are subject to approval. " : ""}All products are subject to their own terms.`} Rates and charges shown are samples and must be replaced with your approved figures.</p></footer></div>`;
    },
    init(root) {
      const $ = (s) => root.querySelector(s), $$ = (s) => root.querySelectorAll(s);
      const menu = $(".finance-menu");
      menu.addEventListener("click", (ev) => { if (ev.target.closest("a")) menu.open = false; });
      const need = $("[data-need-field]");
      $$("[data-need]").forEach((a) => a.addEventListener("click", () => (need.value = a.dataset.need)));

      const inputs = Object.fromEntries([...$$("[data-in]")].map((i) => [i.dataset.in, i]));
      if (inputs.amount) {
        const draw = () => {
          const P = lakhs[inputs.amount.value] * 1e5, rate = +inputs.rate.value, years = terms[inputs.term.value];
          const r = rate / 1200, n = years * 12, emi = (P * r * (1 + r) ** n) / ((1 + r) ** n - 1);
          const text = { amount: rupees(P), rate: `${+rate.toFixed(1)}%`, term: `${years} ${years === 1 ? "year" : "years"}` };
          for (const k in inputs) {
            const i = inputs[k];
            $(`[data-out="${k}"]`).textContent = text[k];
            i.setAttribute("aria-valuetext", text[k]);
            i.style.setProperty("--p", (i.value - i.min) / (i.max - i.min));
          }
          const out = $("[data-emi]");
          out.textContent = rupees(emi);
          out.style.setProperty("--n", Math.min(104, 728 / out.textContent.length));
          $("[data-total]").textContent = rupees(emi * n);
          $("[data-interest]").textContent = rupees(emi * n - P);
        };
        Object.values(inputs).forEach((i) => i.addEventListener("input", draw));
        draw();
        $("[data-use]").addEventListener("click", () => { const a = $("[data-amount]"); if (a) a.value = $('[data-out="amount"]').textContent; });
      }
      $$("[data-pick]").forEach((r) => r.addEventListener("change", () => {
        $(`[data-show="${r.dataset.pick}"]`).textContent = r.value;
        (r.dataset.pick === "need" ? need : $("[data-time-field]")).value = r.value;
      }));
    },
  });
})();
