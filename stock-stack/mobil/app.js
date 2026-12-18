// Stock Stack mobil — sade web uygulaması (çerçevesiz).
// Yetkiler masaüstündeki Permissions.cs ile aynıdır; asıl kontrol sunucuda (RLS + RPC) yapılır.
// Yalnızca anon anahtar + kullanıcı oturumu kullanılır; parola ve belirteçler asla loglanmaz.

const CFG = window.STOCKSTACK || {};
const $app = document.getElementById('app');
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem('ss.' + k)); } catch { return null; } },
  set(k, v) { v == null ? localStorage.removeItem('ss.' + k) : localStorage.setItem('ss.' + k, JSON.stringify(v)); },
};

// ------------------------------------------------------------------ Yardımcılar
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uuid = () => crypto.randomUUID();
const hex = (id) => String(id).replace(/-/g, '').toLowerCase();
const fmtN = (n) => Number(n || 0).toLocaleString('tr-TR');
const fmtM2 = (n) => Number(n || 0).toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' m²';
const fmtT = (d) => new Date(d).toLocaleString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const fmtDay = (d) => new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
const size = (w, l) => (w && l ? `${w} × ${l} cm` : '—');
const MAX_PHOTOS = 10;
const TYPE = { in: 'Giriş', out: 'Çıkış', adjust: 'Düzeltme' };
const ROLE = { admin: 'Firma yöneticisi', manager: 'Depo yöneticisi', warehouse: 'Depo personeli' };
const REASONS = {
  in: ['Tedarikçiden alım', 'Üretimden giriş', 'Müşteri iadesi', 'Depolar arası transfer', 'Diğer'],
  out: ['Satış', 'Mağaza sevkiyatı', 'Fire / hasar', 'Tedarikçiye iade', 'Depolar arası transfer', 'Diğer'],
  adjust: ['Sayım farkı', 'Hatalı kayıt düzeltmesi', 'Diğer'],
};
// Masaüstündeki FirmTheme.cs ile aynı renkler (üst çubuk, vurgu, açık zemin, arka plan)
const THEMES = {
  bordo: ['#7A1F2B', '#5C1620', '#F3E4E6', '#F4F2EF'],
  petrol: ['#0F5257', '#0A3D41', '#DDEEEE', '#F1F5F5'],
  antrasit: ['#1E4FAF', '#173E8A', '#E5EDFD', '#F3F4F6', '#2B2F36'],
  lacivert: ['#1B2A4A', '#121D35', '#F3EAD0', '#F4F5F7'],
  kahve: ['#6B4423', '#4E3119', '#EFE2D3', '#F5F2EE'],
  mor: ['#4B2E83', '#35205E', '#E9E2F5', '#F4F3F7'],
};

function applyTheme(key) {
  const t = THEMES[key] || THEMES.bordo;
  const r = document.documentElement.style;
  r.setProperty('--accent', t[0]); r.setProperty('--accent-dark', t[1]);
  r.setProperty('--soft', t[2]); r.setProperty('--canvas', t[3]);
  r.setProperty('--top', t[4] || t[0]);
  document.querySelector('meta[name=theme-color]').setAttribute('content', t[4] || t[0]);
  LS.set('theme', key);
}

let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => (el.hidden = true), 3500);
}

const ICON = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 4v16M7 4L3 8M7 4l4 4M17 20V4M17 20l-4-4M17 20l4-4"/></svg>',
  in: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v12M6 10l6 6 6-6M4 20h16"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V8M6 14l6-6 6 6M4 4h16"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c.8-3.4 3.4-5 7-5s6.2 1.6 7 5M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.4 2.2 4 5"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3M10.5 18.5h3"/></svg>',
  share: '<svg style="width:18px;height:18px;vertical-align:-3px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M8 7l4-4 4 4M5 11v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/></svg>',
  google: '<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',
  cam: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/></svg>',
};

// ------------------------------------------------------------------ Durum
const S = {
  firm: LS.get('firm'),      // { code, name, url, key }
  sess: LS.get('sess'),      // { access_token, refresh_token, expires_at, user_id, email }
  me: null,                  // profil
  whs: [],                   // görülebilen depolar (warehouse_summary)
  wh: null,                  // seçili depo kimliği
  products: null,            // ürün önbelleği
  names: null,               // kullanıcı adları
};
const isAdmin = () => S.me?.role === 'admin';
const isMgr = () => S.me?.role === 'admin' || S.me?.role === 'manager';
const curWh = () => S.whs.find((w) => w.id === S.wh);

// ------------------------------------------------------------------ Sunucu
class ApiError extends Error { constructor(msg, code, status) { super(msg); this.code = code; this.status = status; } }

function mapError(status, body) {
  let e = {};
  try { e = JSON.parse(body); } catch { /* düz metin */ }
  const code = e.hint || e.code || e.error_code || e.error || '';
  let msg = e.message || e.msg || e.error_description || '';
  if (status === 401 || code === 'PGRST301' || code === 'PGRST303') return new ApiError('Oturum süresi doldu. Lütfen yeniden giriş yapın.', 'session_expired', 401);
  if (!msg) msg = `Sunucu hatası (${status}).`;
  return new ApiError(msg, code, status);
}

async function http(url, opts, key) {
  let res;
  try {
    res = await fetch(url, { ...opts, headers: { apikey: key, Accept: 'application/json', ...(opts.headers || {}) } });
  } catch {
    throw new ApiError('Sunucuya bağlanılamadı. İnternet bağlantınızı kontrol edin.', 'network', 0);
  }
  return res;
}

let refreshing = null;
async function token() {
  if (!S.sess) throw new ApiError('Oturum yok.', 'session_expired', 401);
  if (S.sess.expires_at - Date.now() / 1000 > 60) return S.sess.access_token;
  refreshing ||= (async () => {
    const res = await http(`${S.firm.url}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: S.sess.refresh_token }),
    }, S.firm.key);
    if (!res.ok) { signOutLocal(); throw new ApiError('Oturum süresi doldu. Lütfen yeniden giriş yapın.', 'session_expired', 401); }
    saveSession(await res.json());
  })().finally(() => (refreshing = null));
  await refreshing;
  return S.sess.access_token;
}

async function api(path, { method = 'GET', body, headers = {}, raw = false, anon = false } = {}) {
  const h = { 'x-device-id': deviceId(), ...headers };
  if (!anon) h.Authorization = 'Bearer ' + (await token());
  if (body !== undefined && !(body instanceof Blob)) { h['Content-Type'] = 'application/json'; body = JSON.stringify(body); }
  const res = await http(S.firm.url + path, { method, headers: h, body }, S.firm.key);
  if (raw) return res;
  const text = await res.text();
  if (!res.ok) {
    const err = mapError(res.status, text);
    if (err.status === 401) { signOutLocal(); render(); }
    throw err;
  }
  return text ? JSON.parse(text) : null;
}
const rpc = (fn, args = {}) => api('/rest/v1/rpc/' + fn, { method: 'POST', body: args });

async function rpcResult(fn, args) {
  const r = await rpc(fn, args);
  if (r?.status === 'applied') return r;
  throw new ApiError(r?.message || 'İşlem yapılamadı.', r?.code, 422);
}

async function paged(path) {
  const all = [];
  for (let off = 0; ; off += 1000) {
    const chunk = await api(`${path}&limit=1000&offset=${off}`);
    all.push(...chunk);
    if (chunk.length < 1000) return all;
  }
}

function saveSession(t) {
  S.sess = {
    access_token: t.access_token, refresh_token: t.refresh_token,
    expires_at: t.expires_at || Math.floor(Date.now() / 1000) + (t.expires_in || 3600),
    user_id: t.user?.id || S.sess?.user_id, email: t.user?.email || S.sess?.email,
  };
  LS.set('sess', S.sess);
}

function signOutLocal() {
  S.sess = null; S.me = null; S.products = null; S.names = null; S.whs = [];
  LS.set('sess', null); LS.set('reg', null);
}

async function signOut() {
  try { if (S.sess) await api('/auth/v1/logout?scope=local', { method: 'POST' }); } catch { /* yerel çıkış yeterli */ }
  signOutLocal();
  location.hash = '';
  render();
}

// ------------------------------------------------------------------ Veri
async function loadProducts(force) {
  if (!S.products || force) S.products = await paged('/rest/v1/products?select=*&order=sku.asc');
  return S.products;
}
const productById = (id) => S.products?.find((p) => p.id === id);

async function loadNames() {
  if (!S.names) {
    const rows = await rpc('list_profile_names');
    S.names = Object.fromEntries((rows || []).map((r) => [r.id, r.full_name]));
  }
  return S.names;
}

async function loadWarehouses() {
  S.whs = (await rpc('warehouse_summary')) || [];
  const saved = LS.get('wh');
  if (isAdmin()) S.wh = S.whs.find((w) => w.id === saved)?.id || S.me.warehouse_id || S.whs.find((w) => w.is_active)?.id || S.whs[0]?.id;
  else S.wh = S.me.warehouse_id;
}

const balances = (wh) => paged(`/rest/v1/stock_balances?select=*&warehouse_id=eq.${wh}&order=product_id.asc`);
const sizeBalances = (wh, pid) =>
  api(`/rest/v1/stock_size_balances?select=*&warehouse_id=eq.${wh}${pid ? `&product_id=eq.${pid}` : ''}&order=width_cm.asc,length_cm.asc&limit=1000`);

// ------------------------------------------------------------------ Fotoğraflar
const imgCache = new Map();
const imgQueue = []; let imgActive = 0;
function storageImg(path) {
  if (imgCache.has(path)) return imgCache.get(path);
  const p = new Promise((resolve) => {
    imgQueue.push(async () => {
      try {
        const res = await api('/storage/v1/object/authenticated/product-images/' + path.split('/').map(encodeURIComponent).join('/'), { raw: true });
        resolve(res.ok ? URL.createObjectURL(await res.blob()) : null);
      } catch { resolve(null); }
    });
    pumpImg();
  });
  imgCache.set(path, p);
  return p;
}
function pumpImg() {
  while (imgActive < 4 && imgQueue.length) {
    imgActive++;
    imgQueue.shift()().finally(() => { imgActive--; pumpImg(); });
  }
}
// [data-img] öğelerine fotoğrafı yerleştirir
function hydrateImages(root = $app) {
  root.querySelectorAll('[data-img]').forEach(async (el) => {
    const url = await storageImg(el.dataset.img);
    if (!url || !el.isConnected) return;
    if (el.tagName === 'IMG') el.src = url;
    else el.innerHTML = `<img src="${url}" alt="">`;
  });
}

async function listImages(folder) {
  const items = await api('/storage/v1/object/list/product-images', {
    method: 'POST', body: { prefix: folder, limit: 100, offset: 0, sortBy: { column: 'created_at', order: 'asc' } },
  });
  return (items || []).filter((i) => i.id && i.name && !i.name.startsWith('.')).map((i) => folder + '/' + i.name);
}

// Masaüstündeki ImageCompressor ile aynı: en uzun kenar 1600 px, JPEG kalite 0,82
async function compress(file) {
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close?.();
  return new Promise((ok, fail) => c.toBlob((b) => (b ? ok(b) : fail(new Error('Fotoğraf işlenemedi.'))), 'image/jpeg', 0.82));
}

async function uploadPhotos(folder, blobs) {
  let done = 0;
  for (const b of blobs) {
    const path = `${folder}/${hex(uuid())}.jpg`;
    await api('/storage/v1/object/product-images/' + path, { method: 'POST', body: b, headers: { 'Content-Type': 'image/jpeg' } });
    done++;
  }
  return done;
}

// Fotoğraf seçici (kamera veya galeri). state.photos: [{blob, url}]
function photoPicker(state, max = MAX_PHOTOS, existing = 0) {
  const room = max - existing - state.photos.length;
  return `<div class="photos">
    ${state.photos.map((p, i) => `<div class="p"><img src="${p.url}" alt=""><button type="button" data-rm-photo="${i}" aria-label="Kaldır">×</button></div>`).join('')}
    ${room > 0 ? `<label class="add">${ICON.cam}<span>Fotoğraf</span><input type="file" accept="image/*" capture="environment" multiple hidden data-add-photo></label>` : ''}
  </div><div class="muted small" style="margin:-8px 0 14px">En fazla ${max} fotoğraf${existing ? ` (şu an ${existing} var)` : ''}.</div>`;
}
function bindPhotoPicker(root, state, rerender, max = MAX_PHOTOS, existing = 0) {
  root.querySelectorAll('[data-rm-photo]').forEach((b) => b.onclick = () => {
    const [p] = state.photos.splice(+b.dataset.rmPhoto, 1); URL.revokeObjectURL(p.url); rerender();
  });
  const input = root.querySelector('[data-add-photo]');
  if (input) input.onchange = async () => {
    const files = [...input.files];
    const room = max - existing - state.photos.length;
    if (files.length > room) toast(`En fazla ${room} fotoğraf daha eklenebilir.`);
    for (const f of files.slice(0, room)) {
      try { const blob = await compress(f); state.photos.push({ blob, url: URL.createObjectURL(blob) }); }
      catch { toast('Bir fotoğraf okunamadı.'); }
    }
    rerender();
  };
}

// ------------------------------------------------------------------ Firma kodu (bir kez girilir, hatırlanır)
// Firma telefonda iki yerde tutulur: yerel depolama (tam bilgi) ve çerez (yalnızca kod).
// Çerez, iPhone'da ana ekrana eklenen uygulamanın Safari'den kod devralabilmesi içindir.
const FIRM_COOKIE = 'ss_firma';
function firmCookie() { return (document.cookie.match(/(?:^|;\s*)ss_firma=([^;]+)/) || [])[1] || ''; }
function rememberFirm(f) {
  S.firm = f; LS.set('firm', f);
  document.cookie = `${FIRM_COOKIE}=${encodeURIComponent(f.code)}; path=/stock-stack/; max-age=${60 * 60 * 24 * 400}; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
}
function forgetFirm() {
  S.firm = null; LS.set('firm', null);
  document.cookie = `${FIRM_COOKIE}=; path=/stock-stack/; max-age=0`;
}
async function resolveFirm(code) {
  code = String(code || '').trim();
  const res = await http(`${CFG.directoryUrl}/rest/v1/rpc/resolve_firm`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ p_code: code }),
  }, CFG.directoryKey);
  if (!res.ok) throw mapError(res.status, await res.text());
  const f = await res.json();
  if (!f?.found) throw new ApiError('Bu firma kodu bulunamadı.');
  if (!f.is_active) throw new ApiError('Bu firmanın hesabı şu an kapalı.');
  rememberFirm({ code: f.code, name: f.display_name, url: f.supabase_url.replace(/\/+$/, ''), key: f.anon_key });
  return S.firm;
}
// Açılışta: ?firma=KOD bağlantısı ya da çerezdeki kod varsa firmayı kendiliğinden yükler.
async function autoFirm() {
  const q = new URLSearchParams(location.search);
  const fromLink = (q.get('firma') || '').trim();
  if (fromLink) { q.delete('firma'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); }
  const code = fromLink || (!S.firm ? decodeURIComponent(firmCookie()) : '');
  const norm = (c) => String(c).toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!code || (S.firm && norm(S.firm.code) === norm(code))) return null;
  if (S.firm && S.sess) return null; // oturum açıkken bağlantı firmayı değiştirmez
  try { await resolveFirm(code); return null; } catch (err) { return fromLink ? err.message : null; }
}

