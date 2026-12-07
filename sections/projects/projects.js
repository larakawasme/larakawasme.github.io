/* 02 · Projects: an activity feed, like Strava. Content comes from PROJECTS and ME in data.js. */
(() => {
const $ = (s) => document.querySelector(s);
const P = (window.Portfolio = window.Portfolio || {});
const me = typeof ME !== "undefined" ? ME : { name: "Me", initials: "ME" };

// Which club each project was built with (from EXTRAS[].projects in data.js)
const clubOf = {};
(typeof EXTRAS !== "undefined" ? EXTRAS : []).forEach((x, i) => (x.projects || []).forEach((name) => (clubOf[name] = i)));

/* ---------- sidebar: your totals + filter buttons ---------- */
const hours = PROJECTS.reduce((sum, p) => {
  const h = (p.stats || []).find(([label]) => label.toLowerCase() === "hours");
  return sum + (h ? parseFloat(String(h[1]).replace(/,/g, "")) || 0 : 0);
}, 0);
const tech = new Set(PROJECTS.flatMap((p) => p.tags || []));
const types = [...new Set(PROJECTS.map((p) => p.type).filter(Boolean))];

$("#feedSide").innerHTML = `
  <div class="side-me"><span class="avatar big">${me.initials}</span><div><b>${me.name}</b><small>Computer engineering · Vancouver</small></div></div>
  <div class="side-totals">
    <div><small>Projects</small><b>${PROJECTS.length}</b></div>
    <div><small>Hours</small><b>${hours.toLocaleString()}</b></div>
    <div><small>Tools used</small><b>${tech.size}</b></div>
  </div>
  <p class="side-label">Show</p>
  <div class="side-filters" role="group" aria-label="Filter projects">
    <button class="on" data-type="all">All <span>${PROJECTS.length}</span></button>
    ${types.map((t) => `<button data-type="${t}">${t} <span>${PROJECTS.filter((p) => p.type === t).length}</span></button>`).join("")}
  </div>`;

const filterBtns = [...document.querySelectorAll(".side-filters button")];
filterBtns.forEach((b) => b.addEventListener("click", () => {
  filterBtns.forEach((x) => x.classList.toggle("on", x === b));
  cards.forEach((c) => (c.hidden = b.dataset.type !== "all" && c.dataset.type !== b.dataset.type));
}));

/* ---------- the feed: one activity card per project ---------- */
function media(p) {
  return p.video
    ? `<video class="act-media" src="${p.video}" controls muted loop playsinline preload="metadata"></video>`
    : `<div class="act-media empty"><span>${p.icon || "🔧"}</span><small>Video coming soon</small></div>`;
}
const kudosKey = (p) => "kudos:" + p.name;
const hasKudos = (p) => { try { return localStorage.getItem(kudosKey(p)) === "1"; } catch (e) { return false; } };

$("#feed").innerHTML = PROJECTS.map((p, i) => {
  const club = clubOf[p.name];
  return `
  <article class="card act" id="project-${i}" data-type="${p.type || ""}">
    <header class="act-head">
      <span class="avatar">${me.initials}</span>
      <div><b>${me.name}</b><small>${p.date}${p.type ? ` · ${p.icon || ""} ${p.type} build` : ""}</small></div>
    </header>
    <h3>${p.name}</h3>
    <p class="act-desc">${p.desc}</p>
    <div class="act-stats">${(p.stats || []).map(([l, v]) => `<div><small>${l}</small><b>${v}</b></div>`).join("")}</div>
    ${media(p)}
    ${p.pr ? `<p class="act-pr"><span>🏆</span> ${p.pr}</p>` : ""}
    ${p.log && p.log.length ? `<details class="act-splits"><summary>Build splits · ${p.log.length} steps</summary>
      <ol>${p.log.map((l, k) => `<li><b>${String(k + 1).padStart(2, "0")}</b>${l}</li>`).join("")}</ol></details>` : ""}
    <div class="chips">${(p.tags || []).map((t) => `<span>${t}</span>`).join("")}</div>
    <footer class="act-foot">
      <button class="kudos${hasKudos(p) ? " given" : ""}" data-i="${i}" aria-pressed="${hasKudos(p)}">👏 <span>${hasKudos(p) ? "Kudos given" : "Give kudos"}</span></button>
      ${club !== undefined ? `<button class="act-club" data-club="${club}">${EXTRAS[club].icon} ${EXTRAS[club].title}</button>` : ""}
      ${p.code ? `<a class="act-code" href="${p.code}" target="_blank" rel="noopener">Code →</a>` : ""}
    </footer>
  </article>`;
}).join("");

const cards = [...document.querySelectorAll(".act")];

// kudos: just for fun, remembered in the visitor's own browser
document.querySelectorAll(".kudos").forEach((b) => b.addEventListener("click", () => {
  const p = PROJECTS[+b.dataset.i], on = !b.classList.contains("given");
  b.classList.toggle("given", on);
  b.setAttribute("aria-pressed", on);
  b.querySelector("span").textContent = on ? "Kudos given" : "Give kudos";
  b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
  try { on ? localStorage.setItem(kudosKey(p), "1") : localStorage.removeItem(kudosKey(p)); } catch (e) {}
}));

// "built with" club button: jump to that stop on the Sea-to-Sky
document.querySelectorAll(".act-club").forEach((b) => b.addEventListener("click", () => {
  if (P.goToStop) P.goToStop(+b.dataset.club);
  const ex = $("#extras"); if (ex) ex.scrollIntoView({ behavior: "smooth" });
}));

// Other sections (the Sea-to-Sky) can open a project: show it, scroll to it, and highlight it
P.openProject = (i) => {
  const card = cards[i]; if (!card) return;
  if (card.hidden) filterBtns[0].click();
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
};
})();
