(() => {
  const e = Templates.escape, dir = "/assets/designs/education/", blue = "#1d3fe0";
  const name = (b) => `<span data-name>${e(b.name)}</span>`;
  const tel = (b) => `tel:${e(b.contact.replace(/[^\d+]/g, ""))}`;
  const logo = (b) => `<a class="education-logo" href="#education-top">${b.logo ? `<img src="${e(b.logo)}" alt="">` : `<img class="education-mark" src="${dir}logo.svg" width="34" height="34" alt="">`}${name(b)}</a>`;
  const btn = (label, href, cls = "") => `<a class="education-btn ${cls}" href="${href}">${label}</a>`;
  const arrow = `<span class="education-arrow" aria-hidden="true"></span>`;

  /** Largest font size (in design pixels) at which a headline fits a box. */
  const size = (text, w, h, max, lead, wide = 0.47) => {
    const words = text.split(/\s+/);
    for (let s = max; s > 24; s -= 2) {
      const line = Math.floor(w / (s * wide));
      let lines = 1, at = 0;
      for (const x of words) { if (at && at + 1 + x.length > line) { lines++; at = x.length; } else at += x.length + (at ? 1 : 0); }
      if (Math.max(...words.map((x) => x.length)) <= line && lines * s * lead <= h) return s;
    }
    return 24;
  };

  const degrees = [
    ["B.Tech in AI", "Machine learning, robotics and cloud. 4 years, ₹1.9 lakh a year."],
    ["BBA", "Finance, marketing and running a real student company.", "3 years", "₹1.2 lakh a year"],
    ["B.Des", "Product, UX and communication design with live client briefs.", "4 years", "₹1.6 lakh a year"],
    ["MBA", "Two specialisations and a term abroad.", "2 years", "₹4.5 lakh a year"],
    ["BCA", "Coding from week one. No maths background needed.", "3 years", "₹90,000 a year"],
  ];
  const colours = ["coral", "lemon", "blue", "pale"];
  const tech = (s) => /\b(robot(ics)?|computers?|coding|programming|software|AI|b\.?tech|IT|data science|electronics|IoT)\b/i.test(s);

  // Rows of cards for 1 to 6 programmes, as columns out of 12.
  const spans = { 1: [12], 2: [6, 6], 3: [4, 4, 4], 4: [6, 6, 6, 6], 5: [6, 6, 4, 4, 4], 6: [4, 4, 4, 4, 4, 4] };

  const cards = (b) => {
    if (!b.ownServices) return degrees.map(([n, d, y, f], i) => i ? card(n, d, `${y}<br>${f}`, colours[i - 1], i < 2 ? 6 : 4, 64) : photoCard(n, d, 6, 64, "computers", "Robot arm and computers in a bright engineering lab")).join("");
    let used = false;
    return b.services.map((s, i) => {
      const span = spans[b.services.length][i], fs = size(s, span === 12 ? 1100 : span === 6 ? 540 : 340, 190, 64, 1, 0.5);
      const line = "Ask us about batches, timings and fees.";
      if (!used && tech(s)) { used = true; return photoCard(e(s), line, span, fs, "computers", ""); }
      return card(e(s), line, "Admissions open<br>for 2027", colours[i % 4], span, fs, i);
    }).join("");
  };
  const photoCard = (n, d, span, fs, f, alt) => `<li class="education-s${span}"><a class="education-card education-photo" href="#education-join" style="--fs:${fs}"><img class="education-fill" src="${dir}${f}.webp" alt="${alt}" loading="lazy"><h3>${n}</h3><p>${d}</p></a></li>`;
  const card = (n, d, foot, colour, span, fs, shape) => `<li class="education-s${span}"><a class="education-card education-${colour} ${shape === undefined ? "" : `education-shape${shape % 3}`}" href="#education-join" style="--fs:${fs}"><span><h3>${n}</h3><p>${d}</p></span><span class="education-meta"><small>${foot}</small>${arrow}</span></a></li>`;

  const blocks = `<svg class="education-blocks" viewBox="0 0 640 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="var(--a)" d="M0 0h640v560H0z"/><path fill="#ffd84d" d="M0 280a280 280 0 0 1 280-280v280z"/><path fill="#e8edff" d="M280 0h180a180 180 0 0 1 180 180v100H280z"/><circle cx="460" cy="150" r="70" fill="#0d1846"/><path fill="#0d1846" d="M0 280h280v280H0z"/><path fill="#ff6f5b" d="M50 560V420a90 90 0 0 1 180 0v140z"/><path fill="#ffd84d" d="M640 280v280H460a180 180 0 0 1 180-280z"/><circle cx="370" cy="470" r="90" fill="#fff"/></svg>`;

  Templates.add("education", {
    design: true, label: "Education", sample: "Vidyora", accent: blue, cover: dir + "hero.webp",
    fonts: "family=Bricolage+Grotesque:opsz,wght@12..96,700..800&family=Rethink+Sans:wght@400;600;700",
    services: degrees.map(([n]) => n),
    render(b) {
      const own = b.ownServices, h1 = b.headline || (own ? "Come curious. Leave ready." : "Come curious. Leave hired.");
      const cta = own ? "Enrol for 2027" : "Apply for 2027";
      const nav = (own ? [["Courses", "courses"], ["Admissions", "dates"], ["Fees", "fees"], ["Questions", "faq"]] : [["Programmes", "courses"], ["Admissions", "dates"], ["Placements", "results"], ["Campus", "story"], ["Fees", "fees"]]).map(([l, a]) => `<a href="#education-${a}">${l}</a>`).join("");
      const stats = own ? [["94%", "of students met their goal"], ["12 yrs", "of teaching experience"], ["210+", "students this year"], ["1:14", "teacher to student ratio"]] : [["94%", "placed within 6 months"], ["₹8.4 L", "average first salary"], ["210+", "companies on campus"], ["1:14", "teacher to student ratio"]];
      const dates = own
        ? [["5 January", "Admissions open", "Fill the form online in a few minutes."], ["31 March", "Last date to join", "Some batches fill up sooner."], ["18 April", "Demo class", "Sit in, ask questions, then decide."], ["10 May", "Meet your teachers", "Fix your batch and your timetable."], ["12 July", "Classes begin", "Bring a notebook. We bring the rest."]]
        : [["5 January", "Applications open", "Fill the form online in about 15 minutes."], ["31 March", "Last date to apply", "Late forms are not accepted."], ["18 April", "Entrance test", "Online, 90 minutes. Sample papers are free."], ["10 May", "Counselling", "Meet faculty and lock your programme."], ["12 July", "Classes begin", "Hostel move-in opens three days earlier."]];
      const faq = own
        ? [["Can my child try a class first?", "Yes. Ask for a demo class and decide after it."], ["How will we know the progress?", "Regular tests, with the results shared with you each time."], ["Can we pay in instalments?", "Yes. Ask us for the plan for your course."]]
        : [["Is the university recognised?", "Add your UGC, AICTE or NAAC approval details here."], ["Is the hostel safe?", "Separate hostels, wardens on site and entry by ID card, day and night."], ["Can we pay in instalments?", "Yes. Four instalments a year, with education loan help on campus."]];
      const robot = !own || b.services.some((s) => /robot|electronics|IoT/i.test(s));
      const field = (label, input) => `<label>${label}${input}</label>`;
      return `<section class="education-hero ${b.accent.toLowerCase() === blue ? "" : "education-tinted"}" id="education-top">
        <header class="education-nav">${logo(b)}<nav class="education-links" aria-label="Main">${nav}</nav>${btn(cta, "#education-join")}<details class="education-menu"><summary aria-label="Menu"><i></i></summary><nav aria-label="Menu">${nav}</nav></details></header>
        <div class="education-copy"><h1 style="--h:${size(h1, 720, 330, 116, 0.92)};--hm:${size(h1, 335, 230, 60, 0.92)}">${e(h1)}</h1>
          <p>${own ? `Clear teaching, steady practice and teachers who notice. That is how ${name(b)} works.` : "Degrees in technology, business and design, taught by people who still work in the field."}</p>
          <div class="education-btns">${btn(cta, "#education-join")}${own ? btn("Call us", tel(b), "education-white") : btn("Download brochure", "#education-courses", "education-white")}</div>
          <small>${own ? "New batches open for 2027" : "Applications close 31 March 2027"}</small></div>
        <div class="education-scene"><i class="education-circle"></i><i class="education-block"></i><div class="education-arch"><img class="education-fill" src="${b.photo ? e(b.photo) : dir + "hero.webp"}" alt="${b.photo ? "" : "Sunlit library with blue armchairs and curved bookshelves"}"></div></div>
      </section>

      <section class="education-stats" id="education-results">${stats.map(([n, l]) => `<div><b>${n}</b><p>${l}</p></div>`).join("")}</section>

      <section class="education-courses" id="education-courses"><div class="education-head"><h2>What will you be good at?</h2><p>${own ? "Not sure which one fits? Ask us and we will help you choose." : "Every programme ends with a six-month paid internship."}</p></div><ul class="education-grid">${cards(b)}</ul></section>

      <section class="education-dates" id="education-dates"><div><h2>Five dates between you and day one</h2><p>${own ? "One form for every course. You can change your choice before classes begin." : "One form for all programmes. You can change your choice until counselling."}</p>${btn(own ? "Save my seat" : "Start my application", "#education-join")}</div>
        <ol>${dates.map(([d, t, p]) => `<li><b>${d}</b><div><h3>${t}</h3><p>${p}</p></div></li>`).join("")}</ol></section>

      <section class="education-fees" id="education-fees"><div><h2>Good marks bring the fee down</h2><p>${own ? "Share your last result when you enrol. The discount comes straight off your fee." : "Scholarships apply automatically from your Class 12 result. No separate form."}</p></div>
        <ul>${[["95% and above", own ? "100% fee waived" : "100% tuition waived", 100, "blue"], ["90 to 94%", "50% waived", 50, "coral"], ["80 to 89%", "25% waived", 25, "lemon"]].map(([m, w, p, c]) => `<li><p>${m}<b>${w}</b></p><i class="education-bar education-${c}" style="width:${p}%"></i></li>`).join("")}</ul></section>

      <section class="education-story" id="education-story"><figure><blockquote>${own && !robot ? "“I used to sit at the back and hope nobody asked me. Now I put my hand up first.”" : "“I came from a town with one computer lab. I now build robots for a living.”"}</blockquote><figcaption><b>Ritika Verma</b><span>${own ? "Former student" : "B.Tech 2025, robotics engineer"}</span></figcaption></figure>
        <div class="education-storypic">${robot ? `<img class="education-fill" src="${dir}lab.webp" alt="Student-built robot car on a workbench" loading="lazy">` : blocks}</div></section>

      <section class="education-faq" id="education-faq"><h2>Parents usually ask</h2><div>${faq.map(([q, a]) => `<details open><summary><h3>${q}</h3><img src="${dir}plus.svg" width="24" height="24" alt=""></summary><p>${a}</p></details>`).join("")}</div></section>

      <section class="education-join" id="education-join"><i class="education-block" aria-hidden="true"></i><div><h2>Your seat starts here</h2><p>${own ? "Leave your number and we will call you back today." : "Leave your number. An admission counsellor will call you today."}</p>${own ? `<p class="education-ways"><a href="${tel(b)}">${e(b.contact)}</a><a href="mailto:${e(b.email)}">${e(b.email)}</a></p>` : ""}</div>
        <form>${field("Student name", `<input type="text" autocomplete="name" placeholder="Full name" required>`)}
          <div>${field("Phone", `<input type="tel" autocomplete="tel" placeholder="+91" required>`)}${field("City", `<input type="text" autocomplete="address-level2" placeholder="City">`)}</div>
          <div>${field(own ? "Course" : "Programme", `<select><option value="">Choose one</option>${b.services.map((s) => `<option>${e(s)}</option>`).join("")}</select>`)}${field(own ? "Last marks" : "Class 12 marks", `<input type="text" placeholder="% or expected">`)}</div>
          <button class="education-btn" type="submit">${own ? "Ask for a call back" : "Talk to a counsellor"}</button><small>Free guidance, no commitment.</small></form></section>

      <footer class="education-foot">${logo(b)}<p>${own ? `<a href="${tel(b)}">${e(b.contact)}</a>` : "Campus address line, City 000000"}</p><p>© ${new Date().getFullYear()} ${name(b)}</p></footer>`;
    },
    init(root) {
      const menu = root.querySelector(".education-menu");
      menu.addEventListener("click", (ev) => { if (ev.target.closest("a")) menu.open = false; });
    },
  });
})();
