/* ===== Daftar aplikasi: ubah/tambah di sini ===== */
const APPS = [
  { id: 'clean', name: 'Cleaning Management', desc: 'Daily task dan laporan kebersihan OB', badge: 'Login Google',
    url: 'https://cleaning-management-one.vercel.app/', shortcut: 'Buka checklist',
    icon: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 5h6M9 14l2 2 4-4' },
  { id: 'asset', name: 'Asset Movement Record', desc: 'Catat perpindahan asset, bisa banyak sekaligus', badge: 'Tanpa login',
    url: 'https://script.google.com/macros/s/AKfycbwXWh0aKBkKHXXQ3lEJY6V88Cdiu2vEFmHqs9uT6ohlzVVvSipb53KqmmEypHOQQrAK/exec', shortcut: 'Catat perpindahan',
    icon: 'M4 8h14m0 0-3-3m3 3-3 3M20 16H6m0 0 3-3m-3 3 3 3' },
  { id: 'atk', name: 'Office Stationery Transaction', desc: 'Catat pemakaian dan stok alat tulis kantor', badge: 'Registrasi manual oleh Admin',
    url: 'https://atk-flow-pro.vercel.app/', shortcut: 'Catat transaksi',
    icon: 'M21 8l-9-5-9 5v8l9 5 9-5V8zM3.3 7.5L12 12.5l8.7-5M12 22V12.5' },
  { id: 'uniform', name: 'Manajemen Seragam Kerja', desc: 'Pengelolaan seragam kerja karyawan', badge: 'Prototype',
    url: 'https://pompous-uniform-flow-track.base44.app', shortcut: '',
    icon: 'M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z' }
];
/* ================================================= */

const svg = (d, s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"></path></svg>`;
const CHEV = 'M9 6l6 6-6 6';
const HOME = 'M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-9z';
const ext = 'target="_blank" rel="noopener noreferrer"';

document.getElementById('apps').innerHTML = APPS.map(a =>
  `<a class="card" data-app="${a.id}" href="${a.url}" ${ext}>
    <span class="ico">${svg(a.icon, 28)}</span>
    <span class="txt"><strong>${a.name}</strong><span class="desc">${a.desc}</span><span class="badge">${a.badge}</span></span>
    <span class="chev">${svg(CHEV, 20)}</span>
    <span class="cta">Buka aplikasi ${svg(CHEV, 18)}</span>
  </a>`).join('');

document.getElementById('chips').innerHTML = APPS.filter(a => a.shortcut).map(a =>
  `<a class="chip" data-app="${a.id}" href="${a.url}" ${ext}>${svg(a.icon, 18)}${a.shortcut}</a>`).join('');

document.getElementById('sideNav').innerHTML =
  `<a class="active" href="#" aria-current="page">${svg(HOME, 20)}Beranda</a>` +
  APPS.map(a => `<a data-app="${a.id}" href="${a.url}" ${ext}>${svg(a.icon, 20)}${a.name}</a>`).join('');

/* Sapaan sesuai waktu, diperbarui otomatis */
function greet() {
  const h = new Date().getHours();
  const g = h >= 4 && h < 11 ? 'Selamat pagi' : h >= 11 && h < 15 ? 'Selamat siang' : h >= 15 && h < 18 ? 'Selamat sore' : 'Selamat malam';
  const el = document.getElementById('greeting');
  if (el.textContent !== g) el.textContent = g;
}
greet();
setInterval(greet, 30000);

/* Tema: otomatis / terang / gelap (pilihan disimpan di browser) */
const btns = document.querySelectorAll('[data-theme-btn]');
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('portal-theme', t); } catch (e) {}
  btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeBtn === t)));
}
btns.forEach(b => b.addEventListener('click', () => applyTheme(b.dataset.themeBtn)));
btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeBtn === document.documentElement.dataset.theme)));
