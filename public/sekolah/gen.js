/* Sekolah Pintar ProKuiz: penjana soalan untuk setiap subjek, dunia dan tahap. */
window.SK_GEN = (function () {
  const D = window.SK_DATA;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = n => { if (typeof n !== 'number') return String(n); if (Math.abs(n - Math.round(n)) < 1e-9) return Math.round(n).toLocaleString('en-US'); return (+n.toFixed(2)).toString(); };

  /* ---------- subjek & dunia ---------- */
  const SUBJ = [
    { k: 'bm', n: ['Bahasa Melayu', 'Malay'], e: '📚', c: '#ff5d73', worlds: [
      ['Taman Kata', 'Word Park', '🌷', 'meja'], ['Pantai Ejaan', 'Spelling Beach', '🏖️', 'eja'], ['Kebun Suku Kata', 'Syllable Garden', '🥕', 'lari'],
      ['Hutan Lawan Kata', 'Opposites Forest', '🌳', 'meja'], ['Pasar Penjodoh', 'Classifier Market', '🛒', 'lari'], ['Istana Ayat', 'Sentence Castle', '🏰', 'meja']] },
    { k: 'bi', n: ['Bahasa Inggeris', 'English'], e: '🔤', c: '#3d8bff', worlds: [
      ['Word Park', 'Word Park', '🎡', 'meja'], ['Spelling Beach', 'Spelling Beach', '🏝️', 'eja'], ['Opposite Forest', 'Opposite Forest', '🌲', 'lari'],
      ['Plural Farm', 'Plural Farm', '🐑', 'meja'], ['Past-Tense Castle', 'Past-Tense Castle', '🏯', 'lari'], ['Grammar City', 'Grammar City', '🏙️', 'meja']] },
    { k: 'mt', n: ['Matematik', 'Mathematics'], e: '🔢', c: '#ffb000', worlds: [
      ['Kilang Nombor', 'Number Factory', '🏭', 'meja'], ['Kedai Tambah', 'Addition Shop', '🏪', 'lari'], ['Zoo Tolak', 'Subtraction Zoo', '🦒', 'meja'],
      ['Taman Darab', 'Times Theme Park', '🎢', 'lari'], ['Kedai Kek Bahagi', 'Division Cake Shop', '🎂', 'meja'], ['Bandar Wang & Masa', 'Money & Time Town', '💰', 'lari']] },
    { k: 'sn', n: ['Sains', 'Science'], e: '🔬', c: '#22c55e', worlds: [
      ['Kebun Sains', 'Science Garden', '🌱', 'meja'], ['Hutan Rimba', 'Jungle', '🦜', 'lari'], ['Ladang Hijau', 'Green Farm', '🌾', 'meja'],
      ['Makmal Bahan', 'Materials Lab', '⚗️', 'lari'], ['Stesen Angkasa', 'Space Station', '🚀', 'meja'], ['Gua Tenaga', 'Energy Cave', '⚡', 'lari']] },
    { k: 'jw', n: ['Jawi', 'Jawi'], e: '✒️', c: '#a855f7', worlds: [
      ['Kenal Huruf', 'Know the Letters', '🅰️', 'meja'], ['Cari Huruf', 'Find the Letter', '🔎', 'lari'], ['Kata Bergambar', 'Picture Words', '🖼️', 'meja'],
      ['Eja Jawi', 'Spell in Jawi', '📝', 'lari'], ['Rumi ke Jawi', 'Rumi to Jawi', '➡️', 'meja'], ['Jawi ke Rumi', 'Jawi to Rumi', '⬅️', 'lari']] }
  ];

  /* ---------- pembantu ---------- */
  function mc(p, show, ans, wrongs, extra) {
    const set = []; const seen = new Set();
    for (const o of [ans, ...wrongs]) { const key = JSON.stringify(o.t != null ? o.t : o); if (seen.has(key)) continue; seen.add(key); set.push(o); if (set.length === 3) break; }
    while (set.length < 3) set.push({ t: '—' });
    const opts = shuf(set);
    return Object.assign({ kind: 'pick', p, show, opts, a: opts.indexOf(set[0]) }, extra || {});
  }
  const T = (t, o) => Object.assign({ t: String(t) }, o || {});
  const numOpts = (ans, spread, step) => { step = step || 1; const c = new Set([ans]); let g = 0;
    while (c.size < 3 && g++ < 60) { const d = (R(1, spread)) * step * (Math.random() < .5 ? -1 : 1); const v = +(ans + d).toFixed(2); if (v >= 0) c.add(v); }
    let k = 1; while (c.size < 3) c.add(ans + step * (k++ + spread));
    return [...c].slice(1); };
  function numQ(p, show, ans, spread, step, unit) { unit = unit || ''; return mc(p, show, T(fmt(ans) + unit), numOpts(ans, spread, step).map(v => T(fmt(v) + unit))); }
  function pool(arr, L, minIdx) { /* item dengan tahap minimum <= L; utamakan yang hampir */
    let a = arr.filter(x => x[minIdx] <= L); if (a.length < 4) a = arr.slice().sort((x, y) => x[minIdx] - y[minIdx]).slice(0, Math.max(6, a.length));
    const near = a.filter(x => x[minIdx] >= L - 2); return near.length >= 6 ? near : a; }
  const wordLv = L => L <= 0 ? [1] : L === 1 ? [1, 2] : L === 2 ? [1, 2, 3] : [2, 3];

  /* suku kata BM (heuristik) */
  function suku(w) {
    const V = 'aeiou', u = []; let i = 0;
    while (i < w.length) { const d = w.substr(i, 2); if (['ng', 'ny', 'sy', 'kh', 'gh'].includes(d)) { u.push(d); i += 2; } else { u.push(w[i]); i++; } }
    const isV = x => x.length === 1 && V.includes(x), S = []; let cur = '';
    for (let j = 0; j < u.length; j++) {
      cur += u[j];
      if (isV(u[j])) {
        const n1 = u[j + 1], n2 = u[j + 2], n3 = u[j + 3];
        if (n1 === undefined) continue;
        if (isV(n1)) { const dip = (u[j] + n1); if (['ai', 'au', 'oi'].includes(dip) && (j + 2 >= u.length || (!isV(n2) && n3 === undefined))) continue; S.push(cur); cur = ''; continue; }
        if (n2 === undefined) continue;
        if (isV(n2)) { S.push(cur); cur = ''; continue; }
        if (n3 === undefined) continue;
        cur += n1; j++; S.push(cur); cur = '';
      }
    }
    if (cur) { if (S.length && !/[aeiou]/.test(cur)) S[S.length - 1] += cur; else S.push(cur); }
    return S;
  }

  /* ---------- BAHASA MELAYU ---------- */
  function bm(w, L) {
    const words = D.BMW.filter(x => wordLv(L).includes(x[2])), all = D.BMW;
    if (w === 0) { const x = pick(words), wr = shuf(all.filter(y => y[0] !== x[0])).slice(0, 2);
      return Math.random() < (L <= 1 ? .75 : .4)
        ? mc(['Baca perkataan. Pilih gambar yang betul.', 'Read the word. Pick the right picture.'], { t: x[0] }, T(x[1], { big: 1 }), wr.map(y => T(y[1], { big: 1 })), { exp: x[1] + ' = ' + x[0] })
        : mc(['Apakah nama gambar ini?', 'What is this picture called?'], { e: x[1] }, T(x[0]), wr.map(y => T(y[0])), { exp: x[1] + ' = ' + x[0] }); }
    if (w === 1) { const x = pick(words.filter(y => y[0].length <= (L <= 1 ? 6 : 9) && !/-/.test(y[0]))); return { kind: 'spell', p: ['Eja nama gambar. Tekan huruf mengikut urutan.', 'Spell the picture. Tap the letters in order.'], show: { e: x[1] }, word: x[0], extra: L >= 3 ? 2 : L >= 1 ? 1 : 0, exp: x[0] }; }
    if (w === 2) { const x = pick(words.filter(y => suku(y[0]).length >= 2)), s = suku(x[0]), k = R(0, s.length - 1);
      const others = shuf([...new Set(all.flatMap(y => suku(y[0])))].filter(q => q !== s[k])).slice(0, 2);
      const shown = s.map((q, i) => i === k ? '__' : q).join(' - ');
      return mc(['Pilih suku kata yang hilang.', 'Pick the missing syllable.'], { e: x[1], t: shown }, T(s[k]), others.map(q => T(q)), { exp: s.join('-') }); }
    if (w === 3) { const useSin = L >= 2 && Math.random() < .4, P = pool(useSin ? D.BM_SIN : D.BM_ANT, L, 2), x = pick(P), flip = Math.random() < .5;
      const q = flip ? x[1] : x[0], ans = flip ? x[0] : x[1], wr = shuf(P.filter(y => y !== x)).slice(0, 2).map(y => Math.random() < .5 ? y[0] : y[1]);
      return mc(useSin ? ['Apakah maksud yang SAMA (seerti) dengan perkataan ini?', 'Which word has the SAME meaning?'] : ['Apakah LAWAN bagi perkataan ini?', 'What is the OPPOSITE of this word?'], { t: q }, T(ans), wr.map(y => T(y)), { exp: q + (useSin ? ' = ' : ' ↔ ') + ans }); }
    if (w === 4) { const P = pool(D.BM_PJ, L, 3), x = pick(P), wr = shuf([...new Set(D.BM_PJ.map(y => y[2]))].filter(y => y !== x[2])).slice(0, 2);
      return mc(['Pilih penjodoh bilangan yang betul.', 'Pick the correct classifier.'], { e: x[1], t: '___ ' + x[0] }, T(x[2]), wr.map(y => T(y)), { exp: x[2] + ' ' + x[0] }); }
    /* w === 5 */
    if (L >= 3 && Math.random() < .45) { const x = pick(pool(D.BM_PERI, L, 4)); return mc(['Apakah maksud peribahasa ini?', 'What does this proverb mean?'], { t: x[0], small: 1 }, T(x[1]), [T(x[2]), T(x[3])], { exp: x[0] + ': ' + x[1] }); }
    const x = pick(pool(D.BM_AYAT, L, 4)); return mc(['Lengkapkan ayat.', 'Complete the sentence.'], { t: x[0], small: 1 }, T(x[1]), [T(x[2]), T(x[3])], { exp: x[0].replace('___', x[1]) });
  }

  /* ---------- BAHASA INGGERIS ---------- */
  function bi(w, L) {
    const words = D.ENW.filter(x => wordLv(L).includes(x[2])), all = D.ENW;
    if (w === 0 || (w === 3 && L < 1) || (w === 4 && L < 2)) { const x = pick(words), wr = shuf(all.filter(y => y[0] !== x[0])).slice(0, 2);
      return Math.random() < (L <= 1 ? .75 : .4)
        ? mc(['Read the word. Pick the picture.', 'Read the word. Pick the picture.'], { t: x[0] }, T(x[1], { big: 1 }), wr.map(y => T(y[1], { big: 1 })), { exp: x[1] + ' = ' + x[0] })
        : mc(['What is this?', 'What is this?'], { e: x[1] }, T(x[0]), wr.map(y => T(y[0])), { exp: x[1] + ' = ' + x[0] }); }
    if (w === 1) { const x = pick(words.filter(y => y[0].length <= (L <= 1 ? 5 : 9))); return { kind: 'spell', p: ['Spell the word. Tap the letters in order.', 'Spell the word. Tap the letters in order.'], show: { e: x[1] }, word: x[0], extra: L >= 3 ? 2 : L >= 1 ? 1 : 0, exp: x[0] }; }
    if (w === 2) { const P = pool(D.EN_ANT, L, 2), x = pick(P), flip = Math.random() < .5, q = flip ? x[1] : x[0], ans = flip ? x[0] : x[1];
      const wr = shuf(P.filter(y => y !== x)).slice(0, 2).map(y => Math.random() < .5 ? y[0] : y[1]);
      return mc(['What is the OPPOSITE?', 'What is the OPPOSITE?'], { t: q }, T(ans), wr.map(y => T(y)), { exp: q + ' ↔ ' + ans }); }
    if (w === 3) { const x = pick(pool(D.EN_PL, L, 4)); return mc(['One ' + x[0] + ', two …', 'One ' + x[0] + ', two …'], { t: x[0] + ' → ?' }, T(x[1]), [T(x[2]), T(x[3])], { exp: x[0] + ' → ' + x[1] }); }
    if (w === 4) { const x = pick(pool(D.EN_PAST, L, 4)); return mc(['Today I ' + x[0] + '. Yesterday I …', 'Today I ' + x[0] + '. Yesterday I …'], { t: x[0] + ' → ?' }, T(x[1]), [T(x[2]), T(x[3])], { exp: x[0] + ' → ' + x[1] }); }
    const x = pick(pool(D.EN_SENT, L, 4)); return mc(['Complete the sentence.', 'Complete the sentence.'], { t: x[0], small: 1 }, T(x[1]), [T(x[2]), T(x[3])], { exp: x[0].replace('___', x[1]) });
  }

  /* ---------- MATEMATIK ---------- */
  const OBJ = ['🍎', '⭐', '🐟', '🎈', '🍪', '🐥', '🚗', '🌸'];
  const SHAPES = [['bulatan', 'circle', '⚪'], ['segi empat sama', 'square', '🟦'], ['segi tiga', 'triangle', '🔺'], ['bintang', 'star', '⭐'], ['hati', 'heart', '❤️']];
  function mt(w, L, en) {
    const b = (m, e) => en ? e : m;
    if (w === 0) {
      if (L === 0) { const n = R(1, 10), o = pick(OBJ); return numQ([b('Berapakah bilangan objek?', 'How many are there?'), ''], { e: o.repeat(n), small: n > 6 }, n, 2); }
      if (L === 1) { if (Math.random() < .5) { const n = R(2, 99); return numQ([b('Nombor selepas ' + n + ' ialah…', 'The number after ' + n + ' is…'), ''], { t: n + ' → ?' }, n + 1, 2); } const t = R(1, 9), o = R(0, 9); return numQ([b(t + ' puluh ' + o + ' sa ialah…', t + ' tens ' + o + ' ones is…'), ''], { t: '🔟×' + t + ' + ' + o }, t * 10 + o, 3, 1); }
      if (L === 2) { const n = R(100, 999), d = String(n); return mc([b('Apakah nilai digit ' + d[0] + ' dalam ' + n + '?', 'What is the value of digit ' + d[0] + ' in ' + n + '?'), ''], { t: String(n) }, T(+d[0] * 100), [T(+d[0] * 10), T(+d[0])]); }
      if (L === 3) { const a = [R(1000, 9999), R(1000, 9999), R(1000, 9999)]; const mx = Math.max(...a); return mc([b('Nombor manakah paling besar?', 'Which number is the biggest?'), ''], { t: '🔍' }, T(mx), a.filter(x => x !== mx).map(T)); }
      if (L === 4) { const n = R(1000, 99999), to = pick([10, 100, 1000]), r = Math.round(n / to) * to; return numQ([b('Bundarkan ' + fmt(n) + ' kepada ' + fmt(to) + ' terdekat.', 'Round ' + fmt(n) + ' to the nearest ' + fmt(to) + '.'), ''], { t: fmt(n) }, r, 2, to); }
      if (L === 5) { const n = R(1, 9) * 1e6 + R(0, 999) * 1000; return mc([b('Tulis dalam juta: ' + fmt(n), 'Write in millions: ' + fmt(n)), ''], { t: fmt(n) }, T((n / 1e6).toFixed(3).replace(/0+$/, '').replace(/\.$/, '') + ' juta'), [T((n / 1e5).toFixed(1) + ' juta'), T((n / 1e7).toFixed(4) + ' juta')]); }
      const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37], p = pick(P), np = shuf([4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 21, 25, 27]).slice(0, 2);
      return mc([b('Nombor manakah ialah nombor perdana?', 'Which is a prime number?'), ''], { t: '🔢' }, T(p), np.map(T));
    }
    if (w === 1 || w === 2) {
      const add = w === 1, M = [10, 20, 100, 1000, 10000, 100000, 1000000][L];
      if (L === 0) { const a = R(1, 5), c = R(1, add ? 5 : a), o = pick(OBJ); const ans = add ? a + c : a - c;
        return numQ([add ? b('Campurkan. Berapa semuanya?', 'Add them. How many in all?') : b('Tolak. Berapa yang tinggal?', 'Take away. How many are left?'), ''], { e: o.repeat(a) + (add ? ' ➕ ' : ' ➖ ') + o.repeat(c), small: 1 }, ans, 2); }
      if (L === 5 && Math.random() < .5) { const a = R(10, 999) / 10, c = R(10, 500) / 10; const ans = add ? a + c : Math.max(a, c) - Math.min(a, c);
        return numQ([b('Kira.', 'Calculate.'), ''], { t: (add ? fmt(a) : fmt(Math.max(a, c))) + (add ? ' + ' : ' − ') + (add ? fmt(c) : fmt(Math.min(a, c))) + ' = ?' }, +ans.toFixed(1), 3, .1); }
      if (L === 6 && Math.random() < .5) { const d = pick([4, 5, 6, 8, 10, 12]), x = R(1, d - 1), y = R(1, d - 1); let n = add ? x + y : Math.max(x, y) - Math.min(x, y); if (!add && n === 0) n = 1;
        const A = add ? x : Math.max(x, y), Bv = add ? y : Math.max(x, y) - n;
        return mc([b('Kira pecahan.', 'Work out the fraction.'), ''], { t: A + '/' + d + (add ? ' + ' : ' − ') + Bv + '/' + d + ' = ?' }, T(n + '/' + d), [T((n + 1) + '/' + d), T(n + '/' + (2 * d))]); }
      const a = R(Math.max(1, M / 20 | 0), M / 2 | 0), c = R(1, add ? M - a : a); const ans = add ? a + c : a - c, step = M >= 1000 ? (Math.random() < .5 ? 10 : 100) : 1;
      return numQ([b('Kira.', 'Calculate.'), ''], { t: fmt(a) + (add ? ' + ' : ' − ') + fmt(c) + ' = ?' }, ans, 3, step);
    }
    if (w === 3) {
      if (L === 0) { const s = pick(SHAPES), wr = shuf(SHAPES.filter(x => x !== s)).slice(0, 2); return mc([b('Apakah nama bentuk ini?', 'What shape is this?'), ''], { e: s[2] }, T(b(s[0], s[1])), wr.map(x => T(b(x[0], x[1])))); }
      if (L === 1) { const g = R(2, 5), k = pick([2, 5, 10]), o = pick(OBJ); return numQ([b(g + ' kumpulan, setiap satu ' + k + '. Berapa semua?', g + ' groups of ' + k + '. How many?'), ''], { t: Array(g).fill(k).join(' + ') + ' = ?' }, g * k, 2, k); }
      let a, c; if (L === 2) { a = pick([2, 3, 4, 5, 10]); c = R(1, 10); } else if (L === 3) { a = R(2, 10); c = R(2, 10); } else if (L === 4) { a = R(12, 99); c = R(2, 9); } else if (L === 5) { a = R(100, 999); c = R(11, 30); } else { a = R(11, 99) / 10; c = pick([10, 100, 1000]); }
      const ans = +(a * c).toFixed(2); return numQ([b('Kira.', 'Calculate.'), ''], { t: fmt(a) + ' × ' + fmt(c) + ' = ?' }, ans, 3, L >= 4 ? (L === 6 ? c / 10 : 10) : (L <= 2 ? a : 1));
    }
    if (w === 4) {
      if (L === 0) { const a = shuf([...Array(20)].map((_, i) => i + 1)).slice(0, 3), mx = Math.max(...a); return mc([b('Nombor manakah paling besar?', 'Which number is the biggest?'), ''], { t: a.join('   ') }, T(mx), a.filter(x => x !== mx).map(T)); }
      if (L === 6) { const p = pick([10, 20, 25, 50, 75]), n = pick([40, 80, 120, 200, 400, 600]); return numQ([b(p + '% daripada ' + n + ' ialah…', p + '% of ' + n + ' is…'), ''], { t: p + '% × ' + n }, p * n / 100, 3, 5); }
      let q, c; if (L === 1) { c = 2; q = R(1, 5); } else if (L === 2) { c = pick([2, 3, 4, 5, 10]); q = R(1, 10); } else if (L === 3) { c = R(2, 10); q = R(2, 10); } else if (L === 4) { c = R(2, 9); q = R(12, 120); } else { c = pick([10, 100, 1000]); q = R(2, 900); }
      const a = q * c; return numQ([b(L === 1 ? 'Bahagi sama rata.' : 'Kira.', L === 1 ? 'Share equally.' : 'Calculate.'), ''], { t: fmt(a) + ' ÷ ' + fmt(c) + ' = ?' }, q, 3, 1);
    }
    /* w === 5: wang, masa, pecahan, corak */
    if (L === 0) { const s = R(1, 5), st = pick([1, 2, 5, 10]); const seq = [0, 1, 2, 3].map(i => s + i * st); return numQ([b('Apakah nombor seterusnya?', 'What comes next?'), ''], { t: seq.join(', ') + ', ?' }, s + 4 * st, 2, st); }
    if (L === 1) { const c = [shuf([10, 20, 50])[0], shuf([10, 20, 50])[0], pick([5, 10, 20])]; const s = c.reduce((x, y) => x + y, 0); return numQ([b('Berapakah jumlah wang?', 'How much money?'), ''], { t: c.map(x => x + ' sen').join(' + ') }, s, 3, 5, ' sen'); }
    if (L === 2) { if (Math.random() < .5) { const h = R(1, 12); return mc([b('Jam menunjukkan pukul berapa?', 'What time is it?'), ''], { e: ['🕐', '🕑', '🕒', '🕓', '🕔', '🕕', '🕖', '🕗', '🕘', '🕙', '🕚', '🕛'][h - 1] }, T(b('pukul ' + h, h + " o'clock")), shuf([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(x => x !== h)).slice(0, 2).map(x => T(b('pukul ' + x, x + " o'clock")))); }
      const a = R(1, 50), c = R(1, 49); return mc([b('Jumlah wang?', 'Total money?'), ''], { t: 'RM' + a + ' + RM' + c }, T('RM' + (a + c)), [T('RM' + (a + c + R(1, 5))), T('RM' + Math.max(1, a + c - R(1, 5)))]); }
    if (L === 3) { const d = pick([2, 3, 4]), n = d * R(2, 6); return numQ([b('1/' + d + ' daripada ' + n + ' ialah…', '1/' + d + ' of ' + n + ' is…'), ''], { t: '1/' + d + ' × ' + n }, n / d, 2); }
    if (L === 4) { if (Math.random() < .5) { const h = R(1, 5); return numQ([b(h + ' jam = ? minit', h + ' hours = ? minutes'), ''], { t: h + ' j → ? min' }, h * 60, 2, 30); }
      const d = pick([2, 3, 4, 5]), k = R(2, 4); return mc([b('Pecahan manakah setara dengan 1/' + d + '?', 'Which fraction equals 1/' + d + '?'), ''], { t: '1/' + d + ' = ?' }, T(k + '/' + (d * k)), [T(k + '/' + (d * k + 1)), T((k + 1) + '/' + (d * k))]); }
    if (L === 5) { if (Math.random() < .5) { const l = R(3, 15), wd = R(2, 10); return numQ([b('Luas segi empat tepat ' + l + ' cm × ' + wd + ' cm?', 'Area of a ' + l + ' cm × ' + wd + ' cm rectangle?'), ''], { e: '▭', t: l + ' × ' + wd }, l * wd, 3, 2, ' cm²'); }
      const p = pick([10, 25, 50]), n = pick([20, 40, 80, 200]); return numQ([b(p + '% daripada ' + n + '?', p + '% of ' + n + '?'), ''], { t: p + '%' }, p * n / 100, 3, 2); }
    const xs = [R(2, 20), R(2, 20), R(2, 20)], s = xs[0] + xs[1] + xs[2] - ((xs[0] + xs[1] + xs[2]) % 3); xs[2] = s - xs[0] - xs[1]; if (xs[2] < 1) return mt(5, 6, en);
    return numQ([b('Purata bagi nombor-nombor ini?', 'What is the average?'), ''], { t: xs.join(', ') }, s / 3, 2);
  }

  /* ---------- SAINS ---------- */
  function sn(w, L) { let P = D.SC.filter(x => x[1] === w && x[0] <= L); if (P.length < 4) P = D.SC.filter(x => x[1] === w && x[0] <= Math.max(L, 1)); if (P.length < 3) P = D.SC.filter(x => x[1] === w);
    const near = P.filter(x => x[0] >= L - 1); if (near.length >= 5) P = near;
    const x = pick(P); return mc([x[2], x[2]], { e: x[6] }, T(x[3]), [T(x[4]), T(x[5])], { exp: x[2].replace(/\s*…\s*/, ' ' + x[3] + ' ').trim(), sid: D.SC.indexOf(x) }); }

  /* ---------- JAWI ---------- */
  function jw(w, L) {
    const JL = D.JL, words = D.JW.filter(x => x[3] <= Math.max(L, 1)), J = t => T(t, { jawi: 1 });
    if (w === 0) { const x = pick(JL), wr = shuf(JL.filter(y => y !== x)).slice(0, 2); return mc(['Apakah nama huruf Jawi ini?', 'What is this Jawi letter called?'], { t: x[1], jawi: 1 }, T(x[0]), wr.map(y => T(y[0])), { exp: x[1] + ' = ' + x[0] }); }
    if (w === 1) { const x = pick(JL), wr = shuf(JL.filter(y => y !== x)).slice(0, 2); return mc(['Cari huruf "' + x[0] + '".', 'Find the letter "' + x[0] + '".'], { t: x[0] }, J(x[1]), wr.map(y => J(y[1])), { exp: x[0] + ' = ' + x[1] }); }
    const x = pick(words), wr = shuf(D.JW.filter(y => y !== x)).slice(0, 2);
    if (w === 2) return mc(['Baca perkataan Jawi. Pilih gambar.', 'Read the Jawi word. Pick the picture.'], { t: x[1], jawi: 1 }, T(x[2], { big: 1 }), wr.map(y => T(y[2], { big: 1 })), { exp: x[1] + ' = ' + x[0] });
    if (w === 3) return mc(['Pilih ejaan Jawi bagi gambar ini.', 'Pick the Jawi spelling of this picture.'], { e: x[2] }, J(x[1]), wr.map(y => J(y[1])), { exp: x[0] + ' = ' + x[1] });
    if (w === 4) return mc(['Tukar ke tulisan Jawi.', 'Change into Jawi script.'], { t: x[0] }, J(x[1]), wr.map(y => J(y[1])), { exp: x[0] + ' = ' + x[1] });
    return mc(['Apakah perkataan ini dalam rumi?', 'What is this word in Rumi?'], { t: x[1], jawi: 1 }, T(x[0]), wr.map(y => T(y[0])), { exp: x[1] + ' = ' + x[0] });
  }

  function make(sk, w, L, n, en) {
    n = n || 8; const out = [], seen = new Set(); let g = 0;
    while (out.length < n && g++ < n * 25) {
      let q; try { q = sk === 'bm' ? bm(w, L) : sk === 'bi' ? bi(w, L) : sk === 'mt' ? mt(w, L, en) : sk === 'sn' ? sn(w, L) : jw(w, L); } catch (e) { console.warn(e); continue; }
      if (!q) continue; const key = JSON.stringify([q.show, q.word, q.p]); if (seen.has(key) && g < n * 20) continue; seen.add(key);
      if (q.kind === 'pick' && (q.opts.length < 2 || q.opts.some(o => o.t === '—' || o.t === 'NaN'))) continue;
      q.sk = sk; q.w = w; out.push(q);
    }
    return out;
  }
  return { SUBJ, make, suku };
})();
