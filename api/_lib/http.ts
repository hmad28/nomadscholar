export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });
}

/** Membungkus handler: HttpError jadi pesan untuk pengguna, sisanya jadi 500 tanpa membocorkan detail. */
export function route(handler: (request: Request) => Promise<Response>) {
  return async (request: Request): Promise<Response> => {
    try {
      if (request.method !== 'GET') assertSameOrigin(request);
      return await handler(request);
    } catch (error) {
      if (error instanceof HttpError) return json({ error: error.message }, error.status);
      console.error(error);
      return json({ error: 'Ada masalah di server. Coba lagi sebentar.' }, 500);
    }
  };
}

function assertSameOrigin(request: Request): void {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? new URL(request.url).host;
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) {
    throw new HttpError(403, 'Permintaan ditolak.');
  }
}

export async function readBody(request: Request): Promise<Record<string, unknown>> {
  const text = await request.text();
  if (text.length > 10_000) throw new HttpError(413, 'Isinya terlalu panjang.');
  try {
    const data: unknown = JSON.parse(text);
    if (typeof data === 'object' && data !== null && !Array.isArray(data)) return data as Record<string, unknown>;
  } catch {
    // Jatuh ke pesan yang sama di bawah.
  }
  throw new HttpError(400, 'Data tidak terbaca.');
}

export function text(value: unknown, label: string, min: number, max: number): string {
  const clean = typeof value === 'string' ? value.trim() : '';
  if (clean.length < min || clean.length > max) {
    throw new HttpError(400, `${label} harus ${min} sampai ${max} karakter.`);
  }
  return clean;
}

export function oneOf<T extends string>(value: unknown, allowed: readonly T[], label: string): T {
  const found = allowed.find((item) => item === value);
  if (found === undefined) throw new HttpError(400, `${label} tidak dikenal.`);
  return found;
}

export function listOf(value: unknown, allowed: readonly string[], max: number, label: string): string[] {
  if (!Array.isArray(value)) throw new HttpError(400, `${label} tidak terbaca.`);
  const unique = [...new Set(value.map((item) => oneOf(item, allowed, label)))];
  if (unique.length > max) throw new HttpError(400, `${label} maksimal ${max}.`);
  return unique;
}

export function id(value: unknown): number {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1) throw new HttpError(404, 'Tidak ditemukan.');
  return number;
}

const CONTACT = /[\w.+-]+@[\w-]+\.\w+|(?:\+?62|0)8[\d\s.-]{7,}/;

/** Banyak pengguna masih di bawah umur, jadi nomor HP dan email tidak boleh masuk ke forum. */
export function noContact(value: string): string {
  if (CONTACT.test(value)) throw new HttpError(400, 'Jangan tulis nomor HP atau email di sini.');
  return value;
}
