// One small wrapper for two databases that speak the same SQL:
// - DATABASE_URL is set: a real Postgres, for example Supabase.
// - DATABASE_URL is empty: PGlite, a Postgres that runs inside Node, for local work.
type Row = Record<string, unknown>
type Query = <T = Row>(text: string, params?: unknown[]) => Promise<T[]>

interface Database {
  query: Query
  transaction: <T>(run: (query: Query) => Promise<T>) => Promise<T>
}

async function connectPostgres(url: string): Promise<Database> {
  const { default: pg } = await import('pg')
  const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(url)
  const pool = new pg.Pool({
    connectionString: url,
    // Every serverless function has its own pool, so keep each one small.
    max: 3,
    // Supabase signs its certificate itself, so it is encrypted but not verified.
    ssl: isLocal ? false : { rejectUnauthorized: false },
  })

  return {
    query: async (text, params) => (await pool.query(text, params)).rows,
    async transaction(run) {
      const client = await pool.connect()
      try {
        await client.query('begin')
        const result = await run(async (text, params) => (await client.query(text, params)).rows)
        await client.query('commit')
        return result
      } catch (error) {
        await client.query('rollback')
        throw error
      } finally {
        client.release()
      }
    },
  }
}

async function openLocalDatabase(): Promise<Database> {
  const { mkdir } = await import('node:fs/promises')
  const { PGlite } = await import('@electric-sql/pglite')
  await mkdir('.data', { recursive: true })
  const local = await PGlite.create('.data/postgres')

  // First start: create the tables and add the sample data.
  const { rows } = await local.query<{ ready: boolean }>(`select to_regclass('classes') is not null as ready`)
  if (!rows[0]?.ready) {
    const files = useStorage('assets:server')
    await local.exec(String(await files.getItem('schema.sql')))
    await local.exec(String(await files.getItem('seed.sql')))
  }

  return {
    query: async <T>(text: string, params?: unknown[]) => (await local.query<T>(text, params)).rows,
    transaction: (run) =>
      local.transaction((tx) => run(async <T>(text: string, params?: unknown[]) => (await tx.query<T>(text, params)).rows)) as never,
  }
}

let database: Promise<Database> | undefined

export function useDb(): Promise<Database> {
  database ??= (() => {
    const url = process.env.DATABASE_URL
    if (url) return connectPostgres(url)
    if (process.env.VERCEL) throw new Error('DATABASE_URL is not set. Add it in the Vercel project settings.')
    return openLocalDatabase()
  })()
  return database
}
