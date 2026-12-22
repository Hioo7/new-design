(function () {
  var video = document.getElementById('hero-video');
  var playBtn = document.getElementById('play-btn');
  var menuBtn = document.getElementById('menu-btn');
  var menu = document.getElementById('mobile-menu');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setPlaying(on) {
    if (on) {
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    } else {
      video.pause();
    }
  }

  video.muted = true;
  video.addEventListener('play', function () { playBtn.textContent = 'Pause film'; });
  video.addEventListener('pause', function () { playBtn.textContent = 'Play film'; });
  playBtn.addEventListener('click', function () { setPlaying(video.paused); });
  reduce.addEventListener('change', function () { setPlaying(!reduce.matches); });
  if (reduce.matches) setPlaying(false);

  function toggleMenu() {
    var open = menu.hasAttribute('hidden');
    if (open) menu.removeAttribute('hidden'); else menu.setAttribute('hidden', '');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  }
  menuBtn.addEventListener('click', toggleMenu);
  menu.querySelector('a[href="#services"]').addEventListener('click', function () {
    if (!menu.hasAttribute('hidden')) toggleMenu();
  });
})();
