
/* =========================================================
   TROVIA CHRISTMAS EXPERIENCE
   Enhanced festive JavaScript.
   Independent seasonal feature.
   Does not modify Supabase or marketplace functionality.
   ========================================================= */

(function () {
  "use strict";

  function startChristmasTheme() {
    // Prevent duplicate initialization.
    if (document.documentElement.dataset.troviaChristmas === "active") {
      return;
    }

    document.documentElement.dataset.troviaChristmas = "active";

    // Respect accessibility preferences.
    const reducedMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* =====================================================
       1. CHRISTMAS ANNOUNCEMENT
       ===================================================== */

    const header = document.querySelector(".site-header");

    let banner = document.querySelector(".trovia-christmas-banner");

    if (header && !banner) {
      banner = document.createElement("div");

      banner.className = "trovia-christmas-banner";
      banner.setAttribute("role", "region");
      banner.setAttribute("aria-label", "TROVIA Christmas announcement");

      banner.innerHTML = `
        <span class="christmas-message">
          <span class="christmas-star" aria-hidden="true">✦</span>
          <span>It's Christmas at TROVIA! Celebrate, discover and connect.</span>
          <span class="christmas-star" aria-hidden="true">✦</span>
        </span>

        <a href="marketplace.html" aria-label="Explore the TROVIA marketplace">
          Explore the marketplace →
        </a>
      `;

      header.insertAdjacentElement("afterend", banner);
    }

    /* =====================================================
       2. FESTIVE CHRISTMAS LIGHTS
       ===================================================== */

    if (
      banner &&
      !document.querySelector(".trovia-christmas-lights")
    ) {
      const lights = document.createElement("div");

      lights.className = "trovia-christmas-lights";
      lights.setAttribute("aria-hidden", "true");

      const lightColors = [
        "#FF5555",
        "#FFD166",
        "#63D69B",
        "#65B9FF",
        "#FF83C1"
      ];

      for (let i = 0; i < 22; i++) {
        const light = document.createElement("span");

        light.className = "trovia-christmas-light";

        light.style.setProperty(
          "--light-color",
          lightColors[i % lightColors.length]
        );

        lights.appendChild(light);
      }

      banner.insertAdjacentElement("afterend", lights);
    }

    /* =====================================================
       3. CHRISTMAS HERO LABEL
       ===================================================== */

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

    /* =====================================================
       4. HERO CHRISTMAS DECORATIONS
       ===================================================== */

    const hero = document.querySelector(".hero");

    if (hero) {
      if (!hero.querySelector(".trovia-christmas-decoration--left")) {
        const leftDecoration = document.createElement("span");

        leftDecoration.className =
          "trovia-christmas-decoration trovia-christmas-decoration--left";

        leftDecoration.textContent = "🎄";
        leftDecoration.setAttribute("aria-hidden", "true");

        hero.appendChild(leftDecoration);
      }

      if (!hero.querySelector(".trovia-christmas-decoration--right")) {
        const rightDecoration = document.createElement("span");

        rightDecoration.className =
          "trovia-christmas-decoration trovia-christmas-decoration--right";

        rightDecoration.textContent = "🎁";
        rightDecoration.setAttribute("aria-hidden", "true");

        hero.appendChild(rightDecoration);
      }
    }

    /* =====================================================
       5. FESTIVE CATEGORY DETAILS
       ===================================================== */

    const categoryCards = document.querySelectorAll(".category-card");

    categoryCards.forEach(function (card) {
      card.setAttribute("data-christmas-theme", "active");
    });

    /* =====================================================
       6. FESTIVE SECTION ACCENTS
       ===================================================== */

    const sectionHeadings = document.querySelectorAll(
      ".categories-section h2, " +
      ".discover-section h2, " +
      ".trade-in-section h2, " +
      ".properties-section h2"
    );

    sectionHeadings.forEach(function (heading) {
      heading.classList.add("trovia-christmas-section-accent");
    });

    /* =====================================================
       7. ENHANCED SNOWFALL
       ===================================================== */

    if (
      !reducedMotion &&
      !document.querySelector(".trovia-snow-layer")
    ) {
      const snowLayer = document.createElement("div");

      snowLayer.className = "trovia-snow-layer";
      snowLayer.setAttribute("aria-hidden", "true");

      const isMobile = window.innerWidth <= 600;

      const snowflakeCount = isMobile ? 16 : 30;

      const snowflakes = ["❄", "❅", "❆", "✧"];

      for (let i = 0; i < snowflakeCount; i++) {
        const flake = document.createElement("span");

        flake.className = "trovia-snowflake";

        flake.textContent =
          snowflakes[Math.floor(Math.random() * snowflakes.length)];

        flake.style.setProperty(
          "--snow-left",
          `${Math.random() * 100}%`
        );

        flake.style.setProperty(
          "--snow-size",
          `${9 + Math.random() * 13}px`
        );

        flake.style.setProperty(
          "--snow-opacity",
          `${0.35 + Math.random() * 0.55}`
        );

        flake.style.setProperty(
          "--snow-duration",
          `${10 + Math.random() * 18}s`
        );

        flake.style.setProperty(
          "--snow-delay",
          `${-Math.random() * 25}s`
        );

        snowLayer.appendChild(flake);
      }

      document.body.appendChild(snowLayer);
    }

    /* =====================================================
       8. INITIALIZATION COMPLETE
       ===================================================== */

    console.info("TROVIA Christmas experience initialized.");
  }

  // Run after the page is ready.
  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      startChristmasTheme,
      { once: true }
    );
  } else {
    startChristmasTheme();
  }

})();
