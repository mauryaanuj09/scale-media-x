/* Solar & Energy. Figma 7:82 */
(() => {
  const e = Templates.escape, D = "/assets/designs/solar/";
  const lum = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

  const name = (b) => `<span data-name>${e(b.name)}</span>`;
  const logo = (b) => `<a class="solar-logo" href="#top">${b.logo ? `<img class="solar-logo-own" src="${e(b.logo)}" alt="${e(b.name)}">` : `<img src="${D}logo.svg" alt="" width="36" height="36">${name(b)}`}</a>`;
  const tel = (b) => `tel:${e(b.contact.replace(/[^\d+]/g, ""))}`;
  const arrow = `<i class="solar-arrow" aria-hidden="true"></i>`;
  const field = (label, attrs) => `<label class="solar-field"><span>${label}</span><input ${attrs}></label>`;
  const step = (day, title, text) => `<li class="solar-step"><i aria-hidden="true"></i><p class="solar-day">${day}</p><h3>${title}</h3><p>${text}</p></li>`;
  const stat = (n, t) => `<div class="solar-stat"><strong>${n}</strong><span>${t}</span></div>`;
  const faq = (q, a, open) => `<details class="solar-faq"${open ? " open" : ""}><summary><h3>${q}</h3><i aria-hidden="true"></i></summary><p>${a}</p></details>`;
  const bar = (v, h, t, on) => `<div class="solar-bar${on ? " solar-bar-on" : ""}"><strong>${v}</strong><i style="--h:${h}"></i><span>${t}</span></div>`;

  // Cards: the first ones carry photos, later ones are colour panels with the sun from the logo.
  const photos = ["install.webp", "factory.webp"];
  const lines = ["Planned around your roof, your bill and your budget.", "One team from the first visit to switch-on.", "A clear written quote before any work starts.", "Quality parts, fitted and tested properly.", "Support that stays after the job is done.", "Ask us what suits your site best."];
  const work = (b) => !b.ownServices
    ? `<h2>From 3 kW homes to 3 MW factories</h2>
      <div class="solar-cards solar-n2">
        <article class="solar-card"><img src="${D}install.webp" alt="Engineer fixing a solar panel to a roof rail" loading="lazy"><h3>Homes</h3><p>Bungalows, row houses and farmhouses.</p><p class="solar-size">3 to 10 kW</p></article>
        <article class="solar-card"><img src="${D}factory.webp" alt="Factory roof covered with solar panels" loading="lazy"><h3>Factories and warehouses</h3><p>Cut daytime power cost and lock the rate for 25 years.</p><p class="solar-size">100 kW to 3 MW</p></article>
      </div>`
    : `<h2>Solar, handled from start to finish</h2>
      <div class="solar-cards solar-n${b.services.length}">${b.services.map((s, i) => `<article class="solar-card${photos[i] ? "" : ` solar-plain solar-plain-${i % 3}`}">${photos[i] ? `<img src="${D}${photos[i]}" alt="" loading="lazy">` : `<i class="solar-sun" aria-hidden="true"></i>`}<h3>${e(s)}</h3><p>${lines[i % lines.length]}</p></article>`).join("")}</div>`;

  const links = (b) => b.ownServices
    ? [["Services", "work"], ["Savings", "calc"], ["Subsidy", "subsidy"], ["Process", "process"], ["Questions", "faq"]]
    : [["Homes", "work", "home"], ["Societies", "calc", "society"], ["Factories", "calc", "factory"], ["Subsidy", "subsidy"], ["Projects", "work"]];
  const nav = (b) => links(b).map(([t, id, kind]) => `<a href="#solar-${id}"${kind ? ` data-kind="${kind}"` : ""}>${t}</a>`).join("");

  // Savings model. Home at its starting position gives the figures in the design.
  const kinds = {
    home: { bill: [2000, 12000, 500, 6000], roof: [100, 900, 50, 500], step: 0.5, cost: 60000, subsidy: (k) => Math.min(78000, Math.min(k, 2) * 30000 + Math.max(0, k - 2) * 18000) },
    society: { bill: [20000, 120000, 5000, 60000], roof: [1000, 9000, 500, 5000], step: 1, cost: 55000, subsidy: (k) => k * 18000 },
    factory: { bill: [100000, 600000, 10000, 300000], roof: [5000, 45000, 1000, 25000], step: 5, cost: 48000, subsidy: () => 0 },
  };
  const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const short = (n) => {
    const f = (v) => (v >= 100 ? Math.round(v) : Math.round(v * 10) / 10);
    return n >= 1e7 ? `₹${Math.round(n / 1e5) / 100} crore` : n >= 1e5 ? `₹${f(n / 1e5)} lakh` : inr(n);
  };
  const savings = (kind, bill, roof) => {
    const k = kinds[kind];
    const kw = Math.max(k.step, Math.floor(Math.min(roof / 100, bill / 1200) / k.step) * k.step); // 100 sq ft per kW; 1 kW covers about ₹1,200 a month
    const year = kw * 11600, cost = kw * k.cost - k.subsidy(kw);
    return { kw, year, cost, years: Math.ceil(cost / year), total: year * 25 };
  };

  Templates.add("solar", {
    design: true, label: "Solar & Energy", sample: "Suryom", accent: "#ffc21a",
    fonts: "family=Outfit:wght@500;600&family=DM+Sans:wght@400..700",
    cover: `${D}hero.webp`,
    services: ["Homes", "Factories and warehouses"],
    render: (b) => `
      <section class="solar-hero" id="top">
        <img class="solar-hero-photo" src="${b.photo ? e(b.photo) : `${D}hero.webp`}" alt="${b.photo ? "" : "House with solar panels on the roof at sunrise"}" fetchpriority="high">
        <header class="solar-nav">${logo(b)}
          <nav class="solar-links" aria-label="Main">${nav(b)}</nav>
          <a class="solar-btn solar-white solar-call" href="${tel(b)}">${e(b.contact)}</a>
          <details class="solar-menu"><summary aria-label="Menu"><i></i></summary><nav aria-label="Menu">${nav(b)}<a href="${tel(b)}">${e(b.contact)}</a></nav></details>
        </header>
        <div class="solar-copy">
          <h1>${b.headline ? e(b.headline) : "Let the roof pay the electricity bill"}</h1>
          <p>${name(b)} ${b.ownServices ? "helps homes, societies and businesses switch to solar power, with clear advice at every step." : "designs, installs and looks after rooftop solar for homes, societies and factories. Subsidy paperwork included."}</p>
          <div class="solar-ctas"><a class="solar-btn" href="#solar-visit">Get a free site visit ${arrow}</a><a class="solar-btn solar-white" href="#solar-calc">Calculate my savings</a></div>
        </div>
      </section>

      <section class="solar-calcwrap" id="solar-calc">
        <div class="solar-calc">
          <div class="solar-inputs">
            <h2>What would you save?</h2>
            <label class="solar-range"><span>Monthly electricity bill</span><output data-out="bill">₹6,000</output><input type="range" aria-label="Monthly electricity bill" data-in="bill" min="2000" max="12000" step="500" value="6000"></label>
            <label class="solar-range"><span>Free roof area</span><output data-out="roof">500 sq ft</output><input type="range" aria-label="Free roof area" data-in="roof" min="100" max="900" step="50" value="500"></label>
            <div class="solar-tabs" role="group" aria-label="Type of building"><button type="button" data-tab="home" aria-pressed="true">Home</button><button type="button" data-tab="society" aria-pressed="false">Society</button><button type="button" data-tab="factory" aria-pressed="false">Factory</button></div>
          </div>
          <div class="solar-result" aria-live="polite">
            <p class="solar-strong">You save every year</p>
            <p class="solar-big" data-out="year">₹58,000</p>
            <dl><div><dt>System size</dt><dd data-out="kw">5 kW</dd></div><div><dt data-out="costlabel">Cost after subsidy</dt><dd data-out="cost">₹2.2 lakh</dd></div><div><dt>Pays for itself in</dt><dd data-out="years">under 4 years</dd></div><div><dt>Saved over 25 years</dt><dd data-out="total">₹14.5 lakh</dd></div></dl>
          </div>
        </div>
      </section>

      <section class="solar-before">
        <div><h2>Same house. Same ACs. Smaller bill.</h2><p class="solar-lead">By day the panels run your home and send the extra units to the grid. At night you draw them back, so you pay only for the difference.</p></div>
        <div class="solar-bars"><div>${bar("₹7,400", 330, "May, before")}${bar("₹1,150", 100, "May, after", 1)}</div><div>${bar("₹5,200", 230, "Oct, before")}${bar("₹480", 42, "Oct, after", 1)}</div></div>
      </section>

      <section class="solar-work" id="solar-work">${work(b)}</section>

      <section class="solar-subsidy" id="solar-subsidy">
        <div><p class="solar-strong">Government subsidy for homes</p><h2>₹78,000 back</h2></div>
        <div><p class="solar-lead">Under PM Surya Ghar, homes installing 3 kW or more can claim up to ₹78,000. We file it, follow up, and the money comes to your bank account.</p><a class="solar-btn solar-white" href="#solar-visit">Check if I qualify</a></div>
      </section>

      <section class="solar-process" id="solar-process">
        <h2>Switched on in 30 days</h2>
        <ol>${step("Day 1", "Free site visit", "We measure shade, roof strength and your past bills.")}${step("Day 4", "3D design and quote", "One fixed price, with panel and inverter brands named.")}${step("Day 12", "Installation", "Two to three days of work. No water leakage, guaranteed.")}${step("Day 30", "Net meter and switch-on", "Approvals done. Track every unit on your phone.")}</ol>
      </section>

      <section class="solar-stats">${stat("25 years", "panel performance warranty")}${stat("10 years", "inverter warranty")}${stat("5 years", "free cleaning and service")}${stat("4,200+", "rooftops already running")}</section>

      <section class="solar-review" id="solar-faq">
        <figure><blockquote>“My May bill was ₹1,150. I called the electricity office to ask if the meter was broken.”</blockquote><figcaption><b>Sanjay Kulkarni</b>5 kW home system, Nashik</figcaption></figure>
        <div>${faq("Does it work in the monsoon?", "Yes, at a lower output. The yearly saving already accounts for cloudy months.", 1)}${faq("Can I pay in instalments?", "Yes. Many customers pay an EMI close to their old electricity bill.", 1)}${faq("Will it damage my roof?", "No drilling through waterproofing. We give a written leakage guarantee.", 1)}</div>
      </section>

      <section class="solar-visit" id="solar-visit">
        <img src="${D}factory.webp" alt="" loading="lazy">
        <div><h2>Book your free site visit</h2><p class="solar-lead">An engineer comes ${b.ownServices ? "to you" : "home"}, checks the roof and leaves you with a written estimate. No advance.</p>
          ${b.own ? `<p class="solar-reach"><a href="${tel(b)}">${e(b.contact)}</a><a href="mailto:${e(b.email)}">${e(b.email)}</a></p>` : ""}</div>
        <form class="solar-form">
          ${field("Your name", `name="name" autocomplete="name" placeholder="Full name" required`)}
          ${field("Phone number", `name="phone" type="tel" autocomplete="tel" placeholder="+91" required`)}
          <div>${field("PIN code", `name="pin" inputmode="numeric" autocomplete="postal-code" placeholder="000000"`)}${field("Monthly bill", `name="bill" inputmode="numeric" placeholder="₹"`)}</div>
          <button class="solar-btn" type="submit">Book free site visit ${arrow}</button>
          <p>We call within 2 hours, 9 am to 7 pm.</p>
        </form>
      </section>

      <footer class="solar-foot">${logo(b)}<p>Office address line, City 000000</p><p>© ${new Date().getFullYear()} ${name(b)}</p></footer>`,

    init(root, b) {
      const css = (k, v) => root.style.setProperty(k, v);
      // Logo text sizes follow the name, also when a headline is set.
      const words = Math.max(...b.name.split(/\s+/).map((w) => w.length));
      css("--fit", Math.max(0.3, Math.min(1, 13 / b.name.length, 11 / words)).toFixed(3));
      if (b.accent.toLowerCase() === "#ffc21a") css("--on", "#0a1b3d");
      css("--glow", contrast(b.accent, "#0a1b3d") >= 4.5 ? b.accent : "#ffffff"); // accent text on navy, only when it is readable

      css("--mark", contrast(b.accent, "#0a1b3d") >= 2 ? b.accent : "#ffffff"); // slider fill and dots on navy

      const calc = root.querySelector(".solar-calc"), out = (k) => calc.querySelector(`[data-out="${k}"]`), input = (k) => calc.querySelector(`[data-in="${k}"]`);
      let kind = "home";
      const show = () => {
        const bill = +input("bill").value, roof = +input("roof").value, r = savings(kind, bill, roof);
        const t = { bill: inr(bill), roof: `${roof.toLocaleString("en-IN")} sq ft`, year: r.year >= 1e6 ? short(r.year) : inr(r.year), kw: `${r.kw} kW`, cost: short(r.cost), years: `under ${r.years} years`, total: short(r.total), costlabel: kind === "factory" ? "Project cost" : "Cost after subsidy" };
        for (const k in t) out(k).textContent = t[k];
        out("year").classList.toggle("solar-small", t.year.length > 8);
        for (const i of calc.querySelectorAll("input")) i.style.setProperty("--p", (i.value - i.min) / (i.max - i.min));
      };
      const pick = (k) => {
        kind = k;
        for (const n of ["bill", "roof"]) { const [min, max, step, value] = kinds[k][n]; Object.assign(input(n), { min, max, step }); input(n).value = value; }
        calc.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.tab === k));
        show();
      };
      calc.addEventListener("input", show);
      root.addEventListener("click", (ev) => {
        const tab = ev.target.closest("[data-tab]"), link = ev.target.closest(".solar-nav a");
        if (tab) pick(tab.dataset.tab);
        if (link?.dataset.kind) pick(link.dataset.kind);
        if (link) root.querySelector(".solar-menu").open = false;
      });
      show();

      // Bars and timeline animate when they scroll into view. They are fully drawn without this.
      if (root.closest(".is-live") && "IntersectionObserver" in window) {
        const io = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("solar-seen"); io.unobserve(x.target); } }), { threshold: 0.25 });
        root.querySelectorAll(".solar-bars, .solar-process ol").forEach((x) => io.observe(x));
      }
    },
  });
})();
