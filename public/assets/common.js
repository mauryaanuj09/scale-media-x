/* Helpers used on every page. */
(() => {
  const cfg = window.SCALEX;
  // Demo links live at /demo/<name>, so links back to the site need the root.
  const root = location.pathname.startsWith("/demo/") ? "/" : "";
  const isLocal = cfg.preview || location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  const X = BRAND.mark;

  const whatsapp = (text) => `https://wa.me/${cfg.contact.whatsapp}?text=${encodeURIComponent(text)}`;

  document.querySelectorAll("[data-logo]").forEach((el) => {
    el.innerHTML = BRAND.logo;
    el.setAttribute("aria-label", "Scale Media X home");
    el.href = `${root}index.html`;
  });
  document.querySelectorAll("[data-whatsapp]").forEach((el) => (el.href = whatsapp(el.dataset.whatsapp)));
  document.querySelectorAll("[data-email]").forEach((el) => { el.href = `mailto:${cfg.contact.email}`; el.textContent = cfg.contact.email; });
  document.querySelectorAll("[data-phone]").forEach((el) => { el.href = `tel:+${cfg.contact.whatsapp}`; el.textContent = cfg.contact.phoneLabel; });
  document.querySelectorAll("[data-instagram]").forEach((el) => { if (cfg.contact.instagram) { el.href = cfg.contact.instagram; el.hidden = false; } });

  // Text that differs on a copy without a server (GitHub Pages).
  if (cfg.preview) document.querySelectorAll("[data-preview]").forEach((el) => (el.textContent = el.dataset.preview));

  const store = {
    get(area, key) { try { return JSON.parse(area.getItem(key)); } catch { return null; } },
    set(area, key, value) { try { area.setItem(key, JSON.stringify(value)); return true; } catch { return false; } },
  };

  async function call(path, body) {
    const res = await fetch(path, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : {});
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || "Something went wrong. Please try again."), { status: res.status });
    return data;
  }

  window.Site = {
    root, isLocal, whatsapp, X,
    // Remembers the business name between the homepage and the form, in this tab only.
    draft: { get: () => store.get(sessionStorage, "scalex-draft") || {}, set: (d) => store.set(sessionStorage, "scalex-draft", d) },

    // On this computer there is no server, so demos are kept in the browser instead.
    async createDemo(data) {
      if (!isLocal) return (await call("/api/demo", data)).slug;
      const slug = `${data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "demo"}-${Math.random().toString(36).slice(2, 8)}`;
      const key = `scalex-demo-${slug}`, saved = { ...data, expires: Date.now() + 7 * 864e5 };
      if (!store.set(localStorage, key, saved)) Object.keys(localStorage).filter((k) => k.startsWith("scalex-demo-")).forEach((k) => localStorage.removeItem(k)); // full: drop older test demos
      if (!store.get(localStorage, key) && !store.set(localStorage, key, saved)) throw new Error("This browser could not save the demo.");
      return slug;
    },
    async loadDemo(slug) {
      if (!isLocal) return call(`/api/demo?slug=${encodeURIComponent(slug)}`);
      const d = store.get(localStorage, `scalex-demo-${slug}`);
      if (!d || d.expires < Date.now()) throw Object.assign(new Error("Not found"), { status: 404 });
      return d;
    },
    async sendInterest(slug) { if (!isLocal) await call("/api/interest", { slug }); },
    demoUrl: (slug) => (cfg.preview || location.protocol === "file:" ? `demo.html?id=${slug}` : `/demo/${slug}`),

    /** Draws a template at desktop width and shrinks it to fit its box. */
    scaled(box, width = 1280) {
      const inner = box.firstElementChild;
      inner.style.cssText = `width:${width}px;transform-origin:0 0;position:absolute;left:0;top:0`;
      const size = () => { if (box.clientWidth) inner.style.transform = `scale(${box.clientWidth / width})`; };
      new ResizeObserver(size).observe(box);
      size();
      return inner;
    },
  };
})();
