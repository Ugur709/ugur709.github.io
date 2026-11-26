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
