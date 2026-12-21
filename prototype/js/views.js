// Setiap halaman: { title, render(ctx) -> HTML, bind?(root, ctx) untuk event }.
// ctx = { state, params, query, update(fn), go(path), toast(msg) }
import { MISSIONS, DESTINATIONS, CATEGORIES, LEVELS, TEAMS, CHECKLIST, COMMUNITY, PHRASES } from './data.js';
import { t, L, getLang, setLang, fmtIdr, fmtDate } from './i18n.js';
import {
  totalPoints, rankFor, nextRank, categoryProgress, teamRanking,
  allStepsDone, toggleStep, completeMission, livingCost, defaultState,
} from './store.js';
import { icon } from './icons.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dest = code => DESTINATIONS.find(d => d.code === code);
const catName = cat => t('cat')[cat];
const num = n => n.toLocaleString(getLang() === 'en' ? 'en-US' : 'id-ID');

const levelTag = n => `<span class="level" title="${t('level')}">${'<i class="dot on"></i>'.repeat(n)}${'<i class="dot"></i>'.repeat(3 - n)} ${L(LEVELS[n])}</span>`;

function missionCard(m, state) {
  const done = Boolean(state.done[m.id]);
  const rec = !done && state.profile?.interests?.includes(m.cat);
  return `
    <a class="mission-card cat-${m.cat}${done ? ' is-done' : ''}" href="#/misi/${m.id}">
      <div class="mc-top">
        <span class="chip chip-${m.cat}">${catName(m.cat)}</span>
        ${m.dest ? `<span class="dest-tag">${icon('pin')} ${L(dest(m.dest).name)}</span>` : ''}
      </div>
      <h3>${L(m.title)}</h3>
      <p>${L(m.goal)}</p>
      <div class="meta">
        ${levelTag(m.level)}
        <span>${icon('clock')} ${m.minutes} ${t('minutes')}</span>
        <span class="pts">${icon('star')} ${m.points} ${t('pts')}</span>
      </div>
      ${done ? `<span class="done-stamp" aria-label="${t('completed')}">${t('completed')}</span>` : ''}
      ${rec ? `<span class="rec">${icon('star')} ${t('recommended')}</span>` : ''}
    </a>`;
}

function stampHtml(m, date) {
  return `
    <div class="stamp stamp-${m.cat}" style="--tilt:${(m.points % 13) - 6}deg">
      <span class="stamp-ring">
        <small>${catName(m.cat)}</small>
        <strong>${m.stamp}</strong>
        <small>${date ? fmtDate(date) : ''}</small>
      </span>
    </div>`;
}

// ---------- Beranda ----------
let phraseOffset = 0;
const dayIndex = () => Math.floor(Date.now() / 86400000);

function phraseCard() {
  const p = PHRASES[(dayIndex() + phraseOffset) % PHRASES.length];
  return `
    <p class="phrase-lang">${icon('globe')} ${L(p.lang)}</p>
    <p class="phrase-text" lang="${p.lang.en === 'Indonesian' ? 'id' : 'und'}">${esc(p.text)}</p>
    <p class="phrase-say"><span>${t('phraseSay')}:</span> ${esc(p.say)}</p>
    <p class="phrase-mean">${L(p.mean)}</p>`;
}

