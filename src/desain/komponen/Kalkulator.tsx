import { useId, useState } from 'react';
import type { Country } from '../../types';
import { LIFESTYLE_MULTIPLIERS, livingCost } from '../../utils/cost';
import { formatRupiah } from '../../utils/format';
import { useBahasa } from '../bahasa';
import { BIAYA } from '../data/biaya';

type Gaya = keyof typeof LIFESTYLE_MULTIPLIERS;
const GAYA: [Gaya, string][] = [
  ['budget', 'Hemat'],
  ['normal', 'Biasa'],
  ['comfortable', 'Nyaman'],
];
const WARNA = ['#FF5A4A', '#7C4DFF', '#12A583'];
const MAKS_SAKU = 1_000_000_000;

/**
 * Kalkulator biaya hidup. Rumusnya livingCost() dari src/utils/cost.ts, dipakai ulang dari kalkulator pertama tim.
 * `kode` mengunci negaranya (tab Biaya hidup); tanpa `kode`, negaranya bisa dipilih.
 */
export function Kalkulator({ kode }: { kode?: string }) {
  const { tr, bahasa, locale } = useBahasa();
  const id = useId();
  const [pilihan, setPilihan] = useState('JP');
  const [gaya, setGaya] = useState<Gaya>('normal');
  const [bulan, setBulan] = useState(12);
  const [saku, setSaku] = useState(0);
  const [asrama, setAsrama] = useState(false);

  const n = BIAYA.find((x) => x.c === (kode ?? pilihan));
  if (!n) return null;

  const gratis = n.asrama && asrama;
  const [a = 0, b = 0, c = 0] = n.rincian.map((r, i) => (gratis && i === 0 ? 0 : r.rupiah));
  // livingCost hanya membaca kurs dan biaya bulanan. Angkanya sudah rupiah, jadi kursnya 1.
  const negara = { exchangeRateToIDR: 1, monthlyCost: { accommodation: a, food: b, transport: c } } as Country;
  const hasil = livingCost(negara, LIFESTYLE_MULTIPLIERS[gaya], bulan, saku);
  const isi = [hasil.breakdownLocal.accommodation, hasil.breakdownLocal.food, hasil.breakdownLocal.transport];
  const rp = (x: number) => formatRupiah(Math.round(x / 1000) * 1000, bahasa);
  const kurang = hasil.gap < 0;

  return (
    <div className="kalk">
      <div className="kalk-isian">
        {!kode && (
          <div className="isian">
            <label htmlFor={`${id}n`}>{tr('Negara tujuan')}</label>
            <select
              id={`${id}n`}
              value={pilihan}
              onChange={(e) => {
                const lain = BIAYA.find((x) => x.c === e.target.value);
                if (saku === n.saku) setSaku(lain?.saku ?? 0);
                setPilihan(e.target.value);
                setAsrama(false);
              }}
            >
              {BIAYA.map((x) => (
                <option key={x.c} value={x.c}>
                  {tr(x.nama)}, {tr(x.kota)}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="isian" role="group" aria-labelledby={`${id}g`}>
          <span id={`${id}g`}>{tr('Gaya hidup')}</span>
          <div className="pilih3">
            {GAYA.map(([k, t]) => (
              <button key={k} type="button" aria-pressed={gaya === k} onClick={() => setGaya(k)}>
                {tr(t)}
              </button>
            ))}
          </div>
        </div>
        <div className="isian">
          <label htmlFor={`${id}b`}>
            {tr('Lama tinggal')}: {tr('{n} bulan', { n: bulan })}
          </label>
          <input
            id={`${id}b`}
            type="range"
            min={1}
            max={24}
            value={bulan}
            onChange={(e) => setBulan(Number(e.target.value))}
          />
        </div>
        <div className="isian">
          <label htmlFor={`${id}s`}>{tr('Uang yang kamu dapat tiap bulan (rupiah)')}</label>
          <input
            id={`${id}s`}
            type="text"
            inputMode="numeric"
            placeholder="0"
            value={saku ? saku.toLocaleString(locale) : ''}
            onChange={(e) => setSaku(Math.min(MAKS_SAKU, Number(e.target.value.replace(/\D/g, ''))))}
          />
          {n.saku > 0 ? (
            <button type="button" className="taut" onClick={() => setSaku(n.saku)}>
              {tr('Pakai uang saku beasiswanya: {rp}', { rp: rp(n.saku) })}
            </button>
          ) : (
            <p>{tr('Misalnya kiriman orang tua atau uang saku beasiswa.')}</p>
          )}
        </div>
        {n.asrama && (
          <label className="setuju">
            <input type="checkbox" checked={asrama} onChange={() => setAsrama(!asrama)} />
            <span>{tr('Aku dapat asrama gratis dari beasiswa')}</span>
          </label>
        )}
      </div>
      <div className="kalk-hasil" aria-live="polite">
        <div>
          <div>{tr('Biaya hidup per bulan')}</div>
          <div className="angka-besar">{rp(hasil.monthlyIdr)}</div>
        </div>
        {n.rincian.length > 1 && (
          <ul>
            {n.rincian.map((r, i) => (
              <li key={r.nama}>
                <span>{tr(r.nama)}</span>
                <b>{rp(isi[i])}</b>
                <i
                  aria-hidden="true"
                  style={{
                    width: `${hasil.monthlyIdr ? (isi[i] / hasil.monthlyIdr) * 100 : 0}%`,
                    background: WARNA[i],
                  }}
                />
              </li>
            ))}
          </ul>
        )}
        <div className="kalk-total">
          <span>{tr('Total {n} bulan', { n: hasil.months })}</span>
          <b>{rp(hasil.total)}</b>
        </div>
        {saku > 0 && (
          <p className={kurang ? 'kalk-kurang' : 'kalk-cukup'}>
            <b>
              {tr(kurang ? 'Kurang {rp} per bulan' : hasil.gap > 0 ? 'Cukup, sisa {rp} per bulan' : 'Pas, tanpa sisa', {
                rp: rp(Math.abs(saku - hasil.monthlyIdr)),
              })}
            </b>
          </p>
        )}
        <p className="kalk-catat">{tr('Ini perkiraan, belum termasuk biaya kuliah, tiket, dan visa.')}</p>
      </div>
    </div>
  );
}
