/* 02 · Projects: an activity feed, like Strava. Content comes from PROJECTS in data.js.
   Each card starts small; "More" opens it to show the video, build splits, tools and links. */
(() => {
const $ = (s) => document.querySelector(s);
const P = (window.Portfolio = window.Portfolio || {});

// Which club each project was built with (from EXTRAS[].projects in data.js)
const clubOf = {};
(typeof EXTRAS !== "undefined" ? EXTRAS : []).forEach((x, i) => (x.projects || []).forEach((name) => (clubOf[name] = i)));

/* ---------- filter buttons, one per project type ---------- */
const types = [...new Set(PROJECTS.map((p) => p.type).filter(Boolean))];
$("#feedSide").innerHTML = `
  <div class="side-filters" role="group" aria-label="Filter projects">
    <button class="on" data-type="all">All</button>
    ${types.map((t) => `<button data-type="${t}">${t}</button>`).join("")}
  </div>`;
const filterBtns = [...document.querySelectorAll(".side-filters button")];
filterBtns.forEach((b) => b.addEventListener("click", () => {
  filterBtns.forEach((x) => x.classList.toggle("on", x === b));
  cards.forEach((c) => (c.hidden = b.dataset.type !== "all" && c.dataset.type !== b.dataset.type));
}));

/* ---------- the cards ---------- */
function media(p) {
  return p.video
    ? `<video class="act-media" src="${p.video}" controls muted loop playsinline preload="metadata"></video>`
    : `<div class="act-media empty"><span>${p.icon || "🔧"}</span><small>Video coming soon</small></div>`;
}
// The write-up: text becomes paragraphs, { image, caption } becomes a picture
function writeUp(p) {
  const parts = (p.more || []).map((b) =>
    typeof b === "string"
      ? `<p>${b}</p>`
      : b && b.image
        ? `<figure><img src="${b.image}" alt="${b.caption || p.name}" loading="lazy" />${b.caption ? `<figcaption>${b.caption}</figcaption>` : ""}</figure>`
        : "");
  return parts.length ? `<div class="act-story">${parts.join("")}</div>` : "";
}
const kudosKey = (p) => "kudos:" + p.name;
const hasKudos = (p) => { try { return localStorage.getItem(kudosKey(p)) === "1"; } catch (e) { return false; } };

$("#feed").innerHTML = PROJECTS.map((p, i) => {
  const club = clubOf[p.name];
  return `
  <article class="card act" id="project-${i}" data-type="${p.type || ""}">
    <p class="act-when"><span class="act-dates">${p.dates || p.date || ""}</span>${p.type ? `<span class="act-type">${p.icon || ""} ${p.type}</span>` : ""}</p>
    <h3>${p.name}</h3>
    <p class="act-desc">${p.desc}</p>
    <div class="act-stats">${(p.stats || []).map(([l, v]) => `<div><small>${l}</small><b>${v}</b></div>`).join("")}</div>
    ${p.pr ? `<p class="act-pr"><span>🏆</span> ${p.pr}</p>` : ""}

    <div class="act-more" id="more-${i}" hidden>
      ${media(p)}
      ${writeUp(p)}
      ${p.tags && p.tags.length ? `<h4>Built with</h4><div class="chips">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>` : ""}
      ${club !== undefined ? `<button class="act-club" data-club="${club}">${EXTRAS[club].icon} Made with ${EXTRAS[club].title} →</button>` : ""}
    </div>

    <footer class="act-foot">
      <button class="kudos${hasKudos(p) ? " given" : ""}" data-i="${i}" aria-pressed="${hasKudos(p)}">👏 <span>${hasKudos(p) ? "Kudos given" : "Give kudos"}</span></button>
      ${p.code ? `<a class="act-code" href="${p.code}" target="_blank" rel="noopener">Code</a>` : ""}
      <button class="act-toggle" aria-expanded="false" aria-controls="more-${i}">More <span aria-hidden="true">↓</span></button>
    </footer>
  </article>`;
}).join("");

const cards = [...document.querySelectorAll(".act")];

// open / close a card
function setOpen(card, open) {
  card.classList.toggle("open", open);
  card.querySelector(".act-more").hidden = !open;
  const t = card.querySelector(".act-toggle");
  t.setAttribute("aria-expanded", open);
  t.innerHTML = open ? `Less <span aria-hidden="true">↑</span>` : `More <span aria-hidden="true">↓</span>`;
}
cards.forEach((card) => {
  card.querySelector(".act-toggle").addEventListener("click", () => {
    const open = !card.classList.contains("open");
    setOpen(card, open);
    if (open) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  card.querySelector("h3").addEventListener("click", () => card.querySelector(".act-toggle").click());
});

// kudos: just for fun, remembered in the visitor's own browser
document.querySelectorAll(".kudos").forEach((b) => b.addEventListener("click", () => {
  const p = PROJECTS[+b.dataset.i], on = !b.classList.contains("given");
  b.classList.toggle("given", on);
  b.setAttribute("aria-pressed", on);
  b.querySelector("span").textContent = on ? "Kudos given" : "Give kudos";
  b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
  try { on ? localStorage.setItem(kudosKey(p), "1") : localStorage.removeItem(kudosKey(p)); } catch (e) {}
}));

// "made with" club button: jump to that stop on the Sea-to-Sky
document.querySelectorAll(".act-club").forEach((b) => b.addEventListener("click", () => {
  if (P.goToStop) P.goToStop(+b.dataset.club);
  const ex = $("#extras"); if (ex) ex.scrollIntoView({ behavior: "smooth" });
}));

// Other sections (the Sea-to-Sky) can open a project: show it, open it, scroll to it, highlight it
P.openProject = (i) => {
  const card = cards[i]; if (!card) return;
  if (card.hidden) filterBtns[0].click();
  setOpen(card, true);
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
};
})();
