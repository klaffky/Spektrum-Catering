// ------------------------------------------------------------
// Wochenkarte – hier jede Woche die Gerichte eintragen.
// tags: "vegan", "vegetarisch" (optional)
// ------------------------------------------------------------
const WOCHENKARTE = {
  Montag: [
    { name: "Linseneintopf mit Wurzelgemüse", info: "dazu Bauernbrot", tags: ["vegan"] },
    { name: "Hähnchenbrust in Rahmsauce", info: "mit Reis und Erbsen" },
  ],
  Dienstag: [
    { name: "Kartoffelpuffer mit Apfelmus", info: "frisch gerieben", tags: ["vegetarisch"] },
    { name: "Königsberger Klopse", info: "Kapernsauce, Salzkartoffeln, Rote Bete" },
  ],
  Mittwoch: [
    { name: "Kürbis-Risotto", info: "mit gerösteten Kernen", tags: ["vegetarisch"] },
    { name: "Schweinegulasch", info: "mit Spätzle und Krautsalat" },
  ],
  Donnerstag: [
    { name: "Ofengemüse mit Kichererbsen", info: "Kräuter-Dip", tags: ["vegan"] },
    { name: "Rinderroulade", info: "Rotkohl und Klöße" },
  ],
  Freitag: [
    { name: "Gebratener Fisch", info: "Kartoffelsalat und Remoulade" },
    { name: "Spinat-Lasagne", info: "mit Feldsalat", tags: ["vegetarisch"] },
  ],
};

// Tabs aufbauen (nur auf der Startseite)
const tabs = document.querySelector(".menu__tabs");
const panel = document.querySelector(".menu__panel");
const days = Object.keys(WOCHENKARTE);
if (tabs && panel) {

function showDay(day) {
  tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.day === day));
  panel.innerHTML = WOCHENKARTE[day].map((d, i) => `
    <div class="dish">
      <span class="dish__no">${i + 1}.</span>
      <div>
        <div class="dish__name">${d.name}${(d.tags || []).map(t => `<span class="badge">${t}</span>`).join("")}</div>
        ${d.info ? `<div class="dish__info">${d.info}</div>` : ""}
      </div>
    </div>`).join("");
}

days.forEach(day => {
  const b = document.createElement("button");
  b.type = "button";
  b.role = "tab";
  b.textContent = day;
  b.dataset.day = day;
  b.addEventListener("click", () => showDay(day));
  tabs.appendChild(b);
});

// heutigen Wochentag vorauswählen (Wochenende → Montag)
const wd = new Date().getDay(); // 0 = So
showDay(days[wd >= 1 && wd <= 5 ? wd - 1 : 0]);
}

// Datum auf dem Bon, Jahr im Footer
const today = document.querySelector("[data-today]");
if (today) today.textContent =
  new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
document.querySelector("[data-year]").textContent = new Date().getFullYear();

// Mobile Navigation
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = open ? "Schließen" : "Menü";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", false);
  toggle.textContent = "Menü";
}));

