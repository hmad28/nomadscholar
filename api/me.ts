import { publicUser, requireUser } from './_lib/auth.js';
import { COUNTRIES, DOCUMENTS, GRADES } from './_lib/constants.js';
import { query } from './_lib/db.js';
import { json, listOf, oneOf, readBody, route, text } from './_lib/http.js';

export const GET = route(async (request) => json({ user: publicUser(await requireUser(request)) }));

/** Kirim hanya bagian yang berubah. */
export const PATCH = route(async (request) => {
  const user = await requireUser(request);
  const body = await readBody(request);
  const rows = await query(
    `update users set display_name = $2, grade = $3, focus_countries = $4::text[], owned_documents = $5::text[]
     where id = $1 returning *`,
    [
      user.id,
      body.displayName === undefined ? user.display_name : text(body.displayName, 'Nama panggilan', 1, 40),
      body.grade === undefined ? user.grade : oneOf(body.grade, GRADES, 'Kelas'),
      body.focusCountries === undefined ? user.focus_countries : listOf(body.focusCountries, COUNTRIES, 3, 'Negara fokus'),
      body.ownedDocuments === undefined ? user.owned_documents : listOf(body.ownedDocuments, DOCUMENTS, 40, 'Dokumen'),
    ],
  );
  return json({ user: publicUser(rows[0]) });
});

/** Hapus akun beserta semua utas, balasan, dan sesinya. */
export const DELETE = route(async (request) => {
  const user = await requireUser(request);
  await query('delete from users where id = $1', [user.id]);
  return json({ ok: true }, 200, { 'set-cookie': 'ns_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0' });
});
