(async () => {
  const $ = (s) => document.querySelector(s);
  const q = new URLSearchParams(location.search), page = $("#demo"), bar = $("#bar"), e = Templates.escape;
  const sample = q.get("template");

  // Full view of a template with its sample details.
  if (sample) {
    const t = Templates.get(sample);
    // For testing on this computer: &name=...&services=a,b&headline=...&photo=url
    const own = Site.isLocal ? { name: q.get("name") || "", headline: q.get("headline") || "", photo: q.get("photo"), services: q.get("services")?.split(",") } : {};
    Templates.mount(page, sample, own);
    document.title = `${t.label} template | Scale Media X`;
    bar.innerHTML = `<p><b>${e(t.label)}</b> template</p><a class="copy" href="${Site.root}index.html" style="color:inherit">All templates</a><a class="btn" href="${Site.root}create.html?template=${encodeURIComponent(sample)}">Use this template</a>`;
    bar.hidden = q.has("bare"); // ?bare=1 hides the bar for screenshots
    return;
  }

  const slug = q.get("id") || decodeURIComponent(location.pathname.split("/").pop());
  let d;
  try { d = await Site.loadDemo(slug); }
  catch (err) {
    const gone = err.status === 404;
    document.body.style.background = "#fff";
    page.innerHTML = `<div class="message"><h1>${gone ? "This demo is no longer available" : "This demo did not load"}</h1><p>${gone ? "Demo links work for 7 days. You can make a new one with the same details." : "Please check your connection and refresh the page."}</p>${gone ? `<a class="btn" href="${Site.root}create.html">Create a new demo</a>` : ""}</div>`;
    return;
  }

  Templates.mount(page, d.template, d);
  document.title = `${d.name} | Website demo by Scale Media X`;
  const days = Math.max(1, Math.ceil((d.expires - Date.now()) / 864e5));
  // Without a server (GitHub Pages) the demo is only in this browser, so its link is not shared.
  const only = SCALEX.preview;
  const text = `Hi Scale Media X, I like my website demo for ${d.name}. ${only ? `Design: ${d.template}. Phone: ${d.contact}. Email: ${d.email}.` : location.href}`;
  bar.innerHTML = `<p id="status" role="status"><b>Demo by Scale Media X.</b> Numbers, prices and reviews are samples. ${only ? "Saved in this browser for" : "Online for"} ${days} more ${days === 1 ? "day" : "days"}.</p>
    <button class="copy" type="button" id="copy"${only ? " hidden" : ""}>Copy link</button>
    <a class="btn ghost" href="${e(Site.whatsapp(text))}" target="_blank" rel="noopener">WhatsApp us</a>
    <button class="btn" type="button" id="want">I want this website</button>`;
  bar.hidden = false;

  $("#copy").onclick = async (ev) => {
    try { await navigator.clipboard.writeText(location.href); ev.target.textContent = "Link copied"; }
    catch { ev.target.textContent = "Copy it from the address bar"; }
  };
  $("#want").onclick = async (ev) => {
    if (only) return void window.open(Site.whatsapp(`${text} I want this website.`), "_blank", "noopener");
    const b = ev.currentTarget;
    b.disabled = true;
    b.textContent = "Sending";
    try {
      await Site.sendInterest(slug);
      b.textContent = "Request sent";
      $("#status").textContent = Site.isLocal ? "Preview on this computer: no email was sent." : `Thank you. We will contact you on ${d.contact}.`;
    } catch (err) {
      b.disabled = false;
      b.textContent = "I want this website";
      $("#status").textContent = err instanceof TypeError ? "No connection. Please try again." : err.message;
    }
  };
})();
