/* =========================================================
   Sélecteur de thème
   - le thème choisi est mémorisé (localStorage) ;
   - sans choix enregistré : le thème par défaut, choisi dans le
     <head> de index.html (variable DEFAULT_THEME) ;
   - le thème est appliqué très tôt par le petit script placé
     dans le <head> de index.html, pour éviter un flash au chargement.
   ========================================================= */

const THEMES = [
  { id: "nuit", colors: ["#0c0c0f", "#faab08", "#53de94"] },
  { id: "mediterranee", colors: ["#ffffff", "#1f63de", "#660099"] },
  { id: "ocean", colors: ["#06061f", "#33ccff", "#9966ff"] },
  { id: "emeraude", colors: ["#07140f", "#53de94", "#fed100"] },
  { id: "lavande", colors: ["#faf7ff", "#660099", "#b25600"] },
  { id: "corail", colors: ["#fff8f2", "#b25600", "#990000"] }
];

function applyTheme(id) {
  const theme = THEMES.find(function (t) { return t.id === id; })
    || THEMES.find(function (t) { return t.id === window.DEFAULT_THEME; })
    || THEMES[0];
  document.documentElement.setAttribute("data-theme", theme.id);

  // Couleur de la barre du navigateur sur mobile
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme.colors[0]);

  document.querySelectorAll(".theme-option").forEach(function (btn) {
    btn.setAttribute("aria-checked", String(btn.dataset.themeId === theme.id));
  });
  return theme.id;
}

function initThemePicker() {
  const toggle = document.getElementById("theme-toggle");
  const menu = document.getElementById("theme-menu");
  if (!toggle || !menu) return;

  // Pastilles de couleur de chaque option
  menu.querySelectorAll(".theme-option").forEach(function (btn) {
    const theme = THEMES.find(function (t) { return t.id === btn.dataset.themeId; });
    const swatch = btn.querySelector(".theme-swatch");
    if (theme && swatch) {
      swatch.style.background =
        "linear-gradient(135deg, " + theme.colors[0] + " 0 50%, " + theme.colors[1] + " 50% 75%, " + theme.colors[2] + " 75%)";
    }
  });

  function openMenu() {
    menu.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    const current = menu.querySelector('[aria-checked="true"]') || menu.querySelector(".theme-option");
    current.focus();
  }
  function closeMenu(giveFocusBack) {
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (giveFocusBack) toggle.focus();
  }

  toggle.addEventListener("click", function () {
    if (menu.hidden) openMenu(); else closeMenu(false);
  });

  menu.addEventListener("click", function (e) {
    const btn = e.target.closest(".theme-option");
    if (!btn) return;
    const id = applyTheme(btn.dataset.themeId);
    try { localStorage.setItem("theme", id); } catch (err) { /* stockage indisponible */ }
    closeMenu(true);
  });

  // Clavier : Échap ferme, flèches pour se déplacer
  menu.addEventListener("keydown", function (e) {
    const options = Array.from(menu.querySelectorAll(".theme-option"));
    const i = options.indexOf(document.activeElement);
    if (e.key === "Escape") { closeMenu(true); }
    else if (e.key === "ArrowDown") { e.preventDefault(); options[(i + 1) % options.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); options[(i - 1 + options.length) % options.length].focus(); }
  });

  // Clic en dehors : on ferme
  document.addEventListener("click", function (e) {
    if (!menu.hidden && !e.target.closest(".theme-picker")) closeMenu(false);
  });

  applyTheme(document.documentElement.getAttribute("data-theme"));
}