// ------------------------------------------------------------------ Telefona yükle
let installEvt = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });
window.addEventListener('appinstalled', () => {
  installEvt = null;
  document.querySelectorAll('[data-install]').forEach((b) => b.remove());
  toast('Stock Stack ana ekranınıza eklendi.');
});
function installButton(cls = '') {
  if (isStandalone()) return '';
  return `<button class="btn install ${cls}" type="button" data-install>${ICON.phone}Telefona yükle</button>`;
}
function bindInstallButtons() { document.querySelectorAll('[data-install]').forEach((b) => { b.onclick = installApp; }); }
async function installApp() {
  if (installEvt) {
    const e = installEvt; installEvt = null;
    e.prompt();
    try { await e.userChoice; } catch { /* kullanıcı vazgeçti */ }
    return;
  }
  const ios = isIOS();
  const steps = ios
    ? [['1', `Ekranın altındaki <b>Paylaş</b> ${ICON.share} düğmesine dokunun.`],
       ['2', 'Listeyi aşağı kaydırıp <b>Ana Ekrana Ekle</b>\'ye dokunun.'],
       ['3', 'Sağ üstteki <b>Ekle</b>\'ye dokunun.']]
    : [['1', 'Tarayıcının sağ üstündeki <b>⋮</b> menüsüne dokunun.'],
       ['2', '<b>Uygulamayı yükle</b> ya da <b>Ana ekrana ekle</b>\'yi seçin.'],
       ['3', 'Açılan pencerede <b>Yükle</b>\'ye dokunun.']];
  const bg = sheet(`<h3>Telefona yükle</h3>
    <p class="muted" style="margin:-6px 0 14px">Stock Stack ana ekranınızda simge olarak durur, uygulama gibi tam ekran açılır.</p>
    ${ios && /crios|fxios|edgios|opios/i.test(navigator.userAgent) ? '<div class="note">iPhone\'da en kolay yol: bu sayfayı <b>Safari</b> ile açıp aşağıdaki adımları izleyin.</div>' : ''}
    <ol class="steps">${steps.map(([n, t]) => `<li><span>${n}</span><p>${t}</p></li>`).join('')}</ol>
    <button class="btn" type="button" id="instOk">Tamam</button>`);
  bg.querySelector('#instOk').onclick = () => bg.remove();
}

// ------------------------------------------------------------------ Giriş
function loginView({ error = '', info = '' } = {}) {
  const firm = S.firm;
  $app.innerHTML = `<div class="login">
    <div class="login-top"><img src="img/simge-192.png" alt=""><h1>Stock Stack</h1><p>Halı deposu, <em>cebinizde</em></p></div>
    <div class="login-body">
      ${error ? `<div class="err">${esc(error)}</div>` : ''}
      ${info ? `<div class="note">${esc(info)}</div>` : ''}
      ${firm ? `
        <h2>Giriş yapın</h2><p class="lead">Hesabınızla devam edin.</p>
        <div class="firm-chip"><div><div class="muted small">Firma</div><b>${esc(firm.name)}</b></div>
          <button class="linkbtn" id="chgFirm" type="button">Başka firma</button></div>
        <form id="f">
          <label class="f"><span>E-posta</span><input class="i" name="email" type="email" autocomplete="username" required value="${esc(LS.get('lastEmail') || '')}"></label>
          <label class="f"><span>Parola</span><input class="i" name="pw" type="password" autocomplete="current-password" required></label>
          <button class="btn" id="go">Giriş yap</button>
        </form>
        <div class="divider">veya</div>
        <button class="btn google" id="google" type="button">${ICON.google}Google ile giriş yap</button>
      ` : `
        <h2>Hoş geldiniz</h2><p class="lead">Başlamak için firmanızın kodunu girin.</p>
        <form id="ff">
          <label class="f"><span>Firma kodu</span><input class="i" name="code" autocomplete="organization" autocapitalize="characters" required placeholder="Örn. AKIK"></label>
          <button class="btn" id="go">Devam →</button>
        </form>
        <p class="muted small" style="margin:12px 0 0">Firma kodunu firma yöneticinizden öğrenebilirsiniz.</p>
      `}
    </div>
    ${installButton('login-install')}
    <p class="login-foot"><a href="/stock-stack/">← Stock Stack hakkında</a> · <a href="/">sandcodetr.com</a></p></div>`;

  bindInstallButtons();
  document.getElementById('chgFirm')?.addEventListener('click', () => {
    if (!confirm(`${S.firm.name} firmasından çıkıp başka bir firma kodu girmek istiyor musunuz?`)) return;
    forgetFirm(); loginView();
  });
  document.getElementById('ff')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('go'); btn.disabled = true; btn.textContent = 'Firma aranıyor…';
    try {
      await resolveFirm(new FormData(e.target).get('code'));
      loginView();
    } catch (err) { loginView({ error: err.message }); }
  });
  document.getElementById('f')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const btn = document.getElementById('go'); btn.disabled = true; btn.textContent = 'Giriş yapılıyor…';
    try {
      const res = await http(`${S.firm.url}/auth/v1/token?grant_type=password`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: String(fd.get('email')).trim(), password: fd.get('pw') }),
      }, S.firm.key);
      const text = await res.text();
      if (res.status === 400 || res.status === 401) {
        throw new ApiError(text.includes('email_not_confirmed') ? 'E-posta adresi doğrulanmamış.' : 'E-posta veya parola hatalı.');
      }
      if (!res.ok) throw mapError(res.status, text);
      saveSession(JSON.parse(text));
      LS.set('lastEmail', String(fd.get('email')).trim());
      await start();
    } catch (err) { loginView({ error: err.message }); }
  });
  document.getElementById('google')?.addEventListener('click', googleSignIn);
}

const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function googleSignIn() {
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(48)));
  const challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
  LS.set('pkce', verifier);
  const back = location.origin + location.pathname;
  location.href = `${S.firm.url}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(back)}`
    + `&code_challenge=${challenge}&code_challenge_method=s256`;
}

// Google'dan dönüşte ?code=… ile gelinir
async function handleOAuthReturn() {
  const q = new URLSearchParams(location.search);
  if (!q.has('code') && !q.has('error') && !q.has('error_description')) return null;
  history.replaceState(null, '', location.pathname + location.hash);
  if (!q.has('code')) return q.get('error_description') || 'Google ile giriş iptal edildi.';
  const verifier = LS.get('pkce'); LS.set('pkce', null);
  if (!verifier || !S.firm) return 'Google ile giriş tamamlanamadı. Lütfen yeniden deneyin.';
  const res = await http(`${S.firm.url}/auth/v1/token?grant_type=pkce`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ auth_code: q.get('code'), code_verifier: verifier }),
  }, S.firm.key);
  if (!res.ok) return 'Google ile giriş tamamlanamadı. Lütfen yeniden deneyin.';
  saveSession(await res.json());
  return null;
}

// Oturum açıkken: cihaz kaydı (konumla) → cihaz onayı → profil, firma rengi ve depolar
async function start() {
  $app.innerHTML = '<div class="spin"></div>';
  try {
    const reg = LS.get('reg');
    if (!reg || reg.uid !== S.sess.user_id || reg.dev !== deviceId()) return locationView();
    // Sunucuda 0016 yoksa (eski sunucu) cihaz denetimi atlanır
    const ds = await rpc('my_device_status', { p_device_id: deviceId() }).catch((e) => { if (e.status === 404) return 'approved'; throw e; });
    if (ds === 'unknown') { LS.set('reg', null); return locationView(); }
    if (ds === 'pending') return devicePendingView();
    if (ds === 'rejected') { await signOut(); return loginView({ error: 'Bu cihazın girişi firma yöneticisi tarafından engellendi.' }); }
    const rows = await api(`/rest/v1/profiles?select=*&id=eq.${S.sess.user_id}`);
    const me = rows?.[0];
    const info = !me ? 'Hesabınız bu firmada bulunamadı. Firma yöneticinize başvurun.'
      : !me.approved_at ? 'Hesabınız firma yöneticisinin onayını bekliyor. Onaylandıktan sonra giriş yapabilirsiniz.'
      : !me.is_active ? 'Hesabınız devre dışı bırakılmış. Firma yöneticinize başvurun.' : '';
    if (info) { await signOut(); return loginView({ info }); }
    S.me = me;
    try {
      const t = await api('/rest/v1/firm_settings?select=theme&limit=1');
      applyTheme(t?.[0]?.theme);
    } catch { applyTheme(LS.get('theme')); }
    await loadWarehouses();
    render();
  } catch (err) {
    if (err.code === 'session_expired') return loginView({ error: err.message });
    $app.innerHTML = `<div class="center"><div><p class="err">${esc(err.message)}</p><button class="btn" onclick="location.reload()">Yeniden dene</button></div></div>`;
  }
}

