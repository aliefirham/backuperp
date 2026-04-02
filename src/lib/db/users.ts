import { Pool } from 'pg';

const pool = new Pool({
  host: 'localhost',
  database: 'erp_db',
  user: 'erp_user',
  password: 'erp_password2026',
  port: 5432,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export interface User {
  id: number;
  username: string;
  password_hash: string;
  email: string;
  role: string;
  company: string;
  created_at: string;
}

export async function getUserByUsername(username: string): Promise<User | null> {
  try {
    const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
    return result.rows[0] || null;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
}

export async function createUser(username: string, password: string, email: string, role: string = 'user', company: string = 'ami'): Promise<User | null> {
  try {
    const result = await pool.query(
      'INSERT INTO users (username, password, email, role, company) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [username, password, email, role, company]
    );
    return result.rows[0] || null;
  } catch (error) {
    console.error('Error creating user:', error);
    return null;
  }
}
