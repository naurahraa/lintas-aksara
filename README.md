# Lintas Aksara

A web app for a small language school that teaches English, Japanese, and Korean. Visitors take a short placement test, pick a class with free seats, and register. Staff follow up on the registrations.

The school is made up. So are the classes, teachers, and students in the sample data.

## What it does

- **Placement test:** 8 questions per language. The server checks the answers and recommends Level 1, 2, or 3.
- **Timetable:** classes per day, with the number of seats left counted from the registrations.
- **Registration:** the form and the server use the same rules. A class can never get more students than seats, even when two people send the form at the same moment.
- **Status page:** students follow their registration with a code, without an account.
- **Staff page:** search, filters, status changes, and seats per class. Guests can look around with sample data, but their changes are not saved.

## Built with

[Nuxt 4](https://nuxt.com) and TypeScript, Postgres, [nuxt-auth-utils](https://github.com/atinux/nuxt-auth-utils) for the login cookie, [Zod](https://zod.dev) for validation, and [Vitest](https://vitest.dev) for the tests. The styling is plain CSS.

## Run it

You need Node 22.22.3 or newer (or 24.15 or newer).

```
npm install
npm run dev
```

Open http://localhost:3000. You don't need to install a database: without `DATABASE_URL` the app uses [PGlite](https://pglite.dev), a Postgres that runs inside Node. Delete the `.data` folder to start again with fresh sample data.

To sign in as staff, copy `.env.example` to `.env`, fill in `NUXT_STAFF_PASSWORD`, and restart.

| Command | What it does |
| --- | --- |
| `npm test` | Tests the scoring and the form rules |
| `npm run typecheck` | Checks the types |
| `npm run build` | Builds for production |

## Put it online

1. Create a Postgres database, for example on [Supabase](https://supabase.com). Copy the connection string of the transaction pooler.
2. Put it in `.env` as `DATABASE_URL` and run `npm run db:setup` once. This creates the tables and adds the sample data.
3. Import the repository in [Vercel](https://vercel.com) and add three environment variables: `DATABASE_URL`, `NUXT_APP_SECRET`, and `NUXT_STAFF_PASSWORD`. `.env.example` explains each one.

## Where things are

| Folder | Contents |
| --- | --- |
| `app/pages` | One file per page |
| `app/components` | Timetable, class list, form fields, and other shared parts |
| `server/api` | The API: classes, placement test, registrations, staff |
| `server/assets` | Tables (`schema.sql`) and sample data (`seed.sql`) |
| `shared` | Rules and types that the browser and the server both use |
| `tests` | Tests for the scoring and the form rules |
