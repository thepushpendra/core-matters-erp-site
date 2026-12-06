/**
 * Core Matters ERP marketing site — tiny progressive enhancement.
 * - Mobile nav toggle
 * - Current year
 * - Optional download URL override via ?download=... (must be https)
 */
(() => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Allow overriding the download link without editing the file:
  //   index.html?download=https://github.com/.../releases/download/v0.1.4/CoreMattersERP-Setup.exe
  const param = new URLSearchParams(window.location.search).get("download");
  if (param) {
    try {
      const url = new URL(param);
      if (url.protocol === "https:") {
        document.querySelectorAll("[data-download-link]").forEach((a) => {
          a.setAttribute("href", url.toString());
        });
      }
    } catch {
      /* ignore invalid override */
    }
  }
})();
