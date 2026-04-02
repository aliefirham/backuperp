-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  company VARCHAR(50) DEFAULT 'ami',
  email VARCHAR(100),
  phone VARCHAR(50),
  mobile VARCHAR(50),
  website VARCHAR(200),
  address TEXT,
  street VARCHAR(200),
  street2 VARCHAR(200),
  city VARCHAR(100),
  state VARCHAR(100),
  zip VARCHAR(20),
  country VARCHAR(100) DEFAULT 'Indonesia',
  npwp VARCHAR(50),
  tax_id VARCHAR(50),
  vat VARCHAR(50),
  is_company BOOLEAN DEFAULT TRUE,
  customer_rank INTEGER DEFAULT 1,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster lookups
CREATE INDEX IF NOT EXISTS idx_customers_company ON customers(company);
CREATE INDEX IF NOT EXISTS idx_customers_name ON customers(name);
CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(email);

-- Insert sample customers
INSERT INTO customers (name, company, email, phone, city, country, is_company) VALUES
  ('PT AMI Scientific', 'ami', 'info@amiscientific.com', '+62 21 1234567', 'Jakarta', 'Indonesia', TRUE),
  ('PT Batari Energy', 'ami', 'info@batari.com', '+62 21 2345678', 'Jakarta', 'Indonesia', TRUE),
  ('CV Mitra Sejahtera', 'ami', 'contact@mitra.com', '+62 21 3456789', 'Bandung', 'Indonesia', TRUE),
  ('PT Industri Jaya', 'ami', 'sales@industri.com', '+62 21 4567890', 'Surabaya', 'Indonesia', TRUE)
ON CONFLICT DO NOTHING;
