(function () {
  var video = document.getElementById('hero-video');
  var playBtn = document.getElementById('play-btn');
  var menuBtn = document.getElementById('menu-btn');
  var menu = document.getElementById('mobile-menu');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  var playing = true;
  function cmd(fn) {
    video.contentWindow.postMessage(JSON.stringify({ event: 'command', func: fn, args: [] }), '*');
  }
  function setPlaying(on) {
    playing = on;
    cmd(on ? 'playVideo' : 'pauseVideo');
    playBtn.textContent = on ? 'Pause film' : 'Play film';
  }
  playBtn.addEventListener('click', function () { setPlaying(!playing); });
  reduce.addEventListener('change', function () { setPlaying(!reduce.matches); });
  video.addEventListener('load', function () { if (reduce.matches) setTimeout(function () { setPlaying(false); }, 1500); });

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
