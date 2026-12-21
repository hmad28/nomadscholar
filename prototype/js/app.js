// Router berbasis hash: bisa di-hosting statis (GitHub Pages / Netlify) tanpa konfigurasi server.
import { load, save } from './store.js';
import { t, setLang, getLang } from './i18n.js';
import { icon } from './icons.js';
import * as V from './views.js';

const state = load();
setLang(state.lang);

const routes = [
  [/^\/$/, V.home],
  [/^\/mulai$/, V.onboarding],
  [/^\/misi$/, V.missions],
  [/^\/misi\/([\w-]+)$/, V.missionDetail],
  [/^\/paspor$/, V.passport],
  [/^\/tim$/, V.teams],
  [/^\/tentang$/, V.about],
  [/^\/pengurus$/, V.admin],
];

const NAV = [
  ['/', 'navHome', 'home'],
  ['/misi', 'navMissions', 'compass'],
  ['/paspor', 'navPassport', 'passport'],
  ['/tim', 'navTeam', 'team'],
  ['/tentang', 'navAbout', 'info'],
];

const app = document.getElementById('app');

function parseHash() {
  const [path, qs = ''] = (location.hash.slice(1) || '/').split('?');
  return { path: path || '/', query: new URLSearchParams(qs) };
}

function renderShell(path) {
  const active = href => (href === '/' ? path === '/' : path.startsWith(href));
  const links = NAV.map(([href, key, ic]) =>
    `<a href="#${href}" ${active(href) ? 'aria-current="page"' : ''}>${icon(ic)}<span>${t(key)}</span></a>`).join('');
  document.getElementById('nav-main').innerHTML = links;
  document.getElementById('nav-bottom').innerHTML = links;
  const langBtn = document.getElementById('lang-btn');
  langBtn.textContent = getLang() === 'id' ? 'EN' : 'ID';
  langBtn.setAttribute('aria-label', t('langSwitchLabel'));
  langBtn.title = t('langSwitch');
  document.getElementById('skip').textContent = t('skip');
  document.getElementById('admin-link').innerHTML = `${icon('chart')} ${t('navAdmin')}`;
  document.getElementById('offline').textContent = t('offline');
}

function render({ keepScroll = false } = {}) {
  const { path, query } = parseHash();
  let params = [];
  const view = routes.find(([re]) => {
    const m = path.match(re);
    if (m) params = m.slice(1);
    return m;
  })?.[1] ?? V.notFound;

  const ctx = { state, params, query, update, go, toast };
  renderShell(path);
  app.innerHTML = view.render(ctx);
  view.bind?.(app, ctx);
  document.title = `${t(view.title)} · NomadScholar`;
  if (!keepScroll) {
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true }); // pembaca layar mulai dari konten baru
  }
}

// Ubah state, simpan, lalu render ulang (kecuali rerender=false untuk perubahan kecil seperti centang).
function update(mutate, rerender = true) {
  mutate(state);
  save(state);
  if (rerender) render({ keepScroll: true });
}

function go(path) {
  if (location.hash === `#${path}`) render();
  else location.hash = path;
}

let toastTimer;
function toast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

document.getElementById('lang-btn').addEventListener('click', () => {
  state.lang = getLang() === 'id' ? 'en' : 'id';
  setLang(state.lang);
  save(state);
  render({ keepScroll: true });
});

const syncOnline = () => { document.body.classList.toggle('is-offline', !navigator.onLine); };
addEventListener('online', syncOnline);
addEventListener('offline', syncOnline);
addEventListener('hashchange', () => render());
syncOnline();
render();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* offline hanya nilai tambah */ });
}
