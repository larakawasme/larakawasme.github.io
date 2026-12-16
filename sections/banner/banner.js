/* The top banner. Two styles: the window seat and the Fair Isle knit.
   Pick one in data.js (BANNER), or try either by adding ?banner=window or ?banner=knit to the address. */
(() => {
/* Personal banner samples: 1 Fair Isle, 2 rotating words, 3 window seat, 5 sketchbook */
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => toHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));
const shade = (h, t) => (t > 0 ? mix(h, "#ffffff", t) : mix(h, "#000000", -t));
 
const bgColor = getComputedStyle(document.documentElement)
  .getPropertyValue("--bg")
  .trim();

 
/* ======================= 1 · FAIR ISLE ======================= */
function startKnit() {
  const cv = document.getElementById("knit"), ctx = cv.getContext("2d");
  const C = { cream: "#F6E9D6", navy: "#0B3A30", rust: "#F0805E", forest: "#5F8C70", ocean: "#4F9691", oat: "#F7C3B5", char: "#355E58", mist: "#BCDDDC" };
  // charts: X = pattern colour, . = background colour
  const M = {
    tree: ["....X....", "...XXX...", "..XXXXX..", "...XXX...", "..XXXXX..", ".XXXXXXX.", "..XXXXX..", ".XXXXXXX.", "XXXXXXXXX", "....X....", "....X...."],
    mountain: ["......X.....", ".....XXX....", "....XX.XX...", "...XXXXXXX.X", "..XXXXXXXXXX", ".XXXXXXXXXXX", "XXXXXXXXXXXX"],
    orca: ["..........X.......", ".........XX.......", "........XXX.......", "...XXXXXXXXXXX...X", ".XXX.XXXXXXXXXXXXX", "XXXXXXXXXXXX..XX.X", "..XXX....XXX......"],
    cat: ["X.....X...", "XX...XX...", "XXXXXXX...", "X.XXX.X...", "XXXXXXX...", ".XXXXX....", "XXXXXXX...", "XXXXXXX..X", "XXXXXXX.X.", "XXXXXXXX.."],
    cup: ["..X..X....", ".X..X.....", "..X..X....", "XXXXXXX...", "XXXXXXXXX.", "XXXXXXX.X.", "XXXXXXXXX.", ".XXXXX...."],
    zig: ["X...X...", ".X.X.X.X", "..X...X."],
    dots: ["X..", "...", ".X."],
    wave: ["..XX....", ".X..X..X", "X....XX."],
  };
  // bands from the bottom of the sweater upward
  const BANDS = [
    { solid: "navy", h: 2 }, { m: ["zig"], fg: "rust", bg: "cream" }, { solid: "cream", h: 1 },
    { m: ["mountain"], fg: "forest", bg: "cream", gap: 0 }, { solid: "cream", h: 1 }, { m: ["wave"], fg: "ocean", bg: "mist" },
    { m: ["orca"], fg: "navy", bg: "mist", gap: 6 }, { m: ["wave"], fg: "ocean", bg: "mist" }, { solid: "navy", h: 1 },
    { m: ["dots"], fg: "oat", bg: "navy" }, { solid: "navy", h: 1 }, { solid: "cream", h: 1 },
    { m: ["tree"], fg: "forest", bg: "cream", gap: 3 }, { solid: "cream", h: 1 }, { m: ["zig"], fg: "rust", bg: "oat" },
    { solid: "oat", h: 1 }, { m: ["cat", "cup"], fg: "char", bg: "oat", gap: 4 }, { solid: "oat", h: 1 }, { m: ["dots"], fg: "rust", bg: "oat" },
  ];
  function bandRows(b, cols) {
    if (b.solid) return Array.from({ length: b.h }, () => Array(cols).fill(b.solid));
    const charts = b.m.map((k) => M[k]), h = Math.max(...charts.map((c) => c.length)), gap = b.gap ?? 0;
    const rows = Array.from({ length: h }, () => []);
    let ci = 0;
    while (rows[0].length < cols) {
      const ch = charts[ci % charts.length], w = ch[0].length, pad = h - ch.length;
      for (let r = 0; r < h; r++) {
        const line = r < pad ? ".".repeat(w) : ch[r - pad];
        for (const c of line + ".".repeat(gap)) rows[r].push(c === "X" ? b.fg : b.bg);
      }
      ci++;
    }
    return rows.reverse().map((r) => r.slice(0, cols)); // bottom row first
  }
 
  const STW = 18, STH = 15, sprites = {};
  function sprite(color, v) {
    const key = color + v;
    if (sprites[key]) return sprites[key];
    const base = shade(C[color], v);
    const s = document.createElement("canvas"); s.width = STW; s.height = Math.ceil(STH * 1.4);
    const g = s.getContext("2d");
    for (const side of [-1, 1]) {
      g.save(); g.translate(STW / 2 + side * STW * 0.2, s.height * 0.55); g.rotate(side * 0.42);
      const rx = STW * 0.27, ry = STH * 0.66;
      const gr = g.createLinearGradient(-rx, -ry, rx * 0.6, ry);
      gr.addColorStop(0, shade(base, 0.22)); gr.addColorStop(0.45, base); gr.addColorStop(1, shade(base, -0.32));
      g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = shade(base, -0.4); g.globalAlpha = 0.45; g.lineWidth = 0.8; g.stroke();
      g.globalAlpha = 0.22; g.strokeStyle = shade(base, 0.45); g.lineWidth = 0.6;   // twist of the yarn
      for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(-rx * 0.55 + k * 2, -ry * 0.55); g.quadraticCurveTo(k * 2, 0, rx * 0.45 + k * 2, ry * 0.55); g.stroke(); }
      g.restore();
    }
    return (sprites[key] = s);
  }
 
  let W, H, chart = [], start = 0;
  function build() {
    const d = Math.min(devicePixelRatio, 2); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const cols = Math.ceil(W / STW) + 1, need = Math.ceil(H / STH) + 2;
    chart = [];
    let k = 0;
    while (chart.length < need) chart.push(...bandRows(BANDS[k++ % BANDS.length], cols));
  }
  const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  function draw(rowsShown) {
    ctx.fillStyle = "#e9d8c2"; ctx.fillRect(0, 0, W, H);
    for (let r = Math.min(chart.length, Math.ceil(rowsShown)) - 1; r >= 0; r--) {   // top rows first, lower rows overlap them
      const y = H - (r + 1) * STH - STH * 0.35, row = chart[r];
      for (let c = 0; c < row.length; c++) {
        const v = (hash(r, c) - 0.5) * 0.07;
        ctx.drawImage(sprite(row[c], Math.round(v * 100) / 100), c * STW, y);
      }
    }
  }
  function run(now) {
    const rows = (now - start) / 45;          // a new row every 45 ms
    draw(rows);
    if (rows < chart.length) requestAnimationFrame(run);
  }
  build();
  new ResizeObserver(() => { build(); draw(chart.length); }).observe(cv);
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { start = performance.now(); requestAnimationFrame(run); o.disconnect(); } }, { threshold: 0.3 }).observe(cv);
}
 
