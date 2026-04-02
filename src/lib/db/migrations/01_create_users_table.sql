-- Create users table for authentication
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('owner', 'user')),
    company_id INTEGER REFERENCES res_company(id),
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default owner user (Alief)
INSERT INTO users (username, email, password_hash, role, active) 
VALUES ('alief', 'alief@amiscientific.com', '$2b$10$default_hash_for_demo', 'owner', true)
ON CONFLICT (username) DO NOTHING;