function routeMap() {
  const origin = { x: 470, y: 215 };
  const spots = { JP: { x: 548, y: 108 }, KR: { x: 506, y: 98 }, DE: { x: 300, y: 78 }, AU: { x: 535, y: 272 } };
  const routes = Object.entries(spots).map(([code, p]) => {
    const cx = (origin.x + p.x) / 2;
    const cy = Math.min(origin.y, p.y) - 40;
    return `<path class="route" d="M${origin.x} ${origin.y} Q${cx} ${cy} ${p.x} ${p.y}"/>`;
  }).join('');
  const pins = Object.entries(spots).map(([code, p]) => `
    <a href="#/misi?dest=${code}" class="map-pin" aria-label="${L(dest(code).name)}">
      <circle cx="${p.x}" cy="${p.y}" r="20"/>
      <text x="${p.x}" y="${p.y + 5}" text-anchor="middle">${code}</text>
    </a>`).join('');
  return `
    <svg class="route-map" viewBox="0 0 640 320" role="img" aria-labelledby="map-title">
      <title id="map-title">${t('mapTitle')}</title>
      <defs><pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6"/></pattern></defs>
      <rect class="map-bg" width="640" height="320" rx="20"/>
      <path class="land" d="M250 60c40-20 110-25 150-5s30 60-10 70-120 10-150-15-20-40 10-50z"/>
      <path class="land" d="M430 70c50-20 120-10 140 15s-10 55-60 60-100-10-105-35 0-30 25-40z"/>
      <path class="land" d="M420 200c30-15 80-10 100 5s-20 30-60 30-60-25-40-35z"/>
      <path class="land" d="M480 250c30-10 90-5 100 15s-30 40-70 35-60-40-30-50z"/>
      <rect width="640" height="320" rx="20" fill="url(#dots)" class="map-dots"/>
      ${routes}
      <g class="origin"><circle cx="${origin.x}" cy="${origin.y}" r="9"/><text x="${origin.x - 14}" y="${origin.y + 30}">ID</text></g>
      ${pins}
    </svg>`;
}

export const home = {
  title: 'navHome',
  render({ state }) {
    const p = state.profile;
    const pts = totalPoints(state.done);
    const doneCount = Object.keys(state.done).length;
    return `
      <section class="hero">
        <div class="hero-copy">
          <p class="kicker">${t('heroKicker')}</p>
          ${p ? `<p class="welcome">${t('welcomeBack')}, <strong>${esc(p.name)}</strong> · ${pts} ${t('pts')} · ${doneCount}/${MISSIONS.length}</p>` : ''}
          <h1>${t('heroTitle')}</h1>
          <p class="lead">${t('heroText')}</p>
          <div class="actions">
            <a class="btn btn-primary" href="${p ? '#/misi' : '#/mulai'}">${p ? t('ctaContinue') : t('ctaStart')} ${icon('arrow')}</a>
            ${p ? `<a class="btn btn-ghost" href="#/paspor">${t('navPassport')}</a>` : `<a class="btn btn-ghost" href="#/misi">${t('ctaMissions')}</a>`}
          </div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="mock-passport">
            <span class="mp-emblem">${icon('globe')}</span>
            <span class="mp-title">NomadScholar</span>
            <span class="mp-sub">EXPLORER PASSPORT</span>
          </div>
          ${stampHtml(MISSIONS[4])}${stampHtml(MISSIONS[1])}${stampHtml(MISSIONS[8])}
        </div>
      </section>

      <section class="grid-2">
        <div class="card map-card">
          <h2>${icon('pin')} ${t('mapTitle')}</h2>
          <p class="muted">${t('mapText')}</p>
          ${routeMap()}
          <div class="dest-row">
            ${DESTINATIONS.map(d => `<a class="dest-chip" href="#/misi?dest=${d.code}"><b>${d.code}</b> ${L(d.name)}</a>`).join('')}
          </div>
        </div>
        <div class="card phrase-card">
          <h2>${icon('globe')} ${t('phraseTitle')}</h2>
          <div id="phrase" aria-live="polite">${phraseCard()}</div>
          <button class="btn btn-ghost btn-sm" type="button" data-next-phrase>${icon('refresh')} ${t('phraseNext')}</button>
        </div>
      </section>

      <section>
        <h2 class="section-title">${t('problemsTitle')}</h2>
        <div class="grid-3">
          ${[['p1', 'compass', 'technology'], ['p2', 'globe', 'language'], ['p3', 'team', 'leadership']].map(([k, ic, cat]) => `
            <article class="card problem cat-${cat}">
              <span class="problem-icon">${icon(ic)}</span>
              <h3>${t(k + 't')}</h3>
              <p>${t(k + 's')}</p>
            </article>`).join('')}
        </div>
      </section>

      <section>
        <h2 class="section-title">${t('journeyTitle')}</h2>
        <ol class="journey">
          ${['j1', 'j2', 'j3', 'j4', 'j5'].map((k, i) => `<li><span>${i + 1}</span>${t(k)}</li>`).join('')}
        </ol>
      </section>`;
  },
  bind(root) {
    root.querySelector('[data-next-phrase]').addEventListener('click', () => {
      phraseOffset += 1;
      root.querySelector('#phrase').innerHTML = phraseCard();
    });
  },
};

