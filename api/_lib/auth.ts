import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { query, type Row } from './db.js';
import { HttpError } from './http.js';

const COOKIE = 'ns_session';
const MAX_AGE = 60 * 60 * 24 * 14;

const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

function derive(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, { N: 16384, r: 8, p: 5, maxmem: 64 * 1024 * 1024 }, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  return `${salt.toString('hex')}:${(await derive(password, salt)).toString('hex')}`;
}

/** `stored` kosong tetap dihitung, supaya lama prosesnya tidak membocorkan akun mana yang ada. */
export async function verifyPassword(password: string, stored: string | null): Promise<boolean> {
  const [salt = '', key = ''] = (stored ?? '').split(':');
  const actual = await derive(password, Buffer.from(salt || '00'.repeat(16), 'hex'));
  const expected = Buffer.from(key, 'hex');
  return expected.length === actual.length && timingSafeEqual(actual, expected);
}

const cookie = (token: string, maxAge: number) =>
  `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${process.env.VERCEL_ENV === 'development' ? '' : '; Secure'}`;

function readToken(request: Request): string | null {
  const match = /(?:^|;\s*)ns_session=([a-f0-9]{64})/.exec(request.headers.get('cookie') ?? '');
  return match?.[1] ?? null;
}

export async function startSession(userId: unknown): Promise<string> {
  const token = randomBytes(32).toString('hex');
  await query('delete from sessions where expires_at < now()');
  await query(`insert into sessions (token_hash, user_id, expires_at) values ($1, $2, now() + interval '14 days')`, [
    sha256(token),
    userId,
  ]);
  return cookie(token, MAX_AGE);
}

export async function endSession(request: Request): Promise<string> {
  const token = readToken(request);
  if (token) await query('delete from sessions where token_hash = $1', [sha256(token)]);
  return cookie('', 0);
}

export async function requireUser(request: Request): Promise<Row> {
  const token = readToken(request);
  const rows = token
    ? await query(
        'select u.* from sessions s join users u on u.id = s.user_id where s.token_hash = $1 and s.expires_at > now()',
        [sha256(token)],
      )
    : [];
  if (!rows[0]) throw new HttpError(401, 'Masuk dulu, ya.');
  return rows[0];
}

/** Batasi percobaan per 15 menit. Alamat IP disimpan sebagai hash. */
export async function limitAttempts(request: Request, scope: string, max: number): Promise<void> {
  const ip = (request.headers.get('x-forwarded-for') ?? 'lokal').split(',')[0].trim();
  const rows = await query(
    `insert into login_attempts (key) values ($1)
     on conflict (key) do update set
       count = case when login_attempts.window_start < now() - interval '15 minutes' then 1 else login_attempts.count + 1 end,
       window_start = case when login_attempts.window_start < now() - interval '15 minutes' then now() else login_attempts.window_start end
     returning count`,
    [sha256(`${scope}|${ip}`)],
  );
  if (Number(rows[0].count) > max) throw new HttpError(429, 'Terlalu banyak percobaan. Tunggu 15 menit.');
}

export function publicUser(user: Row) {
  return {
    username: user.username,
    displayName: user.display_name,
    grade: user.grade,
    focusCountries: user.focus_countries,
    ownedDocuments: user.owned_documents,
  };
}
