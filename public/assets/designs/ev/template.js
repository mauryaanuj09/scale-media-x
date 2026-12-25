/* Electric Vehicles. Figma 7:516 */
(() => {
  const e = Templates.escape, D = "/assets/designs/ev/";
  const lum = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

  const name = (b) => `<span data-name>${e(b.name)}</span>`;
  const logo = (b) => `<a class="ev-logo" href="#top">${b.logo ? `<img src="${e(b.logo)}" alt="${e(b.name)}">` : `<i class="ev-mark" aria-hidden="true"></i>${name(b)}`}</a>`;
  const tel = (b) => `tel:${e(b.contact.replace(/[^\d+]/g, ""))}`;
  const spec = ([n, t]) => `<div class="ev-spec"><strong>${n}</strong><span>${t}</span></div>`;
  const note = ([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`;
  const tick = (t) => `<li><i class="ev-check" aria-hidden="true"></i>${t}</li>`;
  const input = (label, attrs) => `<label class="ev-field"><span>${label}</span><input ${attrs}></label>`;
  const select = (label, n, list, chosen = 0) => `<label class="ev-field"><span>${label}</span><select name="${n}">${list.map((x, i) => `<option${i === chosen ? " selected" : ""}>${e(x)}</option>`).join("")}</select></label>`;

  // Text about the sample's own scooter, and the version for a visitor's own offers.
  const copy = {
    sample: {
      cta: "Book a test ride", second: ["From ₹1,24,900", "models"],
      nav: [["Models", "models"], ["Range", "range"], ["Savings", "savings"], ["Dealers", "dealers"]],
      specs: [["165 km", "certified range"], ["2.9 s", "0 to 40 km/h"], ["95 km/h", "top speed"], ["45 min", "0 to 80% fast charge"]],
      notes: [["LED blade light", "Lights up 40 m of road, visible in full sun."], ["Under-seat 34 litres", "Fits a full-face helmet and a bag."], ["Regenerative braking", "Adds up to 12 km back in city traffic."], ["IP67 battery", "Tested through half a metre of water."]],
      saver: "the V1 saves", ride: "Knows the way. And the nearest charger.",
      ticks: ["Turn-by-turn navigation on the display", "Theft alert and remote lock on your phone", "Software updates over the air", "Live battery health report"],
      quote: "“I test-rode it for ten minutes and cancelled my petrol scooter booking the same evening.”", who: "Karan Malhotra, V1 Plus owner, Pune",
      form: "Ride it before you decide", formText: "Free 20-minute test ride at your home or nearest showroom.", submit: "Book my test ride", small: "Carry a valid driving licence. Helmet provided.",
      foot: "Range and speed vary with load, road and riding style.",
    },
    own: {
      cta: "Book a visit", second: ["See what we offer", "models"],
      nav: [["What we offer", "models"], ["Why electric", "range"], ["Savings", "savings"], ["Dealers", "dealers"]],
      specs: [["₹0", "spent on petrol"], ["0 g", "tailpipe smoke"], ["Overnight", "charging at home"], ["No gears", "to change in traffic"]],
      notes: [["Instant pull", "Full torque from the moment you move."], ["Fewer moving parts", "No engine oil, no spark plugs, less to service."], ["Regenerative braking", "Puts energy back in the battery as you slow down."], ["Charge at home", "Plug in at night, leave with a full battery."]],
      saver: "an electric scooter saves", ride: "Less noise. Less fuss. More road.",
      ticks: ["Clear advice before you choose", "Help with charging at home or at work", "Quiet in traffic and late at night", "One number to call when you need us"],
      quote: "“I took one ride and cancelled my petrol scooter booking the same evening.”", who: "Karan Malhotra, customer, Pune",
      form: "See it before you decide", formText: "Tell us what you need and we will find a time that suits you.", submit: "Book my visit", small: "We call you back to confirm the time.",
      foot: "Running cost varies with load, road and riding style.",
    },
  };

  const cells = (label, list) => `<div role="row"><span role="rowheader">${label}</span>${list.map((x) => `<span role="cell">${x}</span>`).join("")}</div>`;
  const lines = ["Ask for the current price and delivery time.", "See it in person before you choose.", "Clear terms, explained before you pay.", "Help from our team at every step.", "Tell us how far you travel each day.", "Ask us what fits your budget."];
  const models = (b) => !b.ownServices
    ? `<h2>Pick your V1</h2>
      <div class="ev-table" role="table" aria-label="V1 models compared">
        <div role="row"><span role="columnheader"><span class="ev-sr">Specification</span></span><span role="columnheader">V1 City</span><span role="columnheader">V1 Plus</span><span role="columnheader">V1 Max</span></div>
        ${cells("Certified range", ["110 km", "165 km", "210 km"])}${cells("Top speed", ["75 km/h", "95 km/h", "110 km/h"])}${cells("Fast charge to 80%", ["60 min", "45 min", "45 min"])}${cells("Battery warranty", ["5 years", "8 years", "8 years"])}${cells("Ex-showroom price", ["₹99,900", "₹1,24,900", "₹1,54,900"])}
      </div>
      <div class="ev-ctas"><a class="ev-btn" href="#ev-visit">Book a test ride</a><a class="ev-btn ev-line" href="#ev-range">Compare all specs</a></div>`
    : `<h2>Pick what moves you</h2>
      <ul class="ev-offers ev-n${b.services.length}">${b.services.map((s, i) => `<li><a href="#ev-visit" data-pick="${i}"><h3>${e(s)}</h3><p>${lines[i % lines.length]}</p><span>Ask about this</span></a></li>`).join("")}</ul>`;

  Templates.add("ev", {
    design: true, label: "Electric Vehicles", sample: "Voltreon", accent: "#5cf23e",
    fonts: "family=Saira:wght@400..700",
    cover: `${D}hero.webp`,
    services: ["V1 City", "V1 Plus", "V1 Max"],
    render(b) {
      const c = b.ownServices ? copy.own : copy.sample;
      const nav = c.nav.map(([t, id]) => `<a href="#ev-${id}">${t}</a>`).join("");
      const h1 = b.headline ? e(b.headline) : b.ownServices ? "Go quiet.<br>Go electric.<br>Go further." : "Silent.<br>Until you<br>pass them.";
      const lead = b.ownServices ? `${name(b)}. Electric mobility made simple, from the first question to the open road.` : `The ${name(b)} V1. 0 to 40 in 2.9 seconds, 165 km on one charge.`;
      return `
      <section class="ev-hero" id="top">
        <img class="ev-hero-photo${b.photo ? " ev-own-photo" : ""}" src="${b.photo ? e(b.photo) : `${D}hero.webp`}" alt="${b.photo ? "" : "Black electric scooter with lit light strips on a wet street at night"}" fetchpriority="high">
        <header class="ev-nav">${logo(b)}
          <nav class="ev-links" aria-label="Main">${nav}</nav>
          <div class="ev-side"><a class="ev-btn" href="#ev-visit">${c.cta}</a>
            <details class="ev-menu"><summary aria-label="Menu"><i></i></summary><nav aria-label="Menu">${nav}<a href="#ev-visit">${c.cta}</a>${b.own ? `<a href="${tel(b)}">${e(b.contact)}</a>` : ""}</nav></details></div>
        </header>
        <div class="ev-copy">
          <h1${b.headline.length > 34 ? ` class="ev-long"` : ""}>${h1}</h1>
          <p>${lead}</p>
          <div class="ev-ctas"><a class="ev-btn" href="#ev-visit">${c.cta}</a><a class="ev-btn ev-line" href="#ev-${c.second[1]}">${c.second[0]}</a></div>
        </div>
        <div class="ev-specs">${c.specs.map(spec).join("")}</div>
      </section>

      <section class="ev-design" id="ev-range">
        <img src="${D}side.webp" alt="Side view of a black electric scooter" loading="lazy">
        <ul>${c.notes.map(note).join("")}</ul>
      </section>

      <section class="ev-savings" id="ev-savings">
        <div><h2>₹0.22 a kilometre. Petrol costs you ₹2.30.</h2><p class="ev-lead">Ride 40 km a day and ${c.saver} about ₹30,000 a year on fuel alone.</p></div>
        <div class="ev-cost"><p>Fuel cost for 1,000 km</p>
          <div><span>Petrol scooter</span><span>₹2,300</span><i></i></div>
          <div class="ev-cost-on"><span>${b.ownServices ? "Electric scooter" : `${name(b)} V1`}</span><span>₹220</span><i></i></div></div>
      </section>

      <section class="ev-models" id="ev-models">${models(b)}</section>

      <section class="ev-ride">
        <img src="${D}dashboard.webp" alt="Handlebar display glowing at night" loading="lazy">
        <div><h2>${c.ride}</h2><ul>${c.ticks.map(tick).join("")}</ul></div>
      </section>

      <section class="ev-story"><figure><blockquote>${c.quote}</blockquote><figcaption>${c.who}</figcaption></figure></section>

      <section class="ev-dealer" id="ev-dealers">
        <img src="${D}showroom.webp" alt="Electric scooter showroom lit up in the evening" loading="lazy">
        <div><div><h2>Open a ${name(b)} showroom in your city</h2><p class="ev-lead">Investment from ₹25 lakh. Showroom design, staff training and service tools come from us.</p></div><a class="ev-btn" href="#ev-visit">Apply for dealership</a></div>
      </section>

      <section class="ev-visit" id="ev-visit">
        <div><h2>${c.form}</h2><p class="ev-lead">${c.formText}</p>
          ${b.own ? `<p class="ev-reach"><a href="${tel(b)}">${e(b.contact)}</a><a href="mailto:${e(b.email)}">${e(b.email)}</a></p>` : ""}</div>
        <form class="ev-form">
          ${input("Your name", `name="name" autocomplete="name" placeholder="Full name" required`)}
          ${input("Phone number", `name="phone" type="tel" autocomplete="tel" placeholder="+91" required`)}
          <div>${input("City", `name="city" autocomplete="address-level2" placeholder="Your city"`)}${b.ownServices ? select("Interested in", "offer", b.services) : select("Model", "offer", b.services, 1)}</div>
          ${select("Preferred day", "day", ["This Saturday", "This Sunday", "Any weekday"])}
          <button class="ev-btn" type="submit">${c.submit}</button>
          <p>${c.small}</p>
        </form>
      </section>

      <footer class="ev-foot">${logo(b)}<p>${c.foot}</p><p>© ${new Date().getFullYear()} ${name(b)}</p></footer>`;
    },

    init(root, b) {
      const css = (k, v) => root.style.setProperty(k, v), a = b.accent, seen = contrast(a, "#080908");
      const words = Math.max(...b.name.split(/\s+/).map((w) => w.length));
      css("--fit", Math.max(0.3, Math.min(1, 13 / b.name.length, 11 / words)).toFixed(3)); // the logo follows the name, also when a headline is set
      if (a.toLowerCase() === "#5cf23e") css("--on", "#061004");
      css("--glow", seen >= 4.5 ? a : "#f2f7f3"); // accent text and lines on black, only when readable
      if (seen < 2) css("--edge", "#9ba79f"); // a dark brand colour still gets a visible button

      root.addEventListener("click", (ev) => {
        const pick = ev.target.closest("[data-pick]");
        if (pick) root.querySelector('[name="offer"]').selectedIndex = +pick.dataset.pick;
        if (ev.target.closest(".ev-menu a")) root.querySelector(".ev-menu").open = false;
      });

      // The cost bars run out like a charge line when they come into view. They are fully drawn without this.
      if (root.closest(".is-live") && "IntersectionObserver" in window) {
        const io = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("ev-seen"); io.unobserve(x.target); } }), { threshold: 0.3 });
        root.querySelectorAll(".ev-cost, .ev-design").forEach((x) => io.observe(x));
      }
    },
  });
})();
