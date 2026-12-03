// ProKuiz portal (prokuiz.web.app): langganan ToyyibPay (Cloud Functions v2, Node 22). Memerlukan pelan Blaze.
// Sama seperti ProKuiz School: createBill -> bayar di ToyyibPay -> callback/checkPayment sahkan terus dengan ToyyibPay
// -> users/{uid}.subUntil dilanjutkan. Harga & tempoh dibaca dari settings/portal (ditetapkan admin di Tetapan > Langganan).
const { onCall, onRequest, HttpsError } = require('firebase-functions/v2/https');
const { setGlobalOptions } = require('firebase-functions/v2');
setGlobalOptions({ maxInstances: 2 });   // had instans: elak spam menaikkan bil
const { defineSecret, defineString } = require('firebase-functions/params');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore, FieldValue, Timestamp } = require('firebase-admin/firestore');
let _qr = null; const QRCode = { toDataURL: (...a) => (_qr || (_qr = require('qrcode'))).toDataURL(...a) };
initializeApp();
const db = getFirestore();

const SECRET = defineSecret('TOYYIB_SECRET');                       // User Secret Key (firebase functions:secrets:set TOYYIB_SECRET)
const CATEGORY = defineString('TOYYIB_CATEGORY');                   // Category Code (functions/.env)
const BASE = defineString('TOYYIB_BASE', { default: 'https://toyyibpay.com' }); // sandbox: https://dev.toyyibpay.com
const DUITNOW = defineString('TOYYIB_DUITNOW', { default: '0' });
const DNQR_CHARGE = defineString('TOYYIB_DUITNOW_CHARGE', { default: '0' });
const SITE = 'https://prokuiz.web.app', REGION = 'asia-southeast1';
const clean = (s, n) => String(s || '').replace(/[^A-Za-z0-9 _]/g, '').slice(0, n);
const DAYS = { minggu: 7, bulan: 30, tahun: 365 };

async function api(path, obj) {
  const r = await fetch(BASE.value() + '/index.php/api/' + path, { method: 'POST', body: new URLSearchParams(obj), signal: AbortSignal.timeout(20000) });
  const t = await r.text();
  try { return JSON.parse(t); } catch { return t; }
}
// Pelan: m1 = sebulan (30 hari), m6 = 6 bulan (180 hari), y1 = setahun (365 hari). Harga 0 = pelan tidak tersedia.
async function plan(k) {
  const s = (await db.doc('settings/portal').get()).data() || {};
  const PL = s.plans || { m1: Number(String(s.subPrice || 'RM5').replace(/[^0-9.]/g, '')) || 0 };
  const D = { m1: 30, m6: 180, y1: 365 }, key = D[k] ? k : 'm1';
  return { rm: Number(PL[key]) || 0, days: D[key], key, on: s.subOn !== false };
}