// ------------------------------------------------------------------ Konum (girişte, yalnızca düğmeyle)
// Yalnızca "kullanırken": konum bir kez alınır, arka planda izlenmez.
// Önce yüksek doğruluk (GPS/Wi-Fi), olmazsa düşük doğruluk. Koordinatlar sunucuda ~100 m'ye yuvarlanır.
const ACC_OK = 100, ACC_BAD = 1000;
const geoOnce = (opts) => new Promise((ok, fail) => navigator.geolocation.getCurrentPosition(ok, fail, opts));
async function getLocation(onStage) {
  if (!('geolocation' in navigator) || !window.isSecureContext) throw { code: 'unsupported' };
  try {
    onStage('Konum alınıyor (yüksek doğruluk)…');
    return await geoOnce({ enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
  } catch (e) {
    if (e.code === 1) throw e; // izin reddedildi: yeniden denemenin anlamı yok
    onStage('Konum alınamadı, düşük doğrulukla yeniden deneniyor…');
    return await geoOnce({ enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 });
  }
}

const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function deviceLabel() {
  const ua = navigator.userAgent;
  const os = /Android/.test(ua) ? 'Android' : isIOS() ? (/iPad/.test(ua) ? 'iPad' : 'iPhone') : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'Mac' : 'Diğer';
  const br = /Edg\//.test(ua) ? 'Edge' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /CriOS|Chrome\//.test(ua) ? 'Chrome' : /FxiOS|Firefox/.test(ua) ? 'Firefox' : /Safari/.test(ua) ? 'Safari' : 'Tarayıcı';
  return `${os} · ${br}`;
}

const KVKK_NOTE = `<p class="muted small" style="margin:14px 0 0"><b>Aydınlatma:</b> Konumunuz (yaklaşık 100 m'ye yuvarlanarak) veya elle seçtiğiniz yer,
  IP adresiniz, cihaz türünüz ve giriş zamanı, hesap güvenliği ve yetkisiz girişleri önlemek amacıyla firmanızın sunucusuna kaydedilir.
  Kayıtları yalnızca firma yöneticisi görür ve 180 gün sonra silinir. Konum yalnızca bu düğmeye bastığınızda bir kez alınır; arka planda izlenmez.
  KVKK kapsamındaki haklarınız için firma yöneticinize başvurabilirsiniz. Ayrıntılar: <a href="../gizlilik.html" target="_blank" rel="noopener">Gizlilik Politikası</a>.</p>`;

function locationShell(body) {
  $app.innerHTML = `<div class="login">
    <div class="login-top" style="padding-bottom:22px"><img src="img/simge-192.png" alt=""><h1 style="font-size:22px">Giriş konumu</h1><p>${esc(S.firm?.name || '')}</p></div>
    <div class="login-body">${body}</div></div>`;
}

function locationView(state = { step: 'intro' }) {
  const st = state.step;
  const manualBtn = '<button class="btn ghost" id="lm" type="button" style="margin-top:10px">Bulunduğum yeri elle seç</button>';
  const retryBtn = '<button class="btn" id="lr" type="button">Yeniden dene</button>';
  const cancel = '<button class="btn ghost" id="lc" type="button" style="margin-top:10px">Vazgeç ve çıkış yap</button>';
  let body = '';
  if (st === 'intro') {
    body = `${state.error ? `<div class="err">${esc(state.error)}</div>` : ''}
      <div class="card"><b>Konumunuz neden isteniyor?</b>
        <p style="margin:8px 0 0">Hesabınızın güvenliği için girişin nereden yapıldığı kaydedilir. Telefon size izin soracak;
        lütfen <b>"Uygulamayı kullanırken"</b> ya da <b>"İzin ver"</b> seçin. İstemezseniz bulunduğunuz yeri elle de seçebilirsiniz.</p>
        ${KVKK_NOTE}</div>
      <button class="btn" id="lg" type="button">📍 Konumumu paylaş</button>${manualBtn}${cancel}`;
  } else if (st === 'busy') {
    body = `<div class="card" style="text-align:center"><div class="spin" style="margin:10px auto 14px"></div>${esc(state.text || 'Konum alınıyor…')}</div>`;
  } else if (st === 'weak') {
    const bad = state.acc > ACC_BAD;
    body = `<div class="note">${bad ? `Konum çok belirsiz (yaklaşık ±${fmtN(Math.round(state.acc))} m).` : `Konum yaklaşık (±${fmtN(Math.round(state.acc))} m).`}
        ${bad ? 'Açık alanda veya Wi-Fi açıkken yeniden deneyin ya da yeri elle seçin.' : 'Daha doğru konum için yeniden deneyebilirsiniz.'}</div>
      <button class="btn" id="lok" type="button">Bu konumla devam et</button>
      <button class="btn ghost" id="lr" type="button" style="margin-top:10px">Yeniden dene</button>${manualBtn}`;
  } else if (st === 'denied') {
    const steps = isIOS()
      ? `<li>iPhone <b>Ayarlar → Gizlilik ve Güvenlik → Konum Servisleri</b> açık olsun.</li>
         <li>Aynı yerde <b>Safari Web Siteleri</b> → <b>"Uygulamayı Kullanırken"</b> seçin.</li>
         <li>Safari'de adres çubuğundaki <b>ᴀA</b> → <b>Web Sitesi Ayarları → Konum → İzin Ver</b>.</li>`
      : `<li>Adres çubuğundaki <b>kilit / ⓘ</b> simgesine dokunun → <b>İzinler → Konum → İzin ver</b>.</li>
         <li>Ana ekrandan açtıysanız: telefon <b>Ayarlar → Uygulamalar → Chrome → İzinler → Konum → "Yalnızca uygulama kullanılırken"</b>.</li>`;
    body = `<div class="err">Konum izni verilmedi.</div>
      <div class="card"><b>İzni açmak için</b> (web sayfası telefon ayarlarını kendisi açamaz):<ol style="margin:8px 0 0;padding-left:20px">${steps}</ol>
      <p class="muted small" style="margin:8px 0 0">İzni açtıktan sonra "Yeniden dene"ye basın.</p></div>
      ${retryBtn}${manualBtn}${cancel}`;
  } else if (st === 'off') {
    body = `<div class="err">Konum alınamadı: telefonda konum kapalı olabilir.</div>
      <div class="card">${isIOS() ? '<b>Ayarlar → Gizlilik ve Güvenlik → Konum Servisleri</b>' : 'Bildirim panelinden <b>Konum</b>'}'u açıp yeniden deneyin.</div>
      ${retryBtn}${manualBtn}${cancel}`;
  } else if (st === 'timeout') {
    body = `<div class="err">Konum zamanında alınamadı (zaman aşımı).</div>
      <div class="card">Açık alana çıkmayı veya Wi-Fi'ı açmayı deneyin. İsterseniz yeri elle seçin.</div>${retryBtn}${manualBtn}${cancel}`;
  } else if (st === 'unsupported') {
    body = `<div class="note">Bu tarayıcı konum paylaşmayı desteklemiyor. Bulunduğunuz yeri elle seçin.</div>${manualBtn}${cancel}`;
  } else if (st === 'manual') {
    body = `${state.error ? `<div class="err">${esc(state.error)}</div>` : ''}
      <label class="f"><span>Şu an neredesiniz?</span><select class="i" id="mw">
        ${(state.whs || []).map((w) => `<option value="${esc(w.name)}">${esc(w.name)}</option>`).join('')}
        <option value="">Diğer (yazın)</option></select></label>
      <label class="f ${state.whs?.length ? 'hidden' : ''}" id="mol"><span>Yer</span><input class="i" id="mo" maxlength="100" placeholder="Örn. Müşteri ziyareti, Bursa"></label>
      <button class="btn" id="msave" type="button">Bu yerle devam et</button>
      <button class="btn ghost" id="lback" type="button" style="margin-top:10px">Geri, konumu paylaşayım</button>
      <p class="muted small">Elle seçilen yer "elle seçildi" olarak kaydedilir.</p>`;
  }
  locationShell(body);

  const $ = (id) => document.getElementById(id);
  $('lg')?.addEventListener('click', share);
  $('lr')?.addEventListener('click', share);
  $('lm')?.addEventListener('click', manual);
  $('lback')?.addEventListener('click', () => locationView());
  $('lc')?.addEventListener('click', async () => { await signOut(); });
  $('lok')?.addEventListener('click', () => finish({ src: 'gps', pos: state.pos }));
  if ($('mw')) {
    const sync = () => $('mol').classList.toggle('hidden', $('mw').value !== '');
    $('mw').onchange = sync; sync();
    $('msave').onclick = () => {
      const note = ($('mw').value || $('mo').value).trim();
      if (!note) return locationView({ ...state, error: 'Bulunduğunuz yeri seçin veya yazın.' });
      finish({ src: 'manual', note });
    };
  }

  async function share() {
    try {
      const pos = await getLocation((text) => locationView({ step: 'busy', text }));
      const acc = pos.coords.accuracy;
      if (acc > ACC_OK) return locationView({ step: 'weak', acc, pos });
      finish({ src: 'gps', pos });
    } catch (e) {
      locationView({ step: e.code === 1 ? 'denied' : e.code === 2 ? 'off' : e.code === 3 ? 'timeout' : 'unsupported' });
    }
  }
  async function manual() {
    locationView({ step: 'busy', text: 'Depolar yükleniyor…' });
    let whs = [];
    try { whs = (await rpc('list_signup_warehouses')) || []; } catch { /* yalnızca "Diğer" */ }
    locationView({ step: 'manual', whs });
  }
}

// Konum hazır: girişi sunucuya kaydeder ve sonuca göre yönlendirir
async function finish({ src, pos, note }) {
  locationShell('<div class="spin"></div>');
  try {
    const r = await rpc('register_login', {
      p_device_id: deviceId(), p_label: deviceLabel(), p_platform: 'web',
      p_lat: src === 'gps' ? pos.coords.latitude : null, p_lon: src === 'gps' ? pos.coords.longitude : null,
      p_accuracy_m: src === 'gps' ? pos.coords.accuracy : null, p_location_source: src, p_location_note: src === 'manual' ? note : null,
    });
    const res = r?.result;
    if (res === 'pending_approval') { await signOut(); return loginView({ info: 'Hesabınız firma yöneticisinin onayını bekliyor. Onaylandıktan sonra giriş yapabilirsiniz.' }); }
    if (res === 'inactive') { await signOut(); return loginView({ info: 'Hesabınız devre dışı veya bu firmada bulunamadı. Firma yöneticinize başvurun.' }); }
    if (res === 'device_rejected') { await signOut(); return loginView({ error: 'Bu cihazın girişi firma yöneticisi tarafından engellendi.' }); }
    LS.set('reg', { uid: S.sess.user_id, dev: deviceId() });
    if (res === 'device_pending') return devicePendingView();
    start();
  } catch (err) {
    if (err.code === 'session_expired') return loginView({ error: err.message });
    if (err.status === 404) { LS.set('reg', { uid: S.sess.user_id, dev: deviceId() }); return start(); } // eski sunucu
    locationView({ step: 'intro', error: err.message });
  }
}

function devicePendingView(msg) {
  locationShell(`
    ${msg ? `<div class="note">${esc(msg)}</div>` : ''}
    <div class="card"><b>Bu cihaz onay bekliyor</b>
      <p style="margin:8px 0 0">Bu telefondan ilk kez giriş yapıldı. Firma yöneticiniz cihazı onaylayınca uygulamayı kullanabilirsiniz.</p>
      <dl class="kv" style="margin-top:12px"><dt>Cihaz</dt><dd>${esc(deviceLabel())}</dd><dt>Cihaz kodu</dt><dd>${esc(deviceId().slice(0, 6).toUpperCase())}</dd></dl></div>
    <button class="btn" id="dr" type="button">Onaylandı mı? Yeniden dene</button>
    <button class="btn ghost" id="dc" type="button" style="margin-top:10px">Çıkış yap</button>`);
  document.getElementById('dc').onclick = signOut;
  document.getElementById('dr').onclick = async () => {
    try {
      const ds = await rpc('my_device_status', { p_device_id: deviceId() });
      if (ds === 'approved') return start();
      if (ds === 'rejected') { await signOut(); return loginView({ error: 'Bu cihazın girişi firma yöneticisi tarafından engellendi.' }); }
      devicePendingView('Henüz onaylanmadı.');
    } catch (err) { devicePendingView(err.message); }
  };
}

// ------------------------------------------------------------------ Kabuk ve yönlendirme
function navItems() {
  if (!isMgr()) return [['#/giris', 'in', 'Giriş'], ['#/cikis', 'out', 'Çıkış'], ['#/hesap', 'user', 'Hesabım']];
  return [['#/', 'home', 'Ana Sayfa'], ['#/urunler', 'box', 'Ürünler'], ['#/islem', 'swap', 'Stok İşlemi'],
    ['#/hareketler', 'list', 'Hareketler'], ['#/daha', 'more', 'Diğer']];
}

function shell(title, body, { back } = {}) {
  const hash = location.hash || '#/';
  const whSel = isAdmin() && S.whs.length > 1
    ? `<select class="wh" id="whSel" aria-label="Depo">${S.whs.map((w) => `<option value="${w.id}" ${w.id === S.wh ? 'selected' : ''}>${esc(w.name)}${w.is_active ? '' : ' (pasif)'}</option>`).join('')}</select>`
    : `<span class="wh">${esc(curWh()?.name || '')}</span>`;
  $app.innerHTML = `
    <header class="top">
      ${back ? `<button class="btn sm" style="background:none;padding:4px 6px" onclick="history.back()" aria-label="Geri">‹</button>` : ''}
      <div class="t"><b>${esc(title)}</b><small>${esc(S.firm.name)}</small></div>${whSel}
    </header>
    <main class="page">${body}</main>
    <nav class="bottom">${navItems().map(([h, ic, l]) => {
      const on = h === '#/' ? hash === '#/' || hash === '#'
        : h === '#/islem' ? /^#\/(islem|giris|cikis|duzeltme)(\/|$)/.test(hash)
        : h === '#/urunler' ? /^#\/(urunler|urun)/.test(hash)
        : h === '#/hareketler' ? /^#\/hareket/.test(hash)
        : h === '#/daha' ? /^#\/(daha|rapor|kullanicilar|hesap|cihazlar|giris-kayitlari|guvenlik)/.test(hash) && isMgr()
        : hash.startsWith(h);
      return `<a href="${h}" class="${on ? 'on' : ''}">${ICON[ic]}<span>${l}</span></a>`;
    }).join('')}</nav>`;
  document.getElementById('whSel')?.addEventListener('change', (e) => {
    S.wh = e.target.value; LS.set('wh', S.wh); render();
  });
}

const loading = (title, opts) => shell(title, '<div class="spin"></div>', opts);
const fail = (title, err) => shell(title, `<div class="err">${esc(err.message || err)}</div><button class="btn ghost" onclick="location.reload()">Yeniden dene</button>`);

async function render() {
  if (!S.firm || !S.sess) return loginView();
  if (!S.me) return start();
  const [, route = '', arg] = (location.hash || '#/').split('/');
  const r = decodeURIComponent(route);
  const go = {
    '': isMgr() ? homeView : () => location.replace('#/giris'),
    giris: () => stockView('in', arg), cikis: () => stockView('out', arg),
    islem: () => stockView(LS.get('lastType') || 'out', arg),
    duzeltme: () => stockView('adjust', arg),
    hesap: accountView, daha: moreView,
    urunler: productsView, urun: () => productView(arg), 'urun-yeni': () => productForm(null), 'urun-duzenle': () => productForm(arg),
    hareketler: movementsView, hareket: () => movementView(arg),
    rapor: reportView, kullanicilar: usersView,
    'giris-kayitlari': () => loginsView(arg), cihazlar: () => devicesView(arg), guvenlik: securityView,
  }[r];
  // Yetkisiz rotalar ana ekrana döner (sunucu zaten reddeder; bu yalnızca arayüz düzeni)
  const mgrOnly = ['', 'islem', 'duzeltme', 'urunler', 'urun', 'urun-yeni', 'urun-duzenle', 'hareketler', 'hareket', 'rapor', 'daha'];
  if (!go || (!isMgr() && mgrOnly.includes(r) && r !== '') || (['kullanicilar', 'giris-kayitlari', 'cihazlar', 'guvenlik'].includes(r) && !isAdmin())) {
    location.hash = isMgr() ? '#/' : '#/giris'; return;
  }
  window.scrollTo(0, 0);
  try { await go(); } catch (err) { fail('Hata', err); }
}
window.addEventListener('hashchange', render);

// ------------------------------------------------------------------ Ana sayfa (yönetici)
async function homeView() {
  loading('Ana Sayfa');
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const [prods, bal, today, recent, names] = await Promise.all([
    loadProducts(), balances(S.wh),
    api(`/rest/v1/stock_movements?select=movement_type,quantity&warehouse_id=eq.${S.wh}&created_at=gte.${encodeURIComponent(start.toISOString())}&limit=5000`),
    api(`/rest/v1/stock_movements?select=*&warehouse_id=eq.${S.wh}&order=seq.desc&limit=5`),
    loadNames(),
    loadWarehouses(),
  ]);
  const w = curWh() || {};
  const qty = Object.fromEntries(bal.map((b) => [b.product_id, b.quantity]));
  const low = prods.filter((p) => p.is_active && p.min_stock > 0 && (qty[p.id] || 0) < p.min_stock);
  const sum = (t) => today.filter((m) => m.movement_type === t).reduce((a, m) => a + m.quantity, 0);
  const hour = new Date().getHours();
  shell('Ana Sayfa', `
    <div class="hello"><b>${hour < 12 ? 'Günaydın' : hour < 18 ? 'İyi günler' : 'İyi akşamlar'}, ${esc(S.me.full_name.split(' ')[0])}</b>
      <div class="muted small">${esc(ROLE[S.me.role])} · ${esc(w.name || '')} · ${fmtDay(new Date())}</div></div>
    <div class="grid2">
      <div class="stat in"><b>${fmtN(sum('in'))}</b><span>Bugün giriş (adet)</span></div>
      <div class="stat out"><b>${fmtN(sum('out'))}</b><span>Bugün çıkış (adet)</span></div>
      <div class="stat"><b>${fmtN(w.total_quantity)}</b><span>Depodaki halı (adet)</span></div>
      <div class="stat"><b>${fmtM2(w.total_area_m2)}</b><span>Toplam alan</span></div>
    </div>
    <div class="actions" style="margin-bottom:14px">
      <a class="btn in" href="#/giris">${ICON.in}Stok Giriş</a><a class="btn out" href="#/cikis">${ICON.out}Stok Çıkış</a>
    </div>
    ${isAdmin() && S.whs.length > 1 ? `<h3 class="h">Bütün depolar</h3><div class="list">${S.whs.map((x) => `
      <button class="item ${x.id === S.wh ? 'sel' : ''}" data-wh="${x.id}"><div class="m"><b>${esc(x.name)} ${x.is_active ? '' : '<span class="badge off">Pasif</span>'}</b>
        <small>${fmtN(x.product_count)} ürün · ${fmtM2(x.total_area_m2)} · ${fmtN(x.user_count)} kullanıcı</small></div>
        <div class="q">${fmtN(x.total_quantity)}<div class="muted small">adet</div></div></button>`).join('')}</div>` : ''}
    <h3 class="h">Azalan ürünler ${low.length ? `<span class="badge out">${low.length}</span>` : ''}</h3>
    ${low.length ? `<div class="list">${low.slice(0, 8).map((p) => productRow(p, qty[p.id] || 0)).join('')}</div>`
      : '<div class="card muted small">En az stok sınırının altına düşen ürün yok.</div>'}
    <h3 class="h">Son hareketler</h3>
    ${recent.length ? `<div class="list">${recent.map((m) => movementRow(m, names)).join('')}</div>` : '<div class="card muted small">Henüz hareket yok.</div>'}
  `);
  $app.querySelectorAll('[data-wh]').forEach((b) => b.onclick = () => { S.wh = b.dataset.wh; LS.set('wh', S.wh); render(); });
  hydrateImages();
}

function productRow(p, q, href = `#/urun/${p.id}`) {
  return `<a class="item" href="${href}">
    <div class="thumb" ${p.image_path ? `data-img="${esc(p.image_path)}"` : ''}>${p.image_path ? '' : esc(p.sku.slice(0, 4))}</div>
    <div class="m"><b>${esc(p.sku)}${p.is_active ? '' : ' <span class="badge off">Pasif</span>'}</b><small>${esc([p.name, p.color, p.pattern].filter(Boolean).join(' · '))}</small></div>
    <div class="q ${p.min_stock > 0 && q < p.min_stock ? 'out' : ''}" style="${p.min_stock > 0 && q < p.min_stock ? 'color:var(--out)' : ''}">${fmtN(q)}<div class="muted small">adet</div></div></a>`;
}

function movementRow(m, names) {
  const p = productById(m.product_id);
  const cls = m.movement_type === 'in' ? 'in' : m.movement_type === 'out' ? 'out' : 'adj';
  const d = m.quantity_delta;
  return `<a class="item" href="#/hareket/${m.id}">
    <span class="badge ${cls}" style="min-width:64px;text-align:center">${TYPE[m.movement_type]}</span>
    <div class="m"><b>${esc(p?.sku || '?')} · ${size(m.width_cm, m.length_cm)}</b>
      <small>${fmtT(m.created_at)} · ${esc(names?.[m.created_by] || '')}${m.reason ? ' · ' + esc(m.reason) : ''}</small></div>
    <div class="q" style="color:var(--${d >= 0 ? 'in' : 'out'})">${d > 0 ? '+' : ''}${fmtN(d)}</div></a>`;
}

// ------------------------------------------------------------------ Stok işlemi (herkes; düzeltme yönetici)
const stockState = { photos: [] };
async function stockView(type, productId) {
  if (type === 'adjust' && !isMgr()) type = 'out';
  if (isMgr()) LS.set('lastType', type);
  const title = { in: 'Stok Giriş', out: 'Stok Çıkış', adjust: 'Stok Düzeltme' }[type];
  loading(title);
  const prods = await loadProducts();
  const w = curWh();
  if (!w) return shell(title, '<div class="err">Hesabınıza bir depo atanmamış. Firma yöneticinize başvurun.</div>');
  if (!w.is_active) return shell(title, '<div class="err">Bu depo pasif durumda; stok işlemi yapılamaz.</div>');

  const st = stockState;
  st.type = type; st.product = productId ? prods.find((p) => p.id === productId) : null;
  st.sizes = []; st.query = ''; st.sign = st.sign || 1;
  for (const p of st.photos) URL.revokeObjectURL(p.url);
  st.photos = []; st.w = ''; st.l = ''; st.qty = '1'; st.reason = ''; st.msg = null;

  const paint = () => {
    const p = st.product;
    const sel = st.sizes.find((s) => s.width_cm === +st.w && s.length_cm === +st.l);
    const have = sel?.quantity ?? 0;
    const q = parseInt(st.qty, 10) || 0;
    const after = type === 'in' ? have + q : type === 'out' ? have - q : have + st.sign * q;
    shell(title, `
      ${st.msg ? `<div class="${st.msg.ok ? 'ok' : 'err'}">${esc(st.msg.text)}</div>` : ''}
      ${isMgr() ? `<div class="seg">${['in', 'out', 'adjust'].map((t) => `<button type="button" data-type="${t}" class="${t === type ? 'on' : ''}">${TYPE[t]}</button>`).join('')}</div>` : ''}
      ${p ? `
        <div class="list"><div class="item sel">
          <div class="thumb" ${p.image_path ? `data-img="${esc(p.image_path)}"` : ''}>${p.image_path ? '' : esc(p.sku.slice(0, 4))}</div>
          <div class="m"><b>${esc(p.sku)}</b><small>${esc([p.name, p.color, p.pattern].filter(Boolean).join(' · '))}</small></div>
          <button class="btn ghost sm" id="chg" type="button">Değiştir</button></div></div>
        ${st.sizes.length ? `<label class="f"><span>Stoktaki ebatlar (dokunun)</span></label><div class="chips">${st.sizes.filter((s) => s.quantity > 0 || type !== 'out').map((s) =>
          `<button type="button" class="chip ${s === sel ? 'on' : ''}" data-size="${s.width_cm}x${s.length_cm}">${s.width_cm}×${s.length_cm} · ${fmtN(s.quantity)} ad.</button>`).join('')}</div>`
          : `<div class="note">${type === 'out' ? 'Bu üründen bu depoda stok yok.' : 'Bu üründen bu depoda henüz stok yok; ebadı yazın.'}</div>`}
        <div class="row">
          <label class="f"><span>En (cm)</span><input class="i" id="w" inputmode="numeric" value="${esc(st.w)}"></label>
          <label class="f"><span>Boy (cm)</span><input class="i" id="l" inputmode="numeric" value="${esc(st.l)}"></label>
          <label class="f"><span>Adet</span><input class="i" id="q" inputmode="numeric" value="${esc(st.qty)}"></label>
        </div>
        ${type === 'adjust' ? `<div class="seg"><button type="button" data-sign="1" class="${st.sign > 0 ? 'on' : ''}">Stok ekle (+)</button><button type="button" data-sign="-1" class="${st.sign < 0 ? 'on' : ''}">Stok düş (−)</button></div>` : ''}
        <label class="f"><span>${type === 'in' ? 'Açıklama (isteğe bağlı)' : type === 'out' ? 'Çıkış nedeni (zorunlu)' : 'Düzeltme nedeni (zorunlu)'}</span></label>
        <div class="chips">${REASONS[type].map((r) => `<button type="button" class="chip ${st.reason === r ? 'on' : ''}" data-reason="${esc(r)}">${esc(r)}</button>`).join('')}</div>
        <label class="f"><textarea class="i" id="reason" maxlength="500" placeholder="Açıklama yazın">${esc(st.reason)}</textarea></label>
        <label class="f"><span>Fotoğraflar (isteğe bağlı)</span></label>
        ${photoPicker(st)}
        ${st.w && st.l && q > 0 ? `<div class="preview">${size(st.w, st.l)}: şu an <b>${fmtN(have)}</b> adet → işlemden sonra <b style="color:var(--${after < 0 ? 'out' : 'text'})">${fmtN(after)}</b> adet</div>` : ''}
        <button class="btn ${type === 'in' ? 'in' : type === 'out' ? 'out' : ''}" id="save">${type === 'in' ? 'Stok Girişini Kaydet' : type === 'out' ? 'Stok Çıkışını Kaydet' : 'Düzeltmeyi Kaydet'}</button>
      ` : `
        <label class="f"><span>Ürün ara (kod, ad, renk)</span><input class="i" id="search" type="search" autocomplete="off" placeholder="Örn. 1234" value="${esc(st.query)}"></label>
        <div class="list" id="results"></div>
      `}
    `);
    bind();
  };

  const showResults = () => {
    const box = document.getElementById('results'); if (!box) return;
    const q = st.query.trim().toLocaleLowerCase('tr');
    const list = prods.filter((p) => p.is_active && (!q || [p.sku, p.name, p.color, p.pattern].some((v) => (v || '').toLocaleLowerCase('tr').includes(q)))).slice(0, 40);
    box.innerHTML = list.length ? list.map((p) => `<button class="item" data-pick="${p.id}">
        <div class="thumb" ${p.image_path ? `data-img="${esc(p.image_path)}"` : ''}>${p.image_path ? '' : esc(p.sku.slice(0, 4))}</div>
        <div class="m"><b>${esc(p.sku)}</b><small>${esc([p.name, p.color, p.pattern].filter(Boolean).join(' · '))}</small></div></button>`).join('')
      : '<div class="item muted">Ürün bulunamadı.</div>';
    box.querySelectorAll('[data-pick]').forEach((b) => b.onclick = () => pick(prods.find((p) => p.id === b.dataset.pick)));
    hydrateImages(box);
  };

  const pick = async (p) => {
    st.product = p; st.sizes = [];
    try { st.sizes = await sizeBalances(S.wh, p.id); } catch (err) { toast(err.message); }
    const first = type === 'out' ? st.sizes.find((s) => s.quantity > 0) : null;
    st.w = String(first?.width_cm ?? p.width_cm ?? ''); st.l = String(first?.length_cm ?? p.length_cm ?? '');
    paint();
  };

  const bind = () => {
    $app.querySelectorAll('[data-type]').forEach((b) => b.onclick = () => {
      location.hash = { in: '#/giris', out: '#/cikis', adjust: '#/duzeltme' }[b.dataset.type] + (st.product ? '/' + st.product.id : '');
    });
    const s = document.getElementById('search');
    if (s) { s.oninput = () => { st.query = s.value; showResults(); }; showResults(); if (!st.query) s.focus(); }
    document.getElementById('chg')?.addEventListener('click', () => { st.product = null; paint(); });
    $app.querySelectorAll('[data-size]').forEach((b) => b.onclick = () => { [st.w, st.l] = b.dataset.size.split('x'); paint(); });
    $app.querySelectorAll('[data-sign]').forEach((b) => b.onclick = () => { st.sign = +b.dataset.sign; paint(); });
    $app.querySelectorAll('[data-reason]').forEach((b) => b.onclick = () => { st.reason = b.dataset.reason === 'Diğer' ? '' : b.dataset.reason; paint(); document.getElementById('reason')?.focus(); });
    for (const [id, key] of [['w', 'w'], ['l', 'l'], ['q', 'qty']]) {
      const el = document.getElementById(id);
      if (el) el.onchange = () => { st[key] = el.value.replace(/\D/g, ''); paint(); };
    }
    const r = document.getElementById('reason'); if (r) r.oninput = () => (st.reason = r.value);
    bindPhotoPicker($app, st, paint);
    hydrateImages();
    document.getElementById('save')?.addEventListener('click', save);
  };

  const save = async () => {
    for (const [id, key] of [['w', 'w'], ['l', 'l'], ['q', 'qty']]) st[key] = document.getElementById(id).value.replace(/\D/g, '');
    st.reason = document.getElementById('reason').value.trim();
    const w = +st.w, l = +st.l, q = +st.qty;
    const bad = !(w >= 1 && w <= 10000 && l >= 1 && l <= 10000) ? 'En ve boy 1 ile 10.000 cm arasında olmalıdır.'
      : !(q >= 1 && q <= 1000000) ? 'Adet 1 ile 1.000.000 arasında olmalıdır.'
      : type !== 'in' && !st.reason ? (type === 'out' ? 'Çıkış nedenini seçin veya yazın.' : 'Düzeltme nedenini yazın.') : '';
    if (bad) { st.msg = { ok: false, text: bad }; return paint(); }
    const btn = document.getElementById('save'); btn.disabled = true; btn.textContent = 'Kaydediliyor…';
    const op = uuid();
    try {
      const r = await rpcResult('apply_stock_movement', {
        p_operation_id: op, p_client_id: 'mobil-' + deviceId(), p_product_id: st.product.id, p_movement_type: type,
        p_quantity: q, p_reason: st.reason, p_client_created_at: new Date().toISOString(),
        p_adjust_sign: type === 'adjust' ? st.sign : null, p_corrects_movement_id: null,
        p_width_cm: w, p_length_cm: l, p_warehouse_id: S.wh,
      });
      let note = '';
      if (st.photos.length) {
        try { note = ` ${await uploadPhotos('movements/' + hex(op), st.photos.map((p) => p.blob))} fotoğraf eklendi.`; }
        catch (err) { note = ' Fotoğraflar kaydedilemedi: ' + err.message; }
      }
      const sku = st.product.sku;
      for (const p of st.photos) URL.revokeObjectURL(p.url);
      Object.assign(st, { product: null, photos: [], reason: '', qty: '1', query: '', w: '', l: '' });
      st.msg = { ok: true, text: `${TYPE[type]} kaydedildi: ${sku}, ${size(r.width_cm, r.length_cm)}. Yeni stok: ${fmtN(r.balance_after)} adet.${note}` };
      paint();
    } catch (err) {
      st.msg = { ok: false, text: err.message };
      if (err.code === 'insufficient_stock') { try { st.sizes = await sizeBalances(S.wh, st.product.id); } catch { /* sorun değil */ } }
      paint();
    }
  };

  if (st.product) await pick(st.product); else paint();
}

function deviceId() {
  let id = LS.get('dev');
  if (!id) { id = hex(uuid()).slice(0, 12); LS.set('dev', id); }
  return id;
}

// ------------------------------------------------------------------ Ürünler (yönetici)
let prodQuery = '';
async function productsView() {
  loading('Ürünler');
  const [prods, bal] = await Promise.all([loadProducts(true), balances(S.wh)]);
  const qty = Object.fromEntries(bal.map((b) => [b.product_id, b.quantity]));
  let filter = LS.get('prodFilter') || 'stok';
  const paint = () => {
    const q = prodQuery.trim().toLocaleLowerCase('tr');
    let list = prods.filter((p) => !q || [p.sku, p.name, p.color, p.pattern, p.material].some((v) => (v || '').toLocaleLowerCase('tr').includes(q)));
    if (filter === 'stok') list = list.filter((p) => (qty[p.id] || 0) > 0);
    if (filter === 'az') list = list.filter((p) => p.is_active && p.min_stock > 0 && (qty[p.id] || 0) < p.min_stock);
    if (filter === 'pasif') list = list.filter((p) => !p.is_active);
    document.getElementById('plist').innerHTML = list.length
      ? list.slice(0, 200).map((p) => productRow(p, qty[p.id] || 0)).join('') + (list.length > 200 ? `<div class="item muted small">${list.length - 200} ürün daha var; aramayı daraltın.</div>` : '')
      : '<div class="item muted">Ürün bulunamadı.</div>';
    $app.querySelectorAll('[data-f]').forEach((b) => b.classList.toggle('on', b.dataset.f === filter));
    hydrateImages(document.getElementById('plist'));
  };
  shell('Ürünler', `
    <div class="row" style="align-items:flex-end">
      <label class="f" style="flex:3"><span>Ara</span><input class="i" id="ps" type="search" value="${esc(prodQuery)}" placeholder="Kod, ad, renk, desen"></label>
      <div style="flex:1;margin-bottom:14px"><a class="btn" href="#/urun-yeni" style="padding:12px 0">+ Yeni</a></div>
    </div>
    <div class="chips">${[['stok', 'Stokta olan'], ['tum', 'Tümü'], ['az', 'Azalan'], ['pasif', 'Pasif']].map(([k, l]) => `<button class="chip" data-f="${k}">${l}</button>`).join('')}</div>
    <div class="list" id="plist"></div>`);
  document.getElementById('ps').oninput = (e) => { prodQuery = e.target.value; paint(); };
  $app.querySelectorAll('[data-f]').forEach((b) => b.onclick = () => { filter = b.dataset.f; LS.set('prodFilter', filter); paint(); });
  paint();
}

async function productView(id) {
  loading('Ürün', { back: true });
  await loadProducts();
  const p = productById(id);
  if (!p) return shell('Ürün', '<div class="err">Ürün bulunamadı.</div>', { back: true });
  const folder = `products/${hex(p.id)}/g`;
  const [sizes, gallery] = await Promise.all([sizeBalances(S.wh, p.id), listImages(folder).catch(() => [])]);
  const total = sizes.reduce((a, s) => a + s.quantity, 0);
  const area = sizes.reduce((a, s) => a + s.quantity * s.width_cm * s.length_cm, 0) / 10000;
  const add = { photos: [] };
  const paint = () => {
    shell(p.sku, `
      ${p.image_path ? `<img class="hero" data-img="${esc(p.image_path)}" alt="">` : ''}
      <div class="card"><dl class="kv">
        <dt>Ürün kodu</dt><dd>${esc(p.sku)}</dd>
        ${p.name ? `<dt>Ad</dt><dd>${esc(p.name)}</dd>` : ''}
        ${p.material ? `<dt>Malzeme</dt><dd>${esc(p.material)}</dd>` : ''}
        ${p.pattern ? `<dt>Desen</dt><dd>${esc(p.pattern)}</dd>` : ''}
        ${p.color ? `<dt>Renk</dt><dd>${esc(p.color)}</dd>` : ''}
        ${p.width_cm ? `<dt>Varsayılan ebat</dt><dd>${size(p.width_cm, p.length_cm)}</dd>` : ''}
        <dt>En az stok</dt><dd>${fmtN(p.min_stock)}</dd>
        <dt>Durum</dt><dd>${p.is_active ? 'Aktif' : 'Pasif'}</dd>
        <dt>Bu depoda</dt><dd>${fmtN(total)} adet · ${fmtM2(area)}</dd>
      </dl></div>
      <div class="actions" style="margin-bottom:12px">
        <a class="btn in sm" href="#/giris/${p.id}">Giriş</a><a class="btn out sm" href="#/cikis/${p.id}">Çıkış</a>
        <a class="btn ghost sm" href="#/duzeltme/${p.id}">Düzelt</a><a class="btn ghost sm" href="#/urun-duzenle/${p.id}">Düzenle</a>
      </div>
      <h3 class="h">Ebatlara göre stok</h3>
      ${sizes.some((s) => s.quantity !== 0) ? `<div class="card" style="padding:4px 6px"><table class="t"><tr><th>Ebat</th><th class="n">Adet</th><th class="n">Alan</th></tr>
        ${sizes.filter((s) => s.quantity !== 0).map((s) => `<tr><td>${size(s.width_cm, s.length_cm)}</td><td class="n">${fmtN(s.quantity)}</td><td class="n">${fmtM2(s.quantity * s.width_cm * s.length_cm / 10000)}</td></tr>`).join('')}
      </table></div>` : '<div class="card muted small">Bu depoda stok yok.</div>'}
      <h3 class="h">Fotoğraflar (${gallery.length})</h3>
      ${gallery.length ? `<div class="gallery">${gallery.map((g) => `<img data-img="${esc(g)}" alt="">`).join('')}</div>` : ''}
      ${gallery.length < MAX_PHOTOS ? `${photoPicker(add, MAX_PHOTOS, gallery.length)}
        ${add.photos.length ? `<button class="btn" id="up">${add.photos.length} fotoğrafı yükle</button>` : ''}` : '<div class="muted small">En fazla 10 fotoğraf eklenebilir.</div>'}
    `, { back: true });
    bindPhotoPicker($app, add, paint, MAX_PHOTOS, gallery.length);
    hydrateImages();
    document.getElementById('up')?.addEventListener('click', async (e) => {
      e.target.disabled = true; e.target.textContent = 'Yükleniyor…';
      try {
        const n = await uploadPhotos(folder, add.photos.map((x) => x.blob));
        toast(`${n} fotoğraf eklendi.`); productView(id);
      } catch (err) { toast(err.message); e.target.disabled = false; e.target.textContent = 'Yeniden dene'; }
    });
  };
  paint();
}

async function productForm(id) {
  const title = id ? 'Ürünü Düzenle' : 'Yeni Ürün';
  loading(title, { back: true });
  await loadProducts();
  const p = id ? productById(id) : null;
  if (id && !p) return shell(title, '<div class="err">Ürün bulunamadı.</div>', { back: true });
  const v = p || { sku: '', name: '', material: '', pattern: '', color: '', width_cm: '', length_cm: '', min_stock: 0, is_active: true };
  shell(title, `
    <div id="msg"></div>
    <form id="pf">
      <label class="f"><span>Ürün kodu *</span><input class="i" name="sku" required maxlength="60" value="${esc(v.sku)}" ${p ? 'readonly style="background:#f3f3f3"' : ''}></label>
      <label class="f"><span>Ad *</span><input class="i" name="name" required maxlength="200" value="${esc(v.name)}"></label>
      <div class="row">
        <label class="f"><span>Renk</span><input class="i" name="color" value="${esc(v.color)}"></label>
        <label class="f"><span>Desen</span><input class="i" name="pattern" value="${esc(v.pattern)}"></label>
      </div>
      <label class="f"><span>Malzeme</span><input class="i" name="material" value="${esc(v.material)}"></label>
      <div class="row">
        <label class="f"><span>Varsayılan en (cm)</span><input class="i" name="w" inputmode="numeric" value="${esc(v.width_cm ?? '')}"></label>
        <label class="f"><span>Varsayılan boy (cm)</span><input class="i" name="l" inputmode="numeric" value="${esc(v.length_cm ?? '')}"></label>
      </div>
      <label class="f"><span>En az stok (uyarı sınırı)</span><input class="i" name="min" inputmode="numeric" value="${esc(v.min_stock)}"></label>
      ${p ? `<label class="f" style="display:flex;gap:10px;align-items:center"><input type="checkbox" name="active" ${v.is_active ? 'checked' : ''} style="width:22px;height:22px"><span style="margin:0;color:var(--text)">Aktif (pasif ürünle stok işlemi yapılamaz)</span></label>` : ''}
      <button class="btn" id="ps">Kaydet</button>
    </form>`, { back: true });
  document.getElementById('pf').onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const num = (k) => { const s = String(fd.get(k) || '').replace(/\D/g, ''); return s ? parseInt(s, 10) : null; };
    const w = num('w'), l = num('l');
    const msg = document.getElementById('msg');
    if ((w == null) !== (l == null)) { msg.innerHTML = '<div class="err">Varsayılan ebat için en ve boyu birlikte yazın ya da ikisini de boş bırakın.</div>'; return; }
    const btn = document.getElementById('ps'); btn.disabled = true; btn.textContent = 'Kaydediliyor…';
    const payload = {
      id: p?.id || uuid(), sku: String(fd.get('sku')).trim(), name: String(fd.get('name')).trim(),
      material: String(fd.get('material') || '').trim(), pattern: String(fd.get('pattern') || '').trim(), color: String(fd.get('color') || '').trim(),
      width_cm: w, length_cm: l, stock_unit: p?.stock_unit || 'adet', min_stock: num('min') || 0,
      image_path: p?.image_path || null, is_active: p ? fd.get('active') === 'on' : true,
    };
    try {
      const r = await rpc('upsert_product', { p_operation_id: uuid(), p_client_id: 'mobil-' + deviceId(), p_product: payload, p_expected_version: p ? p.version : null });
      if (r?.status === 'conflict') throw new ApiError('Bu ürün siz düzenlerken başka biri tarafından değiştirildi. Sayfayı yenileyip yeniden deneyin.');
      if (r?.status !== 'applied') throw new ApiError(r?.message || 'Ürün kaydedilemedi.');
      await loadProducts(true);
      toast('Ürün kaydedildi.');
      location.replace('#/urun/' + payload.id);
    } catch (err) {
      msg.innerHTML = `<div class="err">${esc(err.message)}</div>`; btn.disabled = false; btn.textContent = 'Kaydet'; window.scrollTo(0, 0);
    }
  };
}

// ------------------------------------------------------------------ Hareketler (yönetici)
let mvFilter = 'all';
async function movementsView() {
  loading('Hareketler');
  const [rows, names] = await Promise.all([
    api(`/rest/v1/stock_movements?select=*&warehouse_id=eq.${S.wh}&order=seq.desc&limit=200`), loadNames(), loadProducts(),
  ]);
  const paint = () => {
    const list = mvFilter === 'all' ? rows : rows.filter((m) => m.movement_type === mvFilter);
    let lastDay = '';
    const html = list.map((m) => {
      const day = fmtDay(m.created_at);
      const head = day !== lastDay ? `<div class="item muted small" style="background:var(--canvas)">${day}</div>` : '';
      lastDay = day;
      return head + movementRow(m, names);
    }).join('');
    document.getElementById('ml').innerHTML = html || '<div class="item muted">Hareket yok.</div>';
    $app.querySelectorAll('[data-mf]').forEach((b) => b.classList.toggle('on', b.dataset.mf === mvFilter));
  };
  shell('Hareketler', `
    <div class="chips">${[['all', 'Tümü'], ['in', 'Giriş'], ['out', 'Çıkış'], ['adjust', 'Düzeltme']].map(([k, l]) => `<button class="chip" data-mf="${k}">${l}</button>`).join('')}</div>
    <div class="list" id="ml"></div>
    <p class="muted small">Son 200 hareket gösteriliyor. Tarih aralığına göre ayrıntılı rapor için bilgisayardaki Raporlar sayfasını kullanın.</p>`);
  $app.querySelectorAll('[data-mf]').forEach((b) => b.onclick = () => { mvFilter = b.dataset.mf; paint(); });
  paint();
}

async function movementView(id) {
  loading('Hareket', { back: true });
  const [rows, names] = await Promise.all([api(`/rest/v1/stock_movements?select=*&id=eq.${id}`), loadNames(), loadProducts()]);
  const m = rows?.[0];
  if (!m) return shell('Hareket', '<div class="err">Hareket bulunamadı.</div>', { back: true });
  const p = productById(m.product_id);
  const photos = await listImages('movements/' + hex(m.operation_id)).catch(() => []);
  shell(`Stok ${TYPE[m.movement_type]}`, `
    <div class="card"><dl class="kv">
      <dt>Ürün</dt><dd><a href="#/urun/${m.product_id}">${esc(p?.sku || '?')}</a></dd>
      <dt>Ebat</dt><dd>${size(m.width_cm, m.length_cm)}</dd>
      <dt>Miktar</dt><dd style="color:var(--${m.quantity_delta >= 0 ? 'in' : 'out'})">${m.quantity_delta > 0 ? '+' : ''}${fmtN(m.quantity_delta)} adet</dd>
      <dt>Önce → sonra</dt><dd>${fmtN(m.balance_before)} → ${fmtN(m.balance_after)}</dd>
      <dt>Tarih</dt><dd>${fmtT(m.created_at)}</dd>
      <dt>Yapan</dt><dd>${esc(names[m.created_by] || '—')}</dd>
      <dt>Depo</dt><dd>${esc(S.whs.find((w) => w.id === m.warehouse_id)?.name || '—')}</dd>
    </dl>${m.reason ? `<p style="margin:12px 0 0">${esc(m.reason)}</p>` : ''}</div>
    <h3 class="h">Fotoğraflar (${photos.length})</h3>
    ${photos.length ? `<div class="gallery">${photos.map((g) => `<img data-img="${esc(g)}" alt="">`).join('')}</div>` : '<div class="card muted small">Bu işleme fotoğraf eklenmemiş.</div>'}
  `, { back: true });
  hydrateImages();
}

// ------------------------------------------------------------------ Raporlar (yönetici): ekranda, PDF ve PNG
// Tek bir rapor modeli üretilir; ekran, PDF (yazdır) ve PNG (tuval) aynı modelden çizilir.
const rep = { kind: 'ay', month: null, wh: null, model: null };
const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
const monthStart = (k) => { const [y, m] = k.split('-').map(Number); return new Date(y, m - 1, 1); };
const monthName = (k) => monthStart(k).toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
const longDate = (d) => d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
const slug = (s) => String(s).toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o')
  .replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function reportView() {
  const now = new Date();
  rep.month ||= monthKey(now);
  rep.wh = isAdmin() ? (rep.wh || S.wh) : S.wh;
  loading('Raporlar', { back: true });
  rep.model = await buildReport();
  const months = Array.from({ length: 12 }, (_, i) => monthKey(new Date(now.getFullYear(), now.getMonth() - i, 1)));
  shell('Raporlar', `
    <div class="seg">
      <button type="button" data-k="ay" class="${rep.kind === 'ay' ? 'on' : ''}">Ay sonu raporu</button>
      <button type="button" data-k="stok" class="${rep.kind === 'stok' ? 'on' : ''}">Stok listesi</button>
    </div>
    <div class="row">
      ${rep.kind === 'ay' ? `<label class="f"><span>Ay</span><select class="i" id="rm">${months.map((k) => `<option value="${k}" ${k === rep.month ? 'selected' : ''}>${monthName(k)}</option>`).join('')}</select></label>` : ''}
      ${isAdmin() ? `<label class="f"><span>Depo</span><select class="i" id="rw">
        <option value="all" ${rep.wh === 'all' ? 'selected' : ''}>Bütün depolar</option>
        ${S.whs.map((w) => `<option value="${w.id}" ${w.id === rep.wh ? 'selected' : ''}>${esc(w.name)}</option>`).join('')}</select></label>` : ''}
    </div>
    <div class="actions" style="margin:0 0 14px">
      <button class="btn" id="pdf" type="button">PDF al</button>
      <button class="btn ghost" id="png" type="button">Resim (PNG)</button>
    </div>
    <div class="card report">${reportHtml(rep.model)}</div>
  `, { back: true });
  $app.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => { rep.kind = b.dataset.k; reportView(); });
  document.getElementById('rm')?.addEventListener('change', (e) => { rep.month = e.target.value; reportView(); });
  document.getElementById('rw')?.addEventListener('change', (e) => { rep.wh = e.target.value; reportView(); });
  document.getElementById('pdf').onclick = () => printReport(rep.model);
  document.getElementById('png').onclick = async (e) => {
    const b = e.currentTarget; b.disabled = true; b.textContent = 'Hazırlanıyor…';
    try { await shareFiles(await reportPng(rep.model), rep.model.title); }
    catch (err) { toast('Resim hazırlanamadı: ' + err.message); }
    finally { b.disabled = false; b.textContent = 'Resim (PNG)'; }
  };
}

