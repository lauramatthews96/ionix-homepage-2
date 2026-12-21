(function () {
  'use strict';

  var navToggle = document.querySelector('.nav-toggle');
  var siteNav = document.querySelector('.site-nav');
  var navbar = document.getElementById('navbar');
  var heroSection = document.querySelector('.home-banner-section');

  if (navToggle && siteNav) {
    function setNavOpen(isOpen) {
      siteNav.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.classList.toggle('nav-open', isOpen);
      if (!isOpen) {
        siteNav.querySelectorAll('.nav-item.is-open').forEach(function (item) {
          item.classList.remove('is-open');
          var toggle = item.querySelector('.nav-link--toggle');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        });
      }
    }
    navToggle.addEventListener('click', function () {
      setNavOpen(!siteNav.classList.contains('open'));
    });
    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        var href = link.getAttribute('href') || '';
        // Only close the drawer for in-page anchors. Full page links must
        // navigate uninterrupted: closing mid-click can cancel the load.
        if (href.charAt(0) === '#') setNavOpen(false);
      });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && siteNav.classList.contains('open')) setNavOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1100 && siteNav.classList.contains('open')) setNavOpen(false);
    });
  }

  var dropdownItems = document.querySelectorAll('.nav-item.has-dropdown');

  function closeAllDropdowns(except) {
    dropdownItems.forEach(function (item) {
      if (except && item === except) return;
      item.classList.remove('is-open');
      var otherToggle = item.querySelector('.nav-link--toggle');
      if (otherToggle) otherToggle.setAttribute('aria-expanded', 'false');
    });
  }

  dropdownItems.forEach(function (item) {
    var toggle = item.querySelector('.nav-link--toggle');
    if (!toggle) return;
    toggle.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      var willOpen = !item.classList.contains('is-open');
      closeAllDropdowns(item);
      item.classList.toggle('is-open', willOpen);
      toggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (target && target.nodeType !== 1) target = target.parentElement;
    if (!target || typeof target.closest !== 'function') return;
    if (target.closest('.nav-item.has-dropdown') || target.closest('.nav-toggle')) return;
    closeAllDropdowns();
  });

  if (navbar && heroSection) {
    window.addEventListener('scroll', function () {
      var heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
      navbar.classList.toggle('is-scrolled', window.scrollY > heroBottom - 80);
    }, { passive: true });
  }

  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    var hashLinks = Array.prototype.filter.call(navLinks, function (link) {
      var href = link.getAttribute('href') || '';
      return href.charAt(0) === '#';
    });
    if (!hashLinks.length) return;

    var scrollPos = window.scrollY + 140;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        hashLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  var certTabs = document.querySelectorAll('.cert-tabs__btn');
  var certPanels = document.querySelectorAll('.cert-panel');
  certTabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panelId = btn.getAttribute('data-panel');
      certTabs.forEach(function (t) {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      certPanels.forEach(function (p) {
        p.classList.remove('is-active');
        p.hidden = true;
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      var panel = document.getElementById(panelId);
      if (panel) {
        panel.classList.add('is-active');
        panel.hidden = false;
      }
    });
  });

  document.querySelectorAll('.contact-band__pills').forEach(function (group) {
    var formCol = group.closest('.locations-contact__form-col');
    var form = formCol ? formCol.querySelector('form') : null;
    var typeInput = form ? form.querySelector('input[name="project_type"]') : null;

    group.querySelectorAll('.pill').forEach(function (pill) {
      pill.addEventListener('click', function () {
        group.querySelectorAll('.pill').forEach(function (p) {
          p.classList.remove('pill--active');
          p.setAttribute('aria-pressed', 'false');
        });
        pill.classList.add('pill--active');
        pill.setAttribute('aria-pressed', 'true');
        if (typeInput) typeInput.value = pill.textContent.trim();
      });
    });
  });

  document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function (e) { e.preventDefault(); });
  });

  var insightsTrack = document.getElementById('insights-track');
  var insightsPrev = document.querySelector('.insights__nav--prev');
  var insightsNext = document.querySelector('.insights__nav--next');

  if (insightsTrack && insightsPrev && insightsNext) {
    function updateInsightsNav() {
      var maxScroll = insightsTrack.scrollWidth - insightsTrack.clientWidth;
      insightsPrev.disabled = insightsTrack.scrollLeft <= 4;
      insightsNext.disabled = insightsTrack.scrollLeft >= maxScroll - 4;
    }

    function scrollInsights(direction) {
      var card = insightsTrack.querySelector('.insight-card');
      if (!card) return;
      var scrollAmount = card.offsetWidth + parseFloat(getComputedStyle(insightsTrack).gap || 0);
      insightsTrack.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    }

    insightsPrev.addEventListener('click', function () { scrollInsights(-1); });
    insightsNext.addEventListener('click', function () { scrollInsights(1); });
    insightsTrack.addEventListener('scroll', updateInsightsNav, { passive: true });
    window.addEventListener('resize', updateInsightsNav);
    updateInsightsNav();
  }

  var heroPlay = document.querySelector('.hero-play-button, .hero-interview');
  var videoLightbox = document.getElementById('video-lightbox');
  if (heroPlay && videoLightbox) {
    var videoFrame = videoLightbox.querySelector('.video-lightbox__frame');
    var videoClose = videoLightbox.querySelector('.video-lightbox__close');
    var lastFocus = null;

    function closeHeroVideo() {
      if (videoLightbox.hidden) return;
      videoLightbox.hidden = true;
      videoFrame.innerHTML = '';
      document.body.classList.remove('video-open');
      if (lastFocus) lastFocus.focus();
    }

    function openHeroVideo() {
      var videoId = heroPlay.getAttribute('data-hero-video');
      if (!videoId || !videoFrame) return;
      lastFocus = document.activeElement;
      var iframe = document.createElement('iframe');
      iframe.src = 'https://player.vimeo.com/video/' + videoId +
        '?autoplay=1&title=0&byline=0&portrait=0';
      iframe.title = heroPlay.getAttribute('data-hero-video-title') || 'Ionix manufacturing video';
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.setAttribute('allowfullscreen', '');
      videoFrame.innerHTML = '';
      videoFrame.appendChild(iframe);
      videoLightbox.hidden = false;
      document.body.classList.add('video-open');
      if (videoClose) videoClose.focus();
    }

    heroPlay.addEventListener('click', openHeroVideo);
    videoLightbox.querySelectorAll('[data-video-close]').forEach(function (closer) {
      closer.addEventListener('click', closeHeroVideo);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeHeroVideo();
    });
  }

  document.querySelectorAll('.hero-video-card').forEach(function (card) {
    var playBtn = card.querySelector('.hero-video-card__play');
    var frame = card.querySelector('.hero-video-card__frame');
    var videoId = card.getAttribute('data-vimeo-id');
    if (!playBtn || !frame || !videoId) return;

    playBtn.addEventListener('click', function () {
      if (card.classList.contains('is-playing')) return;
      var iframe = document.createElement('iframe');
      iframe.src = 'https://player.vimeo.com/video/' + videoId +
        '?autoplay=1&title=0&byline=0&portrait=0';
      iframe.title = 'Ionix manufacturing video';
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.setAttribute('allowfullscreen', '');
      frame.hidden = false;
      frame.appendChild(iframe);
      card.classList.add('is-playing');
    });
  });

  // Team interviews: choosing a person swaps the poster and the quote.
  // The video starts only when the play button in the middle is pressed.
  document.querySelectorAll('.team-voices').forEach(function (voices) {
    var player = voices.querySelector('.team-voices__player');
    var iframe = player ? player.querySelector('iframe') : null;
    var start = player ? player.querySelector('.team-voices__start') : null;
    var poster = start ? start.querySelector('img') : null;
    var people = voices.querySelectorAll('.team-voices__person');
    var quotes = voices.querySelectorAll('.team-voices__quote');
    if (!iframe || !start || !people.length) return;

    function activePerson() {
      return voices.querySelector('.team-voices__person.is-active') || people[0];
    }

    function showPoster(person) {
      player.classList.remove('is-playing');
      iframe.hidden = true;
      iframe.removeAttribute('src');
      start.hidden = false;
      var title = person.getAttribute('data-title') || 'Interview';
      start.setAttribute('aria-label', 'Play ' + title);
      if (poster && person.getAttribute('data-poster')) {
        poster.src = person.getAttribute('data-poster');
      }
      iframe.title = title;
    }

    function playActive() {
      var person = activePerson();
      var videoId = person.getAttribute('data-video');
      if (!videoId) return;
      iframe.src = 'https://player.vimeo.com/video/' + videoId +
        '?autoplay=1&title=0&byline=0&portrait=0';
      iframe.title = person.getAttribute('data-title') || 'Interview';
      iframe.hidden = false;
      start.hidden = true;
      player.classList.add('is-playing');
    }

    start.addEventListener('click', playActive);

    people.forEach(function (person) {
      person.addEventListener('click', function () {
        people.forEach(function (other) {
          other.classList.remove('is-active');
          other.setAttribute('aria-pressed', 'false');
        });
        person.classList.add('is-active');
        person.setAttribute('aria-pressed', 'true');

        var quoteId = person.getAttribute('data-quote');
        quotes.forEach(function (quote) {
          quote.classList.toggle('is-active', quote.id === quoteId);
        });

        showPoster(person);

        // On small screens the list sits under the video, so bring the video back into view
        var box = player.getBoundingClientRect();
        var navBottom = navbar ? navbar.getBoundingClientRect().bottom : 0;
        if (box.top < navBottom || box.bottom > window.innerHeight) {
          player.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  });

  var brochureKey = 'ionix-brochure-bar-v4';
  if (!window.localStorage || localStorage.getItem(brochureKey) !== '1') {
    var scriptEl = document.currentScript || document.querySelector('script[src*="js/main.js"]');
    var assetBase = '';
    if (scriptEl && scriptEl.getAttribute('src')) {
      assetBase = scriptEl.getAttribute('src').replace(/js\/main\.js(\?.*)?$/, '');
    }
    var brochure = document.createElement('aside');
    brochure.className = 'brochure-banner';
    brochure.setAttribute('role', 'complementary');
    brochure.setAttribute('aria-label', 'Capability brochure');
    brochure.innerHTML =
      '<a class="brochure-banner__action" href="' + assetBase + 'downloads/ionix-systems-capability-brochure-2026.html" target="_blank" rel="noopener">' +
        '<span>View 2027 Capability Brochure</span>' +
        '<span class="brochure-banner__arrow" aria-hidden="true">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v12M7 12l5 5 5-5"/></svg>' +
        '</span>' +
      '</a>' +
      '<button type="button" class="brochure-banner__close" aria-label="Dismiss brochure">&times;</button>';
    document.body.insertBefore(brochure, document.body.firstChild);
    function syncBrochureOffset() {
      var height = brochure.hidden ? 0 : brochure.offsetHeight;
      document.documentElement.style.setProperty('--brochure-offset', height + 'px');
    }
    syncBrochureOffset();
    window.addEventListener('resize', syncBrochureOffset);
    brochure.querySelector('.brochure-banner__close').addEventListener('click', function () {
      brochure.hidden = true;
      syncBrochureOffset();
      try { localStorage.setItem(brochureKey, '1'); } catch (err) { /* ignore */ }
    });
  }
})();

/* Footer copyright year: always the current year, so it does not need editing each January */
(function () {
  var setYear = function () {
    var year = String(new Date().getFullYear());
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = year; });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setYear);
  } else {
    setYear();
  }
})();
