import { requireUser } from '../_lib/auth.js';
import { query } from '../_lib/db.js';
import { HttpError, id, json, noContact, readBody, route, text } from '../_lib/http.js';

const threadId = (request: Request) => id(new URL(request.url).pathname.split('/').pop());

const counts = (kind: 'thread' | 'reply') => `
  (select count(*)::int from votes v where v.kind = '${kind}' and v.target_id = x.id) as votes,
  exists(select 1 from votes v where v.kind = '${kind}' and v.target_id = x.id and v.user_id = $2) as voted,
  (x.user_id = $2) as mine`;

export const GET = route(async (request) => {
  const user = await requireUser(request);
  const params = [threadId(request), user.id];
  const [thread] = await query(
    `select x.id::int as id, x.topic, x.country, x.title, x.body, x.created_at as "createdAt", u.display_name as author, ${counts('thread')}
     from threads x join users u on u.id = x.user_id where x.id = $1 and not x.hidden`,
    params,
  );
  if (!thread) throw new HttpError(404, 'Utas ini tidak ada.');
  const replies = await query(
    `select x.id::int as id, x.body, x.created_at as "createdAt", u.display_name as author, ${counts('reply')}
     from replies x join users u on u.id = x.user_id
     where x.thread_id = $1 and not x.hidden order by x.created_at, x.id limit 200`,
    params,
  );
  return json({ thread, replies });
});

/** Balas utas. */
export const POST = route(async (request) => {
  const user = await requireUser(request);
  const target = threadId(request);
  const body = noContact(text((await readBody(request)).body, 'Balasan', 2, 1000));
  const recent = await query(
    `select count(*)::int as n from replies where user_id = $1 and created_at > now() - interval '10 minutes'`,
    [user.id],
  );
  if (Number(recent[0].n) >= 15) throw new HttpError(429, 'Balasanmu banyak sekali. Tunggu sebentar, ya.');
  const rows = await query(
    `insert into replies (thread_id, user_id, body)
     select id, $2, $3 from threads where id = $1 and not hidden returning id::int as id`,
    [target, user.id, body],
  );
  if (!rows[0]) throw new HttpError(404, 'Utas ini tidak ada.');
  return json({ id: rows[0].id }, 201);
});

/** Hapus utas milik sendiri. */
export const DELETE = route(async (request) => {
  const user = await requireUser(request);
  const rows = await query('delete from threads where id = $1 and user_id = $2 returning id', [threadId(request), user.id]);
  if (!rows[0]) throw new HttpError(404, 'Utas ini tidak ada.');
  return json({ ok: true });
});
