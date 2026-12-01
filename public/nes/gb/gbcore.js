/* ProKuiz: pembalut ringkas emulator Game Boy / Game Boy Color "binjgb" (MIT, Ben Smith).
   Berdasarkan docs/simple.js dalam https://github.com/binji/binjgb (lesen MIT, lihat LICENSE.txt).
   API sama gaya dengan pemain NES: start(), stop(), press(btn,down), saveState(), loadState(), setMuted(). */
const SCREEN_W = 160, SCREEN_H = 144, TICKS = 4194304, AUDIO_FRAMES = 4096, LAT = 0.1, MAXSEC = 5 / 60;
const EV_FRAME = 1, EV_AUDIO = 2, EV_UNTIL = 4;
let modP = null;
function loadModule() {
  if (!modP) modP = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = '/nes/gb/binjgb.js';
    s.onload = () => window.Binjgb({ locateFile: p => '/nes/gb/' + p }).then(res, rej);
    s.onerror = rej;
    document.head.appendChild(s);
  });
  return modP;
}
const buf = (m, p, n) => new Uint8Array(m.HEAP8.buffer, p, n);

export class GBPlayer {
  constructor(container, romBytes, opts = {}) {
    this.container = container; this.rom = romBytes; this.opts = opts;
    this.canvas = document.createElement('canvas');
    this.canvas.width = SCREEN_W; this.canvas.height = SCREEN_H;
    this.canvas.style.imageRendering = 'pixelated';
    container.innerHTML = ''; container.appendChild(this.canvas);
    this.ctx2d = this.canvas.getContext('2d');
    this.img = this.ctx2d.createImageData(SCREEN_W, SCREEN_H);
    this.raf = null; this.last = 0; this.left = 0; this.muted = false;
    this.fitInParent = this.fitInParent.bind(this);
  }
  async start() {
    const m = this.m = await loadModule();
    this.actx = this.actx || new (window.AudioContext || window.webkitAudioContext)();
    const size = (this.rom.byteLength + 0x7fff) & ~0x7fff;
    this.romPtr = m._malloc(size);
    buf(m, this.romPtr, size).fill(0).set(this.rom);
    this.e = m._emulator_new_simple(this.romPtr, size, this.actx.sampleRate, AUDIO_FRAMES, 2);
    if (!this.e) throw new Error('Invalid ROM');
    this.joy = m._joypad_new();
    m._emulator_set_default_joypad_callback(this.e, this.joy);
    this.abuf = buf(m, m._get_audio_buffer_ptr(this.e), m._get_audio_buffer_capacity(this.e));
    this.fbuf = buf(m, m._get_frame_buffer_ptr(this.e), m._get_frame_buffer_size(this.e));
    this.aStart = 0;
    /* simpanan dalam permainan (bateri) */
    if (this.opts.saveKey) {
      try { const r = localStorage.getItem(this.opts.saveKey + '_sram'); if (r) this._extRam(new Uint8Array(JSON.parse(r))); } catch (e) {}
      this.sramT = setInterval(() => { try { if (m._emulator_was_ext_ram_updated(this.e)) localStorage.setItem(this.opts.saveKey + '_sram', JSON.stringify(Array.from(this._getExtRam()))) } catch (e) {} }, 1500);
    }
    try { this.actx.resume() } catch (e) {}
    this.fitInParent();
    this.resume();
  }
  _fileData(ptr, cb) { const m = this.m, b = buf(m, m._get_file_data_ptr(ptr), m._get_file_data_size(ptr)); const r = cb(b, ptr); m._file_data_delete(ptr); return r }
  _extRam(data) { this._fileData(this.m._ext_ram_file_data_new(this.e), (b, p) => { if (b.byteLength === data.byteLength) { b.set(data); this.m._emulator_read_ext_ram(this.e, p) } }) }
  _getExtRam() { return this._fileData(this.m._ext_ram_file_data_new(this.e), (b, p) => { this.m._emulator_write_ext_ram(this.e, p); return new Uint8Array(b) }) }
  saveState() { return this._fileData(this.m._state_file_data_new(this.e), (b, p) => { this.m._emulator_write_state(this.e, p); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return { b64: btoa(s) } }) }
  loadState(x) { const d = x && x.b64 ? Uint8Array.from(atob(x.b64), c => c.charCodeAt(0)) : new Uint8Array(x); return this._fileData(this.m._state_file_data_new(this.e), (b, p) => { if (b.byteLength !== d.byteLength) return false; b.set(d); this.m._emulator_read_state(this.e, p); return true }) }
  /* butang: 0=A 1=B 2=Select 3=Start 4=Atas 5=Bawah 6=Kiri 7=Kanan (sama seperti NES) */
  press(k, down) {
    if (!this.e) return; const m = this.m, v = down ? 1 : 0;
    [m._set_joyp_A, m._set_joyp_B, m._set_joyp_select, m._set_joyp_start, m._set_joyp_up, m._set_joyp_down, m._set_joyp_left, m._set_joyp_right][k].call(m, this.e, v);
  }
  _run(until) {
    const m = this.m;
    for (;;) {
      const ev = m._emulator_run_until_f64(this.e, until);
      if (ev & EV_FRAME) this.img.data.set(this.fbuf);
      if (ev & EV_AUDIO) this._audio();
      if (ev & EV_UNTIL) break;
    }
  }
  _audio() {
    if (this.muted) return;
    const c = this.actx, now = c.currentTime;
    this.aStart = this.aStart || now + LAT;
    if (this.aStart < now) { this.aStart = now + LAT; return }
    const b = c.createBuffer(2, AUDIO_FRAMES, c.sampleRate), c0 = b.getChannelData(0), c1 = b.getChannelData(1);
    for (let i = 0; i < AUDIO_FRAMES; i++) { c0[i] = this.abuf[2 * i] * .5 / 255; c1[i] = this.abuf[2 * i + 1] * .5 / 255 }
    const s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(this.aStart);
    this.aStart += AUDIO_FRAMES / c.sampleRate;
  }
  _frame(ms) {
    this.raf = requestAnimationFrame(t => this._frame(t));
    const sec = ms / 1000, d = Math.max(sec - (this.last || sec), 0);
    const ticks = Math.min(d, MAXSEC) * TICKS, cur = this.m._emulator_get_ticks_f64(this.e), until = cur + ticks - this.left;
    this._run(until);
    this.left = (this.m._emulator_get_ticks_f64(this.e) - until) | 0;
    this.last = sec;
    this.ctx2d.putImageData(this.img, 0, 0);
  }
  resume() { if (this.raf || !this.e) return; this.last = 0; this.left = 0; this.aStart = 0; this.raf = requestAnimationFrame(t => this._frame(t)); try { if (!this.muted) this.actx.resume() } catch (e) {} }
  stop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = null; try { this.actx.suspend() } catch (e) {} }
  setMuted(v) { this.muted = v; try { v ? this.actx.suspend() : this.actx.resume() } catch (e) {} }
  fitInParent() {
    const p = this.container, W = p.clientWidth, H = p.clientHeight, r = SCREEN_W / SCREEN_H;
    let w = W, h = W / r; if (h > H) { h = H; w = H * r }
    this.canvas.style.width = Math.floor(w) + 'px'; this.canvas.style.height = Math.floor(h) + 'px';
  }
}