async function buildReport() {
  await Promise.all([loadProducts(), loadNames()]);
  const all = rep.wh === 'all';
  const whF = all ? '' : `&warehouse_id=eq.${rep.wh}`;
  const whLabel = all ? 'Bütün depolar' : (S.whs.find((w) => w.id === rep.wh)?.name || '');
  const prod = (id) => productById(id) || { sku: '?', name: '' };
  const pname = (p) => [p.name, p.color].filter(Boolean).join(' · ');
  const area = (w, l, q) => (w * l * q) / 10000;
  const today = new Date();
  const base = { firm: S.firm.name, wh: whLabel, made: `${fmtT(today)} · ${S.me.full_name}` };

  if (rep.kind === 'stok') {
    const rows = await paged(`/rest/v1/stock_size_balances?select=warehouse_id,product_id,width_cm,length_cm,quantity${whF}&quantity=neq.0&order=product_id.asc`);
    const agg = {}; const byWh = {};
    for (const s of rows) {
      const k = `${s.product_id}|${s.width_cm}|${s.length_cm}`;
      (agg[k] ||= { ...s, quantity: 0 }).quantity += s.quantity;
      const w = (byWh[s.warehouse_id] ||= { q: 0, a: 0 });
      w.q += s.quantity; w.a += area(s.width_cm, s.length_cm, s.quantity);
    }
    const list = Object.values(agg).filter((s) => s.quantity !== 0).sort((a, b) =>
      prod(a.product_id).sku.localeCompare(prod(b.product_id).sku, 'tr') || a.width_cm - b.width_cm || a.length_cm - b.length_cm);
    const tq = list.reduce((x, s) => x + s.quantity, 0);
    const ta = list.reduce((x, s) => x + area(s.width_cm, s.length_cm, s.quantity), 0);
    const sections = [{ stats: [['Toplam adet', fmtN(tq)], ['Toplam alan', fmtM2(ta)],
      ['Ürün çeşidi', fmtN(new Set(list.map((s) => s.product_id)).size)], ['Ebat çeşidi', fmtN(list.length)]] }];
    if (all) sections.push({ heading: 'Depolara göre', table: { cols: [['Depo'], ['Adet', 1], ['Alan', 1]],
      rows: S.whs.filter((w) => byWh[w.id]).map((w) => [w.name, fmtN(byWh[w.id].q), fmtM2(byWh[w.id].a)]) } });
    sections.push(list.length
      ? { heading: 'Ürünler ve ebatlar', table: { cols: [['Ürün kodu'], ['Ürün'], ['Ebat'], ['Adet', 1], ['Alan', 1]],
          rows: list.map((s) => { const p = prod(s.product_id); return [p.sku, pname(p), `${s.width_cm}×${s.length_cm}`, fmtN(s.quantity), fmtM2(area(s.width_cm, s.length_cm, s.quantity))]; }),
          foot: ['Toplam', '', '', fmtN(tq), fmtM2(ta)] } }
      : { heading: 'Ürünler ve ebatlar', note: 'Depoda stok yok.' });
    return { ...base, title: 'Stok Listesi', period: longDate(today) + ' itibarıyla', sections,
      file: `stok-listesi-${monthKey(today)}-${String(today.getDate()).padStart(2, '0')}-${slug(whLabel)}` };
  }

  const from = monthStart(rep.month);
  const to = new Date(from.getFullYear(), from.getMonth() + 1, 1);
  const mv = await paged(`/rest/v1/stock_movements?select=product_id,movement_type,quantity,quantity_delta,width_cm,length_cm,created_by,warehouse_id${whF}`
    + `&created_at=gte.${encodeURIComponent(from.toISOString())}&created_at=lt.${encodeURIComponent(to.toISOString())}&order=seq.asc`);
  const t = { in: { q: 0, a: 0 }, out: { q: 0, a: 0 }, adjust: { n: 0, d: 0 } };
  const byP = {}; const byU = {}; const byW = {};
  for (const m of mv) {
    const p = (byP[m.product_id] ||= { in: 0, out: 0, adj: 0, net: 0 });
    const u = (byU[m.created_by] ||= { in: 0, out: 0, n: 0 });
    const w = (byW[m.warehouse_id] ||= { in: 0, out: 0 });
    p.net += m.quantity_delta; u.n++;
    if (m.movement_type === 'in') { t.in.q += m.quantity; t.in.a += area(m.width_cm, m.length_cm, m.quantity); p.in += m.quantity; u.in += m.quantity; w.in += m.quantity; }
    else if (m.movement_type === 'out') { t.out.q += m.quantity; t.out.a += area(m.width_cm, m.length_cm, m.quantity); p.out += m.quantity; u.out += m.quantity; w.out += m.quantity; }
    else { t.adjust.n++; t.adjust.d += m.quantity_delta; p.adj += m.quantity_delta; }
  }
  const signed = (n) => (n > 0 ? '+' : '') + fmtN(n);
  const sections = [{ stats: [
    ['Giriş', fmtN(t.in.q) + ' adet', fmtM2(t.in.a)], ['Çıkış', fmtN(t.out.q) + ' adet', fmtM2(t.out.a)],
    ['Düzeltme', fmtN(t.adjust.n) + ' işlem', signed(t.adjust.d) + ' adet'], ['Toplam hareket', fmtN(mv.length)]] }];
  if (!mv.length) sections.push({ note: 'Bu ayda stok hareketi yok.' });
  else {
    if (all) sections.push({ heading: 'Depolara göre', table: { cols: [['Depo'], ['Giriş', 1], ['Çıkış', 1]],
      rows: S.whs.filter((w) => byW[w.id]).map((w) => [w.name, fmtN(byW[w.id].in), fmtN(byW[w.id].out)]) } });
    const prows = Object.entries(byP).sort((a, b) => b[1].out - a[1].out || prod(a[0]).sku.localeCompare(prod(b[0]).sku, 'tr'));
    sections.push({ heading: 'Ürünlere göre', table: { cols: [['Ürün kodu'], ['Ürün'], ['Giriş', 1], ['Çıkış', 1], ['Düzeltme', 1], ['Net', 1]],
      rows: prows.map(([pid, v]) => [prod(pid).sku, pname(prod(pid)), fmtN(v.in), fmtN(v.out), v.adj ? signed(v.adj) : '', signed(v.net)]),
      foot: ['Toplam', '', fmtN(t.in.q), fmtN(t.out.q), t.adjust.d ? signed(t.adjust.d) : '', signed(t.in.q - t.out.q + t.adjust.d)] } });
    sections.push({ heading: 'Kullanıcılara göre', table: { cols: [['Kullanıcı'], ['Giriş', 1], ['Çıkış', 1], ['İşlem', 1]],
      rows: Object.entries(byU).sort((a, b) => b[1].n - a[1].n).map(([id, v]) => [S.names[id] || '—', fmtN(v.in), fmtN(v.out), fmtN(v.n)]) } });
  }
  return { ...base, title: 'Ay Sonu Raporu', period: monthName(rep.month), sections, file: `ay-sonu-raporu-${rep.month}-${slug(whLabel)}` };
}

