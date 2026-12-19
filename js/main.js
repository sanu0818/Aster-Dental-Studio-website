/* ==========================================================================
   Aster Dental Studio — Interactions (vanilla JS, no dependencies)
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header: hairline border once the page scrolls ---------- */
  var header = document.querySelector("[data-header]");
  function onScrollHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector("[data-nav-toggle]");
  var navList = document.querySelector("[data-nav]");

  function setNav(open) {
    if (!toggle || !navList) return;
    toggle.setAttribute("aria-expanded", String(open));
    navList.classList.toggle("is-open", open);
    var icon = toggle.querySelector(".icon");
    var label = toggle.querySelector(".visually-hidden");
    if (icon) {
      icon.classList.toggle("icon--menu", !open);
      icon.classList.toggle("icon--close", open);
    }
    if (label) label.textContent = open ? "Close menu" : "Open menu";
  }

  if (toggle && navList) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    navList.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setNav(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 64em)").addEventListener("change", function (mq) {
      if (mq.matches) setNav(false);
    });
  }

  /* ---------- Current section in nav ---------- */
  var navLinks = navList ? Array.prototype.slice.call(navList.querySelectorAll("a")) : [];
  if ("IntersectionObserver" in window && navLinks.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var match = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-current", match);
          if (match) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (link) {
      var target = document.querySelector(link.getAttribute("href"));
      if (target) sectionObserver.observe(target);
    });
  }

  /* ---------- Services: swap the image to match the hovered service ---------- */
  var frame = document.querySelector("[data-service-frame]");
  var caption = document.querySelector("[data-service-caption]");
  var services = Array.prototype.slice.call(document.querySelectorAll("[data-service]"));

  function showService(item) {
    if (!frame) return;
    var key = item.getAttribute("data-service");
    frame.querySelectorAll("[data-service-image]").forEach(function (img) {
      img.classList.toggle("is-active", img.getAttribute("data-service-image") === key);
    });
    services.forEach(function (s) { s.classList.toggle("is-active", s === item); });
    var name = item.querySelector(".service__name");
    if (caption && name) caption.textContent = name.firstChild.textContent.trim();
  }

  services.forEach(function (item) {
    item.addEventListener("mouseenter", function () { showService(item); });
    item.addEventListener("focus", function () { showService(item); });
  });

  /* ---------- FAQ: keep one answer open at a time ---------- */
  var accordion = document.querySelector("[data-accordion]");
  if (accordion) {
    var items = Array.prototype.slice.call(accordion.querySelectorAll("details"));
    items.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        items.forEach(function (other) { if (other !== item) other.open = false; });
      });
    });
  }

  /* ---------- Reviews slider ---------- */
  var slider = document.querySelector("[data-slider]");
  if (slider) {
    var track = slider.querySelector("[data-slider-track]");
    var slides = Array.prototype.slice.call(track.children);
    var prev = slider.querySelector("[data-slider-prev]");
    var next = slider.querySelector("[data-slider-next]");
    var current = slider.querySelector("[data-slider-current]");
    var bar = slider.querySelector("[data-slider-bar]");
    var index = 0;

    var pad = function (n) { return (n < 10 ? "0" : "") + n; };

    function render() {
      slides.forEach(function (slide, i) { slide.classList.toggle("is-active", i === index); });
      if (current) current.textContent = pad(index + 1);
      if (bar) bar.style.width = ((index + 1) / slides.length) * 100 + "%";
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
    }

    function goTo(i) {
      index = Math.max(0, Math.min(slides.length - 1, i));
      var inset = parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0;
      track.scrollTo({
        left: slides[index].offsetLeft - track.offsetLeft - inset,
        behavior: reduceMotion ? "auto" : "smooth"
      });
      render();
    }

    // Work out the active slide from the scroll position (swipe / trackpad).
    var ticking = false;
    track.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var inset = parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0;
        var anchor = track.scrollLeft + inset;
        var closest = 0;
        var best = Infinity;
        slides.forEach(function (slide, i) {
          var d = Math.abs(slide.offsetLeft - track.offsetLeft - anchor);
          if (d < best) { best = d; closest = i; }
        });
        // At the very end, the last slide may not reach the snap line.
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) closest = slides.length - 1;
        if (closest !== index) { index = closest; render(); }
        ticking = false;
      });
    }, { passive: true });

    if (prev) prev.addEventListener("click", function () { goTo(index - 1); });
    if (next) next.addEventListener("click", function () { goTo(index + 1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
    });

    render();
  }

  /* ---------- Opening hours: open / closed now, in Sri Lanka time ---------- */
  var statusEl = document.querySelector("[data-open-status]");
  var HOURS = { 0: null, 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 13] };
  var DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  function colomboNow() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Colombo", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23"
    }).formatToParts(new Date());
    var get = function (type) {
      var p = parts.find(function (x) { return x.type === type; });
      return p ? p.value : "";
    };
    var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return { day: day, minutes: parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10) };
  }

  function formatHour(h) {
    return (h > 12 ? h - 12 : h) + (h >= 12 ? "pm" : "am");
  }

  function updateHours() {
    var now;
    try { now = colomboNow(); } catch (err) { return; }
    if (now.day < 0) return;

    document.querySelectorAll("[data-days]").forEach(function (row) {
      var days = row.getAttribute("data-days").split(",").map(Number);
      row.classList.toggle("is-today", days.indexOf(now.day) !== -1);
    });

    if (!statusEl) return;
    var today = HOURS[now.day];
    var isOpen = today && now.minutes >= today[0] * 60 && now.minutes < today[1] * 60;
    var text;

    if (isOpen) {
      text = "Open now, until " + formatHour(today[1]);
    } else {
      // Find the next opening time.
      for (var i = 0; i < 7; i++) {
        var d = (now.day + i) % 7;
        var h = HOURS[d];
        if (!h) continue;
        if (i === 0 && now.minutes >= h[0] * 60) continue;
        var when = i === 0 ? "today" : i === 1 ? "tomorrow" : DAY_NAMES[d];
        text = "Closed now. Opens " + when + " at " + formatHour(h[0]);
        break;
      }
    }

    statusEl.innerHTML = '<span class="status-dot" aria-hidden="true"></span>';
    statusEl.appendChild(document.createTextNode(text));
    statusEl.classList.toggle("is-closed", !isOpen);
    statusEl.hidden = false;
  }

  updateHours();
  window.setInterval(updateHours, 60000);

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll("[data-reveal]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        obs.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    reveals.forEach(function (el) {
      // Small stagger for siblings that enter together.
      var siblings = el.parentElement ? el.parentElement.querySelectorAll(":scope > [data-reveal]") : [];
      var pos = Array.prototype.indexOf.call(siblings, el);
      if (pos > 0) el.style.transitionDelay = Math.min(pos, 4) * 80 + "ms";
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-revealed"); });
  }

  /* ---------- Mobile booking bar: appears after the hero ---------- */
  var mobileCta = document.querySelector("[data-mobile-cta]");
  var hero = document.querySelector(".hero");
  var visit = document.querySelector(".final-cta");
  if (mobileCta && hero && "IntersectionObserver" in window) {
    var heroVisible = true;
    var finalVisible = false;
    var sync = function () {
      var show = !heroVisible && !finalVisible;
      mobileCta.classList.toggle("is-visible", show);
      mobileCta.tabIndex = show ? 0 : -1;
      mobileCta.setAttribute("aria-hidden", String(!show));
    };
    sync();
    new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting; sync();
    }).observe(hero);
    if (visit) {
      new IntersectionObserver(function (entries) {
        finalVisible = entries[0].isIntersecting; sync();
      }).observe(visit);
    }
  }

  /* ---------- Footer year ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
