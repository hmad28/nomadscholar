import { neon } from '@neondatabase/serverless';

export type Row = Record<string, unknown>;
type Runner = (text: string, params: unknown[]) => Promise<Row[]>;

let runner: Runner | null = null;

/** Dipakai tes untuk mengganti Neon dengan Postgres lokal. */
export function setRunner(next: Runner): void {
  runner = next;
}

/** Semua nilai dari pengguna wajib lewat `params`, jangan digabung ke teks SQL. */
export async function query(text: string, params: unknown[] = []): Promise<Row[]> {
  if (!runner) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('DATABASE_URL belum diisi');
    const sql = neon(url);
    runner = async (t, p) => (await sql.query(t, p)) as Row[];
  }
  return runner(text, params);
}