/* ======================= 3 · WINDOW SEAT (real North Shore skyline, real Vancouver time) ======================= */
function startWindow() {
  const banner = document.getElementById("top"), cv = document.getElementById("view"), ctx = cv.getContext("2d"), clock = document.getElementById("clock");
  // colours through the day: [hour, skyTop, skyBottom, mountains, ocean, wall, window light]
  const KEYS = [
    [0, "#0b1a24", "#1d3340", "#0d1d22", "#0c1b22", "#2c2a28", "#3c5a66"],
    [5.5, "#2c3a52", "#F0A08C", "#3d4552", "#3f4e5c", "#7a5f58", "#FDC1B4"],
    [7.5, "#86b4cc", "#FBE3CF", "#5f7f86", "#5d9590", "#ecd3c3", "#FFE6D2"],
    [12, "#78aed0", "#dbecef", "#5d7e86", "#4f9691", "#efd9c8", "#FFF4E6"],
    [16, "#6d9cc6", "#FBD2B0", "#5b6f7a", "#5f8c8c", "#eecdb6", "#FFD9BE"],
    [17.5, "#3c4f7a", "#FF8F6B", "#3f4c63", "#4a5c70", "#d9a690", "#FFB49C"],
    [19, "#1f2b4a", "#c7616a", "#26324a", "#2a3a50", "#7a5650", "#E58A86"],
    [21, "#0e1a2c", "#26364c", "#122028", "#101e28", "#33302c", "#4a6676"],
    [24, "#0b1a24", "#1d3340", "#0d1d22", "#0c1b22", "#2c2a28", "#3c5a66"],
  ];
  const palette = (h) => { let k = 0; while (KEYS[k + 1][0] < h) k++; const a = KEYS[k], b = KEYS[k + 1], t = (h - a[0]) / (b[0] - a[0]); return a.slice(1).map((c, i) => mix(c, b[i + 1], t)); };
  const vanNow = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Vancouver", hour: "numeric", minute: "numeric", month: "numeric", hour12: false }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { h: (+p.hour % 24) + +p.minute / 60, month: +p.month };
  };
  let forced = null;
  const PRESETS = [["Now", null], ["Dawn", 6.3], ["Day", 12], ["Sunset", 17.4], ["Night", 22.5]];
  clock.innerHTML = `<span id="vt"></span>` + PRESETS.map(([l, h]) => `<button data-h="${h}">${l}</button>`).join("");
  clock.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { forced = b.dataset.h === "null" ? null : +b.dataset.h; clock.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); }));
  clock.querySelector("button").classList.add("on");
 
  /* ---- the real skyline seen from Spanish Banks, computed from elevation data ---- */
  const VIEW = { lat: 49.2772, lon: -123.2065, h: 6 };        // standing on Spanish Banks, looking north
  const AZ0 = -14, AZ1 = 62, N = 320;                           // left edge ≈ Cypress/Hollyburn, right edge ≈ Seymour
  const BANDS = [[17000, 38000], [10500, 17000], [1500, 10500]]; // far, middle, near ranges
  let sky = null;                                               // sky[band] = {ang, top}
  (async () => {
    try {
      const Z = 11, TX0 = 322, TY0 = 698, Wp = 768, Hp = 1024;
      const c = document.createElement("canvas"); c.width = Wp; c.height = Hp; const g = c.getContext("2d", { willReadFrequently: true });
      await Promise.all([0, 1, 2].flatMap((a) => [0, 1, 2, 3].map((b) => new Promise((res, rej) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => { g.drawImage(im, a * 256, b * 256); res(); }; im.onerror = rej; im.src = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${TX0 + a}/${TY0 + b}.png`; }))));
      const d = g.getImageData(0, 0, Wp, Hp).data;
      const E = (lat, lon) => {
        const px = ((lon + 180) / 360) * 256 * 2 ** Z - TX0 * 256, r = (lat * Math.PI) / 180;
        const py = ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 256 * 2 ** Z - TY0 * 256;
        if (px < 0 || py < 0 || px >= Wp - 1 || py >= Hp - 1) return 0;
        const i = ((py | 0) * Wp + (px | 0)) * 4; return d[i] * 256 + d[i + 1] + d[i + 2] / 256 - 32768;
      };
      const out = BANDS.map(() => ({ ang: new Float32Array(N), top: new Float32Array(N) }));
      const kLon = 111320 * Math.cos((VIEW.lat * Math.PI) / 180);
      for (let i = 0; i < N; i++) {
        const az = ((AZ0 + ((AZ1 - AZ0) * i) / (N - 1)) * Math.PI) / 180, ca = Math.cos(az), sa = Math.sin(az);
        for (let dist = 1500; dist < 38000; dist += 80) {
          const h = E(VIEW.lat + (dist * ca) / 111200, VIEW.lon + (dist * sa) / kLon);
          if (h <= 1) continue;
          const ang = (h - VIEW.h - (dist * dist) / (2 * 6371000) * 0.87) / dist;   // earth curvature + refraction
          const b = BANDS.findIndex(([n, f]) => dist >= n && dist < f);
          if (ang > out[b].ang[i]) { out[b].ang[i] = ang; out[b].top[i] = h; }
        }
      }
      // each nearer band also hides what is behind it, so carry the max forward
      for (let i = 0; i < N; i++) { out[1].ang[i] = Math.max(out[1].ang[i], out[2].ang[i]); out[0].ang[i] = Math.max(out[0].ang[i], out[1].ang[i]); }
      sky = out;
    } catch (e) { sky = null; }
  })();
 
  let W, H, stars = [];
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  function size() { const dp = Math.min(devicePixelRatio, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dp; cv.height = H * dp; ctx.setTransform(dp, 0, 0, dp, 0, 0); seed = 7; stars = Array.from({ length: 90 }, () => [rnd(), rnd() * 0.45, rnd()]); }
  new ResizeObserver(size).observe(cv); size();
  const lum = (h) => { const [r, g, b] = hex(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
 
  // a pod of orcas: bull (tall straight fin), two females, a calf
  const POD = [
    { dx: 0, s: 1.15, fin: 1.9, curve: 0.05, delay: 0 },
    { dx: -0.09, s: 0.95, fin: 0.95, curve: 0.35, delay: 0.7 },
    { dx: -0.16, s: 0.62, fin: 0.7, curve: 0.3, delay: 1.25 },
    { dx: -0.24, s: 0.92, fin: 0.9, curve: 0.4, delay: 1.9 },
  ];
  function orca(x, wl, s, rise, fin, curve) {
    // long, low back with the dorsal fin a little forward of centre; clipped at the waterline
    const L = s * 3.4, back = s * 0.42 * rise, f = s * fin * Math.min(1, rise * 1.3);
    ctx.beginPath();
    ctx.moveTo(x - L * 0.5, wl);
    ctx.bezierCurveTo(x - L * 0.38, wl - back * 0.9, x - L * 0.2, wl - back, x - L * 0.06, wl - back);
    ctx.lineTo(x - L * 0.02, wl - back);                                                     // front of fin
    ctx.quadraticCurveTo(x + L * (0.0 + curve * 0.02), wl - back - f * 0.6, x + L * (0.03 + curve * 0.1), wl - back - f);  // fin tip
    ctx.quadraticCurveTo(x + L * 0.06, wl - back - f * 0.35, x + L * 0.12, wl - back);      // back of fin
    ctx.bezierCurveTo(x + L * 0.25, wl - back * 0.95, x + L * 0.4, wl - back * 0.5, x + L * 0.5, wl);
    ctx.closePath(); ctx.fill();
  }
 
  (function frame(now) {
    requestAnimationFrame(frame);
    const vn = vanNow(), h = forced ?? vn.h, winter = vn.month >= 11 || vn.month <= 4;
    // the cat's pose follows the time: stretching at dawn, looking out by day, hitting the cup at sunset, asleep at night
    const pose = h >= 5 && h < 8.5 ? "stretch" : h >= 8.5 && h < 16.5 ? "sit" : h >= 16.5 && h < 20 ? "swat" : "sleep";
    if (banner.dataset.pose !== pose) banner.dataset.pose = pose;
    const [skyT, skyB, mtn, sea, wall, light] = palette(h);
    const night = h < 5.5 || h > 21 ? 1 : h < 7 ? 1 - (h - 5.5) / 1.5 : h > 19.5 ? (h - 19.5) / 1.5 : 0;
    banner.style.setProperty("--wall", wall); banner.style.setProperty("--light", light);
    banner.style.setProperty("--frame", mix("#FBF1E4", wall, 0.35 + night * 0.35));
    banner.style.setProperty("--sil", mix("#0B3A30", "#000000", 0.35 + night * 0.3));
    const textColor = lum(wall) < 0.55 ? bgColor : "#17352F";
 
    banner.style.setProperty("--txt", textColor);
    banner.style.setProperty("color", textColor); 
    const vt = document.getElementById("vt");
    if (vt) { const hh = Math.floor(h), mm = Math.floor((h - hh) * 60); vt.textContent = `Vancouver ${((hh + 11) % 12) + 1}:${String(mm).padStart(2, "0")} ${hh < 12 ? "am" : "pm"} · `; }
 
    const hz = H * 0.66;
    let g = ctx.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, skyT); g.addColorStop(1, skyB);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz);
    if (night > 0) { ctx.fillStyle = "#fff"; stars.forEach(([x, y, a]) => { ctx.globalAlpha = night * (0.3 + 0.7 * a) * (0.75 + 0.25 * Math.sin(now / 900 + a * 20)); ctx.fillRect(x * W, y * hz, 1.4, 1.4); }); ctx.globalAlpha = 1; }
    // sun (sets in the west, to the left) or moon
    let sx, sy, sunCol;
    if (h > 6.5 && h < 17.8) { const t = (h - 6.5) / 11.3; sx = W * (0.95 - 0.9 * t); sy = hz - Math.sin(Math.PI * t) * H * 0.55; sunCol = mix("#FFC49E", "#FFF4E2", Math.sin(Math.PI * t)); }
    else { sx = W * 0.78; sy = H * 0.16; sunCol = "#EAF1F2"; }
    g = ctx.createRadialGradient(sx, sy, 0, sx, sy, H * 0.5); g.addColorStop(0, sunCol + "cc"); g.addColorStop(0.08, sunCol + "55"); g.addColorStop(1, sunCol + "00");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz);
    ctx.fillStyle = sunCol; ctx.beginPath(); ctx.arc(sx, sy, Math.max(7, H * 0.028), 0, Math.PI * 2); ctx.fill();
 
    // mountains: far ranges paler (haze), near slopes darker and greener
    const F = H * 3.2;                                   // vertical scale (gently exaggerated, like the eye sees it)
    const layers = sky || [0.06, 0.045, 0.02].map((base, li) => ({ ang: Float32Array.from({ length: N }, (_, i) => base * (0.6 + 0.4 * Math.sin(i / 30 + li))), top: new Float32Array(N) }));
    const tints = [mix(skyB, mtn, 0.5), mix(skyB, mtn, 0.78), mix(mtn, "#2f4a3c", 0.45 - night * 0.3)];
    layers.forEach((L, li) => {
      ctx.fillStyle = tints[li]; ctx.beginPath(); ctx.moveTo(0, hz);
      for (let i = 0; i < N; i++) ctx.lineTo((i / (N - 1)) * W, hz - L.ang[i] * F);
      ctx.lineTo(W, hz); ctx.closePath(); ctx.fill();
      if (winter && li < 2) {                           // snow on the high summits, Nov–Apr
        ctx.strokeStyle = mix("#ffffff", skyB, 0.25 + night * 0.5); ctx.lineCap = "round";
        for (let i = 0; i < N - 1; i++) {
          const top = L.top[i]; if (top < 1250 || L.ang[i] < (layers[li + 1] ? layers[li + 1].ang[i] : 0) + 0.002) continue;
          const x = (i / (N - 1)) * W, y = hz - L.ang[i] * F, depth = Math.min(10, (top - 1250) / 30);
          ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, y + 1); ctx.lineTo(x, y + depth); ctx.stroke();
        }
      }
      // haze at the foot of each range
      const hg = ctx.createLinearGradient(0, hz - H * 0.06, 0, hz); hg.addColorStop(0, skyB + "00"); hg.addColorStop(1, skyB + "44");
      ctx.fillStyle = hg; ctx.fillRect(0, hz - H * 0.06, W, H * 0.06);
    });
 
    // water, with light on it
    g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, mix(sea, skyB, 0.35)); g.addColorStop(1, mix(sea, "#000000", 0.25));
    ctx.fillStyle = g; ctx.fillRect(0, hz, W, H - hz);
    for (let k = 0; k < 140; k++) {
      const y = hz + Math.pow(k / 140, 1.6) * (H - hz), near = (y - hz) / (H - hz);
      const xs = ((k * 97.3 + now * (0.004 + near * 0.012)) % (W + 80)) - 40, len = 8 + near * 40;
      const glow = Math.max(0, 1 - Math.abs(xs - sx) / (W * 0.18));
      ctx.globalAlpha = 0.05 + glow * 0.45 * (1 - night * 0.4); ctx.fillStyle = glow > 0.05 ? sunCol : "#ffffff";
      ctx.fillRect(xs, y, len, 1 + near * 1.5);
    }
    ctx.globalAlpha = 1;
 
    // the pod travels slowly; each orca surfaces in turn, then they all dive
    const cyc = 22, t = (now / 1000) % cyc;
    const wl = hz + (H - hz) * 0.36, base = H * 0.034, podX = W * (0.18 + 0.5 * (t / cyc));
    ctx.fillStyle = mix("#0e1416", skyB, night * 0.15);
    POD.forEach((o) => {
      for (const start of [1, 9]) {                   // two surfacings per cycle
        const p = (t - start - o.delay) / 2.6;
        if (p < 0 || p > 1) continue;
        const rise = Math.sin(Math.PI * p), x = podX + o.dx * W + p * W * 0.03;
        orca(x, wl + (o.s < 0.7 ? 2 : 0), base * o.s, rise, o.fin, o.curve);
        ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(x, wl + 1, base * o.s * (1.9 + p), base * 0.12, 0, 0, Math.PI * 2); ctx.stroke();
        if (p < 0.35) {                                // the blow: a misty plume
          const a = 0.32 * (1 - p / 0.35), bx = x - base * o.s * 1.2;
          const bg = ctx.createRadialGradient(bx, wl - base * (1.4 + p * 3), 0, bx, wl - base * (1.4 + p * 3), base * (1 + p * 2));
          bg.addColorStop(0, `rgba(255,255,255,${a})`); bg.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = bg; ctx.fillRect(bx - base * 3, wl - base * 6, base * 6, base * 6);
          ctx.fillStyle = mix("#0e1416", skyB, night * 0.15);
        }
      }
    });
  })(performance.now());
}
 
const q = new URLSearchParams(location.search).get("banner");
const choice = q === "knit" || q === "window" ? q : typeof BANNER !== "undefined" && BANNER === "knit" ? "knit" : "window";
document.getElementById("top").dataset.banner = choice;
choice === "knit" ? startKnit() : startWindow();
})();
 