/* b = the visitor's details: { name, contact, email, logo, photo, headline, services, accent }.
   Always wrap them in e(), so nobody can add code through the form.
   Links inside the page start with #__ID__- so they never clash with another template. */
(() => {
  const e = Templates.escape;
  const cover = Templates.photo("1497366216548-37526070297c", 1600); // Unsplash photo id, or "/assets/designs/__ID__/hero.webp"
  const name = (b) => `<span data-name>${e(b.name)}</span>`;
  const tel = (b) => `tel:${e(b.contact.replace(/[^\d+]/g, ""))}`;

  Templates.add("__ID__", {
    design: true,
    sample: "Your Brand", // shown when no name is given
    accent: "#1f4fd8", // main colour; a visitor's logo colour replaces it
    fonts: "family=Bricolage+Grotesque:wght@500;700",
    services: ["First service", "Second service", "Third service", "Fourth service"],
    render: (b) => `
      <header class="__ID__-nav"><a class="__ID__-logo" href="#__ID__-top">${b.logo ? `<img src="${e(b.logo)}" alt="">` : ""}${name(b)}</a>
        <nav><a href="#__ID__-offer">What we do</a><a href="#__ID__-contact">Contact</a></nav><a class="__ID__-btn" href="${tel(b)}">Call us</a></header>
      <section class="__ID__-hero" id="__ID__-top"><h1>${e(b.headline || "Write the main promise here.")}</h1>
        <p>${name(b)} helps you with one clear thing. Say it in a single sentence.</p>
        <a class="__ID__-btn" href="#__ID__-contact">Get in touch</a>
        <img src="${b.photo ? e(b.photo) : cover}" alt=""></section>
      <section class="__ID__-offer" id="__ID__-offer"><h2>What we do</h2><ul>${b.services.map((s) => `<li>${e(s)}</li>`).join("")}</ul></section>
      <section class="__ID__-contact" id="__ID__-contact"><h2>Talk to us</h2><p><a href="${tel(b)}">${e(b.contact)}</a><a href="mailto:${e(b.email)}">${e(b.email)}</a></p></section>`,
  });
})();
