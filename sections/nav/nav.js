/* Dark mode button (remembers your choice) */
(() => {
const root = document.documentElement;
try { const th = localStorage.getItem("theme"); if (th) root.dataset.theme = th; } catch (e) {}
document.getElementById("themeToggle").addEventListener("click", () => {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

/* Underline the nav link for the section you're looking at */
const links = [...document.querySelectorAll(".nav-links a")];
const watch = () => {
  const mark = innerHeight * 0.35;
  let current = null;
  links.forEach((a) => {
    const sec = document.querySelector(a.getAttribute("href"));
    if (sec && sec.getBoundingClientRect().top <= mark) current = a;
  });
  links.forEach((a) => a.classList.toggle("here", a === current));
};
addEventListener("scroll", watch, { passive: true });
setTimeout(watch, 500);
})();
