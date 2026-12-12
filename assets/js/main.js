// MSKÜ DTCS Lab — menü ve fotoğraf büyütme (lightbox)
(function () {
  // Mobil menü
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Fotoğraf büyütme: sayfadaki tüm ".shot" bağlantıları
  var shots = Array.prototype.slice.call(document.querySelectorAll('a.shot'));
  var box = document.getElementById('lightbox');
  if (!shots.length || !box) return;
  var img = box.querySelector('img');
  var cap = box.querySelector('figcaption');
  var prev = box.querySelector('.lb-prev');
  var next = box.querySelector('.lb-next');
  var current = 0;
  var lastFocus = null;

  function show(i) {
    current = (i + shots.length) % shots.length;
    var a = shots[current];
    img.src = a.getAttribute('href');
    var text = a.getAttribute('data-caption') || '';
    img.alt = text;
    cap.textContent = text;
    var many = shots.length > 1;
    prev.style.visibility = many ? 'visible' : 'hidden';
    next.style.visibility = many ? 'visible' : 'hidden';
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.hidden = true;
    img.removeAttribute('src');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  shots.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(i); });
  });
  prev.addEventListener('click', function () { show(current - 1); });
  next.addEventListener('click', function () { show(current + 1); });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