// Sahkan bayaran terus dengan ToyyibPay (data callback tidak dipercayai), kemudian lanjutkan langganan sekali sahaja bagi setiap bil.
const stOf = x => String(x.billpaymentStatus ?? x.billPaymentStatus ?? '');
async function settle(billCode) {
  const pref = db.doc(`payments/${billCode}`), snap = await pref.get();
  if (!snap.exists) { console.warn('settle: payments/' + billCode + ' tiada'); return false; }
  const pay = snap.data(); if (pay.status === 'paid') return true;
  const tx = await api('getBillTransactions', { userSecretKey: SECRET.value(), billCode });
  console.log('getBillTransactions', billCode, JSON.stringify(tx).slice(0, 700));
  const t = Array.isArray(tx) && tx.find(x => stOf(x) === '1' && (x.billpaymentAmount == null || Number(x.billpaymentAmount) >= pay.rm - 0.01));
  await pref.update({ lastCheck: { at: Date.now(), n: Array.isArray(tx) ? tx.length : -1, st: Array.isArray(tx) ? tx.map(stOf) : [String(tx).slice(0, 80)] } });
  if (!t) return false;
  if (pay.type === 'coins') {   // pek syiling Sekolah Pintar: masukkan ke peti syiling akaun (sekali sahaja bagi setiap bil)
    const box = db.doc(`sekolah/${pay.uid}/coinbox/${billCode}`);
    await db.runTransaction(async T => {
      const p2 = await T.get(pref); if (p2.data().status === 'paid') return;
      T.update(pref, { status: 'paid', paidAt: FieldValue.serverTimestamp(), invoice: t.billpaymentInvoiceNo || '', channel: t.billpaymentChannel || '', paidDate: t.billPaymentDate || '' });
      T.set(box, { kid: pay.kid || '', coins: pay.coins || 0, claimed: false, at: FieldValue.serverTimestamp(), rm: pay.rm });
    });
    return true;
  }
  const uref = db.doc(`users/${pay.uid}`);
  await db.runTransaction(async T => {
    const [p2, us] = await Promise.all([T.get(pref), T.get(uref)]);
    if (p2.data().status === 'paid') return;
    const u = us.data() || {}, now = Date.now(), cur = u.subUntil && u.subUntil.toMillis ? u.subUntil.toMillis() : 0;
    const from = Math.max(now, cur), until = from + (pay.days || 30) * 864e5;
    T.update(pref, { status: 'paid', paidAt: FieldValue.serverTimestamp(), invoice: t.billpaymentInvoiceNo || '', channel: t.billpaymentChannel || '', paidDate: t.billPaymentDate || '', from, until });
    T.set(uref, { subUntil: Timestamp.fromMillis(until), email: pay.email || u.email || '', paidBill: billCode, paidAt: FieldValue.serverTimestamp(), note: 'ToyyibPay ' + (t.billpaymentInvoiceNo || billCode) }, { merge: true });
  });
  await db.doc(`profiles/${pay.uid}`).set({ reqAt: FieldValue.delete() }, { merge: true }).catch(() => {});
  return true;
}

// Cipta bil ToyyibPay (dikongsi oleh langganan & pek syiling).
async function newBill({ uid, email, name, rm, billName, desc, ret }) {
  const body = {
    userSecretKey: SECRET.value(), categoryCode: CATEGORY.value(),
    billName, billDescription: desc,
    billPriceSetting: '1', billPayorInfo: '1', billAmount: String(Math.round(rm * 100)),
    billReturnUrl: SITE + ret, billCallbackUrl: SITE + '/api/toyyib',
    billExternalReferenceNo: uid, billTo: clean(name, 30) || 'Pengguna',
    billSplitPayment: '0', billPaymentChannel: '0', billExpiryDays: '3'
  };
  if (email.includes('@')) body.billEmail = email;
  if (DUITNOW.value() === '1') { body.enableDuitNowQR = '1'; body.chargeDuitNowQR = DNQR_CHARGE.value() === '1' ? '1' : '0'; }
  const ok = r => Array.isArray(r) && r[0] && r[0].BillCode;
  let res = await api('createBill', body);
  console.log('createBill', JSON.stringify(res).slice(0, 300));
  if (!ok(res) && body.enableDuitNowQR && /duitnow/i.test(JSON.stringify(res))) {
    delete body.enableDuitNowQR; delete body.chargeDuitNowQR; res = await api('createBill', body);
    console.log('createBill tanpa DuitNow', JSON.stringify(res).slice(0, 300));
  }
  if (!ok(res)) { body.billPayorInfo = '0'; delete body.billEmail; res = await api('createBill', body); console.log('createBill tanpa maklumat pembayar', JSON.stringify(res).slice(0, 300)); }
  const code = ok(res);
  if (!code) throw new HttpsError('internal', 'ToyyibPay: ' + (typeof res === 'string' ? res : JSON.stringify(res)).slice(0, 200));
  return code;
}

