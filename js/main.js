document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      var expanded = links.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // Gallery filter
  var filterBtns = document.querySelectorAll('.filter-btn');
  var galleryItems = document.querySelectorAll('.gallery-grid figure');
  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        var f = btn.getAttribute('data-filter');
        galleryItems.forEach(function (item) {
          if (f === 'all' || item.getAttribute('data-cat') === f) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // Lightbox — click any photograph in a gallery, feature or card to view it larger
  var selector = '.gallery-grid img, .feature-media img, .spot-card img, .thumb-row img, [data-zoom]';
  var imgs = Array.prototype.slice.call(document.querySelectorAll(selector));
  if (!imgs.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Photo viewer');
  box.innerHTML = '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
    '<img alt=""><p class="lb-cap"></p>' +
    '<button class="lb-next" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(box);
  var bImg = box.querySelector('img'), bCap = box.querySelector('.lb-cap');
  var current = 0, lastFocus = null;

  function visible(list) { return list.filter(function (el) { return el.offsetParent !== null; }); }
  function captionFor(el) {
    var f = el.closest('figure');
    var c = f && f.querySelector('figcaption');
    if (c) return c.textContent;
    var card = el.closest('.spot-card');
    var h = card && card.querySelector('h4');
    if (h) return h.textContent;
    return el.getAttribute('alt') || '';
  }
  function show(i) {
    var list = visible(imgs);
    if (!list.length) return;
    current = (i + list.length) % list.length;
    var el = list[current];
    bImg.src = el.currentSrc || el.src;
    bImg.alt = el.alt || '';
    bCap.textContent = captionFor(el);
  }
  function open(el) {
    lastFocus = document.activeElement;
    var list = visible(imgs);
    show(list.indexOf(el));
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.classList.remove('open');
    document.body.style.overflow = '';
    bImg.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }
  imgs.forEach(function (el) {
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.addEventListener('click', function () { open(el); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(el); }
    });
  });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
});
