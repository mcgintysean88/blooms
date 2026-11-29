// Additive migration for BLO-37: creates the client_job_requests table.
// Safe to re-run — it never touches contact_messages or subscribers.
// Do NOT use `npm run db:setup` for this: create-tables.mjs drops and rebuilds contact_messages.
import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, '../.env.local') });

if (!process.env.DATABASE_URL) {
  console.error('ERROR: DATABASE_URL is not defined in environment');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

await sql`
  CREATE TABLE IF NOT EXISTS client_job_requests (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    contact_method VARCHAR(100) NOT NULL,
    street VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    zip VARCHAR(20) NOT NULL,
    request_type VARCHAR(100) NOT NULL,
    timeframe VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL
  )
`;

const cols = await sql`
  SELECT column_name, data_type FROM information_schema.columns
  WHERE table_name = 'client_job_requests' ORDER BY ordinal_position
`;
console.log('client_job_requests columns:');
cols.forEach((c) => console.log(`- ${c.column_name}: ${c.data_type}`));