// ---------- Onboarding (Masuk) ----------
export const onboarding = {
  title: 'onbTitle',
  render({ state }) {
    const p = state.profile ?? {};
    const interests = p.interests ?? [];
    return `
      <section class="narrow">
        <div class="card form-card">
          <h1>${t('onbTitle')}</h1>
          <p class="muted">${t('onbText')}</p>
          <form id="onb" novalidate>
            <label>${t('fName')}<input name="name" required maxlength="30" autocomplete="nickname" value="${esc(p.name)}"></label>
            <label>${t('fSchool')}<input name="school" required maxlength="60" autocomplete="organization" value="${esc(p.school)}"></label>
            <label>${t('fCity')}<input name="city" maxlength="40" value="${esc(p.city)}"></label>
            <fieldset>
              <legend>${t('fLang')}</legend>
              <div class="seg">
                <label><input type="radio" name="lang" value="id" ${state.lang === 'id' ? 'checked' : ''}> Bahasa Indonesia</label>
                <label><input type="radio" name="lang" value="en" ${state.lang === 'en' ? 'checked' : ''}> English</label>
              </div>
            </fieldset>
            <fieldset>
              <legend>${t('fInterests')}</legend>
              <div class="seg">
                ${CATEGORIES.map(c => `<label class="chip-check chip-${c}"><input type="checkbox" name="interests" value="${c}" ${interests.includes(c) ? 'checked' : ''}> ${catName(c)}</label>`).join('')}
              </div>
            </fieldset>
            <p class="form-error" role="alert" hidden>${t('fRequired')}</p>
            <button class="btn btn-primary btn-block" type="submit">${t('fSubmit')} ${icon('arrow')}</button>
          </form>
        </div>
      </section>`;
  },
  bind(root, ctx) {
    const form = root.querySelector('#onb');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name').trim();
      const school = data.get('school').trim();
      const interests = data.getAll('interests');
      if (!name || !school || !interests.length) {
        form.querySelector('.form-error').hidden = false;
        form.querySelector(!name ? '[name=name]' : !school ? '[name=school]' : '[name=interests]').focus();
        return;
      }
      ctx.update(s => {
        s.profile = { name, school, city: data.get('city').trim(), interests };
        s.lang = data.get('lang');
        setLang(s.lang);
      }, false);
      ctx.go(ctx.query.get('next') ?? '/misi');
    });
  },
};

// ---------- Daftar Misi ----------
const filters = { q: '', cat: 'all', level: 'all', dest: 'all' };

function filtered(state) {
  const q = filters.q.trim().toLowerCase();
  const list = MISSIONS.filter(m =>
    (filters.cat === 'all' || m.cat === filters.cat) &&
    (filters.level === 'all' || m.level === Number(filters.level)) &&
    (filters.dest === 'all' || m.dest === filters.dest) &&
    (!q || [m.title.id, m.title.en, m.goal.id, m.goal.en].some(s => s.toLowerCase().includes(q))));
  // Misi sesuai minat dan belum selesai tampil lebih dulu.
  const score = m => (state.done[m.id] ? 2 : state.profile?.interests?.includes(m.cat) ? 0 : 1);
  return list.sort((a, b) => score(a) - score(b));
}

function gridHtml(state) {
  const list = filtered(state);
  return list.length
    ? list.map(m => missionCard(m, state)).join('')
    : `<div class="empty"><p>${t('noResults')}</p><button class="btn btn-ghost btn-sm" type="button" data-reset>${t('reset')}</button></div>`;
}

