/* Dark mode button (remembers your choice) */
(() => {
const root = document.documentElement;
try { const th = localStorage.getItem("theme"); if (th) root.dataset.theme = th; } catch (e) {}
document.getElementById("themeToggle").addEventListener("click", () => {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});
})();
