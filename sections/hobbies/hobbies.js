/* 04 · Hobbies: run log and bookshelf. Content comes from RUNS and BOOKS in data.js. */
(() => {
const $ = (s) => document.querySelector(s);

// Run log: every run drawn on the same 0–1,200 m scale
const RUN_MAX_KM = Math.max(...RUNS.map((r) => r.km)), RUN_TOP = 1200;
const rx = (km) => (km / RUN_MAX_KM) * 400, ry = (m) => 152 - (m / RUN_TOP) * 140;
const runSvg = $("#runSvg"), runDot = $("#runDot");
$("#runTabs").innerHTML = RUNS.map((r, i) => `<button data-i="${i}">${r.icon} ${r.name}</button>`).join("");
const runBtns = [...document.querySelectorAll("#runTabs button")];
let runAnim = 0;
function showRun(i) {
  const r = RUNS[i];
  runBtns.forEach((b, k) => b.classList.toggle("on", k === i));
  const pts = r.profile.map(([k, m]) => `${rx(k)},${ry(m)}`);
  runSvg.innerHTML = `<path class="run-area" d="M0,160 L${pts.join(" L")} L${rx(r.km)},160 Z"/><path class="run-line" d="M${pts.join(" L")}"/>`;
  $("#runInfo").innerHTML = `<p>${r.note}</p><div class="stats"><div><small>Distance</small><b>${r.km} km</b></div><div><small>Climbing</small><b>${r.gain}</b></div><div><small>My PB</small><b>${r.pb}</b></div></div>`;
  // the runner runs the route (slower uphill)
  cancelAnimationFrame(runAnim);
  const elevRun = (km) => { const p = r.profile; for (let k = 0; k < p.length - 1; k++) if (km <= p[k + 1][0]) return p[k][1] + (p[k + 1][1] - p[k][1]) * (km - p[k][0]) / (p[k + 1][0] - p[k][0]); return p[p.length - 1][1]; };
  let km = 0, last = 0;
  const step = (now) => {
    const dt = last ? Math.min(50, now - last) : 16; last = now;
    const climb = Math.max(0, elevRun(km + 0.05) - elevRun(km)) / 0.05; // m per km
    km = Math.min(r.km, km + dt * 0.0016 * RUN_MAX_KM / 10 / (1 + climb / 150));
    runDot.style.left = (rx(km) / 400) * 100 + "%";
    runDot.style.top = (ry(elevRun(km)) / 160) * 100 + "%";
    if (km < r.km) runAnim = requestAnimationFrame(step);
  };
  runAnim = requestAnimationFrame(step);
}
runBtns.forEach((b) => b.addEventListener("click", () => showRun(+b.dataset.i)));
showRun(0);
// replay the first run when the section scrolls into view
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { showRun(runBtns.findIndex((b) => b.classList.contains("on"))); o.disconnect(); } }, { threshold: 0.5 }).observe($(".run-chart"));

// Bookshelf
$("#shelf").innerHTML = BOOKS.map((b, i) =>
  `<button class="book${b.current ? " current" : ""}" data-i="${i}" style="--c:${b.color};--h:${150 + ((b.title.length * 7) % 40)}px" aria-label="${b.title}">
     <span>${b.title}</span></button>`).join("") + `<span class="bookend">🌲</span>`;
const books = [...document.querySelectorAll(".book")];
function showBook(i) {
  const b = BOOKS[i];
  books.forEach((x, k) => x.classList.toggle("out", k === i));
  $("#bookInfo").innerHTML = `<h4>${b.title}</h4><p class="muted">${b.author}${b.current ? " · 📖 reading now" : ""}</p>
    ${b.rating ? `<p class="stars" aria-label="${b.rating} out of 5">${"★".repeat(b.rating)}${"☆".repeat(5 - b.rating)}</p>` : ""}<p>${b.take}</p>`;
}
books.forEach((x) => x.addEventListener("click", () => showBook(+x.dataset.i)));
showBook(0);
})();
