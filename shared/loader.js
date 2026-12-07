/* =====================================================================
   SECTION LOADER: you shouldn't need to edit this file.

   index.html has lines like:   <div data-section="sections/jobs/jobs.html"></div>
   This script swaps each of those lines for the contents of that file,
   in order, then runs each section's scripts. The page fades in once
   everything (including each section's styles) has loaded.
   ===================================================================== */
(async () => {
  const slots = [...document.querySelectorAll("[data-section]")];

  // Opening index.html by double-clicking it doesn't work, because browsers
  // block pages from loading other files that way. Explain what to do instead.
  if (location.protocol === "file:") {
    document.body.classList.remove("loading");
    document.body.innerHTML = `<div class="load-note card">
      <h2>Almost there 👋</h2>
      <p>This site is built from separate section files, and browsers won't load them when you double-click <code>index.html</code>.</p>
      <p>To preview it on your Mac, double-click <code>preview.command</code> in the same folder instead.
      It opens the site at <code>http://localhost:8000</code>.</p>
      <p>On GitHub Pages it works automatically.</p></div>`;
    return;
  }

  // 1. Fetch every section file at the same time
  const html = await Promise.all(slots.map(async (slot) => {
    const file = slot.dataset.section;
    try {
      const res = await fetch(file);
      if (!res.ok) throw new Error(res.status);
      return await res.text();
    } catch (e) {
      console.error(`Couldn't load section ${file}`, e);
      return `<!-- missing section: ${file} -->`;
    }
  }));

  // 2. Put them into the page in order; set their scripts aside for step 4
  const scripts = [], styles = [];
  slots.forEach((slot, i) => {
    const tpl = document.createElement("template");
    tpl.innerHTML = html[i];
    tpl.content.querySelectorAll("script").forEach((s) => {
      scripts.push(s.getAttribute("src") ? { src: s.getAttribute("src") } : { code: s.textContent });
      s.remove();
    });
    tpl.content.querySelectorAll('link[rel="stylesheet"]').forEach((l) => styles.push(l));
    slot.replaceWith(tpl.content);
  });

  // 3. Wait for each section's styles so nothing jumps around
  await Promise.all(styles.map((l) => l.sheet ? null : new Promise((ok) => { l.onload = l.onerror = ok; })));
  document.body.classList.remove("loading");

  // 4. Run the scripts one at a time, in the same order as the page
  for (const s of scripts) {
    await new Promise((ok) => {
      const el = document.createElement("script");
      if (s.src) { el.src = s.src; el.onload = ok; el.onerror = () => { console.error(`Couldn't load ${s.src}`); ok(); }; }
      else { el.textContent = s.code; }
      document.body.appendChild(el);
      if (!s.src) ok();
    });
  }

  // 5. If the address had a #section in it, jump there now that it exists
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
})();
