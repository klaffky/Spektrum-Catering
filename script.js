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

// sanftes Einblenden
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".section__head, .place, .menu__board, .formats li, .steps, .about__grid > *, .contact__grid > *")
  .forEach(el => { el.classList.add("reveal"); io.observe(el); });
