/* ProKuiz Special: kulit gaya Arked untuk game Special.
   - Panduan kawalan (papan kekunci / tetikus) di bawah skrin pada laptop/PC, kekunci menyala bila ditekan.
   - Butang ⌨️ kecil untuk buka/tutup panduan. Tidak mengubah logik game. */
(function(){
  if (window.__pkSkin) return; window.__pkSkin = 1;
  var L = 'ms'; try { L = localStorage.getItem('pk_lang') === 'en' ? 'en' : (localStorage.getItem('pkgame_lang') === 'en' ? 'en' : 'ms'); } catch (e) {}
  var t = function (m, e) { return L === 'en' ? e : m; };
  var path = location.pathname.replace(/index\.html$/, '').replace(/\/+$/, ''), g = new URLSearchParams(location.search).get('g') || '';
  var K = function (k, lbl) { return { k: k, l: lbl }; };
  var ARR = { arr: 1 }, MOUSE = { mouse: 1 };
  /* senarai kawalan setiap game: [kekunci..., teks BM, teks EN] */
  var C = {
    '/proflight': [[ARR, t('Gerak pesawat', 'Move plane')], [[K(' ', 'Space')], t('Tembak', 'Fire')], [[K('Shift', 'Shift')], t('Turbo', 'Turbo')], [[K('e', 'E')], t('Tukar senjata', 'Switch weapon')], [[K('+', '+'), K('-', '−')], t('Zum', 'Zoom')]],
    '/proroll': [[ARR, t('Golek bola', 'Roll the ball')], [[K('w', 'W'), K('a', 'A'), K('s', 'S'), K('d', 'D')], t('Golek (pilihan lain)', 'Roll (alternative)')], [[K(' ', 'Space')], t('Lompat', 'Jump')]],
    '/profish': [[[K(' ', 'Space')], t('Gulung / sentap ikan', 'Reel / hook fish')], [[K('r', 'R')], t('Joran Auto / Manual', 'Rod Auto / Manual')], [ARR, t('Gerak joran (Manual)', 'Move rod (Manual)')]],
    '/protank': [[[K('ArrowLeft', '←'), K('ArrowRight', '→')], t('Gerak tangki', 'Move tank')], [MOUSE, t('Seret untuk bidik & lepas untuk tembak', 'Drag to aim, release to fire')]],
    '/progolf': [[MOUSE, t('Seret ke belakang untuk bidik & kuasa, lepas untuk pukul', 'Drag back to aim & power, release to hit')]],
    '/prodarts': [[MOUSE, t('Bidik dan lepas untuk baling dart', 'Aim and release to throw')]],
    '/proarcade': ({
      snake: [[ARR, t('Belok ular', 'Turn the snake')], [MOUSE, t('Atau leret skrin', 'Or swipe the screen')]],
      flap: [[MOUSE, t('Klik / ketuk untuk terbang', 'Click / tap to fly')]],
      brick: [[MOUSE, t('Seret untuk gerak papan', 'Drag to move the paddle')]],
      mem: [[MOUSE, t('Klik kad untuk buka', 'Click a card to flip it')]],
      math: [[MOUSE, t('Klik jawapan yang betul', 'Click the right answer')]],
      runner: [[MOUSE, t('Klik / ketuk untuk lompat', 'Click / tap to jump')]],
      shoot: [[MOUSE, t('Seret untuk gerak kapal (tembak automatik)', 'Drag to move the ship (auto fire)')]],
      pen: [[MOUSE, t('Klik dua kali: arah, kemudian tinggi', 'Click twice: direction, then height')]],
      flag: [[MOUSE, t('Klik nama negara yang betul', 'Click the right country')]],
      pit: [[MOUSE, t('Klik / ketuk bila lampu padam', 'Click / tap when the lights go out')]]
    })[g]
  };
  var rows = C[path];
  /* tema teal neon (sama seperti Arcade) melalui pemboleh ubah CSS game */
  var th = document.createElement('style');
  th.textContent = ':root{--bg:#031317;--panel:#0b2a30;--panel2:#0e333a;--line:rgba(94,234,212,.24);--teal:#22e5d0;--ink:#eafffb;--dim:#8fb9b5}' +
    'html,body{background-color:#031317}body{background-image:radial-gradient(900px 500px at 20% -10%,rgba(34,229,208,.16),transparent 60%),linear-gradient(180deg,#031317,#05262b 55%,#141238)!important;background-attachment:fixed}';
  (document.head || document.documentElement).appendChild(th);
  if (!rows) return;
  var css = document.createElement('style');
  css.textContent = '#pkLg{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:2147483000;display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;align-items:center;max-width:min(96vw,900px);padding:8px 14px;border-radius:16px;background:rgba(3,19,23,.82);border:1px solid rgba(94,234,212,.35);box-shadow:0 10px 30px rgba(0,0,0,.5);font:600 13px system-ui,sans-serif;color:#cfeee9;backdrop-filter:blur(6px);pointer-events:auto;transition:opacity .3s}' +
    '#pkLg .r{display:flex;align-items:center;gap:5px}#pkLg b{color:#3ef2c9}' +
    '#pkLg kbd{display:inline-grid;place-items:center;min-width:26px;height:26px;padding:0 7px;border-radius:7px;border:1px solid rgba(62,242,201,.45);border-bottom-width:3px;background:rgba(255,255,255,.08);color:#fff;font:800 12px system-ui}' +
    '#pkLg kbd.on{background:rgba(62,242,201,.6);transform:translateY(2px);border-bottom-width:1px}' +
    '#pkLg .ar{display:grid;grid-template-columns:repeat(3,26px);grid-template-rows:repeat(2,22px);gap:2px}#pkLg .ar kbd{min-width:26px;height:22px;padding:0}' +
    '#pkLg .x{margin-left:4px;border:0;background:transparent;color:#8fb9b5;font:700 16px system-ui;cursor:pointer}' +
    '#pkLgB{position:fixed;right:12px;bottom:12px;z-index:2147483000;width:40px;height:40px;border-radius:50%;border:1px solid rgba(94,234,212,.45);background:rgba(3,19,23,.85);color:#fff;font-size:18px;cursor:pointer;display:none}' +
    '@media (pointer:coarse){#pkLg,#pkLgB{display:none!important}}';
  document.head.appendChild(css);
  var kb = function (k, l) { return '<kbd data-pk="' + String(k).toLowerCase() + '">' + l + '</kbd>'; };
  var html = rows.map(function (r) {
    var keys = r[0], txt = r[1], h;
    if (keys === ARR) h = '<span class="ar"><span></span>' + kb('arrowup', '↑') + '<span></span>' + kb('arrowleft', '←') + kb('arrowdown', '↓') + kb('arrowright', '→') + '</span>';
    else if (keys === MOUSE) h = '<span style="font-size:18px">🖱️</span>';
    else h = keys.map(function (q) { return kb(q.k, q.l); }).join(' ');
    return '<span class="r">' + h + ' <b>' + txt + '</b></span>';
  }).join('');
  function mount() {
    var d = document.createElement('div'); d.id = 'pkLg'; d.innerHTML = '<span class="r" style="color:#3ef2c9">⌨️ ' + t('Kawalan', 'Controls') + ':</span>' + html + '<button class="x" title="' + t('Tutup', 'Close') + '">✕</button>';
    var b = document.createElement('button'); b.id = 'pkLgB'; b.textContent = '⌨️'; b.title = t('Tunjuk kawalan', 'Show controls');
    document.body.appendChild(d); document.body.appendChild(b);
    var hide = function (v) { d.style.display = v ? 'none' : 'flex'; b.style.display = v ? 'block' : 'none'; try { sessionStorage.setItem('pk_lg_hide', v ? '1' : ''); } catch (e) {} };
    d.querySelector('.x').onclick = function () { hide(true); }; b.onclick = function () { hide(false); };
    try { if (sessionStorage.getItem('pk_lg_hide')) hide(true); } catch (e) {}
    var on = function (e, v) { var k = (e.key === ' ' ? ' ' : e.key || '').toLowerCase(); var el = d.querySelectorAll('kbd[data-pk="' + (k === '=' ? '+' : k).replace(/"/g, '') + '"]'); for (var i = 0; i < el.length; i++) el[i].classList.toggle('on', v); };
    addEventListener('keydown', function (e) { on(e, true); }, true); addEventListener('keyup', function (e) { on(e, false); }, true);
    addEventListener('blur', function () { var a = d.querySelectorAll('kbd.on'); for (var i = 0; i < a.length; i++) a[i].classList.remove('on'); });
  }
  if (document.body) mount(); else addEventListener('DOMContentLoaded', mount);
})();
