/* The template engine and the four small templates (cafe, gym, salon, real estate).
   All other designs are in assets/designs/<id>/ and register with Templates.add().
   Each one has a label, sample details and a render(b) function that returns HTML.
   b = { name, contact, email, logo, photo, headline, services, accent, own }. own = true when a visitor filled it in.
   To swap in your own template, replace the HTML in render() and its CSS in templates.css.
   Always wrap business details in e() so nobody can inject code through the form. */
(() => {
  const e = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const photo = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
  const img = (id, w, cls = "") => `<img class="${cls}" src="${photo(id, w)}" alt="" loading="lazy" decoding="async">`;

  // The visitor's own photo takes the place of the main photo.
  const hero = (b, id, w, cls = "") => (b.photo ? `<img class="${cls}" src="${e(b.photo)}" alt="">` : img(id, w, cls));
  const name = (b) => `<span data-name>${e(b.name)}</span>`;
  const brand = (b) => `<a class="tp-brand" href="#top">${b.logo ? `<img src="${e(b.logo)}" alt="">` : `<i data-initial>${e([...b.name][0])}</i>`}${name(b)}</a>`;
  const nav = (b, offer, cta) => `<header class="tp-nav">${brand(b)}<nav><a href="#offer">${offer}</a><a href="#about">About</a><a href="#visit">Contact</a></nav><a class="tp-btn" href="#visit">${cta}</a></header>`;
  const tel = (b) => `tel:${e(b.contact.replace(/[^\d+]/g, ""))}`;
  const visit = (b, title, text) => `<section class="tp-visit" id="visit"><h2>${title}</h2><p>${text}</p>
    <div class="tp-ways"><a href="${tel(b)}"><small>Call</small>${e(b.contact)}</a><a href="mailto:${e(b.email)}"><small>Email</small>${e(b.email)}</a></div></section>
    <footer class="tp-foot">${brand(b)}<span>${new Date().getFullYear()}</span></footer>`;
  const each = (b, fn) => b.services.map((s, i) => fn(e(s), i)).join("");

  const list = {
    cafe: {
      label: "Cafe & Restaurant", sample: "Olive Street", accent: "#b8321a",
      photo: "1554118811-1e0d58224f24",
      services: ["Breakfast plates", "Fresh coffee", "Wood oven pizza", "Desserts", "Private dinners"],
      render: (b) => `${nav(b, "Menu", "Book a table")}
        <section class="cafe-hero" id="top"><h1>${b.headline ? e(b.headline) : name(b)}</h1>
          <div class="cafe-row"><p>Slow mornings, long lunches and a table that is always worth the wait.</p>${hero(b, "1554118811-1e0d58224f24", 1300, "wide")}${img("1495474472287-4d71bcdd2085", 700)}</div></section>
        <section class="cafe-menu" id="offer"><h2>From the kitchen</h2><ul>${each(b, (s) => `<li>${s}</li>`)}</ul></section>
        <section class="cafe-about" id="about">${img("1517248135467-4c7edcad34c4", 1500)}<p>Come hungry. Stay for one more cup.</p></section>
        ${visit(b, "Save your seat", "Call ahead for groups, or just walk in.")}`,
    },
    gym: {
      label: "Gym & Fitness", sample: "Iron District", accent: "#ff4a1c",
      photo: "1534438327276-14e5300c3a48",
      services: ["Strength training", "Personal coaching", "HIIT classes", "Mobility"],
      render: (b) => `<section class="gym-hero" id="top">${hero(b, "1534438327276-14e5300c3a48", 1800, "bg")}
          ${nav(b, "Training", "Start training")}<div class="gym-title"><h1>${b.headline ? e(b.headline) : name(b)}</h1><p>Show up. Lift. Repeat. Your first session starts with a coach, not a contract.</p></div></section>
        <section class="gym-list" id="offer">${each(b, (s) => `<div><h3>${s}</h3><a href="#visit">Join</a></div>`)}</section>
        <section class="gym-about" id="about">${img("1571019613454-1cb2f99b2d8b", 1200)}<h2>Stronger than last week. That is the whole plan.</h2></section>
        ${visit(b, "Come and train", "Tell us your goal and we will set up your first session.")}`,
    },
    salon: {
      label: "Salon & Beauty", sample: "Maison Rue", accent: "#7c1f45",
      photo: "1560066984-138dadb4c035",
      services: ["Haircut and styling", "Colour", "Bridal makeup", "Skin care"],
      render: (b) => `${nav(b, "Services", "Book now")}
        <section class="salon-hero" id="top">${hero(b, "1560066984-138dadb4c035", 1100)}<div><h1>${b.headline ? e(b.headline) : name(b)}</h1><p>Hair, skin and an hour that belongs only to you.</p><a class="tp-btn" href="#visit">Book your visit</a></div></section>
        <section class="salon-list" id="offer">${each(b, (s) => `<div>${s}</div>`)}</section>
        <section class="salon-about" id="about"><p>Every appointment begins with a conversation, so you leave with a look that is easy to live with.</p>${img("1522337360788-8b13dee7a37e", 1100)}</section>
        ${visit(b, "Your chair is waiting", "Call or write to choose a time that suits you.")}`,
    },
    realestate: {
      label: "Real Estate", sample: "Northgate Homes", accent: "#1f5a43",
      photo: "1600585154340-be6161a56a0c",
      services: ["Buy a home", "Sell your property", "Rentals", "Site visits"],
      render: (b) => `${nav(b, "What we do", "Talk to an agent")}
        <section class="est-hero" id="top">${hero(b, "1600585154340-be6161a56a0c", 1800)}<div class="est-card"><h1>${e(b.headline || "Find the address you will be proud of.")}</h1><p>${name(b)} helps you buy, sell and rent with clear advice at every step.</p><a class="tp-btn" href="#visit">Plan a site visit</a></div></section>
        <section class="est-list" id="offer"><h2>How we help</h2><div>${each(b, (s) => `<a href="#visit">${s}</a>`)}</div></section>
        <section class="est-about" id="about">${img("1600596542815-ffad4c1539a9", 1000)}${img("1512917774080-9991f1c4c750", 1000)}</section>
        ${visit(b, "Let us find your next home", "Share your budget and area. We will take it from there.")}`,
    },
  };

  const lum = (hex) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const inkOn = (hex) => (1.05 / (lum(hex) + 0.05) >= (lum(hex) + 0.05) / 0.055 ? "#ffffff" : "#101010");
  // Long names get smaller so they always fit.
  const fit = (n) => {
    const longest = Math.max(...n.split(/\s+/).map((w) => w.length));
    return Math.max(0.3, Math.min(1, 13 / n.length, 11 / longest)).toFixed(3);
  };

  // For headlines that may use several lines: only the longest word has to fit.
  const fitWord = (n) => Math.max(0.4, Math.min(1, 26 / n.length, 8 / Math.max(...n.split(/\s+/).map((w) => w.length)))).toFixed(3);

  // The name visitors see comes from catalog.js.
  const titled = (id, t) => Object.assign(t, { label: window.CATALOG?.templates.find((c) => c.id === id)?.title || t.label });
  for (const id in list) titled(id, list[id]);

  window.Templates = {
    list, photo, escape: e,
    add(id, t) { list[id] = titled(id, t); },
    get: (id) => (Object.hasOwn(list, id) ? list[id] : list.cafe),
    /** Fills any missing detail with the template's own sample. */
    details(id, b = {}) {
      const t = this.get(id);
      return {
        name: b.name?.trim() || t.sample,
        contact: b.contact?.trim() || "+91 00000 00000",
        email: b.email?.trim() || "hello@yourbusiness.com",
        logo: b.logo || null,
        photo: b.photo || null,
        headline: b.headline?.trim() || "",
        own: !!(b.name?.trim() || b.services?.length),
        ownServices: !!b.services?.length,
        services: b.services?.length ? b.services : t.services,
        accent: b.accent || t.accent,
      };
    },
    mount(el, id, b) {
      const t = this.get(id), key = Object.hasOwn(list, id) ? id : "cafe", d = this.details(id, b);
      el.classList.add("tp-wrap");
      if (t.fonts && !document.querySelector(`link[data-fonts="${key}"]`)) {
        const l = Object.assign(document.createElement("link"), { rel: "stylesheet", href: `https://fonts.googleapis.com/css2?${t.fonts}&display=swap` });
        l.dataset.fonts = key;
        document.head.append(l);
      }
      el.innerHTML = `<div class="${t.design ? "nt nt" : "tp tp"}-${key}">${t.render(d)}</div>`;
      el.onsubmit = (ev) => { // forms inside a demo do not send anything
        ev.preventDefault();
        const b = ev.target.querySelector("[type=submit]");
        if (b) b.textContent = "This is a demo form";
      };
      const s = el.firstElementChild.style;
      s.setProperty("--a", d.accent);
      s.setProperty("--ai", inkOn(d.accent));
      s.setProperty("--fit", fit((!t.design && d.headline) || d.name));
      s.setProperty("--fitw", fitWord((!t.design && d.headline) || d.name));
      t.init?.(el.firstElementChild, d);
    },
    /** Changes only the name, so typing stays smooth. */
    rename(el, id, value) {
      const n = value.trim() || this.get(id).sample;
      el.querySelectorAll("[data-name]").forEach((x) => (x.textContent = n));
      el.querySelectorAll("[data-initial]").forEach((x) => (x.textContent = [...n][0]));
      el.firstElementChild?.style.setProperty("--fit", fit(n));
      el.firstElementChild?.style.setProperty("--fitw", fitWord(n));
    },
  };
})();