// Pek syiling Sekolah Pintar: harga dari settings/portal.coinPacks (ditetapkan superadmin). Syiling dimasukkan ke anak yang dipilih.
const PACKS = [50, 100, 200, 300, 500, 1000];
exports.createCoinBill = onCall({ region: REGION, secrets: [SECRET] }, async req => {
  if (!req.auth) throw new HttpsError('unauthenticated', 'Log masuk dahulu.');
  const uid = req.auth.uid, email = String(req.auth.token.email || ''), name = String(req.auth.token.name || email.split('@')[0] || 'Pengguna');
  const n = Number((req.data || {}).pack), kid = String((req.data || {}).kid || '');
  if (!PACKS.includes(n)) throw new HttpsError('invalid-argument', 'Pek tidak sah.');
  if (!/^[A-Za-z0-9_-]{2,40}$/.test(kid) || !(await db.doc(`sekolah/${uid}/kids/${kid}`).get()).exists) throw new HttpsError('invalid-argument', 'Profil anak tidak dijumpai. Log masuk akaun yang sama dalam Sekolah Pintar.');
  const s = (await db.doc('settings/portal').get()).data() || {}, rm = Number((s.coinPacks || {})[n]) || 0;
  if (rm <= 0) throw new HttpsError('failed-precondition', 'Pek ini tidak tersedia.');
  const code = await newBill({ uid, email, name, rm, billName: 'Syiling ProKuiz', desc: n + ' syiling Sekolah Pintar', ret: '/?bayar=syiling' });
  await db.doc(`payments/${code}`).set({ uid, email, rm, type: 'coins', coins: n, kid, status: 'pending', created: FieldValue.serverTimestamp() });
  const url = BASE.value() + '/' + code;
  return { url, code, rm, coins: n, qr: await QRCode.toDataURL(url, { margin: 1, width: 320 }) };
});

// Klien memanggil selepas log masuk. Harga dari settings/portal, bukan dari klien. Bil yang masih sah diguna semula.
exports.createBill = onCall({ region: REGION, secrets: [SECRET] }, async req => {
  if (!req.auth) throw new HttpsError('unauthenticated', 'Log masuk dahulu.');
  const uid = req.auth.uid, email = String(req.auth.token.email || ''), name = String(req.auth.token.name || email.split('@')[0] || 'Pengguna');
  const P = await plan(String((req.data || {}).plan || 'm1'));
  if (!P.on) throw new HttpsError('failed-precondition', 'Langganan sedang dimatikan. Semua game percuma.');
  if (P.rm <= 0) throw new HttpsError('failed-precondition', 'Pelan ini tidak tersedia.');
  const uref = db.doc(`users/${uid}`), user = (await uref.get()).data() || {};
  let code = user.bill && user.bill.rm === P.rm && user.bill.days === P.days && Date.now() - user.bill.created < 2 * 864e5 ? user.bill.code : null;
  if (!code) {
    code = await newBill({ uid, email, name, rm: P.rm, billName: 'Langganan ProKuiz', desc: 'Langganan ProKuiz ' + P.days + ' hari', ret: '/?bayar=selesai' });
    await db.doc(`payments/${code}`).set({ uid, email, rm: P.rm, days: P.days, status: 'pending', created: FieldValue.serverTimestamp() });
    await uref.set({ bill: { code, rm: P.rm, days: P.days, created: Date.now() }, email }, { merge: true });
  }
  const url = BASE.value() + '/' + code;
  return { url, code, rm: P.rm, qr: await QRCode.toDataURL(url, { margin: 1, width: 320 }) };
});

