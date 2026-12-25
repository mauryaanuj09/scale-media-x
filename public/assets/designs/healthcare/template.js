/* Healthcare (Medivra). Figma node 6:77. */
(() => {
  const e = Templates.escape;
  const dir = "/assets/designs/healthcare/";
  const icon = (n, cls, size) => `<img class="${cls}" src="${dir}${n}.svg" width="${size}" height="${size}" alt="">`;
  const brand = (b) => `<a class="healthcare-brand" href="#healthcare-top">${b.logo ? `<img class="healthcare-logo" src="${e(b.logo)}" alt="">` : icon("logo", "healthcare-mark", 32)}<span class="healthcare-brand-name" data-name>${e(b.name)}</span></a>`;
  const options = (list) => list.map((s) => `<option>${e(s)}</option>`).join("");

  const specialities = [
    ["heart", "Heart", "Check-ups, angiography and bypass care."],
    ["bone", "Bones and joints", "Knee, hip, spine and sports injuries."],
    ["brain", "Brain and nerves", "Stroke, migraine and epilepsy treatment."],
    ["baby", "Mother and child", "Pregnancy, birth and newborn care."],
    ["eye", "Eyes", "Cataract, LASIK and routine eye tests."],
    ["stethoscope", "General medicine", "Fever, diabetes, blood pressure and more."],
  ];
  // Picks the design's icon that fits a visitor's own service; the stethoscope fits everything else.
  const icons = [["heart", /heart|cardi|bp|blood pressure/i], ["bone", /bone|joint|ortho|physio|spine|knee|sport|chiro/i], ["brain", /brain|neuro|nerve|mental|psych|counsel|therapy/i], ["baby", /bab|child|mother|matern|pregnan|pa?ediat|gyna|fertil|newborn/i], ["eye", /\beyes?\b|vision|lasik|optic|ophthal|cataract/i]];
  const iconFor = (s) => (icons.find(([, re]) => re.test(s)) || ["stethoscope"])[0];
  const lines = [
    "Talk it through with a specialist before you decide.",
    "Clear answers, and a plan made for you.",
    "Every step explained before it starts.",
    "Unhurried visits at a time that suits you.",
    "Follow-up advice whenever you need it.",
    "Gentle care from people who listen.",
  ];
  const doctors = [
    ["Dr. Anil Mehra", "Senior cardiologist", "26 years of practice", "Heart"],
    ["Dr. Sneha Kulkarni", "Pediatrician", "11 years of practice", "Mother and child"],
    ["Dr. Arjun Nair", "Orthopaedic surgeon", "14 years of practice", "Bones and joints"],
  ];

  Templates.add("healthcare", {
    design: true, label: "Healthcare", sample: "Medivra", accent: "#0a7771",
    fonts: "family=Figtree:wght@400;600&family=Red+Hat+Display:wght@500;700",
    cover: "/assets/designs/healthcare/hero.webp",
    services: specialities.map((s) => s[1]),
    render(b) {
      const own = b.ownServices, t = (design, general) => (own ? general : design);
      const title = b.headline || "Good care starts with being heard";
      const cards = own ? b.services.map((s, i) => [iconFor(s), s, lines[i % 6]]) : specialities;
      const choices = own ? b.services : ["Cardiology", "Orthopaedics", "Neurology", "Maternity", "Eye care", "General medicine"];
      // The names in the design are sample people, so a visitor's page shows roles instead.
      const team = own
        ? ["Senior specialist", "Specialist", "Consultant"].map((r, i) => [r, b.services[i % b.services.length], "By appointment"])
        : doctors.map((d) => (b.own ? [d[1], d[3], "By appointment"] : d));
      const nav = [[t("Specialities", "Services"), "care"], [t("Doctors", "Our team"), "doctors"], [t("Health packages", "Your visit"), "visit"], ["Patient stories", "stories"], ["Contact", "contact"]].map(([l, to]) => `<a href="#healthcare-${to}">${l}</a>`).join("");
      const tel = `tel:${e(b.contact.replace(/[^\d+]/g, ""))}`;
      const steps = [
        ["Book in two minutes", "Pick a doctor and time online or by phone."],
        ["Walk in on time", "Your file is ready before you arrive."],
        t(["Tests on the same floor", "Most reports are ready the same day."], ["Leave with a clear plan", "We explain what we found and what comes next."]),
        ["Follow up from home", t("Free video follow-up within 7 days.", "Ask us anything by phone after your visit.")],
      ];
      const stories = [
        [t("“Papa’s surgery was explained to us step by step. We never felt lost.”", "“Papa’s treatment was explained to us step by step. We never felt lost.”"), "Neha Sharma", t("Daughter of a bypass patient", "Daughter of a patient")],
        [t("“Booked at 9, seen at 11, home by 1. I did not expect that from a hospital.”", "“Booked at 9, seen at 11, home by 1. I did not expect it to be that easy.”"), "Imran Sheikh", t("General medicine", "Patient")],
        [t("“The nurses remembered my baby’s name. Small thing, but it stayed with me.”", "“They remembered my name on the second visit. Small thing, but it stayed with me.”"), "Pooja Reddy", t("Maternity", "Patient")],
      ];
      const faqs = [["Do I need a referral?", "No. You can book any specialist directly."], ["Can I cancel or move my slot?", "Yes, up to 2 hours before, free of charge."], ["What should I bring?", "A photo ID, old reports and your insurance card."]];

      return `<div class="healthcare-top" id="healthcare-top"><p>${b.own ? "New patients welcome" : "Open 24 hours, 365 days"}</p><a href="${tel}">${icon("phone", "", 16)}${b.own ? "Call us" : "Emergency"}: ${e(b.contact)}</a></div>
      <header class="healthcare-nav">${brand(b)}<nav class="healthcare-links" aria-label="Main">${nav}</nav><a class="healthcare-btn healthcare-nav-btn" href="#healthcare-contact">Book appointment</a>
        <details class="healthcare-menu"><summary aria-label="Menu"><i></i><i></i></summary><nav aria-label="Menu">${nav}<a href="${tel}">Call us</a></nav></details></header>
      <section class="healthcare-hero"><div class="healthcare-intro">
          <h1 style="--hs:${Math.max(0.5, Math.min(1, 48 / title.length)).toFixed(2)}">${e(title)}</h1>
          <div><p class="healthcare-lead">Specialists who take time to listen, and an appointment that usually starts within 15 minutes of your slot.</p>
            <div class="healthcare-ctas"><a class="healthcare-btn healthcare-btn-2" href="#healthcare-doctors">Find a doctor</a><a class="healthcare-btn healthcare-btn-2" href="${tel}">Call us</a></div></div></div>
        <div class="healthcare-photo"><img src="${b.photo ? e(b.photo) : `${dir}hero.webp`}" alt=""></div>
        <form class="healthcare-book" aria-label="Book an appointment">
          <label><span>${t("Speciality", "Service")}</span><select name="service">${options(choices)}</select></label>
          <label><span>Doctor</span><select name="doctor">${options(["Any available", ...team.map((d) => d[0])])}</select></label>
          <label><span>Date</span><select name="date">${options(["Tomorrow, 10 am", "Tomorrow, 4 pm", "In two days, 11 am", "In three days, 5 pm"])}</select></label>
          <label><span>Your phone</span><input type="tel" name="phone" autocomplete="tel" placeholder="+91" required></label>
          <button class="healthcare-btn" type="submit">Book appointment</button></form></section>
      <ul class="healthcare-numbers">${[["35+", t("specialities under one roof", "treatments under one roof")], ["120", t("full-time doctors", "people on the care team")], ["2 lakh+", "patients treated"], ["4.8 / 5", "average patient rating"]].map(([n, l]) => `<li><b>${n}</b>${l}</li>`).join("")}</ul>
      <section class="healthcare-care" id="healthcare-care"><div class="healthcare-care-top"><h2>What do you need help with?</h2><a class="healthcare-btn" href="#healthcare-contact">${t("See all specialities", "Ask for advice")}</a></div>
        <div class="healthcare-cards healthcare-n${cards.length}">${cards.map(([i, s, d]) => `<article>${icon(i, "healthcare-icon", 34)}<div><h3>${e(s)}</h3><p>${d}</p></div></article>`).join("")}</div></section>
      <section class="healthcare-doctors" id="healthcare-doctors"><h2>Meet the doctor before you meet the doctor</h2>
        <div class="healthcare-team">${team.map(([n, r, y], i) => `<article><div class="healthcare-pic"><img src="${dir}doctor-${i + 1}.webp" width="900" height="1125" alt="" loading="lazy"></div><h3>${e(n)}</h3><p>${e(r)}</p><div class="healthcare-slot"><span>${y}</span><a href="#healthcare-contact">View slots${icon("arrow", "healthcare-arrow", 18)}</a></div></article>`).join("")}</div></section>
      <section class="healthcare-visit" id="healthcare-visit"><div><h2>Your visit, without the waiting room</h2><p class="healthcare-lead">Reports, prescriptions and follow-ups reach you on WhatsApp.</p></div>
        <ol>${steps.map(([h, d], i) => `<li><span>${i + 1}</span><div><h3>${h}</h3><p>${d}</p></div></li>`).join("")}</ol></section>
      <section class="healthcare-stories" id="healthcare-stories"><h2>Told by patients</h2>
        <div class="healthcare-quotes">${stories.map(([q, n, r]) => `<figure><div class="healthcare-stars" role="img" aria-label="5 out of 5 stars">${icon("star", "", 18).repeat(5)}</div><blockquote>${q}</blockquote><figcaption><b>${n}</b>${r}</figcaption></figure>`).join("")}</div></section>
      <section class="healthcare-cover-wrap"><div class="healthcare-cover">${icon("shield", "healthcare-shield", 36)}<div><h3>${t("Cashless treatment with 30+ insurers", "Help with insurance and payment")}</h3><p>Our desk handles the paperwork for you.</p></div><a class="healthcare-btn healthcare-btn-3" href="#healthcare-contact">Check my insurance</a></div></section>
      <section class="healthcare-end" id="healthcare-contact"><div><h2>Before you come in</h2>
          <div class="healthcare-faq">${faqs.map(([q, a]) => `<details open><summary><h3>${q}</h3>${icon("plus", "healthcare-plus", 24)}</summary><p>${a}</p></details>`).join("")}</div></div>
        <form class="healthcare-form"><h3>Request a call back</h3>
          <label><span>Patient name</span><input type="text" name="name" autocomplete="name" placeholder="Full name" required></label>
          <label><span>Phone number</span><input type="tel" name="phone" autocomplete="tel" placeholder="+91" required></label>
          <label><span>${t("Speciality", "Service")}</span><select name="service"><option value="">Choose one</option>${options(choices)}</select></label>
          <label><span>Preferred date</span><input type="date" name="date"></label>
          <button class="healthcare-btn" type="submit">Request call back</button><p>We call within 30 minutes, 8 am to 9 pm.</p></form></section>
      <footer class="healthcare-foot">${brand(b)}<p>${b.own ? `<a href="${tel}">${e(b.contact)}</a><a href="mailto:${e(b.email)}">${e(b.email)}</a>` : "Hospital address line, City 000000"}</p><p>© ${new Date().getFullYear()} <span data-name>${e(b.name)}</span>${b.own ? "" : ". Registration no. here"}</p></footer>`;
    },
    init(root) {
      const menu = root.querySelector(".healthcare-menu");
      menu.addEventListener("click", (ev) => { if (ev.target.closest("a")) menu.open = false; });
    },
  });
})();