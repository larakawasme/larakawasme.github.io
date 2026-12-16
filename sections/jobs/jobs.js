/* 01 · JOBS: a 3D relief map of the North Shore with its classic road cycling climbs, seen from Vancouver.
   Elevation data: AWS Terrain Tiles (open data, Mapzen / Tilezen), loaded when the page opens.
   Each job in data.js is placed on a mountain. You don't need to edit this file. */
(function () {
  // Real peaks (lat, lon). Jobs fill them in this order.
  // Summit positions checked against the elevation data (peak height in the data ≈ official height).
  // Real summits, only used to shape the backup terrain if the elevation data can't load
  const PEAKS = [
    { lat: 49.4110, lon: -123.1959 }, { lat: 49.3864, lon: -123.0771 }, { lat: 49.3935, lon: -122.9453 },
    { lat: 49.4007, lon: -123.1835 }, { lat: 49.3833, lon: -123.0572 }, { lat: 49.4574, lon: -123.1870 },
  ];
  // Road climbs (routes in climbs.js, from OpenStreetMap). Jobs fill them in this order.
  // The flag goes at the top of each climb. lat/lon here are only a backup if climbs.js is missing.
  const MOUNTAINS = [
    { name: "Cypress Bowl Road", short: "Cypress",     lat: 49.3928, lon: -123.2008 },
    { name: "Grouse Mountain",   short: "Grouse",      lat: 49.3712, lon: -123.0988 },
    { name: "Mount Seymour Road", short: "Seymour",    lat: 49.3653, lon: -122.9489 },
    { name: "Lynn Valley Road",  short: "Lynn Valley", lat: 49.3599, lon: -123.0279 },
    { name: "Eyremount Drive",   short: "Eyremount",   lat: 49.3540, lon: -123.1532 },
  ];
  MOUNTAINS.forEach((m) => {
    const c = typeof CLIMBS !== "undefined" && CLIMBS[m.short];
    if (c) { const top = c.pts[c.pts.length - 1]; m.lat = top[0]; m.lon = top[1]; m.climb = c.climb; }
  });
  const LANDMARKS = [
    { t: "Vancouver",     lat: 49.2790, lon: -123.1150 },
    { t: "Burrard Inlet", lat: 49.3010, lon: -123.0600, water: true },
    { t: "Howe Sound",    lat: 49.3900, lon: -123.2900, water: true },
    { t: "Indian Arm",    lat: 49.3500, lon: -122.9100, water: true },
  ];
  // Map area
  const LAT0 = 49.262, LAT1 = 49.485, LON0 = -123.320, LON1 = -122.885;
  const W = 11;                                                     // map width in 3D units
  const M_PER_DEG_LAT = 111200, M_PER_DEG_LON = 111320 * Math.cos(((LAT0 + LAT1) / 2) * Math.PI / 180);
  const WIDTH_M = (LON1 - LON0) * M_PER_DEG_LON, DEPTH_M = (LAT1 - LAT0) * M_PER_DEG_LAT;
  const D = W * DEPTH_M / WIDTH_M;
  const EXAG = 2.4;                                                 // vertical exaggeration
  const VS = (W / WIDTH_M) * EXAG;                                  // 3D units per metre of height
  const NX = 260, NZ = Math.round(NX * D / W);
  const toX = (lon) => ((lon - LON0) / (LON1 - LON0) - 0.5) * W;
  const toZ = (lat) => ((LAT1 - lat) / (LAT1 - LAT0) - 0.5) * D;

  const wrap = document.getElementById("nsMap");
  const tabs = document.getElementById("nsTabs");
  const card = document.getElementById("jobCard");
  if (!wrap || typeof JOBS === "undefined") return;

  // ---- assign each job to a mountain ----
  const used = new Set();
  JOBS.forEach((j) => {
    if (!j.mountain) return;
    const m = MOUNTAINS.find((m) => m.name.toLowerCase().includes(j.mountain.toLowerCase()));
    if (m) { j._m = m; used.add(m); }
  });
  JOBS.forEach((j) => { if (!j._m) { j._m = MOUNTAINS.find((m) => !used.has(m)) || MOUNTAINS[MOUNTAINS.length - 1]; used.add(j._m); } });

  // ---- tabs + job card (work even without 3D) ----
  tabs.innerHTML = JOBS.map((j, i) => `<button data-i="${i}"><span>🚴 ${j._m.short}</span><b>${j.role}</b><small>${j.when}</small></button>`).join("");
  tabs.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => select(+b.dataset.i)));
  let selected = -1, onSelect = () => {};
  function select(i) {
    selected = i;
    tabs.querySelectorAll("button").forEach((b, k) => b.classList.toggle("on", k === i));
    if (i < 0) {
      card.innerHTML = `<p class="eyebrow">Work Experience</p><h3> Pick a peak </h3>
        <p class="muted"> Each flag on the map is matched to one of my internships. Click one or choose from below.</p>
        <ul class="job-list">${JOBS.map((j, k) => `<li><button data-i="${k}">🚴 <b>${j._m.short}</b> · ${j.role}, ${j.org}</button></li>`).join("")}</ul>`;
      card.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => select(+b.dataset.i)));
    } else {
      const j = JOBS[i];
      card.innerHTML = `<p class="eyebrow">🚴 ${j._m.climb || j._m.name}</p>
        <h3>${j.role}</h3><p class="org">${j.org} · ${j.when}</p>
        <p>${j.summary}</p>
        ${j.paper ? `
        <a href="${j.paper}" target="_blank" rel="noopener" class="paper-link">
          📄 View Co-Authored Papers ↗
        </a>
      ` : ""}
        ${j.poster ? `
          <a href="${j.poster}" target="_blank" rel="noopener" class="poster-link">
            📄 View Research Poster ↗
          </a>
        ` : ""}
        <div class="chips">${j.skills.map((s) => `<span>${s}</span>`).join("")}</div>
        <ul class="points">${j.points.map((p) => `<li>${p}</li>`).join("")}</ul>
        <p class="trail-info" id="trailInfo"></p>
        <div class="job-nav">
          <button class="btn small" ${i === 0 ? "disabled" : ""} data-go="${i - 1}">← Previous</button>
          <button class="btn small" ${i === JOBS.length - 1 ? "disabled" : ""} data-go="${i + 1}">Next →</button>
        </div>`;
      card.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => select(+b.dataset.go)));
    }
    onSelect(i);
  }
  document.getElementById("nsReset").addEventListener("click", () => select(-1));
  select(-1);

  if (!window.THREE) return;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
  catch (e) { wrap.insertAdjacentHTML("beforeend", '<p class="muted" style="padding:24px">The 3D map needs WebGL, which is turned off in this browser.</p>'); return; }

  const loading = document.createElement("div");
  loading.className = "ns-loading"; loading.textContent = "Loading real elevation data…";
  wrap.appendChild(loading);

  /* ---------------- elevation data ---------------- */
  const Z = 11, TX0 = 322, TX1 = 324, TY0 = 698, TY1 = 701;
  const lonToPx = (lon) => ((lon + 180) / 360) * 256 * 2 ** Z - TX0 * 256;
  const latToPx = (lat) => { const r = lat * Math.PI / 180; return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * 256 * 2 ** Z - TY0 * 256; };

  async function loadDEM() {
    const cols = TX1 - TX0 + 1, rows = TY1 - TY0 + 1, Wp = cols * 256, Hp = rows * 256;
    const cv = document.createElement("canvas"); cv.width = Wp; cv.height = Hp;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    const jobs = [];
    for (let x = TX0; x <= TX1; x++) for (let y = TY0; y <= TY1; y++) {
      jobs.push(new Promise((res, rej) => {
        const img = new Image(); img.crossOrigin = "anonymous";
        img.onload = () => { ctx.drawImage(img, (x - TX0) * 256, (y - TY0) * 256); res(); };
        img.onerror = rej;
        img.src = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`;
      }));
    }
    await Promise.all(jobs);
    const d = ctx.getImageData(0, 0, Wp, Hp).data, e = new Float32Array(Wp * Hp);
    for (let i = 0; i < e.length; i++) e[i] = d[i * 4] * 256 + d[i * 4 + 1] + d[i * 4 + 2] / 256 - 32768;
    return (lat, lon) => {
      const px = Math.min(Wp - 2, Math.max(0, lonToPx(lon))), py = Math.min(Hp - 2, Math.max(0, latToPx(lat)));
      const x0 = px | 0, y0 = py | 0, fx = px - x0, fy = py - y0, i = y0 * Wp + x0;
      return (e[i] * (1 - fx) + e[i + 1] * fx) * (1 - fy) + (e[i + Wp] * (1 - fx) + e[i + Wp + 1] * fx) * fy;
    };
  }
  // Backup if the data can't load (offline): simple hills at the real peak positions
  function fallbackDEM() {
    return (lat, lon) => {
      if (lat < 49.312 + 0.006 * Math.sin(lon * 60)) return -5;
      let h = Math.min(1, (lat - 49.31) / 0.06) * 350;
      for (const m of PEAKS) h += 1100 * Math.exp(-(((lat - m.lat) * 111) ** 2 + ((lon - m.lon) * 72) ** 2) / 8);
      return h;
    };
  }

  (async () => {
    let elevM;
    try { elevM = await loadDEM(); } catch (e) { elevM = fallbackDEM(); }
    build(elevM);
    loading.remove();
  })();

  /* ---------------- 3D scene ---------------- */
  function build(elevM) {
    const dark = () => document.documentElement.dataset.theme === "dark" ||
      (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);

    // height grid
    const Hm = new Float32Array((NX + 1) * (NZ + 1));
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
      Hm[j * (NX + 1) + i] = elevM(LAT1 - (j / NZ) * (LAT1 - LAT0), LON0 + (i / NX) * (LON1 - LON0));
    }
    const yOf = (m) => (m > 0.8 ? m * VS : -0.025);
    const gx = (i) => (i / NX - 0.5) * W, gz = (j) => (j / NZ - 0.5) * D;

    const pos = new Float32Array((NX + 1) * (NZ + 1) * 3);
    for (let j = 0, k = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++, k++) {
      pos[k * 3] = gx(i); pos[k * 3 + 1] = yOf(Hm[k]); pos[k * 3 + 2] = gz(j);
    }
    const idx = [];
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();

    const heightAt = (x, z) => {   // bilinear height in 3D units
      const fi = Math.min(NX - 1e-3, Math.max(0, (x / W + 0.5) * NX)), fj = Math.min(NZ - 1e-3, Math.max(0, (z / D + 0.5) * NZ));
      const i = fi | 0, j = fj | 0, u = fi - i, v = fj - j, a = j * (NX + 1) + i;
      const y = (k) => pos[k * 3 + 1];
      return (y(a) * (1 - u) + y(a + 1) * u) * (1 - v) + (y(a + NX + 1) * (1 - u) + y(a + NX + 2) * u) * v;
    };

    const uni = { uVS: { value: VS }, uFog: { value: new THREE.Color() }, uSel: { value: new THREE.Vector3(0, -1, -99) }, uDark: { value: 0 } };
    function applyTheme() { const dk = dark(); uni.uDark.value = dk ? 1 : 0; uni.uFog.value.set(dk ? 0x142028 : 0xdde7ea); }
    applyTheme();
    new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);

    const mat = new THREE.ShaderMaterial({
      extensions: { derivatives: true },
      uniforms: uni,
      vertexShader: `varying float vH; varying vec3 vN; varying vec3 vP; varying float vDepth;
        void main(){ vH = position.y; vN = normal; vP = position;
          vec4 mv = modelViewMatrix * vec4(position,1.0); vDepth = -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `
        uniform float uVS, uDark; uniform vec3 uFog, uSel;
        varying float vH; varying vec3 vN; varying vec3 vP; varying float vDepth;
        float iso(float v){ float w = fwidth(v); float f = abs(fract(v - 0.5) - 0.5); return 1.0 - smoothstep(0.0, w * 1.1, f); }
        void main(){
          vec3 n = normalize(vN);
          vec3 c;
          if (vH < 0.0) {
            // water: darker in the middle of the inlet, lighter at the shore
            c = mix(vec3(0.20, 0.42, 0.56), vec3(0.42, 0.62, 0.72), 0.5 + 0.5 * sin(vP.x * 3.0 + vP.z * 1.7) * 0.15);
          } else {
            float m = vH / uVS;                                         // metres above sea level
            vec3 low = vec3(0.62, 0.70, 0.52);                          // shoreline / city
            vec3 forest = vec3(0.24, 0.40, 0.25);                       // coastal rainforest
            vec3 subalp = vec3(0.36, 0.45, 0.32);                       // subalpine
            vec3 rock = vec3(0.55, 0.53, 0.49);
            vec3 snow = vec3(0.96, 0.96, 0.95);
            c = mix(low, forest, smoothstep(30.0, 250.0, m));
            c = mix(c, subalp, smoothstep(900.0, 1200.0, m));
            float slope = 1.0 - n.y;
            c = mix(c, rock, smoothstep(0.45, 0.75, slope) * smoothstep(300.0, 900.0, m));
            c = mix(c, rock, smoothstep(1250.0, 1450.0, m) * 0.7);
            c = mix(c, snow, smoothstep(1400.0, 1600.0, m) * (1.0 - smoothstep(0.55, 0.8, slope)));
            // hillshade, sun from the north-west like a classic relief map
            float sun = max(dot(n, normalize(vec3(-0.8, 1.1, -0.7))), 0.0);
            c *= 0.42 + 0.78 * sun;
            // faint contour lines every 100 m, darker every 500 m
            c = mix(c, c * 0.55, iso(m / 100.0) * 0.35 + iso(m / 500.0) * 0.35);
            float sd = length(vP.xz - uSel.xz);
            c = mix(c, vec3(1.0, 0.75, 0.15), (1.0 - smoothstep(0.35, 0.8, sd)) * 0.30 * step(0.0, uSel.y));
          }
          c *= mix(1.0, 0.8, uDark);
          c = mix(c, uFog, smoothstep(9.0, 26.0, vDepth) * 0.55);
          gl_FragColor = vec4(c, 1.0);
        }`,
    });

    const scene = new THREE.Scene();
    scene.add(new THREE.Mesh(geo, mat));

    // base "skirt" so it looks like a table-top relief model
    const skirtPts = [];
    for (let i = 0; i <= NX; i++) skirtPts.push([i, 0]);
    for (let j = 0; j <= NZ; j++) skirtPts.push([NX, j]);
    for (let i = NX; i >= 0; i--) skirtPts.push([i, NZ]);
    for (let j = NZ; j >= 0; j--) skirtPts.push([0, j]);
    const sp = [];
    for (let k = 0; k < skirtPts.length - 1; k++) {
      const [i1, j1] = skirtPts[k], [i2, j2] = skirtPts[k + 1];
      const t1 = [gx(i1), pos[(j1 * (NX + 1) + i1) * 3 + 1], gz(j1)], t2 = [gx(i2), pos[(j2 * (NX + 1) + i2) * 3 + 1], gz(j2)];
      const b1 = [t1[0], -0.35, t1[2]], b2 = [t2[0], -0.35, t2[2]];
      sp.push(...t1, ...b1, ...t2, ...t2, ...b1, ...b2);
    }
    const skirt = new THREE.BufferGeometry();
    skirt.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
    scene.add(new THREE.Mesh(skirt, new THREE.MeshBasicMaterial({ color: 0x3a3832, side: THREE.DoubleSide })));

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    wrap.prepend(renderer.domElement);

    // place each flag at the top of its climb
    MOUNTAINS.forEach((m) => {
      const gi = Math.round((toX(m.lon) / W + 0.5) * NX), gj = Math.round((toZ(m.lat) / D + 0.5) * NZ);
      m.gi = Math.max(0, Math.min(NX, gi)); m.gj = Math.max(0, Math.min(NZ, gj));
      m.x = toX(m.lon); m.z = toZ(m.lat); m.y = heightAt(m.x, m.z);
    });

    // labels
    const anchors = [];
    function addLabel(html, cls, x, y, z, onClick) {
      const el = document.createElement(onClick ? "button" : "span");
      el.className = "ns-label " + cls; el.innerHTML = html;
      if (onClick) el.addEventListener("click", onClick);
      wrap.appendChild(el);
      anchors.push({ el, v: new THREE.Vector3(x, y, z) });
      return el;
    }
    // red-on-white polka dots, like the best climber's jersey
    const pc = document.createElement("canvas"); pc.width = 64; pc.height = 40;
    const px = pc.getContext("2d"); px.fillStyle = "#fff"; px.fillRect(0, 0, 64, 40); px.fillStyle = "#F0705A";
    for (let yy = 6; yy < 40; yy += 12) for (let xx = (yy / 12) % 2 ? 12 : 4; xx < 64; xx += 16) { px.beginPath(); px.arc(xx, yy, 4, 0, Math.PI * 2); px.fill(); }
    const polka = new THREE.CanvasTexture(pc);
    const jobLabels = JOBS.map((j, i) => {
      const m = j._m;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.36), new THREE.MeshBasicMaterial({ color: 0x1d1e22 }));
      pole.position.set(m.x, m.y + 0.18, m.z); scene.add(pole);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.14), new THREE.MeshBasicMaterial({ map: polka, side: THREE.DoubleSide }));
      flag.position.set(m.x + 0.1, m.y + 0.3, m.z); scene.add(flag);
      return addLabel(`<b>${m.short}</b><small>${j.role}</small>`, "job", m.x, m.y + 0.5, m.z, () => select(i === selected ? -1 : i));
    });
    LANDMARKS.forEach((l) => addLabel(l.t, "faint" + (l.water ? " water" : ""), toX(l.lon), Math.max(0, heightAt(toX(l.lon), toZ(l.lat))) + 0.05, toZ(l.lat)));

    // climb trail: the real hiking trail from OpenStreetMap (trails.js), drawn from trailhead to summit
    let trail = null;
    const trailMat = new THREE.MeshBasicMaterial({ color: 0xFF8F6B });
    function trailInfo(m) {
      const t = typeof CLIMBS !== "undefined" && CLIMBS[m.short];
      if (!t) return null;
      let gain = 0, prev = null;
      for (const [la, lo] of t.pts) { const h = Math.max(0, elevM(la, lo)); if (prev !== null && h > prev) gain += h - prev; prev = h; }
      return { name: t.climb, km: t.km, gain: Math.round(gain / 10) * 10, grade: (gain / (t.km * 1000)) * 100 };
    }
    function drawTrail(m) {
      if (trail) { scene.remove(trail); trail.geometry.dispose(); trail = null; }
      const t = m && typeof CLIMBS !== "undefined" && CLIMBS[m.short];
      if (!t) return;
      const pts = [];
      t.pts.forEach(([la, lo], k) => {
        const x = toX(lo), z = toZ(la);
        if (k && Math.hypot(x - pts[pts.length - 1].x, z - pts[pts.length - 1].z) < 0.02) return; // thin out points
        pts.push(new THREE.Vector3(x, heightAt(x, z) + 0.03, z));
      });
      if (pts.length < 2) return;
      trail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 4, 0.022, 6), trailMat);
      trail.userData.t0 = performance.now();
      trail.geometry.setDrawRange(0, 0);
      scene.add(trail);
    }

    // camera: overview from the city, flies to the selected mountain
    const HOME = { tx: 0, ty: 0.25, tz: 0.15, az: 0, el: 0.7, dist: 13.5 };
    const cam = { ...HOME }, goal = { ...HOME };
    onSelect = (i) => {
      jobLabels.forEach((l, k) => l.classList.toggle("on", k === i));
      if (i < 0) { Object.assign(goal, HOME); uni.uSel.value.set(0, -1, -99); drawTrail(null); return; }
      const m = JOBS[i]._m;
      Object.assign(goal, { tx: m.x, ty: m.y * 0.5, tz: m.z + 0.5, az: m.x * 0.05, el: 0.5, dist: 6 });
      uni.uSel.value.set(m.x, 1, m.z);
      drawTrail(m);
      const info = trailInfo(m), slot = document.getElementById("trailInfo");
      if (slot) slot.innerHTML = info ? `🚴 <b>${info.name}</b> · ${info.km} km · +${info.gain.toLocaleString()} m · avg ${info.grade.toFixed(1)}%` : "";
    };
    onSelect(selected);

    let dragging = false, lx = 0, ly = 0;
    const cv = renderer.domElement;
    cv.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; });
    addEventListener("pointerup", () => (dragging = false));
    addEventListener("pointermove", (e) => {
      if (!dragging) return;
      goal.az = Math.max(-1.2, Math.min(1.2, goal.az - (e.clientX - lx) * 0.006));
      goal.el = Math.max(0.2, Math.min(1.35, goal.el + (e.clientY - ly) * 0.005));
      lx = e.clientX; ly = e.clientY;
    });

    function resize() { const w = wrap.clientWidth, h = wrap.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }
    new ResizeObserver(resize).observe(wrap); resize();

    const v = new THREE.Vector3();
    let visible = true;
    new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(wrap);
    (function frame(now) {
      requestAnimationFrame(frame);
      if (!visible) return;
      for (const k in cam) cam[k] += (goal[k] - cam[k]) * 0.07;
      const d = cam.dist * (wrap.clientWidth < 520 ? 1.25 : 1);
      camera.position.set(cam.tx + Math.sin(cam.az) * Math.cos(cam.el) * d, cam.ty + Math.sin(cam.el) * d, cam.tz + Math.cos(cam.az) * Math.cos(cam.el) * d);
      camera.lookAt(cam.tx, cam.ty, cam.tz);
      if (trail) {
        const t = Math.min(1, (now - trail.userData.t0) / 1500);
        trail.geometry.setDrawRange(0, Math.floor((trail.geometry.index.count * t) / 3) * 3);
      }
      const w = wrap.clientWidth, h = wrap.clientHeight;
      for (const a of anchors) {
        v.copy(a.v).project(camera);
        const off = v.z > 1 || Math.abs(v.x) > 1.05 || Math.abs(v.y) > 1.05;
        a.el.style.visibility = off ? "hidden" : "visible";
        a.el.style.transform = `translate(-50%,-100%) translate(${(v.x * 0.5 + 0.5) * w}px,${(-v.y * 0.5 + 0.5) * h}px)`;
      }
      renderer.render(scene, camera);
    })(performance.now());
  }
})();
