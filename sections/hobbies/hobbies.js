/* 04 · Hobbies: polaroid wall. Content comes from HOBBIES in data.js. */
(() => {
const wall = document.querySelector("#polaroids");
wall.innerHTML = HOBBIES.map((h, i) => `
  <button class="polaroid" style="--tilt:${h.tilt || 0}deg" aria-pressed="false" aria-label="${h.title}: flip photo">
    <div class="pol-inner">
      <div class="pol-face pol-front">
        <div class="pol-photo">${h.img ? `<img src="${h.img}" alt="${h.title}" loading="lazy">` : h.emoji}</div>
        <p class="pol-caption">${h.caption}</p>
      </div>
      <div class="pol-face pol-back">
        <h3>${h.title}</h3>
        <p>${h.note}</p>
      </div>
    </div>
  </button>`).join("");

// if a photo file is missing, fall back to the emoji so nothing looks broken
wall.querySelectorAll(".pol-photo img").forEach((img, i) =>
  img.addEventListener("error", () => { img.parentElement.textContent = HOBBIES[i].emoji || "📷"; }));

wall.querySelectorAll(".polaroid").forEach((p) =>
  p.addEventListener("click", () => {
    const on = p.classList.toggle("flipped");
    p.setAttribute("aria-pressed", on);
  }));
})();