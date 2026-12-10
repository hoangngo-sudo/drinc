/* Theme toggle.
   The inline script in <head> has already set data-theme before first paint.
   This wires the nav button: flip the theme, remember the choice, keep the
   button's label honest, and follow the system setting until the visitor
   picks one themselves. */
(function () {
  "use strict";

  var STORAGE_KEY = "drinc-theme";
  var root = document.documentElement;
  var button = document.querySelector("[data-theme-toggle]");
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function savedTheme() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function syncButton() {
    if (!button) return;
    button.setAttribute(
      "aria-label",
      currentTheme() === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  /* Swap every colour in one frame: transitions are paused while the attribute
     changes, then restored once the new colours have been painted. */
  function applyTheme(theme) {
    root.classList.add("is-theme-switching");
    root.setAttribute("data-theme", theme);
    syncButton();
    document.dispatchEvent(new CustomEvent("drinc:themechange", { detail: { theme: theme } }));

    void root.offsetWidth; // commit the new colours before transitions return
    requestAnimationFrame(function () {
      root.classList.remove("is-theme-switching");
    });
  }

  if (button) {
    button.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {
        /* Private mode or storage blocked: the switch still works for this visit. */
      }
      applyTheme(next);
    });
  }

  /* No saved choice yet: keep following the system as it changes. */
  systemDark.addEventListener("change", function (event) {
    if (savedTheme()) return;
    applyTheme(event.matches ? "dark" : "light");
  });

  syncButton();
})();
