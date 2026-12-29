import { requireUser } from './_lib/auth.js';
import { KINDS } from './_lib/constants.js';
import { query } from './_lib/db.js';
import { HttpError, id, json, oneOf, readBody, route } from './_lib/http.js';

const REPORTS_TO_HIDE = 3;

/** POST /api/react { action: 'vote' | 'report', kind: 'thread' | 'reply', id } */
export const POST = route(async (request) => {
  const user = await requireUser(request);
  const body = await readBody(request);
  const action = oneOf(body.action, ['vote', 'report'], 'Aksi');
  const kind = oneOf(body.kind, KINDS, 'Jenis');
  const target = id(body.id);
  const table = kind === 'thread' ? 'threads' : 'replies';
  const params = [user.id, kind, target];

  const [found] = await query(`select user_id from ${table} where id = $1 and not hidden`, [target]);
  if (!found) throw new HttpError(404, 'Tidak ditemukan.');
  if (String(found.user_id) === String(user.id)) throw new HttpError(400, 'Ini tulisanmu sendiri.');

  if (action === 'vote') {
    const removed = await query(
      'delete from votes where user_id = $1 and kind = $2 and target_id = $3 returning 1 as ok',
      params,
    );
    if (!removed[0]) {
      await query('insert into votes (user_id, kind, target_id) values ($1, $2, $3) on conflict do nothing', params);
    }
    const [total] = await query('select count(*)::int as n from votes where kind = $1 and target_id = $2', [kind, target]);
    return json({ voted: !removed[0], votes: total.n });
  }

  await query('insert into reports (user_id, kind, target_id) values ($1, $2, $3) on conflict do nothing', params);
  const [total] = await query('select count(*)::int as n from reports where kind = $1 and target_id = $2', [kind, target]);
  if (Number(total.n) >= REPORTS_TO_HIDE) await query(`update ${table} set hidden = true where id = $1`, [target]);
  return json({ ok: true });
});
