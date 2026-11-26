// Tema: kayıtlı tercih, yoksa gece (koyu). Sayfa çizilmeden önce uygulanır, ışık parlaması olmaz.
(function () {
  var t = null;
  try { t = localStorage.getItem('dz-theme'); } catch (e) { }
  document.documentElement.setAttribute('data-theme', t === 'light' ? 'light' : 'dark');
  var MOON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
  window.addEventListener('DOMContentLoaded', function () {
    var b = document.querySelector('.theme');
    if (!b) return;
    var paint = function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      // Düğme geçilecek temayı gösterir: gecedeyken Gündüz, gündüzdeyken Gece.
      b.innerHTML = (dark ? SUN : MOON) + '<span data-lang="en">' + (dark ? 'Day' : 'Night') + '</span><span data-lang="tr">' + (dark ? 'Gündüz' : 'Gece') + '</span>';
      b.setAttribute('aria-label', dark ? 'Day theme' : 'Night theme');
    };
    paint();
    b.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('dz-theme', next); } catch (e) { }
      paint();
    });
  });
})();
// Dil: kayıtlı tercih, yoksa tarayıcı Türkçe ise TR, değilse EN. Düğme iki dil arasında geçiş yapar.
(function () {
  var saved = null;
  try { saved = localStorage.getItem('dz-lang'); } catch (e) { }
  var nav = (navigator.language || 'en').toLowerCase();
  var lang = saved || (nav.indexOf('tr') === 0 ? 'tr' : 'en');
  document.documentElement.lang = lang;
  window.addEventListener('DOMContentLoaded', function () {
    var b = document.querySelector('.lang');
    if (!b) return;
    var label = function () { b.textContent = document.documentElement.lang === 'tr' ? 'English' : 'Türkçe'; };
    label();
    b.addEventListener('click', function () {
      var next = document.documentElement.lang === 'tr' ? 'en' : 'tr';
      document.documentElement.lang = next;
      try { localStorage.setItem('dz-lang', next); } catch (e) { }
      label();
    });
  });
})();
