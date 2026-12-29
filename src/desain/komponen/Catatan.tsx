import { useId } from 'react';
import { useBahasa } from '../bahasa';
import { PERTANYAAN } from '../data/pertanyaan';
import { MAKS_CATATAN, ubah, useRencana } from '../rencana';

/** Kotak tulis untuk satu langkah. Isinya langsung tersimpan setiap kali diketik. */
export function Catatan({ id, fokus = false }: { id: string; fokus?: boolean }) {
  const { tr } = useBahasa();
  const { catatan } = useRencana();
  const kunci = useId();
  const [tanya, contoh] = PERTANYAAN[id];
  const isi = catatan[id] ?? '';
  return (
    <div className="catatan">
      <label htmlFor={kunci}>{tr(tanya)}</label>
      <textarea
        id={kunci}
        rows={4}
        autoFocus={fokus}
        maxLength={MAKS_CATATAN}
        value={isi}
        placeholder={tr(contoh)}
        onChange={(e) => {
          const teks = e.target.value;
          ubah((r) => ({ catatan: { ...r.catatan, [id]: teks } }));
        }}
      />
      <p>{tr(isi ? 'Tersimpan di browser ini.' : 'Tersimpan otomatis waktu kamu mengetik.')}</p>
    </div>
  );
}