// Anfrageformular → E-Mail
document.getElementById("anfrage")?.addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = `Anfrage: ${f.get("anlass")}`;
  const body =
    `Name: ${f.get("name")}\nKontakt: ${f.get("kontakt")}\nAnlass: ${f.get("anlass")}\n` +
    `Gäste: ${f.get("gaeste") || "–"}\n\n${f.get("nachricht")}`;
  location.href = `mailto:info@spektrum-kantine.de?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// ------------------------------------------------------------
// Catering: Anlässe – Texte hier anpassen
// ------------------------------------------------------------
const ANLAESSE = {
  Hochzeit: {
    titel: "Der schönste Tag verdient mehr als Schnittchen.",
    text: "Vom Sektempfang bis zum Mitternachtssnack: Wir stimmen jedes Detail mit euch ab, damit ihr euch nur noch um eins kümmern müsst – euch.",
    format: "Gesetztes Menü",
    ideen: ["Häppchen zum Sektempfang", "Menü in mehreren Gängen oder großes Buffet", "Herzhafter Mitternachtssnack"],
  },
  Firmenfeier: {
    titel: "Teamessen, Sommerfest, Weihnachtsfeier.",
    text: "Gutes Essen ist die beste Teambuilding-Maßnahme. Und ganz nebenbei unterstützt euer Unternehmen inklusive Arbeitsplätze in Berlin.",
    format: "Flying Dinner",
    ideen: ["Fingerfood für den Stehempfang", "Warmes Buffet zur Weihnachtsfeier", "Mittagessen für Workshops und Klausuren"],
  },
  Familienfest: {
    titel: "Wie bei Oma. Nur ohne, dass Oma kochen muss.",
    text: "Geburtstag, Jugendweihe, Taufe oder Jubiläum: Wir kochen ehrliche Hausmannskost für die ganze Familie – von klein bis groß.",
    format: "Buffet",
    ideen: ["Klassiker der Hausmannskost", "Gerichte, die auch Kindern schmecken", "Vegetarische und vegane Alternativen"],
  },
  Events: {
    titel: "Vereinsfest, Vernissage, Kiezfest.",
    text: "Viele Leute, wenig Platz, alle in Bewegung? Dann planen wir Essen, das sich gut im Stehen und Gehen genießen lässt.",
    format: "Flying Dinner",
    ideen: ["Fingerfood zum Herumgehen", "Suppe aus dem großen Topf", "Vegane Häppchen"],
  },
};
const FORMATE = ["Buffet", "Flying Dinner", "Gesetztes Menü", "Noch unsicher"];
const KUECHE = ["Klassisch", "Vegetarisch", "Vegan", "Gemischt"];

const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const plan = { anlass: "Hochzeit", format: "Gesetztes Menü", kueche: "Gemischt", gaeste: 40 };

const occTabs = document.querySelector(".occasion__tabs");
const occPanel = document.querySelector(".occasion__panel");
const planer = document.getElementById("planer");

function showAnlass(name) {
  const a = ANLAESSE[name];
  occTabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.v === name));
  occPanel.innerHTML = `
    <div>
      <h4>${esc(a.titel)}</h4>
      <p>${esc(a.text)}</p>
      <span class="occasion__fmt">Unser Tipp: ${esc(a.format)}</span>
    </div>
    <ul class="occasion__ideas">
      ${a.ideen.map(i => `<li>${esc(i)}</li>`).join("")}
      <li><small>Das sind Ideen – das Menü stellen wir mit euch gemeinsam zusammen.</small></li>
    </ul>`;
}

function setChip(name, value) {
  plan[name] = value;
  planer.querySelectorAll(`.chips[data-name="${name}"] button`).forEach(b => b.setAttribute("aria-pressed", b.dataset.v === value));
  updateSum();
}

function updateSum() {
  const g = plan.gaeste >= 300 ? "300 oder mehr" : `ca. ${plan.gaeste}`;
  const f = plan.format === "Noch unsicher" ? "ein passendes Format" : plan.format;
  planer.querySelector(".planer__sum").textContent =
    `${plan.anlass} für ${g} Gäste, ${f}, Küche: ${plan.kueche.toLowerCase()}.`;
}

if (occTabs && planer) {
  Object.keys(ANLAESSE).forEach(name => {
    const b = document.createElement("button");
    b.type = "button"; b.role = "tab"; b.textContent = name; b.dataset.v = name;
    b.addEventListener("click", () => {
      showAnlass(name);
      setChip("anlass", name);
      setChip("format", ANLAESSE[name].format);
    });
    occTabs.appendChild(b);
  });

  const lists = { anlass: Object.keys(ANLAESSE), format: FORMATE, kueche: KUECHE };
  planer.querySelectorAll(".chips").forEach(box => {
    const name = box.dataset.name;
    box.innerHTML = lists[name].map(v => `<button type="button" data-v="${esc(v)}" aria-pressed="false">${esc(v)}</button>`).join("");
    box.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      setChip(name, b.dataset.v);
      if (name === "anlass") showAnlass(b.dataset.v);
    });
  });

  const range = document.getElementById("planer-gaeste");
  const out = document.getElementById("gaeste-out");
  range.addEventListener("input", () => {
    plan.gaeste = +range.value;
    out.textContent = plan.gaeste >= 300 ? "300+" : plan.gaeste;
    updateSum();
  });

  showAnlass(plan.anlass);
  ["anlass", "format", "kueche"].forEach(n => setChip(n, plan[n]));

  // Planer → Kontaktformular vorausfüllen
  planer.addEventListener("submit", e => {
    e.preventDefault();
    const form = document.getElementById("anfrage");
    form.anlass.value = plan.anlass === "Events" ? "Anderes Event" : plan.anlass;
    form.gaeste.value = plan.gaeste;
    form.nachricht.value =
      `Format: ${plan.format}\nKüche: ${plan.kueche}\n\nDatum und Ort: \nWeitere Wünsche: `;
    document.getElementById("kontakt").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    form.classList.remove("is-flash"); void form.offsetWidth; form.classList.add("is-flash");
    setTimeout(() => form.name.focus({ preventScroll: true }), 700);
  });
}

// ------------------------------------------------------------
// Überschriften in Zeilen zerlegen (für die Animation)
// ------------------------------------------------------------
document.querySelectorAll(".split").forEach(h => {
  h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i)
    .map((line, i) => `<span class="ln" style="--l:${i}"><span>${line.trim()}</span></span>`).join("");
});
const heroTitle = document.querySelector(".hero h1");
if (heroTitle) requestAnimationFrame(() => requestAnimationFrame(() => heroTitle.classList.add("is-in")));

// ------------------------------------------------------------
// Einblenden beim Scrollen, gestaffelt
// ------------------------------------------------------------
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
}, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

const groups = [".places__grid > *", ".formats li", ".steps__row > div", ".about__grid > *", ".contact__grid > *"];
groups.forEach(sel => document.querySelectorAll(sel).forEach((el, i) => el.style.setProperty("--i", i)));
document.querySelectorAll(".section__head, .promo__title, .promo__text, .promo__actions, .menu__board, .occasion, .good, .planer, .steps, .foot__cta, " + groups.join(", "))
  .forEach(el => { el.classList.add("reveal"); io.observe(el); });
document.querySelectorAll(".promo__text, .promo__actions").forEach((el, i) => el.style.setProperty("--i", i + 2));

// ------------------------------------------------------------
// Schwebender Catering-Button: nach dem Hero zeigen,
// ausblenden, sobald Planer oder Kontakt sichtbar sind
// ------------------------------------------------------------
const fab = document.querySelector(".fab");
if (fab) {
  const hide = new Set();
  let pastHero = false;
  const sync = () => fab.classList.toggle("is-visible", pastHero && hide.size === 0);
  new IntersectionObserver(([en]) => { pastHero = !en.isIntersecting; sync(); })
    .observe(document.querySelector(".hero"));
  const fabWatch = new IntersectionObserver(entries => {
    entries.forEach(en => en.isIntersecting ? hide.add(en.target) : hide.delete(en.target));
    sync();
  });
  ["planer", "kontakt"].forEach(id => { const el = document.getElementById(id); if (el) fabWatch.observe(el); });
  document.querySelector(".foot") && fabWatch.observe(document.querySelector(".foot"));
}
