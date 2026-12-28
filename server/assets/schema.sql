create table if not exists classes (
  id             int generated always as identity primary key,
  language       text not null check (language in ('inggris', 'jepang', 'korea')),
  level          int  not null check (level between 1 and 3),
  teacher        text not null,
  room           text not null,
  days           int[] not null,
  start_time     time not null,
  end_time       time not null check (end_time > start_time),
  starts_on      date not null,
  price          int  not null check (price >= 0),
  capacity       int  not null check (capacity > 0),
  -- Seats kept for students who continue from the previous term.
  reserved_seats int  not null default 0 check (reserved_seats between 0 and capacity)
);

create table if not exists placement_results (
  id         uuid primary key default gen_random_uuid(),
  language   text not null check (language in ('inggris', 'jepang', 'korea')),
  level      int  not null check (level between 1 and 3),
  score      int  not null,
  total      int  not null,
  created_at timestamptz not null default now()
);

create table if not exists registrations (
  id           int generated always as identity primary key,
  code         text not null unique,
  class_id     int  not null references classes (id),
  placement_id uuid references placement_results (id) on delete set null,
  name         text not null,
  email        text not null,
  phone        text not null,
  goal         text not null default '',
  status       text not null default 'baru' check (status in ('baru', 'dihubungi', 'diterima', 'batal')),
  -- Made-up rows that the public demo of the staff page may show.
  is_sample    boolean not null default false,
  created_at   timestamptz not null default now()
);

-- One active registration per email in each class. A cancelled one does not count.
create unique index if not exists registrations_one_per_email
  on registrations (class_id, email) where status <> 'batal';

-- Supabase also opens tables through its public API. Row level security without
-- any policy closes that door. The server connects as the owner and is not affected.
alter table classes enable row level security;
alter table placement_results enable row level security;
alter table registrations enable row level security;
