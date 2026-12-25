/* FMCG & Food. Figma 7:337
   The product photos have the sample brand printed on the packs, so visitors get packs drawn in CSS with their own name. */
(() => {
  const e = Templates.escape, D = "/assets/designs/fmcg/";
  const lum = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

  const own = (b) => b.own || !!b.logo;
  const name = (b) => `<span data-name>${e(b.name)}</span>`;
  const logo = (b) => `<a class="fmcg-logo${b.logo ? " fmcg-logo-own" : ""}" href="#top">${b.logo ? `<img src="${e(b.logo)}" alt="${e(b.name)}">` : name(b)}</a>`;
  const tel = (b) => `tel:${e(b.contact.replace(/[^\d+]/g, ""))}`;
  const field = (label, attrs) => `<label class="fmcg-field"><span>${label}</span><input ${attrs}></label>`;
  const longest = (s) => Math.max(...s.split(/\s+/).map((w) => [...w].length));
  const size = (s, word, all) => Math.max(0.3, Math.min(1, word / longest(s), all / [...s].length)).toFixed(3);

  const pack = (b, s, look) => `<div class="fmcg-pack fmcg-pack-${look}"><div class="fmcg-bag"><i class="fmcg-rays"></i><i class="fmcg-star"></i><b>${name(b)}</b>${s ? `<span class="fmcg-what" style="--t:${size(s, 9, 22)}">${e(s)}</span>` : ""}<i class="fmcg-foil"></i></div></div>`;
  const looks = ["yellow", "green", "accent", "dark", "cream"];
  const spice = (n, w, h) => `<img class="fmcg-spice fmcg-${n}" src="${D}${n}.webp" alt="" width="${w}" height="${h}">`;

  // Loose spices only suit a business that sells them.
  const spicy = (b) => /masala|spice|mirch|chill?i|haldi|turmeric|pepper|jeera|cumin|dhaniya|coriander|garam|cinnamon|cardamom|elaichi/i.test(`${b.name} ${b.services.join(" ")}`);

  const hero = (b) => b.photo
    ? `<div class="fmcg-range fmcg-own-photo"><img src="${e(b.photo)}" alt=""></div>`
    : own(b)
      ? `<div class="fmcg-shelf" aria-hidden="true"><div class="fmcg-row">${looks.map((l, i) => pack(b, b.services[i % b.services.length], ["dark", "yellow", "green", "cream", "orange"][i])).join("")}</div>
          ${!spicy(b) ? "" : `${spice("bay", 400, 350)}${spice("chilli", 440, 300)}${spice("turmeric", 230, 240)}${spice("leaf", 260, 310)}${spice("cardamom", 125, 90)}${spice("cinnamon", 395, 190)}${spice("powder", 250, 235)}${spice("pepper", 250, 210)}`}</div>`
      : `<div class="fmcg-range"><img src="${D}hero.webp" alt="Five packs of ground spice with chillies, turmeric and pepper around them" fetchpriority="high"></div>`;

  const card = (look, art, title, text) => `<article class="fmcg-card fmcg-on-${look}"><div class="fmcg-art">${art}</div><div class="fmcg-text"><h3 style="--t:${size(title, 8.5, 20)}">${e(title)}</h3><p>${text}</p></div></article>`;
  const lines = ["Fresh stock on every delivery", "Packed for shops of every size", "Made to move off the shelf", "Ask for the current price list", "Steady supply through the year", "Sample packs for new dealers"];
  const sample = [["yellow", "masala", "38 whole and ground spices", "Red pouch of chilli powder"], ["green", "namkeen", "22 snacks, ₹5 to ₹200 packs", "Yellow pouch of namkeen"], ["accent", "ghee", "Cow and buffalo, 200 ml to 5 litres", "Glass jar of ghee with a spoon"]];
  const onCard = { yellow: "accent", green: "yellow", accent: "cream", dark: "yellow" };
  const cards = (b) => {
    const n = b.services.length;
    return `<div class="fmcg-cards fmcg-n${n}">${b.services.map((s, i) => {
      const look = looks[(n === 1 ? 1 : i) % 4], x = sample[i];
      const art = !own(b) ? `<img src="${D}${x[1]}.webp" alt="${x[3]}" loading="lazy">` : pack(b, "", onCard[look]);
      return card(look, art, s, b.ownServices ? lines[i] : x[2]);
    }).join("")}</div>`;
  };
  const count = ["", "One range.", "Two ranges.", "Three ranges.", "Four ranges.", "Five ranges.", "Six ranges."];

  const nav = `<a href="#fmcg-range">Our range</a><a href="#fmcg-margins">Dealer margins</a><a href="#fmcg-coverage">Coverage</a>`;
  const ticker = ["60+ products", "18 states", "40,000 shops", "No expiry loss", "Weekly delivery"].map((t) => `<span>${t}</span><i class="fmcg-star"></i>`).join("");
  const earn = (look, n, t, p) => `<div class="fmcg-earn fmcg-on-${look}"><strong>${n}</strong><h3>${t}</h3><p>${p}</p></div>`;
  const step = (n, t, p) => `<li><strong>${n}</strong><h3>${t}</h3><p>${p}</p></li>`;
  const tick = (t) => `<li><i class="fmcg-check"></i>${t}</li>`;

  Templates.add("fmcg", {
    design: true, label: "FMCG & Food", sample: "Rasovia", accent: "#ca0b12",
    fonts: "family=Anton&family=DM+Sans:wght@400..700",
    cover: `${D}hero.webp`,
    services: ["Masala", "Namkeen", "Ghee"],
    render: (b) => `
      <section class="fmcg-hero${own(b) && !b.photo ? " fmcg-hero-own" : ""}" id="top">
        ${hero(b)}
        <header class="fmcg-nav">
          <nav class="fmcg-links" aria-label="Main">${nav}</nav>
          ${logo(b)}
          <div class="fmcg-side"><a class="fmcg-tel" href="${tel(b)}">${e(b.contact)}</a><a class="fmcg-btn" href="#fmcg-join">Become a dealer</a>
            <details class="fmcg-menu"><summary aria-label="Menu"><i></i></summary><nav aria-label="Menu">${nav}<a href="#fmcg-join">Become a dealer</a><a href="${tel(b)}">${e(b.contact)}</a></nav></details></div>
        </header>
        <div class="fmcg-copy">
          <h1${b.headline ? ` style="--t:${size(b.headline, 13, 30)}"` : ""}>${b.headline ? e(b.headline) : "The shelf that sells itself"}</h1>
          <p>${b.ownServices ? "Products that customers ask for by name. Dealerships now open across India." : "Masala, namkeen and ghee that customers ask for by name. Dealerships now open across India."}</p>
        </div>
      </section>

      <section class="fmcg-ticker" id="fmcg-coverage"><div class="fmcg-track"><div>${ticker}</div><div aria-hidden="true">${ticker}</div><div aria-hidden="true">${ticker}</div></div></section>

      <section class="fmcg-ranges" id="fmcg-range">
        <div class="fmcg-head"><h2>${count[b.services.length]}<br>One delivery van.</h2><p class="fmcg-lead">${b.ownServices ? "Fast movers for every shop, delivered to your door." : "Fast movers for every kirana, from ₹5 sachets to 1 kg family packs."}</p></div>
        ${cards(b)}
      </section>

      <section class="fmcg-margins" id="fmcg-margins">
        <h2>What a ${name(b)} dealer earns</h2>
        <div>${earn("cream", "8–12%", "Dealer margin", "On every invoice, plus quarterly schemes.")}${earn("yellow", "₹2 lakh", "Starting stock", "Exchanged free if a product does not move in 60 days.")}${earn("dark", "7 days", "Stock refill", "Weekly van from the nearest depot to your godown.")}</div>
      </section>

      <section class="fmcg-support">
        <img src="${D}warehouse.webp" alt="Warehouse with stacked cartons and a delivery van at the gate" loading="lazy">
        <div><h2>You sell. We do the heavy lifting.</h2>
          <ul>${tick("Company salesman books orders in your area")}${tick("Shop boards, racks and danglers at no cost")}${tick("Local TV and social media campaigns")}${tick("Damaged and expired stock replaced")}</ul></div>
      </section>

      <section class="fmcg-steps">
        <h2>Start selling in 10 days</h2>
        <ol>${step(1, "Register your firm", "GST number, shop photo and the area you want to cover.")}${step(2, "Area manager visits", "Territory, margin and credit agreed in person.")}${step(3, "Stock arrives", "First order delivered with racks and launch material.")}</ol>
      </section>

      <section class="fmcg-story"><figure><blockquote>“I started with one tempo. Two years later I have four.”</blockquote><figcaption>Santosh Yadav, ${name(b)} dealer, Kanpur</figcaption></figure></section>

      <section class="fmcg-join" id="fmcg-join">
        <div><h2>Your area is waiting</h2><p class="fmcg-lead">One dealer per area. Register now and our area manager will call within 24 hours.</p>
          ${own(b) ? `<p class="fmcg-reach"><a href="${tel(b)}">${e(b.contact)}</a><a href="mailto:${e(b.email)}">${e(b.email)}</a></p>` : ""}</div>
        <form class="fmcg-form">
          <h3>Dealer registration</h3>
          <div>${field("Your name", `name="name" autocomplete="name" placeholder="Full name" required`)}${field("Phone", `name="phone" type="tel" autocomplete="tel" placeholder="+91" required`)}</div>
          <div>${field("City", `name="city" autocomplete="address-level2" placeholder="City or town"`)}${field("PIN code", `name="pin" inputmode="numeric" autocomplete="postal-code" placeholder="000000"`)}</div>
          ${field("Current business", `name="business" placeholder="e.g. kirana wholesale"`)}
          ${field("GST number (optional)", `name="gst" maxlength="15" placeholder="15 digits"`)}
          <button class="fmcg-btn fmcg-red" type="submit">Register as a dealer</button>
        </form>
      </section>

      <footer class="fmcg-foot">${logo(b)}<p>FSSAI licence no. here. Office address line, City 000000</p><p>© ${new Date().getFullYear()} ${name(b)}</p></footer>`,

    init(root, b) {
      const css = (k, v) => root.style.setProperty(k, v), a = b.accent;
      // Logo and pack text follow the name, also when a headline is set.
      const words = Math.max(...b.name.split(/\s+/).map((w) => w.length));
      css("--fit", Math.max(0.3, Math.min(1, 13 / b.name.length, 11 / words)).toFixed(3));
      css("--fitw", Math.max(0.4, Math.min(1, 26 / b.name.length, 8 / words)).toFixed(3));
      if (a.toLowerCase() === "#ca0b12") css("--on", "#fff1d6");
      // Large accent-coloured text falls back to the dark ink when the colour is too light to read.
      const dark = "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * 0.69).toString(16).padStart(2, "0")).join("");
      css("--od", contrast(dark, "#fff1d6") >= contrast(dark, "#2b0a07") ? "#fff1d6" : "#2b0a07"); // text on the darker shade
      css("--ac", contrast(a, "#fff1d6") >= 3 ? a : "#2b0a07"); // on cream
      css("--ay", contrast(a, "#f2b214") >= 3 ? a : "#2b0a07"); // on yellow
      root.addEventListener("click", (ev) => { if (ev.target.closest(".fmcg-menu a")) root.querySelector(".fmcg-menu").open = false; });
    },
  });
})();
