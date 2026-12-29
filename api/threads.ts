import { requireUser } from './_lib/auth.js';
import { COUNTRIES, TOPICS } from './_lib/constants.js';
import { query } from './_lib/db.js';
import { HttpError, json, noContact, oneOf, readBody, route, text } from './_lib/http.js';

const ORDER = {
  terbaru: 't."createdAt" desc',
  membantu: 'votes desc, t."createdAt" desc',
  belum: 't."createdAt" desc',
} as const;

/** GET /api/threads?topic=&country=&sort=terbaru|membantu|belum&page=1 */
export const GET = route(async (request) => {
  const user = await requireUser(request);
  const search = new URL(request.url).searchParams;
  const topic = search.get('topic') ? oneOf(search.get('topic'), TOPICS, 'Topik') : null;
  const country = search.get('country') ? oneOf(search.get('country'), COUNTRIES, 'Negara') : null;
  const sort = oneOf(search.get('sort') ?? 'terbaru', ['terbaru', 'membantu', 'belum'], 'Urutan');
  const page = Math.min(Math.max(Math.trunc(Number(search.get('page'))) || 1, 1), 100);
  const rows = await query(
    `select * from (
       select t.id::int as id, t.topic, t.country, t.title, t.body, t.created_at as "createdAt", u.display_name as author,
         (select count(*)::int from replies r where r.thread_id = t.id and not r.hidden) as "replyCount",
         (select count(*)::int from votes v where v.kind = 'thread' and v.target_id = t.id) as votes,
         exists(select 1 from votes v where v.kind = 'thread' and v.target_id = t.id and v.user_id = $1) as voted
       from threads t join users u on u.id = t.user_id
       where not t.hidden and ($2::text is null or t.topic = $2) and ($3::text is null or t.country = $3)
     ) t
     ${sort === 'belum' ? 'where t."replyCount" = 0' : ''}
     order by ${ORDER[sort]} limit 21 offset $4`,
    [user.id, topic, country, (page - 1) * 20],
  );
  return json({ threads: rows.slice(0, 20), hasMore: rows.length > 20 });
});

export const POST = route(async (request) => {
  const user = await requireUser(request);
  const body = await readBody(request);
  const title = noContact(text(body.title, 'Judul', 8, 120));
  const content = noContact(text(body.body, 'Isi', 10, 2000));
  const topic = oneOf(body.topic, TOPICS, 'Topik');
  const country = body.country ? oneOf(body.country, COUNTRIES, 'Negara') : null;
  const recent = await query(
    `select count(*)::int as n from threads where user_id = $1 and created_at > now() - interval '10 minutes'`,
    [user.id],
  );
  if (Number(recent[0].n) >= 3) throw new HttpError(429, 'Kamu baru saja membuka beberapa utas. Tunggu sebentar, ya.');
  const rows = await query(
    'insert into threads (user_id, topic, country, title, body) values ($1, $2, $3, $4, $5) returning id::int as id',
    [user.id, topic, country, title, content],
  );
  return json({ id: rows[0].id }, 201);
});
