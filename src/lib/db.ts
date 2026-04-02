import { Pool } from 'pg';

// Database connection configuration
const dbConfig = {
  user: 'erp_user',
  host: 'localhost',
  database: 'abcerp',
  password: 'secure_password_2026',
  port: 5432,
};

// Create connection pool
const pool = new Pool(dbConfig);

// Test connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Database connection error:', err.stack);
  } else {
    console.log('Database connected successfully at:', res.rows[0].now);
  }
});

export default pool;