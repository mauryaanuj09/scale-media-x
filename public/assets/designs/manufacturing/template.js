/* Manufacturing (Ferrovik). Figma node 6:422. Capitals come from CSS, so names stay as typed. */
(() => {
  const e = Templates.escape;
  const dir = "/assets/designs/manufacturing/";
  const name = (b) => `<span data-name>${e(b.name)}</span>`;
  const brand = (b) => `<a class="manufacturing-brand" href="#manufacturing-top">${b.logo ? `<img class="manufacturing-logo" src="${e(b.logo)}" alt="">` : `<img class="manufacturing-mark" src="${dir}logo.svg" width="34" height="34" alt="">`}<span class="manufacturing-brand-name" data-name>${e(b.name)}</span></a>`;
  const btn = (text, to) => `<a class="manufacturing-btn" href="#manufacturing-${to}">${text}<i></i></a>`;
  const field = (label, attrs) => `<label><span>${label}</span><input ${attrs}></label>`;

  const products = [
    ["Gate and globe valves", [["Size range", "15 to 600 mm"], ["Pressure", "PN 10 to PN 40"], ["Body", "Cast steel, ductile iron"]]],
    ["Centrifugal pumps", [["Flow", "Up to 900 m³/h"], ["Motor", "1 to 150 HP, IE3"], ["Seal", "Mechanical, single"]]],
    ["Fittings and flanges", [["Grades", "SS 304, 316, CS"], ["Standard", "ASME, DIN, IS"], ["Finish", "Machined, serrated"]]],
  ];
  const general = [["Price list", "On request"], ["Samples", "On request"], ["Delivery date", "Confirmed per order"]];
  const words = ["", "One line.", "Two lines.", "Three lines.", "Four lines.", "Five lines.", "Six lines."];

  Templates.add("manufacturing", {
    design: true, label: "Manufacturing", sample: "Ferrovik", accent: "#ff5a1f",
    fonts: "family=Archivo:wght@400;600;700&family=Barlow+Condensed:wght@600;700;800",
    cover: "/assets/designs/manufacturing/hero.webp",
    services: products.map((p) => p[0]),
    render(b) {
      const own = b.ownServices, t = (design, other) => (own ? other : design);
      const title = b.headline ? e(b.headline) : t("Valves and pumps<br>that do not come back", "Built right<br>the first time");
      const size = b.headline ? Math.max(0.42, Math.min(1, 40 / b.headline.length)).toFixed(2) : 1;
      const tel = `tel:${e(b.contact.replace(/[^\d+]/g, ""))}`;
      const nav = [["Products", "products"], ["Plant and quality", "plant"], ["Distributors", "distributors"], ["Contact", "contact"]].map(([l, to]) => `<a href="#manufacturing-${to}">${l}</a>`).join("");
      const specs = (rows) => `<dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
      // A visitor's own products get a machined-metal pattern, never a photo of somebody else's product.
      const cards = own
        ? b.services.map((s, i) => `<article><div class="manufacturing-plate manufacturing-p${i % 6}" aria-hidden="true"></div><div class="manufacturing-card"><h3>${e(s)}</h3>${specs(general)}</div></article>`)
        : products.map(([p, rows], i) => `<article><img src="${dir}product-${i + 1}.webp" width="1000" height="800" alt="" loading="lazy"><div class="manufacturing-card"><h3>${p}</h3>${specs(rows)}</div></article>`);
      const levels = [["Dealer", "₹3 lakh", "12 to 15%", "City or town"], ["District distributor", "₹10 lakh", "18 to 22%", "One district, exclusive"], ["State partner", "₹40 lakh", "24 to 28%", "Full state, exclusive"]];
      const states = [["Maharashtra", 11], ["Gujarat", 4], ["Rajasthan", 16], ["Madhya Pradesh", 21], ["Tamil Nadu", 9]];
      const steps = [["Send enquiry", "Fill the form. We call within one working day."], ["Visit the plant", t("See casting, machining and the test bay yourself.", "See production, checking and dispatch yourself.")], ["Sign agreement", "Territory, margin and credit terms in writing."], ["First dispatch", "Opening stock and marketing kit reach your godown."]];

      return `<header class="manufacturing-hero${b.photo ? " manufacturing-own-photo" : ""}" id="manufacturing-top"><img class="manufacturing-bg" src="${b.photo ? e(b.photo) : `${dir}${t("hero", "hero-general")}.webp`}" alt="">
        <div class="manufacturing-nav">${brand(b)}<nav class="manufacturing-links" aria-label="Main">${nav}</nav><a class="manufacturing-phone" href="${tel}"><img src="${dir}phone.svg" width="18" height="18" alt=""><span>${e(b.contact)}</span></a>
          <details class="manufacturing-menu"><summary aria-label="Menu"><i></i><i></i></summary><nav aria-label="Menu">${nav}</nav></details></div>
        <div class="manufacturing-copy"><h1 style="--hs:${size}">${title}</h1>
          <div class="manufacturing-row"><p class="manufacturing-lead">${t("Cast, machined and pressure-tested in our own plant.", "Made and checked in our own plant.")} Now opening distributorships in 14 states.</p>
            <div class="manufacturing-ctas">${btn("Become a distributor", "contact")}<a class="manufacturing-btn manufacturing-btn-2" href="#manufacturing-products">${t("Download catalogue", "See our products")}</a></div></div></div>
        <ul class="manufacturing-numbers">${[["32 years", t("in industrial castings", "in manufacturing")], ["1.2 lakh", "units shipped a year"], ["0.3%", "field return rate"], ["48 hours", t("dispatch on stocked sizes", "dispatch on stocked items")]].map(([n, l]) => `<li><b>${n}</b>${l}</li>`).join("")}</ul></header>
      <section class="manufacturing-sec" id="manufacturing-products"><div class="manufacturing-head"><h2>${t("Three lines.<br>240 stocked sizes.", `${words[b.services.length] || "Every line."}<br>One standard.`)}</h2><p class="manufacturing-lead">${t("Every unit carries a serial number you can trace back to its melt and test report.", "Every order is checked and recorded before it leaves our plant.")}</p></div>
        <div class="manufacturing-products manufacturing-n${cards.length}">${cards.join("")}</div></section>
      <section class="manufacturing-sec manufacturing-dark" id="manufacturing-distributors"><div class="manufacturing-head"><h2>${b.own ? `The maths of a distributorship with ${name(b)}` : `The maths of a ${name(b)} distributorship`}</h2><p class="manufacturing-lead">Three levels, one written agreement, protected territory from day one.</p></div>
        <table><thead><tr>${["Level", "Opening stock", "Trade margin", "Territory"].map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
          <tbody>${levels.map(([l, s, m, a]) => `<tr><th scope="row">${l}</th><td data-label="Opening stock">${s}</td><td data-label="Trade margin">${m}</td><td data-label="Territory">${a}</td></tr>`).join("")}</tbody></table>
        <ul class="manufacturing-support">${[["Sales support", "A field engineer for joint visits to large buyers."], ["Marketing kit", "Catalogue, samples, counter display and price lists."], ["Credit terms", "30-day credit after the first three orders."]].map(([h, d]) => `<li><h3>${h}</h3><p>${d}</p></li>`).join("")}</ul></section>
      <section class="manufacturing-sec manufacturing-open"><div><h2>Is your district still open?</h2><p class="manufacturing-lead">We appoint one distributor per district. When it is taken, it is taken.</p>${btn("Check my district", "contact")}</div>
        <ul>${states.map(([s, n]) => `<li><h3>${s}</h3><span>${n} districts</span><b${n < 5 ? ' class="manufacturing-few"' : ""}>${n < 5 ? "Few left" : "Open"}</b></li>`).join("")}</ul></section>
      <section class="manufacturing-sec manufacturing-plant" id="manufacturing-plant"><h2>From enquiry to first dispatch in 21 days</h2>
        <ol>${steps.map(([h, d], i) => `<li><b>${i + 1}</b><h3>${h}</h3><p>${d}</p></li>`).join("")}</ol></section>
      <figure class="manufacturing-quote"><blockquote>${t("“In six years I have sent back four valves.", "“In six years I have sent back four pieces.")} My customers ask for ${name(b)} by name now.”</blockquote><figcaption><b>Mahesh Patel</b>District distributor, Rajkot</figcaption></figure>
      <section class="manufacturing-claim" id="manufacturing-contact"><div class="manufacturing-claim-copy"><h2>Claim your district</h2><p class="manufacturing-lead">Share your details and we will send the price list, margin sheet and agreement draft.</p></div>
        <form>${field("Your name", 'type="text" name="name" autocomplete="name" placeholder="Full name" required')}${field("Phone", 'type="tel" name="phone" autocomplete="tel" placeholder="+91" required')}${field("Firm name", 'type="text" name="firm" autocomplete="organization" placeholder="Company or shop"')}${field("District", 'type="text" name="district" placeholder="City, state"')}
          ${own ? `<label><span>Interested in</span><select name="product">${b.services.map((s) => `<option>${e(s)}</option>`).join("")}</select></label>` : field("Current business", 'type="text" name="business" placeholder="e.g. hardware trade"')}${field("Planned investment", 'type="text" name="investment" placeholder="₹3 lakh to ₹40 lakh"')}
          <button class="manufacturing-btn" type="submit">Send enquiry<i></i></button></form></section>
      <footer class="manufacturing-foot">${brand(b)}<p>${b.own ? `<a href="${tel}">${e(b.contact)}</a><a href="mailto:${e(b.email)}">${e(b.email)}</a>` : "Plant address line, City 000000. GSTIN here"}</p><p>© ${new Date().getFullYear()} ${name(b)}</p></footer>`;
    },
    init(root) {
      const menu = root.querySelector(".manufacturing-menu");
      menu.addEventListener("click", (ev) => { if (ev.target.closest("a")) menu.open = false; });
    },
  });
})();