/* ===================================================================
   ROADTRIPS / EVENTS GALLERY — SCRIPT
   Vanilla JS only. Adds touch-device support for the hover animation
   (mirrors :hover/:focus-visible state via a toggled class) and a
   small entrance-reveal so cards settle in instead of popping in.
=================================================================== */

(function () {
  'use strict';

  var cards = document.querySelectorAll('.card');

  /* -----------------------------------------------------------------
     Touch support: tapping a card toggles the same "active" feel
     that :hover gives on desktop, since touch devices have no hover.
  ----------------------------------------------------------------- */
  cards.forEach(function (card) {
    card.addEventListener('touchstart', function () {
      // Clear any other active card first so only one glows at a time
      cards.forEach(function (c) {
        if (c !== card) c.classList.remove('is-active');
      });
      card.classList.toggle('is-active');
    }, { passive: true });
  });

  // Tapping outside any card clears the active state
  document.addEventListener('touchstart', function (event) {
    var tappedCard = event.target.closest('.card');
    if (!tappedCard) {
      cards.forEach(function (c) { c.classList.remove('is-active'); });
    }
  }, { passive: true });

  /* -----------------------------------------------------------------
     Entrance reveal: fade + rise cards into place on load using
     IntersectionObserver, so the section feels deliberate rather
     than static. Falls back gracefully if unsupported.
  ----------------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    cards.forEach(function (card, index) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(18px)';
      card.style.transition =
        'opacity 0.6s ease ' + index * 70 + 'ms, transform 0.6s ease ' + index * 70 + 'ms';
    });

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    cards.forEach(function (card) {
      observer.observe(card);
    });
  }
})();
