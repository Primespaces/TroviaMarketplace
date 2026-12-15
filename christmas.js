
/* =========================================================
   TROVIA CHRISTMAS THEME
   Independent seasonal feature.
   Does not modify Supabase or existing marketplace logic.
   ========================================================= */

(function () {
  "use strict";

  function startChristmasTheme() {
    // Prevent duplicate initialization.
    if (document.documentElement.dataset.troviaChristmas === "active") {
      return;
    }

    document.documentElement.dataset.troviaChristmas = "active";

    // Respect visitors who prefer reduced motion.
    const reducedMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Add the festive announcement below the main navigation.
    const header = document.querySelector(".site-header");

    if (header && !document.querySelector(".trovia-christmas-banner")) {
      const banner = document.createElement("div");
      banner.className = "trovia-christmas-banner";
      banner.setAttribute("role", "region");
      banner.setAttribute("aria-label", "TROVIA Christmas announcement");

      banner.innerHTML = `
        <span class="christmas-message">
          <span class="christmas-star" aria-hidden="true">✦</span>
          <span>Celebrate the season with TROVIA!</span>
          <span class="christmas-star" aria-hidden="true">✦</span>
        </span>
        <a href="marketplace.html" aria-label="Explore TROVIA this Christmas">
          Explore the marketplace →
        </a>
      `;

      header.insertAdjacentElement("afterend", banner);
    }

    // Add a small festive label inside the existing homepage hero.
    const heroContent = document.querySelector(".hero-content");

    if (
      heroContent &&
      !heroContent.querySelector(".trovia-christmas-hero-label")
    ) {
      const label = document.createElement("div");
      label.className = "trovia-christmas-hero-label";
      label.innerHTML = `
        <span aria-hidden="true">🎄</span>
        <span>A season of opportunities, connections and giving</span>
      `;

      const actions = heroContent.querySelector(".hero-actions");

      if (actions) {
        actions.insertAdjacentElement("beforebegin", label);
      } else {
        heroContent.appendChild(label);
      }
    }

    // Add a restrained snowfall effect.
    // It is decorative only and never intercepts clicks.
    if (!reducedMotion && !document.querySelector(".trovia-snow-layer")) {
      const snowLayer = document.createElement("div");
      snowLayer.className = "trovia-snow-layer";
      snowLayer.setAttribute("aria-hidden", "true");

      const snowflakeCount = window.innerWidth <= 600 ? 9 : 16;
      const snowflakes = ["❄", "❅", "❆"];

      for (let i = 0; i < snowflakeCount; i++) {
        const flake = document.createElement("span");

        flake.className = "trovia-snowflake";
        flake.textContent = snowflakes[i % snowflakes.length];

        flake.style.setProperty("--snow-left", `${Math.random() * 100}%`);
        flake.style.setProperty("--snow-size", `${10 + Math.random() * 9}px`);
        flake.style.setProperty("--snow-opacity", `${0.35 + Math.random() * 0.4}`);
        flake.style.setProperty("--snow-duration", `${13 + Math.random() * 15}s`);
        flake.style.setProperty("--snow-delay", `${-Math.random() * 25}s`);

        snowLayer.appendChild(flake);
      }

      document.body.appendChild(snowLayer);
    }
  }

  // Run after the page has loaded.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startChristmasTheme, {
      once: true
    });
  } else {
    startChristmasTheme();
  }
})();
