
/* ==========================================================
   TROVIA WEBSITE TOUR
   Shared, page-aware first-visit guide for Home, Explore and
   Post/Account. This file does not alter marketplace data.
   ========================================================== */
(() => {
  'use strict';

  const STORAGE_PREFIX = 'trovia_tour_seen_v1_';

  const pageName = (
    window.location.pathname.split('/').pop() || 'index.html'
  ).toLowerCase();

  const pageKey = pageName === 'marketplace.html' ? 'explore'
    : pageName === 'post.html' ? 'post'
    : 'home';

  const tourContent = {
    home: {
      label: 'Home page tour',
      steps: [
        {
          selector: '.hero',
          title: 'Welcome to TROVIA',
          text: 'Start here to discover what TROVIA offers. You can explore the marketplace without creating an account.'
        },
        {
          selector: '#categories',
          title: 'Explore the six categories',
          text: 'Choose Property, Buy & Sell, Services, Hire, Taskers or Trade-In to find the kind of opportunity you need.'
        },
        {
          selector: '#discover',
          title: 'Discover more opportunities',
          text: 'These feature cards introduce ways to use TROVIA and help you find the right part of the marketplace.'
        },
        {
          selector: '#properties',
          title: 'Find properties',
          text: 'Use the property search controls to narrow down available property listings. Results appear in the section below.'
        },
        {
          selector: '#trade-in',
          title: 'Explore Trade-In',
          text: 'Visit this section to learn about exchanging items through TROVIA. Availability depends on the listings currently published.'
        },
        {
          selector: '#grow',
          title: 'Partner with TROVIA',
          text: 'This section is for people and businesses interested in growing their reach through the platform.'
        },
        {
          selector: '#contact',
          title: 'Get in touch',
          text: 'Use the contact section if you need to reach the TROVIA team. You can also return to this tour at any time using the Tour button.'
        }
      ]
    },

    explore: {
      label: 'Explore page tour',
      steps: [
        {
          selector: '.hero',
          title: 'Welcome to Explore',
          text: 'This is the main marketplace discovery page. You can browse listings as a guest; signing in is not required just to look around.'
        },
        {
          selector: '.search-box',
          title: 'Search the marketplace',
          text: 'Enter a product, property, service or other keyword, then use Search to find matching listings.'
        },
        {
          selector: '.categories-section',
          title: 'Choose a category',
          text: 'Browse the marketplace categories to focus on the type of listing you want.'
        },
        {
          selector: '#market-results-section',
          title: 'Browse listing results',
          text: 'Matching listings are displayed here. Open a listing to see its details and available contact or inquiry options.'
        },
        {
          selector: '.map-section',
          title: 'Use the map',
          text: 'Where location information is available, the map helps you understand where listings are. You can also try the location control.'
        },
        {
          selector: '.filters',
          title: 'Refine your results',
          text: 'Use the location, subcategory and sorting controls to narrow the results. Clear filters when you want to start again.'
        },
        {
          selector: '.join-section',
          title: 'Want to post something?',
          text: 'Use the posting link to go to your TROVIA account area, where you can sign in or create an account to manage listings.'
        }
      ]
    },

    post: {
      label: 'Account and posting tour',
      steps: [
        {
          selector: '.hero',
          title: 'Welcome to posting on TROVIA',
          text: 'This area helps you create an account, manage your listings and access the available posting forms.'
        },
        {
          selector: '#authSection',
          title: 'Sign in or create an account',
          text: 'Use the login tab if you already have an account, or the registration tab to create one. Browsing the marketplace does not require registration.'
        },
        {
          selector: '#providerSection',
          title: 'Apply as a service provider',
          text: 'If you offer services, use this section to submit your provider information where the form is available.'
        },
        {
          selector: '#tradeInSection',
          title: 'Submit a Trade-In listing',
          text: 'Use the Trade-In form to describe an item you would like to exchange. Complete the required details and add photos where requested.'
        },
        {
          selector: '#listingForm',
          title: 'Create a marketplace listing',
          text: 'Choose the relevant listing category and complete the fields shown. Check your details before submitting.'
        }
      ]
    }
  };

  const pageTour = tourContent[pageKey];

  if (!pageTour || document.getElementById('trovia-tour-root')) {
    return;
  }

  let currentSteps = [];
  let currentIndex = 0;
  let tourStarted = false;
  let previousFocus = null;

  const safeStorage = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch (_) {
        return null;
      }
    },

    set(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (_) {}
    }
  };

  const root = document.createElement('div');
  root.id = 'trovia-tour-root';

  root.innerHTML = `
    <div class="trovia-tour-shade" data-tour-shade hidden></div>

    <div
      class="trovia-tour-spotlight"
      data-tour-spotlight
      hidden
      aria-hidden="true">
    </div>

    <section
      class="trovia-tour-dialog"
      data-tour-dialog
      role="dialog"
      aria-modal="true"
      aria-labelledby="trovia-tour-title"
      aria-describedby="trovia-tour-description"
      hidden>

      <button
        class="trovia-tour-close"
        type="button"
        data-tour-skip
        aria-label="Skip tour">×</button>

      <p class="trovia-tour-eyebrow" data-tour-eyebrow></p>

      <h2 id="trovia-tour-title" data-tour-title></h2>

      <p
        id="trovia-tour-description"
        data-tour-description>
      </p>

      <div class="trovia-tour-progress-row">
        <span data-tour-count></span>
        <span data-tour-percent></span>
      </div>

      <div class="trovia-tour-progress">
        <span data-tour-progress></span>
      </div>

      <div class="trovia-tour-actions">

        <button
          class="trovia-tour-text-button"
          type="button"
          data-tour-skip>
          Skip tour
        </button>

        <div class="trovia-tour-nav">

          <button
            class="trovia-tour-secondary"
            type="button"
            data-tour-prev>
            Previous
          </button>

          <button
            class="trovia-tour-primary"
            type="button"
            data-tour-next>
            Next
          </button>

        </div>
      </div>
    </section>

    <section
      class="trovia-tour-welcome"
      data-tour-welcome
      role="dialog"
      aria-modal="true"
      aria-labelledby="trovia-welcome-title"
      hidden>

      <button
        class="trovia-tour-close"
        type="button"
        data-tour-welcome-skip
        aria-label="Close welcome">×</button>

      <div class="trovia-tour-welcome-mark" aria-hidden="true">
        T.
      </div>

      <p class="trovia-tour-eyebrow">A QUICK GUIDE</p>

      <h2 id="trovia-welcome-title">
        Welcome to TROVIA
      </h2>

      <p>
        Take a short guided tour to see how this part of the
        marketplace works. You can skip it and explore on your
        own at any time.
      </p>

      <div class="trovia-tour-welcome-actions">

        <button
          class="trovia-tour-text-button"
          type="button"
          data-tour-welcome-skip>
          Maybe later
        </button>

        <button
          class="trovia-tour-primary"
          type="button"
          data-tour-start>
          Start tour
        </button>

      </div>
    </section>

    <button
      class="trovia-tour-replay"
      type="button"
      data-tour-replay
      aria-label="Take the TROVIA tour">
      ⓘ <span>Take a Tour</span>
    </button>

    <div
      class="trovia-tour-live"
      data-tour-live
      aria-live="polite"
      aria-atomic="true">
    </div>
  `;

  document.body.appendChild(root);

  const $ = (selector) => root.querySelector(selector);

  const shade = $('[data-tour-shade]');
  const spotlight = $('[data-tour-spotlight]');
  const dialog = $('[data-tour-dialog]');
  const welcome = $('[data-tour-welcome]');
  const replay = $('[data-tour-replay]');

  const title = $('[data-tour-title]');
  const description = $('[data-tour-description]');
  const progress = $('[data-tour-progress]');
  const count = $('[data-tour-count]');
  const percent = $('[data-tour-percent]');
  const live = $('[data-tour-live]');

  function visible(element) {
    if (!element || !element.isConnected) {
      return false;
    }

    const style = window.getComputedStyle(element);
    const rect = element.getBoundingClientRect();

    return (
      style.display !== 'none' &&
      style.visibility !== 'hidden' &&
      rect.width > 0 &&
      rect.height > 0
    );
  }

  function collectSteps() {
    return pageTour.steps
      .map(step => ({
        ...step,
        element: document.querySelector(step.selector)
      }))
      .filter(step => step.element && visible(step.element));
  }

  function clearHighlight() {
    document
      .querySelectorAll('.trovia-tour-highlight')
      .forEach(element => {
        element.classList.remove('trovia-tour-highlight');
      });

    spotlight.hidden = true;
  }

  function positionSpotlight(element) {
    if (!element) {
      return;
    }

    const rect = element.getBoundingClientRect();
    const pad = 7;

    spotlight.style.left =
      `${Math.max(5, rect.left - pad)}px`;

    spotlight.style.top =
      `${Math.max(5, rect.top - pad)}px`;

    spotlight.style.width =
      `${Math.min(window.innerWidth - 10, rect.width + pad * 2)}px`;

    spotlight.style.height =
      `${Math.min(window.innerHeight - 10, rect.height + pad * 2)}px`;

    spotlight.hidden = false;
  }

  function renderStep() {
    if (!currentSteps.length) {
      finishTour(false);
      return;
    }

    const step = currentSteps[currentIndex];

    clearHighlight();

    step.element.classList.add('trovia-tour-highlight');

    step.element.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'nearest'
    });

    window.setTimeout(() => {
      if (!tourStarted) {
        return;
      }

      positionSpotlight(step.element);
    }, 260);

    title.textContent = step.title;
    description.textContent = step.text;

    count.textContent =
      `Step ${currentIndex + 1} of ${currentSteps.length}`;

    const value = Math.round(
      ((currentIndex + 1) / currentSteps.length) * 100
    );

    percent.textContent = `${value}%`;
    progress.style.width = `${value}%`;

    $('[data-tour-prev]').disabled = currentIndex === 0;

    $('[data-tour-next]').textContent =
      currentIndex === currentSteps.length - 1
        ? 'Finish'
        : 'Next';

    live.textContent = `${step.title}. ${step.text}`;
  }

  function showDialog() {
    shade.hidden = false;
    dialog.hidden = false;
    replay.hidden = true;
    welcome.hidden = true;
  }

  function startTour() {
    currentSteps = collectSteps();

    if (!currentSteps.length) {
      live.textContent =
        'There are no tour sections available on this page yet.';
      return;
    }

    currentIndex = 0;
    tourStarted = true;
    previousFocus = document.activeElement;

    showDialog();
    renderStep();

    $('[data-tour-next]').focus();
  }

  function closeTour(markSeen) {
    tourStarted = false;

    clearHighlight();

    shade.hidden = true;
    dialog.hidden = true;
    welcome.hidden = true;
    replay.hidden = false;

    if (markSeen) {
      safeStorage.set(STORAGE_PREFIX + pageKey, 'yes');
    }

    if (
      previousFocus &&
      typeof previousFocus.focus === 'function'
    ) {
      previousFocus.focus();
    }
  }

  function finishTour(completed) {
    if (completed) {
      title.textContent = 'You are ready to explore!';

      description.textContent =
        'That is the quick tour of this part of TROVIA. ' +
        'You can browse freely and replay the guide whenever you need it.';

      count.textContent = 'Tour complete';
      percent.textContent = '100%';
      progress.style.width = '100%';

      $('[data-tour-prev]').disabled = true;
      $('[data-tour-next]').textContent = 'Done';

      clearHighlight();

      live.textContent = 'Tour complete.';

      currentIndex = currentSteps.length;

      return;
    }

    closeTour(true);
  }

  function nextStep() {
    if (currentIndex >= currentSteps.length) {
      closeTour(true);
      return;
    }

    if (currentIndex < currentSteps.length - 1) {
      currentIndex += 1;
      renderStep();
    } else {
      finishTour(true);
    }
  }

  function previousStep() {
    if (
      currentIndex > 0 &&
      currentIndex < currentSteps.length
    ) {
      currentIndex -= 1;
      renderStep();
    }
  }

  $('[data-tour-start]').addEventListener('click', startTour);

  root.querySelectorAll('[data-tour-skip]').forEach(button => {
    button.addEventListener('click', () => closeTour(true));
  });

  root.querySelectorAll('[data-tour-welcome-skip]').forEach(button => {
    button.addEventListener('click', () => closeTour(true));
  });

  $('[data-tour-next]').addEventListener('click', () => {
    if (currentIndex >= currentSteps.length) {
      closeTour(true);
    } else {
      nextStep();
    }
  });

  $('[data-tour-prev]').addEventListener('click', previousStep);

  replay.addEventListener('click', () => {
    welcome.hidden = false;
    replay.hidden = true;
  });

  window.addEventListener('resize', () => {
    if (
      tourStarted &&
      currentIndex < currentSteps.length
    ) {
      positionSpotlight(currentSteps[currentIndex].element);
    }
  });

  window.addEventListener('scroll', () => {
    if (
      tourStarted &&
      currentIndex < currentSteps.length
    ) {
      positionSpotlight(currentSteps[currentIndex].element);
    }
  }, { passive: true });

  document.addEventListener('keydown', event => {
    if (
      event.key === 'Escape' &&
      (!welcome.hidden || !dialog.hidden)
    ) {
      closeTour(true);
    }

    if (!dialog.hidden && event.key === 'ArrowRight') {
      nextStep();
    }

    if (!dialog.hidden && event.key === 'ArrowLeft') {
      previousStep();
    }
  });

  window.setTimeout(() => {
    if (safeStorage.get(STORAGE_PREFIX + pageKey) === 'yes') {
      replay.hidden = false;
      return;
    }

    welcome.hidden = false;
    replay.hidden = true;
  }, 700);

})();
