// Su Android, se la pagina non e' aperta in Chrome (per esempio Brave), prova a riaprirla da sola in Chrome
// e lascia comunque un bottone verde per farlo a mano.
(function () {
  var ua = navigator.userAgent;
  if (!/android/i.test(ua)) return;
  var altro = !!navigator.brave || !/Chrome\//.test(ua) || /SamsungBrowser|Firefox|OPR\/|EdgA\//.test(ua);
  if (!altro) return;
  var url = 'intent://' + location.host + location.pathname + location.search + '#Intent;scheme=https;package=com.android.chrome;end';
  function bottone() {
    var a = document.createElement('a');
    a.href = url; a.textContent = 'Tocca qui per aprire con Chrome';
    a.style.cssText = 'position:fixed;left:12px;right:12px;top:12px;z-index:9999;padding:16px;border-radius:14px;background:#3ecf6b;color:#10210f;font:700 1.1rem system-ui,sans-serif;text-align:center;text-decoration:none;box-shadow:0 6px 20px #0008';
    document.body.appendChild(a);
  }
  if (document.body) bottone(); else addEventListener('DOMContentLoaded', bottone);
  try { if (!sessionStorage.getItem('provatoChrome')) { sessionStorage.setItem('provatoChrome', '1'); location.href = url; } } catch (e) {}
})();
