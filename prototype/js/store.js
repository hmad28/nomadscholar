// State pengguna disimpan di localStorage: tanpa backend, tetap jalan saat offline.
import { MISSIONS, TEAMS, CATEGORIES } from './data.js';

const KEY = 'nomadscholar.v1';

export const RANKS = [
  { min: 0, name: { id: 'Calon Penjelajah', en: 'Rookie Explorer' } },
  { min: 100, name: { id: 'Penjelajah', en: 'Explorer' } },
  { min: 300, name: { id: 'Navigator', en: 'Navigator' } },
  { min: 550, name: { id: 'Duta Global', en: 'Global Ambassador' } },
];

export const defaultState = () => ({
  profile: null, // { name, school, city, interests: [] }
  lang: 'id',
  done: {},      // missionId -> tanggal ISO selesai
  steps: {},     // missionId -> [indeks langkah yang dicentang]
  checklist: {}, // checklistId -> true
  team: null,
});

export function load(storage = globalThis.localStorage) {
  try {
    const saved = JSON.parse(storage.getItem(KEY));
    return saved && typeof saved === 'object' ? { ...defaultState(), ...saved } : defaultState();
  } catch {
    return defaultState(); // data rusak: mulai baru, jangan bikin aplikasi crash
  }
}

export function save(state, storage = globalThis.localStorage) {
  try {
    storage.setItem(KEY, JSON.stringify(state));
  } catch {
    // mode privat / storage penuh: progres tetap ada di memori selama sesi
  }
}

export const totalPoints = (done, missions = MISSIONS) =>
  missions.reduce((sum, m) => sum + (done[m.id] ? m.points : 0), 0);

export const rankFor = points => RANKS.filter(r => points >= r.min).at(-1);

export const nextRank = points => RANKS.find(r => r.min > points) ?? null;

export function categoryProgress(done, missions = MISSIONS) {
  return Object.fromEntries(CATEGORIES.map(cat => {
    const list = missions.filter(m => m.cat === cat);
    return [cat, { done: list.filter(m => done[m.id]).length, total: list.length }];
  }));
}

export function teamRanking(state, teams = TEAMS) {
  const mine = totalPoints(state.done);
  return teams
    .map(t => ({ ...t, points: t.base + (state.team === t.id ? mine : 0), members: t.members + (state.team === t.id ? 1 : 0) }))
    .sort((a, b) => b.points - a.points);
}

export const allStepsDone = (state, mission) =>
  (state.steps[mission.id]?.length ?? 0) >= mission.steps.id.length;

export function toggleStep(state, missionId, index) {
  const list = new Set(state.steps[missionId] ?? []);
  list.has(index) ? list.delete(index) : list.add(index);
  state.steps[missionId] = [...list].sort((a, b) => a - b);
}

export function completeMission(state, mission, date = new Date()) {
  if (state.done[mission.id] || !allStepsDone(state, mission)) return false;
  state.done[mission.id] = date.toISOString();
  return true;
}

// Biaya hidup bulanan dalam Rupiah. style: 0.8 hemat, 1 normal, 1.3 nyaman.
export function livingCost(dest, style = 1, months = 1, stipendIdr = 0) {
  const monthlyLocal = Object.values(dest.cost).reduce((a, b) => a + b, 0) * style;
  const monthlyIdr = Math.round(monthlyLocal * dest.rate);
  const total = monthlyIdr * months;
  return { monthlyLocal: Math.round(monthlyLocal), monthlyIdr, total, gap: stipendIdr * months - total };
}