function reportHtml(r) {
  const th = (c) => `<th class="${c[1] ? 'n' : ''}">${esc(c[0])}</th>`;
  const td = (cols) => (v, i) => `<td class="${cols[i][1] ? 'n' : ''}">${esc(v)}</td>`;
  return `<div class="rp">
    <div class="rp-head"><div class="rp-firm">${esc(r.firm)}</div><h2>${esc(r.title)}</h2><div class="rp-sub">${esc(r.wh)} · ${esc(r.period)}</div></div>
    ${r.sections.map((s) => `
      ${s.heading ? `<h3>${esc(s.heading)}</h3>` : ''}
      ${s.note ? `<p class="muted">${esc(s.note)}</p>` : ''}
      ${s.stats ? `<div class="rp-stats">${s.stats.map(([l, v, sub]) => `<div><span>${esc(l)}</span><b>${esc(v)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</div>`).join('')}</div>` : ''}
      ${s.table ? `<table class="t rp-t"><thead><tr>${s.table.cols.map(th).join('')}</tr></thead>
        <tbody>${s.table.rows.map((row) => `<tr>${row.map(td(s.table.cols)).join('')}</tr>`).join('')}</tbody>
        ${s.table.foot ? `<tfoot><tr>${s.table.foot.map(td(s.table.cols)).join('')}</tr></tfoot>` : ''}</table>` : ''}`).join('')}
    <div class="rp-foot">Hazırlayan: ${esc(r.made)} · Stock Stack</div>
  </div>`;
}

// PDF: telefonun kendi "PDF olarak kaydet / paylaş" ekranı. Türkçe harfler sorunsuz çıkar.
function printReport(r) {
  let box = document.getElementById('print');
  if (!box) { box = document.createElement('div'); box.id = 'print'; document.body.appendChild(box); }
  box.innerHTML = reportHtml(r);
  const old = document.title;
  document.title = r.file; // kaydedilen PDF'in adı
  const done = () => { document.title = old; window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  window.print();
}

// PNG: A4 oranında sayfalar (1240×1754). Uzun tablolar birkaç resme bölünür, başlık satırı her sayfada tekrarlanır.
async function reportPng(r) {
  const W = 1240, H = 1754, PAD = 72, BOTTOM = 70, IW = W - PAD * 2;
  const css = getComputedStyle(document.documentElement);
  const accent = css.getPropertyValue('--accent').trim() || '#7A1F2B';
  const F = (px, bold) => `${bold ? 700 : 400} ${px}px "Segoe UI", system-ui, Roboto, Arial, sans-serif`;
  const fit = (ctx, text, w) => {
    text = String(text ?? '');
    if (ctx.measureText(text).width <= w) return text;
    while (text.length > 1 && ctx.measureText(text + '…').width > w) text = text.slice(0, -1);
    return text + '…';
  };
  const blocks = [];
  blocks.push({ h: 170, draw(c, y) {
    c.fillStyle = accent; c.font = F(24, true); c.fillText(r.firm.toLocaleUpperCase('tr'), PAD, y + 30);
    c.fillStyle = '#222'; c.font = F(48, true); c.fillText(r.title, PAD, y + 92);
    c.fillStyle = '#777'; c.font = F(26); c.fillText(`${r.wh} · ${r.period}`, PAD, y + 132);
    c.fillStyle = accent; c.fillRect(PAD, y + 152, IW, 5);
  } });
  for (const s of r.sections) {
    if (s.heading) blocks.push({ h: 72, draw(c, y) { c.fillStyle = accent; c.font = F(30, true); c.fillText(s.heading, PAD, y + 52); } });
    if (s.note) blocks.push({ h: 56, draw(c, y) { c.fillStyle = '#777'; c.font = F(26); c.fillText(s.note, PAD, y + 38); } });
    if (s.stats) {
      const per = 4, gap = 16, bw = (IW - gap * (per - 1)) / per, bh = 128;
      for (let i = 0; i < s.stats.length; i += per) {
        const row = s.stats.slice(i, i + per);
        blocks.push({ h: bh + gap, draw(c, y) {
          row.forEach(([l, v, sub], j) => {
            const x = PAD + j * (bw + gap);
            c.strokeStyle = '#DDD'; c.lineWidth = 2; c.beginPath(); c.roundRect ? c.roundRect(x, y + 8, bw, bh, 14) : c.rect(x, y + 8, bw, bh); c.stroke();
            c.fillStyle = '#777'; c.font = F(22); c.fillText(fit(c, l, bw - 32), x + 16, y + 44);
            c.fillStyle = '#222'; c.font = F(32, true); c.fillText(fit(c, v, bw - 32), x + 16, y + 88);
            if (sub) { c.fillStyle = '#777'; c.font = F(22); c.fillText(fit(c, sub, bw - 32), x + 16, y + 120); }
          });
        } });
      }
    }
    if (s.table) {
      const cols = s.table.cols;
      const NUMW = 150;
      const nNum = cols.filter((c) => c[1]).length;
      const textW = (IW - nNum * NUMW) / (cols.length - nNum);
      const widths = cols.map((c) => (c[1] ? NUMW : textW));
      const xs = widths.map((_, i) => PAD + widths.slice(0, i).reduce((a, b) => a + b, 0));
      const cells = (c, y, vals, bold, color) => {
        c.font = F(24, bold); c.fillStyle = color;
        vals.forEach((v, i) => {
          const t = fit(c, v, widths[i] - 16);
          if (cols[i][1]) { c.textAlign = 'right'; c.fillText(t, xs[i] + widths[i] - 8, y); c.textAlign = 'left'; }
          else c.fillText(t, xs[i] + 8, y);
        });
      };
      const header = { h: 52, header: true, draw(c, y) {
        c.fillStyle = '#F2F2F2'; c.fillRect(PAD, y + 4, IW, 46);
        cells(c, y + 36, cols.map((x) => x[0]), true, '#555');
      } };
      blocks.push(header);
      s.table.rows.forEach((row) => blocks.push({ h: 46, header: header, draw(c, y) {
        cells(c, y + 32, row, false, '#222');
        c.fillStyle = '#E6E6E6'; c.fillRect(PAD, y + 45, IW, 1);
      } }));
      if (s.table.foot) blocks.push({ h: 56, header: header, draw(c, y) {
        c.fillStyle = '#222'; c.fillRect(PAD, y + 4, IW, 3);
        cells(c, y + 42, s.table.foot, true, '#222');
      } });
    }
  }
  // Sayfalara böl
  const pages = [[]]; let y = PAD;
  for (const b of blocks) {
    if (y + b.h > H - BOTTOM && pages.at(-1).length) {
      pages.push([]); y = PAD;
      if (b.header && b.header !== true) { pages.at(-1).push({ b: b.header, y }); y += b.header.h; }
    }
    pages.at(-1).push({ b, y }); y += b.h;
  }
  const files = [];
  for (let i = 0; i < pages.length; i++) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d');
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.textBaseline = 'alphabetic';
    for (const { b, y: by } of pages[i]) b.draw(c, by);
    c.fillStyle = '#999'; c.font = F(20);
    c.fillText(fit(c, `Hazırlayan: ${r.made} · Stock Stack`, IW - 200), PAD, H - 34);
    if (pages.length > 1) { c.textAlign = 'right'; c.fillText(`Sayfa ${i + 1} / ${pages.length}`, W - PAD, H - 34); c.textAlign = 'left'; }
    const blob = await new Promise((ok) => cv.toBlob(ok, 'image/png'));
    files.push(new File([blob], `${r.file}${pages.length > 1 ? '-' + (i + 1) : ''}.png`, { type: 'image/png' }));
  }
  return files;
}

// Telefonda paylaş menüsü (WhatsApp, galeri…); desteklenmiyorsa dosyayı indirir.
async function shareFiles(files, title) {
  if (navigator.canShare?.({ files })) {
    try { await navigator.share({ files, title }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  for (const f of files) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(f); a.download = f.name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  toast(files.length > 1 ? `${files.length} resim indirildi.` : 'Resim indirildi.');
}

// ------------------------------------------------------------------ Diğer / Hesap
function moreView() {
  shell('Diğer', `
    <div class="list more">
      <a href="#/rapor">${ICON.chart}<span>Raporlar</span></a>
      ${isAdmin() ? `<a href="#/kullanicilar">${ICON.users}<span>Kullanıcılar</span></a>
        <a href="#/cihazlar">${ICON.box}<span>Cihazlar</span></a>
        <a href="#/giris-kayitlari">${ICON.list}<span>Giriş kayıtları</span></a>
        <a href="#/guvenlik">${ICON.user}<span>Güvenlik ayarları</span></a>` : ''}
      <a href="#/hesap">${ICON.user}<span>Hesabım</span></a>
    </div>`);
}

function accountView() {
  shell('Hesabım', `
    <div class="card"><dl class="kv">
      <dt>Ad soyad</dt><dd>${esc(S.me.full_name)}</dd>
      <dt>E-posta</dt><dd style="word-break:break-all">${esc(S.me.email)}</dd>
      <dt>Yetki</dt><dd>${esc(ROLE[S.me.role])}</dd>
      <dt>Depo</dt><dd>${esc(isAdmin() ? 'Bütün depolar' : curWh()?.name || '—')}</dd>
      <dt>Firma</dt><dd>${esc(S.firm.name)}</dd>
    </dl></div>
    ${!isMgr() ? '<p class="muted small">Ürün listesi, raporlar ve stok geçmişi depo yöneticisi ve firma yöneticisi hesaplarında görünür.</p>' : ''}
    <p class="muted small">Parolanızı yalnızca firma yöneticisi değiştirebilir.</p>
    ${installButton('ghost')}${installButton() ? '<div style="height:10px"></div>' : ''}
    <button class="btn ghost" id="lo">${ICON.logout}Çıkış yap</button>`, { back: isMgr() });
  document.getElementById('lo').onclick = signOut;
  bindInstallButtons();
}

// ------------------------------------------------------------------ Kullanıcılar (firma yöneticisi)
async function usersView() {
  loading('Kullanıcılar', { back: true });
  const [users, devs] = await Promise.all([paged('/rest/v1/profiles?select=*&order=full_name.asc'),
    rpc('admin_list_devices', { p_user_id: null }).catch(() => []), loadWarehouses()]);
  const pendDev = (devs || []).filter((d) => d.status === 'pending').length;
  const whName = (id) => S.whs.find((w) => w.id === id)?.name || '—';
  users.sort((a, b) => (!a.approved_at === !b.approved_at ? 0 : a.approved_at ? 1 : -1));
  shell('Kullanıcılar', `
    ${pendDev ? `<a class="note" href="#/cihazlar" style="display:block;text-decoration:none">📱 ${pendDev} cihaz onayınızı bekliyor. Görmek için dokunun.</a>` : ''}
    <button class="btn" id="add" style="margin-bottom:12px">+ Kullanıcı ekle</button>
    <div class="list">${users.map((u) => {
      const st = !u.approved_at ? '<span class="badge adj">Onay bekliyor</span>' : u.is_active ? '<span class="badge in">Aktif</span>' : '<span class="badge off">Devre dışı</span>';
      return `<button class="item" data-u="${u.id}"><div class="thumb">${esc((u.full_name || '?').split(' ').map((x) => x[0]).slice(0, 2).join(''))}</div>
        <div class="m"><b>${esc(u.full_name)}</b><small>${esc(ROLE[u.role])} · ${esc(u.role === 'admin' ? 'Bütün depolar' : whName(u.approved_at ? u.warehouse_id : u.requested_warehouse_id || u.warehouse_id))}</small></div>${st}</button>`;
    }).join('')}</div>`, { back: true });
  document.getElementById('add').onclick = () => userSheet(null);
  $app.querySelectorAll('[data-u]').forEach((b) => b.onclick = () => userSheet(users.find((u) => u.id === b.dataset.u)));
}

function sheet(html) {
  const bg = document.createElement('div');
  bg.className = 'sheet-bg';
  bg.innerHTML = `<div class="sheet">${html}</div>`;
  bg.onclick = (e) => { if (e.target === bg) bg.remove(); };
  document.body.appendChild(bg);
  return bg;
}

const whOptions = (sel) => S.whs.filter((w) => w.is_active || w.id === sel).map((w) => `<option value="${w.id}" ${w.id === sel ? 'selected' : ''}>${esc(w.name)}</option>`).join('');
const roleOptions = (sel) => Object.entries(ROLE).map(([k, v]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${v}</option>`).join('');

function userSheet(u) {
  const self = u?.id === S.me.id;
  const pending = u && !u.approved_at;
  const bg = sheet(u ? `
    <h3>${esc(u.full_name)}</h3>
    <p class="muted small" style="margin-top:-8px;word-break:break-all">${esc(u.email)}</p>
    <div id="um"></div>
    ${pending ? `<div class="note">Bu kişi uygulamadan kaydoldu ve onay bekliyor.</div>
      <label class="f"><span>Depo</span><select class="i" id="uw">${whOptions(u.requested_warehouse_id || u.warehouse_id)}</select></label>
      <div class="actions"><button class="btn in" id="ok">Onayla</button><button class="btn out" id="no">Reddet</button></div>` : `
      <label class="f"><span>Ad soyad</span><input class="i" id="un" value="${esc(u.full_name)}" maxlength="120"></label>
      <button class="btn ghost" id="sn" style="margin:-4px 0 16px">Adı kaydet</button>
      <div class="actions" style="margin:-4px 0 16px"><a class="btn ghost sm" href="#/cihazlar/${u.id}">Cihazları</a><a class="btn ghost sm" href="#/giris-kayitlari/${u.id}">Girişleri</a></div>
      ${self ? '<p class="muted small">Kendi yetkinizi ve durumunuzu buradan değiştiremezsiniz.</p>' : `
        <label class="f"><span>Yetki</span><select class="i" id="ur">${roleOptions(u.role)}</select></label>
        <label class="f" id="uwl"><span>Depo</span><select class="i" id="uw">${whOptions(u.warehouse_id)}</select></label>
        <button class="btn ghost" id="sr" style="margin:-4px 0 16px">Yetki ve depoyu kaydet</button>
        <button class="btn ${u.is_active ? 'out' : 'in'}" id="act" style="margin-bottom:16px">${u.is_active ? 'Devre dışı bırak' : 'Etkinleştir'}</button>
        <h3 style="font-size:16px">Parola sıfırla</h3>
        <label class="f"><span>Yeni geçici parola (en az 10 karakter, harf ve rakam)</span><input class="i" id="np" type="text" autocomplete="off"></label>
        <button class="btn ghost" id="rp">Parolayı sıfırla</button>`}
    `}` : `
    <h3>Yeni kullanıcı</h3>
    <div id="um"></div>
    <label class="f"><span>Ad soyad</span><input class="i" id="un" maxlength="120"></label>
    <label class="f"><span>E-posta</span><input class="i" id="ue" type="email" autocomplete="off"></label>
    <label class="f"><span>Geçici parola (en az 10 karakter, harf ve rakam)</span><input class="i" id="np" type="text" autocomplete="off"></label>
    <label class="f"><span>Yetki</span><select class="i" id="ur">${roleOptions('warehouse')}</select></label>
    <label class="f" id="uwl"><span>Depo</span><select class="i" id="uw">${whOptions(S.wh)}</select></label>
    <button class="btn" id="cr">Kullanıcıyı oluştur</button>
    <p class="muted small">Kişi bu e-posta ve geçici parolayla giriş yapar. İsterse aynı e-postayla Google ile de girebilir.</p>`);
  const $ = (id) => bg.querySelector('#' + id);
  bg.querySelectorAll('a[href^="#/"]').forEach((a) => a.addEventListener('click', () => bg.remove()));
  const msg = (text, ok) => { $('um').innerHTML = `<div class="${ok ? 'ok' : 'err'}">${esc(text)}</div>`; bg.querySelector('.sheet').scrollTop = 0; };
  const syncWh = () => { if ($('ur') && $('uwl')) $('uwl').classList.toggle('hidden', $('ur').value === 'admin'); };
  $('ur')?.addEventListener('change', syncWh); syncWh();
  const run = (btn, fn, done) => async () => {
    const old = btn.textContent; btn.disabled = true; btn.textContent = 'Bekleyin…';
    try { await fn(); if (done) { bg.remove(); toast(done); usersView(); } }
    catch (err) { msg(err.message); }
    finally { btn.disabled = false; btn.textContent = old; }
  };
  const fnUrl = '/functions/v1/admin-create-user';
  if ($('ok')) $('ok').onclick = run($('ok'), () => rpc('approve_user', { p_user_id: u.id, p_approve: true, p_warehouse_id: $('uw').value }), 'Kullanıcı onaylandı.');
  if ($('no')) $('no').onclick = run($('no'), () => rpc('approve_user', { p_user_id: u.id, p_approve: false, p_warehouse_id: null }), 'Kayıt isteği reddedildi.');
  if ($('sn')) $('sn').onclick = run($('sn'), async () => {
    const n = $('un').value.trim(); if (!n) throw new ApiError('Ad soyad boş olamaz.');
    if (self) await rpc('update_my_profile', { p_full_name: n }); else await rpc('admin_update_user_name', { p_user_id: u.id, p_full_name: n });
    if (self) S.me.full_name = n;
    S.names = null;
  }, 'Ad kaydedildi.');
  if ($('sr')) $('sr').onclick = run($('sr'), () => rpc('admin_assign_user', { p_user_id: u.id, p_role: $('ur').value, p_warehouse_id: $('ur').value === 'admin' ? null : $('uw').value }), 'Yetki ve depo kaydedildi.');
  if ($('act')) $('act').onclick = run($('act'), () => rpc('admin_set_user_active', { p_user_id: u.id, p_active: !u.is_active }), u?.is_active ? 'Kullanıcı devre dışı bırakıldı.' : 'Kullanıcı etkinleştirildi.');
  if ($('rp')) $('rp').onclick = run($('rp'), async () => {
    await api(fnUrl, { method: 'POST', body: { action: 'reset_password', user_id: u.id, password: $('np').value } });
    $('np').value = '';
    msg('Parola sıfırlandı. Yeni parolayı kişiye iletin.', true);
  });
  if ($('cr')) $('cr').onclick = run($('cr'), () => api(fnUrl, {
    method: 'POST',
    body: { email: $('ue').value.trim(), full_name: $('un').value.trim(), password: $('np').value, role: $('ur').value, warehouse_id: $('ur').value === 'admin' ? null : $('uw').value },
  }), 'Kullanıcı oluşturuldu.');
}

// ------------------------------------------------------------------ Güvenlik (firma yöneticisi)
const RESULT = { ok: ['Girdi', 'in'], device_pending: ['Cihaz onay bekliyor', 'adj'], device_rejected: ['Cihaz engelli', 'out'],
  inactive: ['Hesap pasif', 'off'], pending_approval: ['Hesap onay bekliyor', 'adj'] };
const DEV_STATUS = { approved: ['Onaylı', 'in'], pending: ['Onay bekliyor', 'adj'], rejected: ['Engelli', 'out'] };
const mapLink = (e) => `https://www.openstreetmap.org/?mlat=${e.lat}&mlon=${e.lon}#map=16/${e.lat}/${e.lon}`;
function placeText(e) {
  if (e.location_source === 'gps') return `📍 ${e.lat}, ${e.lon}${e.accuracy_m != null ? ` (±${fmtN(e.accuracy_m)} m${e.accuracy_m > ACC_BAD ? ', çok belirsiz' : e.accuracy_m > ACC_OK ? ', yaklaşık' : ''})` : ''}`;
  if (e.location_source === 'manual') return `✍ Elle: ${e.location_note}`;
  return 'Konum yok';
}

async function loginsView(userId) {
  loading('Giriş kayıtları', { back: true });
  const rows = (await rpc('admin_list_login_events', { p_user_id: userId || null, p_limit: 300 })) || [];
  shell('Giriş kayıtları', `
    ${userId && rows[0] ? `<div class="hello"><b>${esc(rows[0].full_name)}</b><div class="muted small">Yalnızca bu kişinin girişleri</div></div>` : ''}
    <div class="list">${rows.length ? rows.map((e) => {
      const [rt, rc] = RESULT[e.result] || [e.result, 'off'];
      return `<div class="item" style="align-items:flex-start"><div class="m">
        <b>${esc(e.full_name)} <span class="badge ${rc}">${esc(rt)}</span></b>
        <small>${fmtT(e.created_at)} · ${esc(e.label || '')}${e.platform === 'windows' ? '' : ''}</small>
        <small>IP: ${esc(e.ip || '—')}</small>
        <small>${e.location_source === 'gps' ? `<a href="${mapLink(e)}" target="_blank" rel="noopener">${esc(placeText(e))}</a>` : esc(placeText(e))}</small>
      </div></div>`;
    }).join('') : '<div class="item muted">Henüz giriş kaydı yok.</div>'}</div>
    <p class="muted small">Son 300 giriş. Kayıtlar 180 gün saklanır. Harita bağlantısı yalnızca siz tıklarsanız OpenStreetMap'te açılır.</p>`, { back: true });
}

async function devicesView(userId) {
  loading('Cihazlar', { back: true });
  const rows = (await rpc('admin_list_devices', { p_user_id: userId || null })) || [];
  shell('Cihazlar', `
    <div class="list">${rows.length ? rows.map((d) => {
      const [st, sc] = DEV_STATUS[d.status] || [d.status, 'off'];
      return `<div class="item" style="align-items:flex-start;flex-wrap:wrap"><div class="m">
          <b>${esc(d.full_name)} <span class="badge ${sc}">${st}</span></b>
          <small>${d.platform === 'windows' ? '💻' : '📱'} ${esc(d.label || 'Cihaz')} · kod ${esc(d.device_id.slice(0, 6).toUpperCase())}</small>
          <small>İlk: ${fmtT(d.first_seen_at)} · Son: ${fmtT(d.last_seen_at)}</small>${d.last_ip ? `<small>Son IP: ${esc(d.last_ip)}</small>` : ''}</div>
        <div class="actions" style="width:100%;margin-top:6px">
          ${d.status !== 'approved' ? `<button class="btn in sm" data-dev="${d.id}" data-st="approved">Onayla</button>` : ''}
          ${d.status !== 'rejected' ? `<button class="btn out sm" data-dev="${d.id}" data-st="rejected">Engelle</button>` : ''}
          <button class="btn ghost sm" data-dev="${d.id}" data-st="removed">Kaldır</button>
        </div></div>`;
    }).join('') : '<div class="item muted">Kayıtlı cihaz yok.</div>'}</div>
    <p class="muted small">"Kaldır": cihaz listeden silinir; o cihazdan yeniden girilirse yeni cihaz sayılır. Kaybolan telefonu "Engelle" ile kapatın.</p>`, { back: true });
  $app.querySelectorAll('[data-dev]').forEach((b) => b.onclick = async () => {
    b.disabled = true;
    try {
      await rpc('admin_set_device_status', { p_device: b.dataset.dev, p_status: b.dataset.st });
      toast({ approved: 'Cihaz onaylandı.', rejected: 'Cihaz engellendi.', removed: 'Cihaz kaldırıldı.' }[b.dataset.st]);
      devicesView(userId);
    } catch (err) { toast(err.message); b.disabled = false; }
  });
}

async function securityView() {
  loading('Güvenlik', { back: true });
  const s = (await api('/rest/v1/firm_settings?select=device_approval,location_required&limit=1'))?.[0] || {};
  shell('Güvenlik', `
    <div id="sm"></div>
    <div class="card">
      <label style="display:flex;gap:12px;align-items:flex-start"><input type="checkbox" id="da" ${s.device_approval ? 'checked' : ''} style="width:22px;height:22px;flex:none;margin-top:2px">
        <span><b>Yeni cihaz onayı</b><br><span class="muted small">Açıkken bir kişi yeni bir telefon veya bilgisayardan ilk kez girdiğinde, siz onaylayana kadar hiçbir veriyi göremez.
        Şu an kullanılan cihazlar onaylı sayılır. Sizin cihazlarınız her zaman onaylıdır.<br>
        <b>Dikkat:</b> Açmadan önce herkesin masaüstü programını 1.3.0 sürümüne güncellediğinden emin olun; eski sürüm onay açıkken giriş yapamaz.</span></span></label>
    </div>
    <div class="card">
      <label style="display:flex;gap:12px;align-items:flex-start"><input type="checkbox" id="lr" ${s.location_required ? 'checked' : ''} style="width:22px;height:22px;flex:none;margin-top:2px">
        <span><b>Girişte konum iste</b><br><span class="muted small">Girişte konum paylaşılması ya da yerin elle seçilmesi gerekir. Kayıtları "Giriş kayıtları"nda görürsünüz.</span></span></label>
    </div>
    <button class="btn" id="ss">Kaydet</button>`, { back: true });
  document.getElementById('ss').onclick = async (e) => {
    e.target.disabled = true;
    try {
      await rpc('admin_set_security_settings', { p_device_approval: document.getElementById('da').checked, p_location_required: document.getElementById('lr').checked });
      document.getElementById('sm').innerHTML = '<div class="ok">Güvenlik ayarları kaydedildi.</div>';
    } catch (err) { document.getElementById('sm').innerHTML = `<div class="err">${esc(err.message)}</div>`; }
    finally { e.target.disabled = false; }
  };
}

// ------------------------------------------------------------------ Başlangıç
(async () => {
  applyTheme(LS.get('theme'));
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (!CFG.directoryUrl) { $app.innerHTML = '<div class="center err">config.js eksik.</div>'; return; }
  const firmErr = await autoFirm();
  if (firmErr) return loginView({ error: firmErr });
  const oauthErr = await handleOAuthReturn().catch(() => 'Google ile giriş tamamlanamadı.');
  if (oauthErr) return loginView({ error: oauthErr });
  render();
})();
