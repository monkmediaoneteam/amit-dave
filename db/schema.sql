-- amitdave.net tables. The app creates these itself on first use
-- (src/lib/db.ts); this file is here for reference and manual setup.

create table if not exists site_content (
  key text primary key,          -- home, photos, story, media, education, culture, proof, writing, site
  data jsonb not null,           -- the edited copy of that document
  updated_at timestamptz not null default now()
);

create table if not exists site_images (
  id text primary key,           -- served at /uploads/<id>
  mime text not null,
  bytes bytea not null,
  created_at timestamptz not null default now()
);

create table if not exists messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  org text not null default '',
  topic text not null default '',
  message text not null,
  read boolean not null default false
);

create table if not exists login_attempts (
  at timestamptz not null default now()
);
