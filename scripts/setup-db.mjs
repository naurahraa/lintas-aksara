// Creates the tables and adds the sample data in the database from DATABASE_URL.
// Run it once: npm run db:setup
import { readFile } from 'node:fs/promises'
import pg from 'pg'

const url = process.env.DATABASE_URL
if (!url) {
  console.error('DATABASE_URL is empty. Fill it in .env first.')
  process.exit(1)
}

const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(url)
const client = new pg.Client({ connectionString: url, ssl: isLocal ? false : { rejectUnauthorized: false } })
await client.connect()

const read = (name) => readFile(new URL(`../server/assets/${name}`, import.meta.url), 'utf8')
try {
  await client.query('begin')
  await client.query(await read('schema.sql'))
  const { rows } = await client.query('select count(*)::int as total from classes')
  if (rows[0].total === 0) {
    await client.query(await read('seed.sql'))
    console.log('Tables created and sample data added.')
  } else {
    console.log('The classes table already has data, so nothing was added.')
  }
  await client.query('commit')
} catch (error) {
  await client.query('rollback')
  throw error
} finally {
  await client.end()
}
