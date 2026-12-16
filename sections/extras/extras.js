/* 03 · Extracurriculars: the Sea-to-Sky ride. Content comes from EXTRAS in data.js. */
(() => {
const $ = (s) => document.querySelector(s);
const P = (window.Portfolio = window.Portfolio || {});

// Rough elevation of Highway 99 (km from Stanley Park, metres)
const PROFILE = [[0,5],[3,60],[8,40],[15,110],[20,25],[26,120],[33,40],[38,10],[47,15],[52,40],[60,10],[66,80],[72,240],[78,320],[85,280],[92,450],[100,580],[106,520],[112,640],[118,610],[122,670]];
const TOTAL = 122, YMAX = 800, VW = 1000, VH = 240, TOP = 40;
const elevAt = (km) => {
  for (let i = 0; i < PROFILE.length - 1; i++) {
    const [k0, e0] = PROFILE[i], [k1, e1] = PROFILE[i + 1];
    if (km <= k1) return e0 + (e1 - e0) * ((km - k0) / (k1 - k0));
  }
  return PROFILE[PROFILE.length - 1][1];
};
const X = (km) => (km / TOTAL) * VW;
const Y = (e) => VH - 20 - (e / YMAX) * (VH - TOP - 20);

const svg = $("#s2sSvg");
const area = `M0,${VH} ` + PROFILE.map(([k, e]) => `L${X(k)},${Y(e)}`).join(" ") + ` L${VW},${VH}Z`;
const line = PROFILE.map(([k, e], i) => `${i ? "L" : "M"}${X(k)},${Y(e)}`).join(" ");
// background: Coast Mountains, the Stawamus Chief at Squamish, Howe Sound
svg.innerHTML = `
  <path class="s2s-far" d="M0 120 L60 90 L120 110 L190 70 L250 95 L330 60 L400 92 L470 55 L520 70 L560 40 L600 75 L660 45 L720 80 L790 30 L840 60 L900 25 L960 55 L1000 40 V240 H0Z"/>
  <path class="s2s-chief" d="M470 ${VH} L470 150 Q478 108 505 104 Q530 104 540 128 L548 ${VH}Z"/>
  <text class="s2s-tag" x="505" y="96" text-anchor="middle">the Chief</text>
  <path class="s2s-area" d="${area}"/>
  <path class="s2s-done" id="s2sDone" d="${area}" clip-path="url(#s2sClip)"/>
  <path class="s2s-line" d="${line}"/>
  <rect class="s2s-sea" x="${X(17)}" y="${VH - 22}" width="${X(56) - X(17)}" height="22"/>
  <text class="s2s-tag sea" x="${(X(17) + X(56)) / 2}" y="${VH - 6}" text-anchor="middle">Howe Sound</text>
  <defs><clipPath id="s2sClip"><rect id="s2sClipR" x="0" y="0" width="0" height="${VH}"/></clipPath></defs>`;

const stopsEl = $("#s2sStops");
stopsEl.innerHTML = EXTRAS.map((x, i) =>
  `<button class="s2s-stop${x.projects && x.projects.length ? "" : " people"}" data-i="${i}" style="left:${(x.km / TOTAL) * 100}%">
     <span class="pin">${x.icon}</span><span class="name">${x.place}</span>
   </button>`).join("");
const stopBtns = [...stopsEl.querySelectorAll(".s2s-stop")];
stopBtns.forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); goToStop(+b.dataset.i); }));

