(() => {
  const $ = (s) => document.querySelector(s);
  const e = Templates.escape;
  const ids = CATALOG.templates.filter((t) => Object.hasOwn(Templates.list, t.id)).sort((a, b) => (a.home || 99) - (b.home || 99)).map((t) => t.id);
  const asked = new URLSearchParams(location.search).get("template");
  let template = ids.includes(asked) ? asked : null;
  let chosen = !!template; // true once the visitor picks a design, so typing no longer changes it
  let logo = null, accent = null, photo = null;

  $("#picks").innerHTML = ids.map((id) => `<label><input type="radio" name="template" value="${id}" ${id === template ? "checked" : ""}><img src="assets/thumbs/${id}.webp" alt="">${e(Templates.list[id].label)}</label>`).join("");
  $("#name").value ||= Site.draft.get().name || ""; // keeps a name typed while the page was still loading

  const services = () => $("#services").value.split(/[,\n]/).map((s) => s.trim().slice(0, 40)).filter(Boolean).slice(0, 6);
  const read = () => ({ template, name: $("#name").value.trim(), contact: $("#contact").value.trim(), email: $("#email").value.trim(), services: services(), headline: $("#headline").value.trim(), logo, accent, photo });

  const page = Site.scaled($("#preview"));
  const draw = () => Templates.mount(page, template || ids[0], read());
  const guess = () => {
    if (chosen) return;
    const id = matchIndustry($("#name").value, $("#services").value);
    if (id === template) return;
    template = id;
    document.querySelectorAll("#picks input").forEach((r) => (r.checked = r.value === id));
    $("#picks-hint").textContent = id ? `${Templates.list[id].label} fits what you wrote. You can change it.` : "Choose the one closest to what you do.";
    if (id) $("#template-err").textContent = "";
  };
  if (chosen) $("#picks-hint").textContent = "You can change it any time.";
  guess();
  draw();

  $("#picks").addEventListener("change", (ev) => { template = ev.target.value; chosen = true; $("#template-err").textContent = ""; $("#picks-hint").textContent = "You can change it any time."; draw(); });
  $("#name").addEventListener("input", () => { Templates.rename(page, template || ids[0], $("#name").value); Site.draft.set({ name: $("#name").value }); });
  let wait;
  for (const id of ["name", "contact", "email", "services", "headline"]) $(`#${id}`).addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(() => { guess(); draw(); }, 450); });

  /* Logo: made small in the browser, and its strongest colour becomes the site colour. */
  async function readLogo(file) {
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)) throw new Error("Please use a PNG, JPG, WebP or SVG file.");
    if (file.size > 10e6) throw new Error("That file is over 10 MB. Please use a smaller one.");
    const url = URL.createObjectURL(file);
    try {
      const im = new Image();
      im.src = url;
      await im.decode().catch(() => { throw new Error("That image could not be opened. Please try another file."); });
      const w = im.naturalWidth || 300, h = im.naturalHeight || 300, k = Math.min(360 / w, 180 / h, file.type.includes("svg") ? Infinity : 1);
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
      const g = c.getContext("2d", { willReadFrequently: true });
      g.drawImage(im, 0, 0, c.width, c.height);
      let data = c.toDataURL("image/webp", 0.9);
      if (data.length > 270000) throw new Error("That logo is too detailed. Please try a simpler image.");
      return { data, colour: mainColour(g.getImageData(0, 0, c.width, c.height).data) };
    } finally { URL.revokeObjectURL(url); }
  }
  function mainColour(px) {
    const bins = {};
    for (let i = 0; i < px.length; i += 4) {
      const [r, g, b, a] = [px[i], px[i + 1], px[i + 2], px[i + 3]];
      const max = Math.max(r, g, b), min = Math.min(r, g, b), diff = max - min;
      if (a < 128 || diff < 45 || max < 50) continue; // skip clear, grey and near-black pixels
      const hue = max === r ? ((g - b) / diff + 6) % 6 : max === g ? (b - r) / diff + 2 : (r - g) / diff + 4;
      const bin = (bins[Math.floor(hue * 3)] ??= [0, 0, 0, 0, 0]);
      bin[0] += diff; bin[1] += r; bin[2] += g; bin[3] += b; bin[4]++;
    }
    const best = Object.values(bins).sort((x, y) => y[0] - x[0])[0];
    return best ? `#${best.slice(1, 4).map((v) => Math.round(v / best[4]).toString(16).padStart(2, "0")).join("")}` : null;
  }
  const showLogo = () => { $("#logo-img").hidden = $("#logo-clear").hidden = !logo; if (logo) $("#logo-img").src = logo; draw(); };
  $("#logo").addEventListener("change", async (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    $("#logo-err").textContent = "";
    try { const r = await readLogo(file); logo = r.data; accent = r.colour; showLogo(); }
    catch (err) { $("#logo-err").textContent = err.message; }
    ev.target.value = "";
  });
  $("#logo-clear").onclick = () => { logo = accent = null; showLogo(); $("#logo").focus(); };

  /* Main photo: made small enough to travel with the demo. */
  async function readPhoto(file) {
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) throw new Error("Please use a JPG, PNG or WebP photo.");
    if (file.size > 25e6) throw new Error("That photo is over 25 MB. Please use a smaller one.");
    const im = await createImageBitmap(file).catch(() => { throw new Error("That photo could not be opened. Please try another."); });
    for (const [side, quality] of [[1600, 0.75], [1400, 0.65], [1100, 0.55], [800, 0.45]]) {
      const k = Math.min(1, side / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k));
      const g = c.getContext("2d");
      g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); // clear areas would turn black in a JPG
      g.drawImage(im, 0, 0, c.width, c.height);
      const data = c.toDataURL("image/jpeg", quality);
      if (data.length < 500000) return data;
    }
    throw new Error("That photo is too detailed. Please try another.");
  }
  const showPhoto = () => { $("#photo-img").hidden = $("#photo-clear").hidden = !photo; if (photo) $("#photo-img").src = photo; draw(); };
  $("#photo").addEventListener("change", async (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    $("#photo-err").textContent = "";
    try { photo = await readPhoto(file); showPhoto(); } catch (err) { $("#photo-err").textContent = err.message; }
    ev.target.value = "";
  });
  $("#photo-clear").onclick = () => { photo = null; showPhoto(); $("#photo").focus(); };

  const checks = {
    name: (v) => (v.length < 2 ? "Enter your name or brand." : ""),
    services: () => (services().length ? "" : "Write at least one thing you do or offer."),
    contact: (v) => (/^\+?[\d\s()-]{7,20}$/.test(v) && v.replace(/\D/g, "").length >= 7 ? "" : "Enter a valid phone number."),
    email: (v) => (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(v) ? "" : "Enter a valid email address."),
  };
  const check = (id) => {
    const msg = checks[id]($(`#${id}`).value.trim());
    $(`#${id}-err`).textContent = msg;
    $(`#${id}`).setAttribute("aria-invalid", String(!!msg));
    return !msg;
  };
  for (const id in checks) $(`#${id}`).addEventListener("input", () => { if ($(`#${id}`).getAttribute("aria-invalid") === "true") check(id); });

  const curtain = $("#curtain"), button = $("#form button[type=submit]");
  const reset = () => { curtain.classList.remove("on"); button.disabled = false; };
  addEventListener("pageshow", (ev) => { if (ev.persisted) reset(); }); // coming back with the Back button
  $("#form").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    guess();
    const bad = Object.keys(checks).filter((id) => !check(id));
    if (!template) $("#template-err").textContent = "Choose the industry closest to what you do.";
    if (bad.length) return $(`#${bad[0]}`).focus();
    if (!template) return $("#picks input").focus();
    const data = read();
    $("#form-err").textContent = "";
    button.disabled = true;
    curtain.innerHTML = `${Site.X}<p>Building ${e(data.name)}</p>`;
    curtain.classList.add("on");
    try {
      const [slug] = await Promise.all([Site.createDemo({ ...data, website: $("#website").value }), new Promise((r) => setTimeout(r, 1300))]);
      location.href = Site.demoUrl(slug);
    } catch (err) {
      reset();
      $("#form-err").textContent = err instanceof TypeError ? "No connection. Please check your internet and try again." : err.message;
    }
  });
  button.disabled = false; // everything above is ready
})();
