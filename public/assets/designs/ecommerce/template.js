(() => {
  const e = Templates.escape, dir = "/assets/designs/ecommerce/";
  const name = (b) => `<span data-name>${e(b.name)}</span>`;
  const tel = (b) => `tel:${e(b.contact.replace(/[^\d+]/g, ""))}`;
  const icon = (f, n) => `<img src="${dir}${f}.svg" width="${n}" height="${n}" alt="">`;
  const btn = (label, href, cls = "") => `<a class="ecommerce-btn ${cls}" href="${href}">${label}</a>`;
  const logo = (b) => `<a class="ecommerce-logo" href="#ecommerce-top">${b.logo ? `<img src="${e(b.logo)}" alt="">` : ""}${name(b)}</a>`;

  /** Largest font size (in design pixels) at which a headline fits a box. */
  const size = (text, w, h, max, lead, wide = 0.46) => {
    const words = text.split(/\s+/);
    for (let s = max; s > 34; s -= 2) {
      const line = Math.floor(w / (s * wide));
      let lines = 1, at = 0;
      for (const x of words) { if (at && at + 1 + x.length > line) { lines++; at = x.length; } else at += x.length + (at ? 1 : 0); }
      if (Math.max(...words.map((x) => x.length)) <= line && lines * s * lead <= h) return s;
    }
    return 34;
  };

  const products = [
    ["Haldi embroidered kurta", "Silk blend, 5 sizes", "₹3,290", "₹4,200", "22% off", "kurta"],
    ["Noor structured bag", "Full-grain leather", "₹5,490", "", "New", "bag"],
    ["Kolha block heels", "Hand-braided, 7 cm", "₹2,790", "₹3,490", "20% off", "heels"],
    ["Mandir jhumkas", "22k gold plated", "₹1,890", "", "New", "jhumkas"],
  ];
  // A design photo is used for a visitor's category only when it really shows that thing.
  const notWomen = /\b(kids?|child(ren)?|baby|boys?|girls?|men|mens|men's|gents|school|laptop|travel)\b/i;
  const photoFor = (s) => notWomen.test(s) ? "" : /\bsar(ee|i)s?\b/i.test(s) ? "hero" : /\bkurt(a|i)s?\b/i.test(s) ? "kurta" : /\bhand ?bags?\b|^bags$/i.test(s) ? "bag" : /\bheels\b|\bsandals\b/i.test(s) ? "heels" : /\bjhumkas?\b|\bearrings?\b|^jewell?e?ry$/i.test(s) ? "jhumkas" : "";
  const fashion = (b) => b.services.some((s) => !notWomen.test(s) && /\bsar(ee|i)s?\b|lehenga|ethnic|bridal|\bwomen|ladies|kurti|gown|fashion|boutique|dupatta/i.test(s));

  const quotes = [["Three aunties asked me where the kurta is from. Three.", "Ananya B.", "Haldi embroidered kurta"], ["Danced four hours in these heels and walked home in them.", "Farah K.", "Kolha block heels"], ["The bag looks like it costs four times what I paid.", "Shruti M.", "Noor structured bag"]];
  const ownQuotes = [["It looked exactly like the pictures. Exactly.", "Ananya B.", "Verified buyer"], ["Asked a question at night, had my answer by breakfast.", "Farah K.", "Verified buyer"], ["My sister saw it and ordered the same one that evening.", "Shruti M.", "Verified buyer"]];

  const bagArt = (b) => `<div class="ecommerce-room"><div class="ecommerce-paperbag">${b.logo ? `<img src="${e(b.logo)}" alt="">` : name(b)}</div></div>`;
  const boxes = `<svg class="ecommerce-boxes" viewBox="0 0 720 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 640h720v260H0z" fill="#000" opacity=".14"/><path d="M430 0 720 0 720 420 250 900 0 900 0 560z" fill="#fff" opacity=".07"/>
    <path d="M120 770h520l80 60v40H190z" fill="#000" opacity=".22"/>
    <g><path d="M120 520h440v250H120z" fill="#f6f0f1"/><path d="M560 520h50v250h-50z" fill="#dccdd0"/><path d="M300 520h64v250h-64z" fill="#f0a818"/></g>
    <g><path d="M180 350h300v170H180z" fill="#f0a818"/><path d="M480 350h44v170h-44z" fill="#cf8d0c"/><path d="M180 418h300v34H180z" fill="#2a0e16"/><path d="M480 418h44v34h-44z" fill="#170509"/></g>
    <g><path d="M250 220h170v130H250z" fill="#2a0e16"/><path d="M420 220h32v130h-32z" fill="#170509"/><path d="M322 220h26v130h-26z" fill="#e9e0e1"/><path d="M335 220c-70-10-86-74-48-78 30-3 46 44 48 78 2-34 22-82 52-76 36 8 16 70-52 76z" fill="none" stroke="#e9e0e1" stroke-width="13" stroke-linejoin="round"/></g></svg>`;

  const tile = (s, i, img, word) => word && !img ? `<b class="ecommerce-letter ecommerce-word" aria-hidden="true" style="--w:${size(s, 1200, 230, 200, 1)}">${e(s)}</b>` : img ? `<img class="ecommerce-fill" src="${dir}${img}.webp" alt="${e(s)}" loading="lazy">` : `<b class="ecommerce-letter" aria-hidden="true">${e([...s.trim()][0].toUpperCase())}</b>`;

  Templates.add("ecommerce", {
    design: true, label: "E-commerce & Fashion", sample: "Ivaara", accent: "#6b1027", cover: dir + "hero.webp",
    fonts: "family=Bodoni+Moda:opsz,wght@6..96,500&family=Playfair+Display:wght@500&family=Hanken+Grotesk:wght@400;600",
    services: ["Haldi embroidered kurta", "Noor structured bag", "Kolha block heels", "Mandir jhumkas"],
    render(b) {
      const own = b.ownServices, dressy = own && fashion(b), saree = !b.photo && (!own || dressy);
      const text = b.headline || (own ? (dressy ? "The new season edit" : "The good things edit") : "");
      // The design lets the headline run over its own photo. Over any other picture it stays in its column.
      const w = saree ? 1000 : 610;
      const h1 = text ? e(text) : "The<br>wedding<br>season edit", t = text || "The wedding season edit";
      const sizes = `--h:${text ? size(t, w, saree ? 460 : 400, 168, 0.88) : 168};--hm:${size(t, 335, 230, 82, 0.9)}`;
      const links = own ? [["Shop", "shop"], ["How to order", "look"], ["Offers", "sale"], ["Reviews", "reviews"]] : [["New in", "shop"], ["Clothing", "shop"], ["Bags", "look"], ["Jewellery", "look"], ["Footwear", "shop"]];
      const nav = links.map(([l, a]) => `<a href="#ecommerce-${a}">${l}</a>`).join("");
      const perks = [["Cash on delivery", "Pay by UPI, card or cash."], ["15-day returns", "We pick up from your door."], own ? ["Checked twice", "Every order, before it ships."] : ["Free alterations", "On every full-price outfit."], own ? ["WhatsApp help", "Send a question, get an answer."] : ["WhatsApp stylist", "Send a photo, get a match."]];
      const foot = [
        ["Shop", (own ? b.services.slice(0, 3).map(e) : ["New in", "Clothing", "Accessories"]).map((s) => [s, "#ecommerce-shop"])],
        ["Help", [["Track order", "#ecommerce-join"], ["Returns", "#ecommerce-why"], own ? ["Delivery", "#ecommerce-why"] : ["Size guide", "#ecommerce-shop"]]],
        ["Company", [[own ? "About us" : "Our makers", "#ecommerce-craft"], ["Stores", "#ecommerce-foot"], ["Contact", tel(b)]]],
      ];
      return `<div class="ecommerce-strip"><p>Flat 20% off your first order: HELLO20</p><p>Free shipping above ₹1,499</p><p>Easy 15-day returns</p></div>
      <header class="ecommerce-nav" id="ecommerce-top"><nav class="ecommerce-links" aria-label="Main">${nav}</nav>${logo(b)}
        <div class="ecommerce-tools"><a href="#ecommerce-shop" aria-label="Search">${icon("search", 20)}</a><a class="ecommerce-user" href="#ecommerce-join" aria-label="Your account">${icon("user", 20)}</a><a href="#ecommerce-look" aria-label="Your bag">${icon("bag", 20)}<span data-count aria-live="polite">2</span></a>
        <details class="ecommerce-menu"><summary aria-label="Menu"><i></i></summary><nav aria-label="Menu">${nav}</nav></details></div></header>

      <section class="ecommerce-hero ${saree ? "ecommerce-over" : ""}" style="${sizes}">
        <div class="ecommerce-pic">${b.photo ? `<img class="ecommerce-fill" src="${e(b.photo)}" alt="">` : saree ? `<img class="ecommerce-fill" src="${dir}hero.webp" alt="${own ? "" : "Wine silk drape gown on a brass stand"}">` : bagArt(b)}</div>
        <div class="ecommerce-copy"><h1>${h1}</h1>
          <div class="ecommerce-offer"><p>${own ? `Chosen with care by ${name(b)}, packed by hand and sent straight to your door.` : "Handwoven silks, temple gold and heels you can dance in. Made in small batches, ready to ship."}</p>
          <div class="ecommerce-btns">${btn(own ? "Shop now" : "Shop the edit", "#ecommerce-shop")}${btn(own ? "How to order" : "View lookbook", "#ecommerce-look", "ecommerce-line")}</div></div></div>
        <a class="ecommerce-tag" href="#ecommerce-shop"><span><b>${own ? e(b.services[0]) : "Mehr silk drape gown"}</b><small>${own ? "See the range" : "₹8,490"}</small></span>${icon("plus", 22)}</a>
      </section>

      <section class="ecommerce-best" id="ecommerce-shop"><div class="ecommerce-head"><h2>${own ? "Start with what you came for" : "Selling fastest this week"}</h2>${btn(own ? "Order now" : "See all 140 styles", own ? "#ecommerce-look" : "#ecommerce-shop", "ecommerce-line")}</div>
        <ul class="ecommerce-grid" data-n="${b.services.length}">${own
          ? b.services.map((s, i) => `<li><div class="ecommerce-tile ecommerce-c${i % 4}">${tile(s, i, photoFor(s), b.services.length === 1)}<a class="ecommerce-quick" href="#ecommerce-look">Shop now</a></div><h3>${e(s)}</h3><p>Ask for the latest range and prices</p></li>`).join("")
          : products.map(([n, d, p, was, tag, f]) => `<li><div class="ecommerce-tile"><img class="ecommerce-fill" src="${dir}${f}.webp" alt="${n}" loading="lazy"><small class="${was ? "ecommerce-gold" : ""}">${tag}</small><button class="ecommerce-quick" type="button" data-add>${icon("plus-s", 16)}<span>Quick add</span></button></div><h3>${n}</h3><p>${d}</p><p class="ecommerce-price"><b>${p}</b>${was ? `<s>${was}</s>` : ""}</p></li>`).join("")}</ul></section>

      <section class="ecommerce-look" id="ecommerce-look"><div class="ecommerce-lookpic">${own ? boxes : `<img class="ecommerce-fill" src="${dir}look.webp" alt="Wine leather bag, braided tan heels and gold jhumkas on silk" loading="lazy">`}</div>
        <div class="ecommerce-set"><h2>${own ? "Order in one short call" : "Finish the look, save ₹1,970"}</h2>
        <ul>${own
          ? b.services.slice(0, 3).map((s, i) => `<li><span class="ecommerce-thumb ecommerce-c${i % 4}">${tile(s, i, photoFor(s))}</span><div><h3>${e(s)}</h3><p>Ask for price and stock</p></div></li>`).join("")
          : [1, 2, 3].map((i) => products[i]).map(([n, , p, , , f]) => `<li><span class="ecommerce-thumb"><img class="ecommerce-fill" src="${dir}${f}.webp" alt="" loading="lazy"></span><div><h3>${n}</h3><p>Size and colour matched</p></div><b>${p}</b></li>`).join("")}</ul>
        <div class="ecommerce-total">${own ? `<a class="ecommerce-phone" href="${tel(b)}">${e(b.contact)}</a>${btn("Call to order", tel(b))}` : `<p><b>₹8,200</b><s>₹10,170</s></p><button class="ecommerce-btn" type="button" data-add="3"><span>Add all three to bag</span></button>`}</div></div></section>

      <section class="ecommerce-why" id="ecommerce-why" aria-label="Why shop here">${perks.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join("")}</section>

      <section class="ecommerce-sale" id="ecommerce-sale"><h2>Festive sale ends soon</h2><div class="ecommerce-clock" role="timer" aria-label="Time left in the sale">${[["02", "days"], ["14", "hours"], ["36", "minutes"], ["00", "seconds"]].map(([n, u]) => `<p><b data-t="${u}">${n}</b>${u}</p>`).join("")}</div>${btn("Shop up to 40% off", "#ecommerce-shop")}</section>

      <section class="ecommerce-reviews" id="ecommerce-reviews"><div class="ecommerce-head"><h2>4.7 from 12,300 orders</h2><p>Verified buyers only</p></div>
        <div class="ecommerce-quotes">${(own ? ownQuotes : quotes).map(([q, n, p]) => `<figure><div class="ecommerce-stars" role="img" aria-label="5 out of 5 stars">${icon("star", 16).repeat(5)}</div><blockquote>“${q}”</blockquote><figcaption><b>${n}</b><span>${p}</span></figcaption></figure>`).join("")}</div></section>

      <section class="ecommerce-craft" id="ecommerce-craft">${own ? `<div class="ecommerce-craftpic ecommerce-note"><div><b>Thank you</b><span>${name(b)}</span></div></div>` : `<div class="ecommerce-craftpic"><img class="ecommerce-fill" src="${dir}kurta.webp" alt="Close view of white embroidery on the yellow kurta" loading="lazy"></div>`}
        <div><h2>${own ? "Packed like a gift, every time" : "Made by 60 artisans we know by name"}</h2><p>${own ? "Real people choose, check and pack each order. Ask us anything before you buy." : "Each piece carries a card signed by the person who made it. They earn a share of every sale."}</p>${own ? btn("Write to us", `mailto:${e(b.email)}`, "ecommerce-line") : btn("Meet the makers", "#ecommerce-join", "ecommerce-line")}</div></section>

      <section class="ecommerce-join" id="ecommerce-join"><h2>20% off, just say hello</h2><form><label class="ecommerce-sr" for="ecommerce-wa">Your WhatsApp number</label><input id="ecommerce-wa" type="tel" autocomplete="tel" placeholder="Your WhatsApp number" required><button class="ecommerce-btn" type="submit">Send my code</button></form><p>Two messages a month. Reply STOP anytime.</p></section>

      <footer class="ecommerce-foot" id="ecommerce-foot"><div>${logo(b)}<p>© ${new Date().getFullYear()} ${name(b)}. ${own ? "" : "Address line, City 000000"}</p>${own ? `<p><a href="${tel(b)}">${e(b.contact)}</a></p><p><a href="mailto:${e(b.email)}">${e(b.email)}</a></p>` : ""}</div>
        ${foot.map(([h, l]) => `<div><h3>${h}</h3>${l.map(([t2, a]) => `<a href="${a}">${t2}</a>`).join("")}</div>`).join("")}</footer>`;
    },
    init(root) {
      const end = Date.now() + ((2 * 24 + 14) * 60 + 36) * 6e4 + 900, cells = [...root.querySelectorAll("[data-t]")];
      const timer = setInterval(() => {
        if (!root.isConnected) return clearInterval(timer);
        const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
        [s / 86400, (s / 3600) % 24, (s / 60) % 60, s % 60].forEach((v, i) => { const t = String(Math.floor(v)).padStart(2, "0"); if (cells[i].textContent !== t) cells[i].textContent = t; });
      }, 1000);
      const count = root.querySelector("[data-count]");
      root.querySelectorAll("[data-add]").forEach((el) => el.addEventListener("click", () => {
        count.textContent = +count.textContent + +(el.dataset.add || 1);
        el.querySelector("span").textContent = "Added to bag";
      }));
      const menu = root.querySelector(".ecommerce-menu");
      menu.addEventListener("click", (ev) => { if (ev.target.closest("a")) menu.open = false; });
    },
  });
})();
