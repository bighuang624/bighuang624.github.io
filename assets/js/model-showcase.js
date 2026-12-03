(function () {
  'use strict';
  var section = document.querySelector('.model-showcase');
  if (!section) return;
  var track = section.querySelector('.model-showcase-track');
  var nav = section.querySelector('.model-showcase-nav');
  var buttons = nav.querySelectorAll('button');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  nav.hidden = false;
  function updateNav() {
    buttons[0].disabled = track.scrollLeft <= 2;
    buttons[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  function move(direction) {
    var cards = track.querySelectorAll('.model-card');
    var step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;
    track.scrollBy({ left: direction * step, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }
  buttons.forEach(function (button) {
    button.addEventListener('click', function () { move(Number(button.dataset.direction)); });
  });
  track.addEventListener('keydown', function (event) {
    if (event.target !== track) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  track.addEventListener('scroll', updateNav, { passive: true });
  window.addEventListener('resize', updateNav);
  if ('ResizeObserver' in window) new ResizeObserver(updateNav).observe(track);

  var active = null;
  function resetActive() {
    if (!active) return;
    var holder = active;
    active = null;
    var video = holder.querySelector('video');
    if (video) video.pause();
    holder.replaceChildren(holder.previewButton);
  }
  section.querySelectorAll('.model-card-media').forEach(function (holder) {
    var link = holder.querySelector('.model-card-preview');
    var button = document.createElement('button');
    button.type = 'button';
    button.className = link.className;
    button.setAttribute('aria-label', 'Load ' + holder.dataset.title);
    while (link.firstChild) button.appendChild(link.firstChild);
    link.replaceWith(button);
    holder.previewButton = button;
    button.addEventListener('click', function () {
      resetActive();
      active = holder;
      var player = document.createElement(holder.dataset.kind === 'iframe' ? 'iframe' : 'video');
      player.src = holder.dataset.media;
      player.title = holder.dataset.title;
      if (player.tagName === 'VIDEO') {
        player.controls = true;
        player.playsInline = true;
        player.preload = 'metadata';
        player.setAttribute('aria-label', holder.dataset.title);
        player.addEventListener('error', function () {
          var notice = document.createElement('p');
          notice.className = 'model-card-error';
          notice.textContent = 'This video could not be loaded. Use the Project link below to watch the original demo.';
          holder.replaceChildren(notice);
        });
      } else {
        player.allow = 'fullscreen; picture-in-picture';
        player.allowFullscreen = true;
      }
      holder.replaceChildren(player);
      player.tabIndex = 0;
      player.focus({ preventScroll: true });
      if (player.tagName === 'VIDEO') player.play().catch(function () { /* Native controls remain available. */ });
    });
  });
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting && active === entry.target) resetActive();
      });
    }, { threshold: 0 });
    section.querySelectorAll('.model-card-media').forEach(function (holder) { observer.observe(holder); });
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) resetActive(); });
  updateNav();
})();