export const missions = {
  title: 'missionsTitle',
  render({ state, query }) {
    if (query.has('dest')) Object.assign(filters, { q: '', cat: 'all', level: 'all', dest: query.get('dest') });
    return `
      <header class="page-head">
        <h1>${t('missionsTitle')}</h1>
        <p class="muted">${t('missionsText')}</p>
      </header>
      <div class="toolbar card">
        <label class="search">${icon('search')}<span class="sr-only">${t('search')}</span>
          <input type="search" id="q" placeholder="${t('search')}" value="${esc(filters.q)}">
        </label>
        <div class="chips" role="group" aria-label="Kategori">
          ${['all', ...CATEGORIES].map(c => `<button type="button" class="chip-btn ${c !== 'all' ? 'chip-' + c : ''}" data-cat="${c}" aria-pressed="${filters.cat === c}">${c === 'all' ? t('all') : catName(c)}</button>`).join('')}
        </div>
        <div class="selects">
          <label><span class="sr-only">${t('level')}</span>
            <select id="level">
              <option value="all">${t('level')}: ${t('all')}</option>
              ${Object.keys(LEVELS).map(n => `<option value="${n}" ${filters.level === n ? 'selected' : ''}>${L(LEVELS[n])}</option>`).join('')}
            </select>
          </label>
          <label><span class="sr-only">${t('destination')}</span>
            <select id="dest">
              <option value="all">${t('anyDest')}</option>
              ${DESTINATIONS.map(d => `<option value="${d.code}" ${filters.dest === d.code ? 'selected' : ''}>${L(d.name)}</option>`).join('')}
            </select>
          </label>
        </div>
      </div>
      <p class="result-count muted" aria-live="polite">${t('resultCount')(filtered(state).length)}</p>
      <div class="mission-grid" id="grid">${gridHtml(state)}</div>`;
  },
  bind(root, { state }) {
    const refresh = () => {
      root.querySelector('#grid').innerHTML = gridHtml(state);
      root.querySelector('.result-count').textContent = t('resultCount')(filtered(state).length);
      root.querySelectorAll('[data-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === filters.cat));
    };
    root.querySelector('#q').addEventListener('input', e => { filters.q = e.target.value; refresh(); });
    root.querySelector('#level').addEventListener('change', e => { filters.level = e.target.value; refresh(); });
    root.querySelector('#dest').addEventListener('change', e => { filters.dest = e.target.value; refresh(); });
    root.addEventListener('click', e => {
      const cat = e.target.closest('[data-cat]');
      if (cat) { filters.cat = cat.dataset.cat; refresh(); }
      if (e.target.closest('[data-reset]')) {
        Object.assign(filters, { q: '', cat: 'all', level: 'all', dest: 'all' });
        root.querySelector('#q').value = '';
        root.querySelector('#level').value = 'all';
        root.querySelector('#dest').value = 'all';
        refresh();
      }
    });
  },
};

// ---------- Detail Misi ----------
function budgetTool(m) {
  const opts = DESTINATIONS.map(d => `<option value="${d.code}" ${d.code === m.dest ? 'selected' : ''}>${L(d.name)} (${d.city})</option>`).join('');
  return `
    <section class="card tool" id="budget">
      <h2>${t('budgetTitle')}</h2>
      <div class="tool-grid">
        <label>${t('destination')}<select name="dest">${opts}</select></label>
        <label>${t('style')}
          <select name="style">
            <option value="0.8">${t('styleLow')}</option>
            <option value="1" selected>${t('styleMid')}</option>
            <option value="1.3">${t('styleHigh')}</option>
          </select>
        </label>
        <label>${t('months')}<input name="months" type="number" min="1" max="24" value="6" inputmode="numeric"></label>
        <label>${t('stipend')}<input name="stipend" type="number" min="0" step="500000" value="10000000" inputmode="numeric"></label>
      </div>
      <div id="budget-out" aria-live="polite"></div>
      <p class="fine">${t('sampleData')}</p>
    </section>`;
}

function budgetResult(root) {
  const f = name => root.querySelector(`#budget [name=${name}]`).value;
  const d = dest(f('dest'));
  const months = Math.min(24, Math.max(1, Number(f('months')) || 1));
  const stipend = Math.max(0, Number(f('stipend')) || 0);
  const style = Number(f('style'));
  const r = livingCost(d, style, months, stipend);
  const parts = Object.entries(d.cost).map(([k, v]) => {
    const idr = Math.round(v * style * d.rate);
    return `<li><span>${t(k)}</span><b>${fmtIdr(idr)}</b><i style="width:${Math.round((idr / r.monthlyIdr) * 100)}%"></i></li>`;
  }).join('');
  root.querySelector('#budget-out').innerHTML = `
    <ul class="breakdown">${parts}</ul>
    <div class="totals">
      <div><small>${t('perMonth')}</small><strong>${fmtIdr(r.monthlyIdr)}</strong><small>≈ ${num(r.monthlyLocal)} ${d.currency}</small></div>
      <div><small>${t('total')} (${months})</small><strong>${fmtIdr(r.total)}</strong></div>
      <div class="${r.gap >= 0 ? 'ok' : 'warn'}"><small>${r.gap >= 0 ? t('surplus') : t('deficit')}</small><strong>${fmtIdr(Math.abs(r.gap))}</strong></div>
    </div>
    <p class="fine">${t('scholarshipsLabel')}: ${d.scholarships.join(', ')}</p>`;
}

function etiquetteTool(m) {
  const active = m.dest ?? DESTINATIONS[0].code;
  return `
    <section class="card tool" id="etiquette">
      <h2>${t('etiquetteTitle')}</h2>
      <div class="tabs" role="tablist">
        ${DESTINATIONS.map(d => `<button type="button" role="tab" data-tab="${d.code}" aria-selected="${d.code === active}">${L(d.name)}</button>`).join('')}
      </div>
      ${DESTINATIONS.map(d => `
        <ul class="etiquette-list" role="tabpanel" data-panel="${d.code}" ${d.code === active ? '' : 'hidden'}>
          ${d.etiquette.map((e, i) => `<li><span>${i + 1}</span>${L(e)}</li>`).join('')}
        </ul>`).join('')}
    </section>`;
}

function phrasesTool() {
  return `
    <section class="card tool">
      <h2>${t('phrasesTitle')}</h2>
      <div class="phrase-grid">
        ${DESTINATIONS.map(d => `
          <div class="phrase-mini">
            <small>${L(d.name)}</small>
            <strong>${esc(d.phrase.text)}</strong>
            <em>${esc(d.phrase.say)}</em>
            <span>${L(d.phrase.mean)}</span>
          </div>`).join('')}
      </div>
    </section>`;
}

const TOOLS = { budget: budgetTool, etiquette: etiquetteTool, phrases: phrasesTool };

export const missionDetail = {
  title: 'navMissions',
  render({ state, params }) {
    const m = MISSIONS.find(x => x.id === params[0]);
    if (!m) return notFound.render();
    const checked = new Set(state.steps[m.id] ?? []);
    const done = state.done[m.id];
    const next = MISSIONS.find(x => !state.done[x.id] && x.id !== m.id && x.cat === m.cat) ?? MISSIONS.find(x => !state.done[x.id] && x.id !== m.id);
    const action = done
      ? `<div class="done-box">${stampHtml(m, done)}<p>${t('doneOn')} <b>${fmtDate(done)}</b></p></div>`
      : state.profile
        ? `<button class="btn btn-primary btn-block" type="button" data-complete ${allStepsDone(state, m) ? '' : 'disabled'}>${icon('check')} ${t('markDone')}</button>`
        : `<p class="notice">${t('needProfile')}</p><a class="btn btn-primary btn-block" href="#/mulai?next=/misi/${m.id}">${t('ctaStart')}</a>`;
    return `
      <a class="back" href="#/misi">${icon('back')} ${t('back')}</a>
      <article class="detail cat-${m.cat}">
        <header class="detail-head">
          <div class="mc-top">
            <span class="chip chip-${m.cat}">${catName(m.cat)}</span>
            ${m.dest ? `<span class="dest-tag">${icon('pin')} ${L(dest(m.dest).name)}</span>` : ''}
          </div>
          <h1>${L(m.title)}</h1>
          <div class="meta">
            ${levelTag(m.level)}
            <span>${icon('clock')} ${m.minutes} ${t('minutes')}</span>
            <span class="pts">${icon('star')} ${m.points} ${t('pts')}</span>
          </div>
        </header>
        <div class="detail-body">
          <div class="detail-main">
            <section class="card">
              <h2>${t('goal')}</h2>
              <p>${L(m.goal)}</p>
            </section>
            <section class="card">
              <h2>${t('steps')}</h2>
              <p class="fine">${t('stepsHint')}</p>
              <ol class="steps">
                ${L(m.steps).map((s, i) => `
                  <li><label><input type="checkbox" data-step="${i}" ${checked.has(i) || done ? 'checked' : ''} ${done ? 'disabled' : ''}><span>${s}</span></label></li>`).join('')}
              </ol>
            </section>
            ${m.tool ? TOOLS[m.tool](m) : ''}
          </div>
          <aside class="detail-side">
            <div class="card sticky">
              ${action}
              ${next ? `<a class="next-link" href="#/misi/${next.id}"><small>${t('nextMission')}</small><span>${L(next.title)}</span>${icon('arrow')}</a>` : ''}
            </div>
          </aside>
        </div>
      </article>`;
  },
  bind(root, ctx) {
    const m = MISSIONS.find(x => x.id === ctx.params[0]);
    if (!m) return;
    const btn = root.querySelector('[data-complete]');
    root.querySelectorAll('[data-step]').forEach(box => box.addEventListener('change', () => {
      ctx.update(s => toggleStep(s, m.id, Number(box.dataset.step)), false);
      if (btn) btn.disabled = !allStepsDone(ctx.state, m);
    }));
    btn?.addEventListener('click', () => {
      let ok = false;
      ctx.update(s => { ok = completeMission(s, m); });
      if (ok) {
        ctx.toast(t('stampEarned')(m.points));
        document.querySelector('.done-box .stamp')?.classList.add('stamp-in');
      }
    });
    if (root.querySelector('#budget')) {
      root.querySelector('#budget').addEventListener('input', () => budgetResult(root));
      budgetResult(root);
    }
    root.querySelectorAll('[data-tab]').forEach(tab => tab.addEventListener('click', () => {
      root.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b === tab));
      root.querySelectorAll('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
    }));
  },
};

