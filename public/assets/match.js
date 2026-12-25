/* Picks the industry from what the visitor types, for example "Sharma Solar" > solar.
   The words for each industry are in catalog.js. Two-word entries count more than single words. */
(() => {
  const rules = window.CATALOG.templates.flatMap(({ id, words }) => words.split(",").map((raw) => {
    const w = raw.trim(), open = w.endsWith("*"), base = open ? w.slice(0, -1) : w;
    const safe = base.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/[\s-]+/g, "[\\s-]*");
    // Loose words that many trades share only win when nothing better matches.
    const weak = ["traders", "enterprises", "supplier", "wholesale", "distributor", "industr", "shop", "store", "mart", "collection", "it", "tech", "digital", "data", "capital", "computer", "feed", "bar", "estate", "tool", "machine", "homes", "packaging"].includes(base);
    return { id, re: new RegExp(`(?:^|[^a-z0-9])${safe}${open ? "[a-z]*" : ""}(?=$|[^a-z0-9])`, "g"), score: weak ? 1 : 3 + (base.match(/[\s-]/) ? 2 : 0) };
  }));

  /** Returns the best industry id, or null when nothing fits. What they sell counts more than the name. */
  window.matchIndustry = (name, sells = "") => {
    const total = {};
    for (const [text, weight] of [[name, 1], [sells, 2]]) {
      const t = String(text).toLowerCase();
      for (const r of rules) {
        const hits = t.match(r.re);
        if (hits) total[r.id] = (total[r.id] || 0) + r.score * weight * hits.length;
      }
    }
    const best = Object.entries(total).sort((a, b) => b[1] - a[1])[0];
    return best ? best[0] : null;
  };
})();
