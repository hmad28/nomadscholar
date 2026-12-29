/** Pemanggil API NomadScholar. Sesi disimpan di cookie HttpOnly, jadi tidak ada token yang dipegang di sini. */

export type Grade = '' | '10' | '11' | '12' | 'lulus';
export type Topic = 'beasiswa' | 'dokumen' | 'biaya' | 'teman' | 'cerita';
export type ThreadSort = 'terbaru' | 'membantu' | 'belum';
export type PostKind = 'thread' | 'reply';

export interface ApiUser {
  username: string;
  displayName: string;
  grade: Grade;
  focusCountries: string[];
  ownedDocuments: string[];
}

interface Post {
  id: number;
  body: string;
  author: string;
  createdAt: string;
  votes: number;
  voted: boolean;
}

export interface ThreadSummary extends Post {
  title: string;
  topic: Topic;
  country: string | null;
  replyCount: number;
}

export interface ThreadDetail extends Omit<ThreadSummary, 'replyCount'> {
  mine: boolean;
}

export interface Reply extends Post {
  mine: boolean;
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body === undefined ? undefined : { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, 'Koneksi terputus. Cek internetmu.');
  }
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      typeof data === 'object' && data !== null && 'error' in data ? String(data.error) : 'Ada masalah. Coba lagi.';
    throw new ApiError(response.status, message);
  }
  return data as T;
}

export const api = {
  register: (input: { username: string; displayName: string; password: string }) =>
    call<{ user: ApiUser }>('POST', '/auth/register', input),
  login: (input: { username: string; password: string }) => call<{ user: ApiUser }>('POST', '/auth/login', input),
  logout: () => call<{ ok: true }>('POST', '/auth/logout'),
  me: () => call<{ user: ApiUser }>('GET', '/me'),
  updateMe: (input: Partial<Omit<ApiUser, 'username'>>) => call<{ user: ApiUser }>('PATCH', '/me', input),
  deleteMe: () => call<{ ok: true }>('DELETE', '/me'),
  threads: (filter: { topic?: Topic; country?: string; sort?: ThreadSort; page?: number } = {}) => {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(filter)) if (value) search.set(key, String(value));
    return call<{ threads: ThreadSummary[]; hasMore: boolean }>('GET', `/threads?${search}`);
  },
  thread: (id: number) => call<{ thread: ThreadDetail; replies: Reply[] }>('GET', `/threads/${id}`),
  createThread: (input: { title: string; body: string; topic: Topic; country?: string }) =>
    call<{ id: number }>('POST', '/threads', input),
  deleteThread: (id: number) => call<{ ok: true }>('DELETE', `/threads/${id}`),
  reply: (threadId: number, body: string) => call<{ id: number }>('POST', `/threads/${threadId}`, { body }),
  vote: (kind: PostKind, id: number) =>
    call<{ voted: boolean; votes: number }>('POST', '/react', { action: 'vote', kind, id }),
  report: (kind: PostKind, id: number) => call<{ ok: true }>('POST', '/react', { action: 'report', kind, id }),
};
