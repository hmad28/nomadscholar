// Jalankan: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { MISSIONS, CATEGORIES } from '../js/data.js';
import {
  defaultState, load, save, totalPoints, rankFor, nextRank, categoryProgress,
  teamRanking, toggleStep, allStepsDone, completeMission, livingCost,
} from '../js/store.js';

const memoryStorage = () => {
  const data = {};
  return { getItem: k => data[k] ?? null, setItem: (k, v) => { data[k] = v; } };
};

test('data memenuhi brief: >= 9 misi, 3 kategori, langkah dua bahasa', () => {
  assert.ok(MISSIONS.length >= 9);
  for (const cat of CATEGORIES) assert.ok(MISSIONS.some(m => m.cat === cat), cat);
  for (const m of MISSIONS) assert.equal(m.steps.id.length, m.steps.en.length, m.id);
  assert.equal(new Set(MISSIONS.map(m => m.id)).size, MISSIONS.length, 'id misi unik');
});

test('load/save: round-trip dan tahan data rusak', () => {
  const s = memoryStorage();
  assert.deepEqual(load(s), defaultState());
  const state = { ...defaultState(), team: 'garuda' };
  save(state, s);
  assert.equal(load(s).team, 'garuda');
  s.setItem('nomadscholar.v1', '{rusak');
  assert.deepEqual(load(s), defaultState());
});

test('misi hanya bisa selesai setelah semua langkah dicentang, dan sekali saja', () => {
  const state = defaultState();
  const m = MISSIONS[0];
  assert.equal(completeMission(state, m), false);
  m.steps.id.forEach((_, i) => toggleStep(state, m.id, i));
  assert.ok(allStepsDone(state, m));
  assert.equal(completeMission(state, m), true);
  assert.equal(completeMission(state, m), false);
  assert.equal(totalPoints(state.done), m.points);
  toggleStep(state, m.id, 0);
  assert.equal(allStepsDone(state, m), false, 'centang ulang membatalkan langkah');
});

test('progres kategori dan peringkat', () => {
  const done = { [MISSIONS[0].id]: 'x' };
  assert.deepEqual(categoryProgress(done)[MISSIONS[0].cat].done, 1);
  assert.equal(rankFor(0).min, 0);
  assert.equal(rankFor(100).min, 100);
  assert.equal(nextRank(100).min, 300);
  assert.equal(nextRank(10000), null);
});

test('poin pengguna masuk ke tim yang diikuti', () => {
  const state = { ...defaultState(), team: 'rinjani', done: Object.fromEntries(MISSIONS.map(m => [m.id, 'x'])) };
  const ranking = teamRanking(state);
  const rinjani = ranking.find(t => t.id === 'rinjani');
  assert.equal(rinjani.points, 410 + totalPoints(state.done));
  assert.equal(ranking[0].id, 'rinjani');
  assert.ok(ranking.every((t, i) => i === 0 || ranking[i - 1].points >= t.points));
});

test('kalkulator biaya hidup', () => {
  const d = { rate: 10, cost: { rent: 100, food: 50, transport: 0, other: 50 } };
  const r = livingCost(d, 1, 3, 1500);
  assert.equal(r.monthlyIdr, 2000);
  assert.equal(r.total, 6000);
  assert.equal(r.gap, 4500 - 6000);
});
