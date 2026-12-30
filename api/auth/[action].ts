import { endSession, hashPassword, limitAttempts, publicUser, startSession, verifyPassword } from '../_lib/auth.js';
import { query } from '../_lib/db.js';
import { HttpError, json, readBody, route, text } from '../_lib/http.js';

/** POST /api/auth/register, /api/auth/login, /api/auth/logout */
export const POST = route(async (request) => {
  const action = new URL(request.url).pathname.split('/').pop();
  if (action === 'logout') return json({ ok: true }, 200, { 'set-cookie': await endSession(request) });
  if (action !== 'register' && action !== 'login') throw new HttpError(404, 'Tidak ditemukan.');

  const body = await readBody(request);
  const username = text(body.username, 'Nama pengguna', 3, 20).toLowerCase();
  // Kata sandi tidak dirapikan: spasi di ujung adalah bagian dari kata sandi.
  const password = typeof body.password === 'string' ? body.password : '';
  if (password.length < 8 || password.length > 128) throw new HttpError(400, 'Kata sandi harus 8 sampai 128 karakter.');

  if (action === 'register') {
    if (!/^[a-z0-9_]+$/.test(username)) {
      throw new HttpError(400, 'Nama pengguna cuma boleh huruf, angka, dan garis bawah.');
    }
    const displayName = text(body.displayName, 'Nama panggilan', 1, 40);
    await limitAttempts(request, 'register', 60);
    const rows = await query(
      `insert into users (username, display_name, password_hash) values ($1, $2, $3)
       on conflict (username) do nothing returning *`,
      [username, displayName, await hashPassword(password)],
    );
    if (!rows[0]) throw new HttpError(409, 'Nama pengguna itu sudah dipakai.');
    return json({ user: publicUser(rows[0]) }, 201, { 'set-cookie': await startSession(rows[0].id) });
  }

  await limitAttempts(request, `login|${username}`, 8);
  const rows = await query('select * from users where username = $1', [username]);
  const stored = rows[0] ? String(rows[0].password_hash) : null;
  if (!(await verifyPassword(password, stored))) {
    throw new HttpError(401, 'Nama pengguna atau kata sandi salah.');
  }
  return json({ user: publicUser(rows[0]) }, 200, { 'set-cookie': await startSession(rows[0].id) });
});