// ---------- Paspor Saya ----------
export const passport = {
  title: 'passportTitle',
  render({ state }) {
    if (!state.profile) {
      return `<section class="narrow"><div class="card empty"><h1>${t('passportTitle')}</h1><p>${t('needProfile')}</p><a class="btn btn-primary" href="#/mulai?next=/paspor">${t('ctaStart')}</a></div></section>`;
    }
    const p = state.profile;
    const pts = totalPoints(state.done);
    const rank = rankFor(pts);
    const nxt = nextRank(pts);
    const progress = categoryProgress(state.done);
    const team = TEAMS.find(x => x.id === state.team);
    const checks = CHECKLIST.filter(c => state.checklist[c.id]).length;
    return `
      <header class="page-head"><h1>${t('passportTitle')}</h1></header>
      <div class="passport-layout">
        <section class="passport-cover">
          <div class="pc-head"><span>${icon('globe')}</span><div><small>YEN · ${t('passportOf')}</small><strong>NomadScholar</strong></div></div>
          <div class="pc-body">
            <div class="avatar" aria-hidden="true">${esc(p.name.charAt(0).toUpperCase())}</div>
            <dl>
              <div><dt>${t('fName')}</dt><dd>${esc(p.name)}</dd></div>
              <div><dt>${t('fSchool')}</dt><dd>${esc(p.school)}</dd></div>
              ${p.city ? `<div><dt>${t('fCity')}</dt><dd>${esc(p.city)}</dd></div>` : ''}
              <div><dt>${t('team')}</dt><dd>${team ? esc(team.name) : `<a href="#/tim">${t('noTeam')}</a>`}</dd></div>
            </dl>
          </div>
          <div class="pc-stats">
            <div><small>${t('points')}</small><strong>${pts}</strong></div>
            <div><small>${t('rank')}</small><strong>${L(rank.name)}</strong></div>
          </div>
          <div class="rank-bar" role="progressbar" aria-valuemin="${rank.min}" aria-valuemax="${nxt?.min ?? pts}" aria-valuenow="${pts}" aria-label="${t('rank')}">
            <i style="width:${nxt ? Math.round(((pts - rank.min) / (nxt.min - rank.min)) * 100) : 100}%"></i>
          </div>
          <p class="fine">${nxt ? t('toNext')(nxt.min - pts, L(nxt.name)) : t('maxRank')}</p>
          <p class="mrz" aria-hidden="true">${esc(`P<YEN${p.name.toUpperCase().replace(/[^A-Z]/g, '').padEnd(12, '<')}${String(pts).padStart(4, '0')}<<`)}</p>
        </section>

        <section class="card">
          <h2>${t('progressByCat')}</h2>
          <ul class="cat-progress">
            ${CATEGORIES.map(c => {
              const { done, total } = progress[c];
              return `<li class="cat-${c}"><div><span>${catName(c)}</span><b>${done}/${total}</b></div>
                <div class="bar" role="progressbar" aria-label="${catName(c)}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><i style="width:${(done / total) * 100}%"></i></div></li>`;
            }).join('')}
          </ul>
          <h2>${t('checklistTitle')} <small class="muted" id="check-count">${checks}/${CHECKLIST.length}</small></h2>
          <ul class="checklist">
            ${CHECKLIST.map(c => `<li><label><input type="checkbox" data-check="${c.id}" ${state.checklist[c.id] ? 'checked' : ''}><span>${L(c.label)}</span></label></li>`).join('')}
          </ul>
        </section>
      </div>

      <section class="card stamps-card">
        <h2>${t('stamps')} <small class="muted">${Object.keys(state.done).length}/${MISSIONS.length}</small></h2>
        <div class="stamp-grid">
          ${MISSIONS.map(m => state.done[m.id]
            ? `<a href="#/misi/${m.id}" aria-label="${L(m.title)}">${stampHtml(m, state.done[m.id])}</a>`
            : `<a href="#/misi/${m.id}" class="stamp-empty"><span>${m.stamp}</span><small>${t('emptyStamp')}</small></a>`).join('')}
        </div>
      </section>
      <p class="center"><button class="btn btn-link" type="button" data-clear>${t('clearData')}</button></p>`;
  },
  bind(root, ctx) {
    root.querySelectorAll('[data-check]').forEach(box => box.addEventListener('change', () => {
      ctx.update(s => { s.checklist[box.dataset.check] = box.checked; }, false);
      root.querySelector('#check-count').textContent = `${CHECKLIST.filter(c => ctx.state.checklist[c.id]).length}/${CHECKLIST.length}`;
    }));
    root.querySelector('[data-clear]')?.addEventListener('click', () => {
      if (!confirm(t('confirmClear'))) return;
      ctx.update(s => Object.assign(s, defaultState(), { lang: s.lang }), false);
      ctx.go('/');
    });
  },
};

// ---------- Papan Tim ----------
export const teams = {
  title: 'teamTitle',
  render({ state }) {
    const ranking = teamRanking(state);
    const max = ranking[0].points;
    return `
      <header class="page-head">
        <h1>${t('teamTitle')}</h1>
        <p class="muted">${t('teamText')}</p>
      </header>
      <ol class="board">
        ${ranking.map((tm, i) => {
          const mine = state.team === tm.id;
          return `
          <li class="board-row${mine ? ' is-mine' : ''}">
            <span class="pos pos-${i + 1}">${i + 1}</span>
            <div class="board-info">
              <h3>${esc(tm.name)} ${mine ? `<span class="chip chip-leadership">${t('yourTeam')}</span>` : ''}</h3>
              <p class="muted">${tm.schools.map(esc).join(' · ')}</p>
              <div class="bar"><i style="width:${(tm.points / max) * 100}%"></i></div>
            </div>
            <div class="board-score"><strong>${num(tm.points)}</strong><small>${t('pts')} · ${tm.members} ${t('members')}</small></div>
            ${state.profile
              ? `<button type="button" class="btn ${mine ? 'btn-ghost' : 'btn-primary'} btn-sm" data-team="${tm.id}">${mine ? t('leave') : t('join')}</button>`
              : ''}
          </li>`;
        }).join('')}
      </ol>
      ${state.profile ? '' : `<p class="notice center">${t('needProfile')} <a href="#/mulai?next=/tim">${t('ctaStart')}</a></p>`}`;
  },
  bind(root, ctx) {
    root.querySelectorAll('[data-team]').forEach(btn => btn.addEventListener('click', () => {
      const id = btn.dataset.team;
      const joining = ctx.state.team !== id;
      ctx.update(s => { s.team = joining ? id : null; });
      if (joining) ctx.toast(t('joined')(TEAMS.find(x => x.id === id).name));
    }));
  },
};

// ---------- Tentang YEN ----------
export const about = {
  title: 'aboutTitle',
  render() {
    return `
      <section class="narrow prose">
        <h1>${t('aboutTitle')}</h1>
        <p class="lead">${t('aboutYen')}</p>
        <p>${t('aboutWhy')}</p>
        <h2>${t('problemsTitle')}</h2>
        <ul class="about-list">
          <li><b>${t('p1t')}</b> → ${t('p1s')}</li>
          <li><b>${t('p2t')}</b> → ${t('p2s')}</li>
          <li><b>${t('p3t')}</b> → ${t('p3s')}</li>
        </ul>
        <h2>${t('themesTitle')}</h2>
        <div class="grid-3">
          <div class="card cat-technology problem"><h3>Technology</h3><p>${t('themeTech')}</p></div>
          <div class="card cat-language problem"><h3>Language</h3><p>${t('themeLang')}</p></div>
          <div class="card cat-leadership problem"><h3>Leadership</h3><p>${t('themeLead')}</p></div>
        </div>
        <h2>${t('privacyTitle')}</h2>
        <p>${t('privacy')}</p>
      </section>`;
  },
};

// ---------- Dashboard Pengurus (nilai tambah) ----------
export const admin = {
  title: 'adminTitle',
  render({ state }) {
    const counts = MISSIONS.map(m => ({ m, n: COMMUNITY.completions[m.id] + (state.done[m.id] ? 1 : 0) })).sort((a, b) => b.n - a.n);
    const totalDone = counts.reduce((s, x) => s + x.n, 0);
    const maxN = counts[0].n;
    const growth = [...TEAMS].sort((a, b) => b.growth - a.growth);
    const maxG = growth[0].growth;
    const stats = [
      ['statMembers', COMMUNITY.members + (state.profile ? 1 : 0)],
      ['statActive', COMMUNITY.activeThisWeek + (Object.keys(state.done).length ? 1 : 0)],
      ['statCompletions', totalDone],
      ['statTeams', TEAMS.length],
    ];
    return `
      <header class="page-head">
        <h1>${t('adminTitle')}</h1>
        <p class="muted">${t('adminText')}</p>
      </header>
      <div class="stats">
        ${stats.map(([k, v]) => `<div class="card stat"><small>${t(k)}</small><strong>${num(v)}</strong></div>`).join('')}
      </div>
      <div class="grid-2">
        <section class="card">
          <h2>${t('popular')}</h2>
          <ul class="hbars">
            ${counts.slice(0, 6).map(({ m, n }) => `<li class="cat-${m.cat}"><span>${L(m.title)}</span><div class="bar"><i style="width:${(n / maxN) * 100}%"></i></div><b>${n}</b></li>`).join('')}
          </ul>
        </section>
        <section class="card">
          <h2>${t('growth')}</h2>
          <ul class="hbars">
            ${growth.map(tm => `<li class="cat-leadership"><span>${esc(tm.name)}</span><div class="bar"><i style="width:${(tm.growth / maxG) * 100}%"></i></div><b>+${tm.growth}</b></li>`).join('')}
          </ul>
        </section>
      </div>`;
  },
};

export const notFound = {
  title: 'notFound',
  render() {
    return `<section class="narrow card empty"><h1>404</h1><p>${t('notFound')}</p><a class="btn btn-primary" href="#/">${t('navHome')}</a></section>`;
  },
};