// Pengguna tekan "Semak bayaran", atau pulang dari ToyyibPay (callback mungkin lewat sedikit).
exports.checkPayment = onCall({ region: REGION, secrets: [SECRET] }, async req => {
  if (!req.auth) throw new HttpsError('unauthenticated', 'Log masuk dahulu.');
  let code = String((req.data && req.data.billCode) || '');
  if (!code) { const u = (await db.doc(`users/${req.auth.uid}`).get()).data() || {}; code = (u.bill && u.bill.code) || ''; }
  if (!/^[A-Za-z0-9]{3,40}$/.test(code)) throw new HttpsError('invalid-argument', 'Tiada bil untuk disemak.');
  const p = await db.doc(`payments/${code}`).get();
  if (!p.exists || p.data().uid !== req.auth.uid) throw new HttpsError('permission-denied', 'Bil tidak sah.');
  const paid = await settle(code);
  const u = (await db.doc(`users/${req.auth.uid}`).get()).data() || {}, pd = p.data();
  return { paid, subUntil: u.subUntil && u.subUntil.toMillis ? u.subUntil.toMillis() : 0, type: pd.type || 'sub', coins: pd.coins || 0 };
});

// Callback server-ke-server dari ToyyibPay, didedahkan di /api/toyyib melalui Hosting (firebase.json rewrites).
exports.toyyibCallback = onRequest({ region: REGION, secrets: [SECRET] }, async (req, res) => {
  try {
    const code = String((req.body && (req.body.billcode || req.body.BillCode)) || req.query.billcode || '');
    console.log('callback', req.method, JSON.stringify(req.body || {}).slice(0, 400), JSON.stringify(req.query || {}));
    if (/^[A-Za-z0-9]{3,40}$/.test(code)) await settle(code);
  } catch (e) { console.error('callback', e.message); }
  res.status(200).send('OK');
});

// Kod promo (akses percuma): dicipta superadmin di Tetapan > Kod promo (promoCodes/{KOD}: days, max, used, on, exp).
// Pengguna tebus di pop-up langganan. Disemak di pelayan: kod wujud & aktif, belum luput, kuota belum penuh, satu akaun sekali sahaja.
exports.redeemPromo = onCall({ region: REGION }, async req => {
  if (!req.auth || !req.auth.token.email) throw new HttpsError('unauthenticated', 'Log masuk dahulu.|Please log in first.');
  const code = String((req.data || {}).code || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  if (code.length < 3 || code.length > 24) throw new HttpsError('invalid-argument', 'Kod promo tidak sah.|Invalid promo code.');
  const uid = req.auth.uid, email = String(req.auth.token.email || '');
  const pref = db.doc(`promoCodes/${code}`), use = db.doc(`promoCodes/${code}/uses/${uid}`), uref = db.doc(`users/${uid}`);
  return db.runTransaction(async T => {
    const [p, u0, us] = await Promise.all([T.get(pref), T.get(use), T.get(uref)]);
    const P = p.exists ? p.data() : null, now = Date.now();
    if (!P || P.on === false) throw new HttpsError('not-found', 'Kod promo tidak sah.|Invalid promo code.');
    const exp = P.exp && P.exp.toMillis ? P.exp.toMillis() : Number(P.exp) || 0;
    if (exp && exp < now) throw new HttpsError('failed-precondition', 'Kod promo ini sudah tamat tempoh.|This promo code has expired.');
    if (u0.exists) throw new HttpsError('already-exists', 'Anda sudah menggunakan kod ini.|You have already used this code.');
    const max = Number(P.max) || 0, used = Number(P.used) || 0, days = Math.min(3650, Math.max(1, Math.round(Number(P.days) || 0)));
    if (max > 0 && used >= max) throw new HttpsError('resource-exhausted', 'Kuota kod promo ini sudah penuh.|This promo code has reached its limit.');
    const u = us.data() || {}, cur = u.subUntil && u.subUntil.toMillis ? u.subUntil.toMillis() : 0, until = Math.max(now, cur) + days * 864e5;
    T.update(pref, { used: FieldValue.increment(1) });
    T.set(use, { email, at: FieldValue.serverTimestamp(), days, until });
    T.set(uref, { subUntil: Timestamp.fromMillis(until), email: email || u.email || '', note: 'Promo ' + code }, { merge: true });
    return { days, subUntil: until };
  });
});