let km = 0, current = -1;
const strip = $("#s2s"), bikeEl = $("#s2sBike");
function setKm(v) {
  km = Math.max(0, Math.min(TOTAL, v));
  const e = elevAt(km);
  bikeEl.style.left = (km / TOTAL) * 100 + "%";
  bikeEl.style.top = (Y(e) / VH) * 100 + "%";
  const slope = (elevAt(Math.min(TOTAL, km + 1)) - elevAt(Math.max(0, km - 1))) / 2; // metres per km
  bikeEl.style.setProperty("--tilt", `${Math.max(-12, Math.min(12, -slope / 12))}deg`);
  $("#s2sClipR").setAttribute("width", X(km));
  $("#s2sKm").textContent = km.toFixed(0);
  $("#s2sElev").textContent = Math.round(e);
  strip.setAttribute("aria-valuenow", Math.round(km));
  // the card shows the last stop you've reached
  let idx = 0;
  EXTRAS.forEach((x, i) => { if (x.km <= km + 0.5) idx = i; });
  if (idx !== current) showStop(idx);
}
function showStop(i) {
  current = i;
  stopBtns.forEach((b, k) => { b.classList.toggle("on", k === i); b.classList.toggle("passed", EXTRAS[k].km <= km + 0.5); });
  const x = EXTRAS[i];
  const projs = (x.projects || []).map((n) => PROJECTS.findIndex((p) => p.name === n)).filter((k) => k >= 0);
  $("#s2sCard").innerHTML = `
    <div class="s2s-icon">${x.icon}</div>
    <div>
      <p class="eyebrow">km ${x.km} · ${x.place}</p>
      <h3>${x.title}</h3>
      <p class="org">${x.role} · ${x.when}</p>
      <p>${x.text}</p>
      ${x.impact ? `<div class="stats">${x.impact.map(([l, v]) => `<div><small>${l}</small><b>${v}</b></div>`).join("")}</div>` : ""}
      ${projs.length ? `<div class="built"><small>Projects built here</small>${projs.map((k) => `<button class="proj-link" data-p="${k}">${PROJECTS[k].icon} ${PROJECTS[k].name} →</button>`).join("")}</div>` : ""}
    </div>`;
  $("#s2sCard").querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => P.openProject(+b.dataset.p, true)));
}
function goToStop(i) { stopRide(); animateTo(EXTRAS[i].km); }
P.goToStop = goToStop;

let anim = 0;
function animateTo(target, ms = 900) {
  cancelAnimationFrame(anim);
  const from = km, t0 = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - t0) / ms), ease = 1 - (1 - t) ** 3;
    setKm(from + (target - from) * ease);
    if (t < 1) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}

// drag the bike (anywhere on the strip)
let dragging = false;
const kmFromEvent = (e) => { const r = strip.getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * TOTAL; };
strip.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".s2s-stop")) return;
  stopRide(); cancelAnimationFrame(anim); dragging = true; strip.setPointerCapture(e.pointerId); setKm(kmFromEvent(e));
});
strip.addEventListener("pointermove", (e) => dragging && setKm(kmFromEvent(e)));
strip.addEventListener("pointerup", () => (dragging = false));
strip.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") { setKm(km + 2); e.preventDefault(); }
  if (e.key === "ArrowLeft") { setKm(km - 2); e.preventDefault(); }
});

// "Ride to Whistler": rides the highway, pausing at each stop
let riding = false, rideRaf = 0, pauseUntil = 0, lastT = 0;
const playBtn = $("#s2sPlay");
function stopRide() { riding = false; cancelAnimationFrame(rideRaf); playBtn.textContent = "▶ Ride to Whistler"; }
playBtn.addEventListener("click", () => {
  if (riding) return stopRide();
  cancelAnimationFrame(anim);
  riding = true; playBtn.textContent = "⏸ Pause"; lastT = 0;
  if (km >= TOTAL - 0.5) setKm(0);
  const step = (now) => {
    if (!riding) return;
    const dt = lastT ? now - lastT : 16; lastT = now;
    if (now > pauseUntil) {
      const before = current;
      // slower on the climbs, like a real ride
      const slope = Math.max(0, elevAt(km + 1) - elevAt(km));
      setKm(km + dt * 0.012 / (1 + slope / 40));
      if (current !== before) pauseUntil = now + 1600;
    }
    if (km >= TOTAL) return stopRide();
    rideRaf = requestAnimationFrame(step);
  };
  rideRaf = requestAnimationFrame(step);
});
setKm(0);
})();
