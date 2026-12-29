-- Skema NomadScholar untuk Neon Postgres. Aman dijalankan berulang kali.
-- Cara pakai: dashboard Neon > SQL Editor > tempel semua isi file ini > Run.

create table if not exists users (
  id bigint generated always as identity primary key,
  username text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  display_name text not null check (char_length(display_name) between 1 and 40),
  password_hash text not null,
  grade text not null default '' check (grade in ('', '10', '11', '12', 'lulus')),
  focus_countries text[] not null default '{}' check (cardinality(focus_countries) <= 3),
  owned_documents text[] not null default '{}' check (cardinality(owned_documents) <= 40),
  created_at timestamptz not null default now()
);

-- Yang disimpan hash token, jadi isi tabel ini tidak bisa dipakai untuk masuk.
create table if not exists sessions (
  token_hash text primary key,
  user_id bigint not null references users(id) on delete cascade,
  expires_at timestamptz not null
);
create index if not exists sessions_user_idx on sessions(user_id);

create table if not exists login_attempts (
  key text primary key,
  count int not null default 1,
  window_start timestamptz not null default now()
);

create table if not exists threads (
  id bigint generated always as identity primary key,
  user_id bigint not null references users(id) on delete cascade,
  topic text not null check (topic in ('beasiswa', 'dokumen', 'biaya', 'teman', 'cerita')),
  country text check (country ~ '^[A-Z]{2}$'),
  title text not null check (char_length(title) between 8 and 120),
  body text not null check (char_length(body) between 10 and 2000),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists threads_created_idx on threads(created_at desc) where not hidden;

create table if not exists replies (
  id bigint generated always as identity primary key,
  thread_id bigint not null references threads(id) on delete cascade,
  user_id bigint not null references users(id) on delete cascade,
  body text not null check (char_length(body) between 2 and 1000),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists replies_thread_idx on replies(thread_id, created_at);

create table if not exists votes (
  user_id bigint not null references users(id) on delete cascade,
  kind text not null check (kind in ('thread', 'reply')),
  target_id bigint not null,
  primary key (user_id, kind, target_id)
);
create index if not exists votes_target_idx on votes(kind, target_id);

create table if not exists reports (
  user_id bigint not null references users(id) on delete cascade,
  kind text not null check (kind in ('thread', 'reply')),
  target_id bigint not null,
  created_at timestamptz not null default now(),
  primary key (user_id, kind, target_id)
);
