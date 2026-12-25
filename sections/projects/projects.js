
/* 02 · Projects: an activity feed, like Strava.
   Content comes from PROJECTS in data.js. */

(() => {
  const $ = (s) => document.querySelector(s);
  const P = (window.Portfolio = window.Portfolio || {});

  // Get all project types, supporting both single and multiple types
  function getTypes(p) {
    if (!p.type) return [];
    return Array.isArray(p.type)
      ? p.type
      : p.type.split(",").map((t) => t.trim()).filter(Boolean);
  }

  /* ---------- Filter buttons ---------- */

  const types = [...new Set(PROJECTS.flatMap(getTypes))];

  $("#feedSide").innerHTML = `
    <div class="side-filters" role="group" aria-label="Filter projects">
      <button class="on" data-type="all">All</button>
      ${types.map((t) => `<button data-type="${t}">${t}</button>`).join("")}
    </div>`;

  /* ---------- Project cards ---------- */

  function media(p) {
    const video = p.video
      ? `<video class="act-media" src="${p.video}" controls playsinline preload="metadata"></video>`
      : "";

    const gallery = p.images && p.images.length
      ? `<div class="act-gallery">
          ${p.images.map((img) => `
            <figure>
              <img src="${img.src}" alt="${img.caption || p.name}" loading="lazy">
              ${img.caption ? `<figcaption>${img.caption}</figcaption>` : ""}
            </figure>`).join("")}
        </div>`
      : "";

    return video + gallery;
  }

  function writeUp(p) {
  const parts = (p.more || []).map((b) =>
    typeof b === "string"
      ? `<p>${b}</p>`
            : b && b.video
        ? `<figure>
            <video class="act-media" src="${b.video}" controls playsinline preload="metadata"></video>
            ${b.caption ? `<p class="figure-caption">${b.caption}</p>` : ""}
          </figure>`
      : b && b.heading
        ? `<h4 class="story-heading">${b.heading}</h4>`
        : b && b.image
          ? `<figure>
              <img src="${b.image}" alt="${b.title || p.name}" loading="lazy" />
              ${b.title ? `<p class="figure-title">${b.title}</p>` : ""}
              ${b.caption ? `<p class="figure-caption">${b.caption}</p>` : ""}
            </figure>`
          : ""
  );

    return parts.length
      ? `<div class="act-story">${parts.join("")}</div>`
      : "";
  }

  const kudosKey = (p) => "kudos:" + p.name;

  const hasKudos = (p) => {
    try {
      return localStorage.getItem(kudosKey(p)) === "1";
    } catch (e) {
      return false;
    }
  };

  // Build all project cards
  $("#feed").innerHTML = PROJECTS.map((p, i) => {
    const projectTypes = getTypes(p);

    return `
      <article class="card act" id="project-${i}" data-type="${projectTypes.join(",")}">

        <div class="project-top">
          <span class="act-dates">${p.dates || p.date || ""}</span>

          ${p.tags && p.tags.length
            ? `<div class="chips project-skills">
                 ${p.tags.map((t) => `<span>${t}</span>`).join("")}
               </div>`
            : ""}
        </div>

        <h3>${p.name}</h3>

        <p class="act-desc">${p.desc}</p>

        <div class="act-stats">
          ${(p.stats || []).map(([l, v]) =>
            `<div><small>${l}</small><b>${v}</b></div>`
          ).join("")}
        </div>

        ${p.pr ? `<p class="act-pr"><span>🏆</span> ${p.pr}</p>` : ""}

        <div class="act-more" id="more-${i}" hidden>
          ${media(p)}
          ${writeUp(p)}

        </div>

        <footer class="act-foot">

          <button class="kudos${hasKudos(p) ? " given" : ""}"
            data-i="${i}"
            aria-pressed="${hasKudos(p)}">
            👏 <span>${hasKudos(p) ? "Kudos given" : "Give kudos"}</span>
          </button>

          ${p.code
            ? `<a class="act-code" href="${p.code}" target="_blank" rel="noopener">Code</a>`
            : ""}

          <button class="act-toggle" aria-expanded="false" aria-controls="more-${i}">
            More <span aria-hidden="true">↓</span>
          </button>

        </footer>
      </article>`;
  }).join("");

  // IMPORTANT: Find cards AFTER creating them
  const cards = [...document.querySelectorAll(".act")];

  /* ---------- Filtering ---------- */

  const filterBtns = [...document.querySelectorAll(".side-filters button")];

  filterBtns.forEach((b) => {
    b.addEventListener("click", () => {
      filterBtns.forEach((x) =>
        x.classList.toggle("on", x === b)
      );

      cards.forEach((c) => {
        const cardTypes = c.dataset.type.split(",").filter(Boolean);

        c.hidden =
          b.dataset.type !== "all" &&
          !cardTypes.includes(b.dataset.type);
      });
    });
  });

  /* ---------- Open / close project cards ---------- */

  function setOpen(card, open) {
    card.classList.toggle("open", open);
    card.querySelector(".act-more").hidden = !open;

    const t = card.querySelector(".act-toggle");

    t.setAttribute("aria-expanded", open);

    t.innerHTML = open
      ? `Less <span aria-hidden="true">↑</span>`
      : `More <span aria-hidden="true">↓</span>`;
  }

  cards.forEach((card) => {
    card.querySelector(".act-toggle").addEventListener("click", () => {
      const open = !card.classList.contains("open");

      setOpen(card, open);

      if (open) {
        card.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      }
    });

    card.querySelector("h3").addEventListener("click", () =>
      card.querySelector(".act-toggle").click()
    );
  });

  /* ---------- Kudos ---------- */

  document.querySelectorAll(".kudos").forEach((b) => {
    b.addEventListener("click", () => {
      const p = PROJECTS[+b.dataset.i];
      const on = !b.classList.contains("given");

      b.classList.toggle("given", on);
      b.setAttribute("aria-pressed", on);

      b.querySelector("span").textContent = on
        ? "Kudos given"
        : "Give kudos";

      b.classList.remove("pop");
      void b.offsetWidth;
      b.classList.add("pop");

      try {
        on
          ? localStorage.setItem(kudosKey(p), "1")
          : localStorage.removeItem(kudosKey(p));
      } catch (e) {}
    });
  });

  /* ---------- Other sections can open a project ---------- */

  P.openProject = (i) => {
    const card = cards[i];
    if (!card) return;

    if (card.hidden) filterBtns[0].click();

    setOpen(card, true);

    card.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    card.classList.remove("flash");
    void card.offsetWidth;
    card.classList.add("flash");
  };

})();
