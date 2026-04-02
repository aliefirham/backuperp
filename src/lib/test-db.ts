import { Pool } from 'pg';

// Database configuration
const dbConfig = {
  user: 'erp_user',
  host: 'localhost',
  database: 'abcerp',
  password: 'secure_password',
  port: 5432,
};

const pool = new Pool(dbConfig);

export async function testConnection() {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();
    console.log('✅ PostgreSQL connection successful!');
    console.log('Current time:', result.rows[0].now);
    return true;
  } catch (err) {
    console.error('❌ PostgreSQL connection failed:', err);
    return false;
  }
}

// Test the connection
if (require.main === module) {
  testConnection().then(() => {
    process.exit(0);
  }).catch(() => {
    process.exit(1);
  });
}