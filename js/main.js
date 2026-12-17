/* mengmengcloud.com.cn - 交互脚本：广告弹层关闭与导航平滑滚动 */
(function () {
  'use strict';
  var dlg = document.querySelector('#adPopup, .popup-overlay, dialog.popup-content, .popup-ad');
  function closeAd() {
    if (!dlg) return;
    dlg.setAttribute('hidden', 'hidden');
    dlg.style.display = 'none';
  }
  var btn = document.querySelector('.popup-close, #closeAd, #close-ad');
  if (btn) btn.addEventListener('click', closeAd);
  if (dlg) dlg.addEventListener('click', function (e) { if (e.target === dlg) closeAd(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAd(); });
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
