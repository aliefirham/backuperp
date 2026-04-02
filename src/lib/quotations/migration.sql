-- AMI Scientific ERP - Quotation Database Schema
-- Based on Odoo 19.0 Quotation Structure
-- Created: 2026-03-18

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Customers Table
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
  customer_rank INTEGER DEFAULT 1,
  is_company BOOLEAN DEFAULT TRUE,
  parent_id INTEGER REFERENCES customers(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  active BOOLEAN DEFAULT TRUE
);

-- Create index for faster lookups
CREATE INDEX idx_customers_company ON customers(company);
CREATE INDEX idx_customers_name ON customers(name);
CREATE INDEX idx_customers_email ON customers(email);

-- Products Table (already exists, but ensure structure)
-- This links to existing products table in inventory

-- Quotations Table
CREATE TABLE IF NOT EXISTS quotations (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,  -- e.g., QT-2026-001
  company VARCHAR(50) DEFAULT 'ami',  -- 'ami' or 'batari'
  customer_id INTEGER REFERENCES customers(id) ON DELETE SET NULL,
  partner_invoice_id INTEGER REFERENCES customers(id),
  partner_shipping_id INTEGER REFERENCES customers(id),
  date DATE NOT NULL,
  expiration_date DATE,
  validity_days INTEGER DEFAULT 30,
  status VARCHAR(20) DEFAULT 'draft',  -- draft, sent, confirmed, sale, done, cancel
  client_order_ref VARCHAR(100),  -- Customer reference
  payment_term_id INTEGER,
  fiscal_position_id INTEGER,
  pricelist_id INTEGER,
  
  -- Amounts
  amount_untaxed DECIMAL(15,2) DEFAULT 0,
  amount_tax DECIMAL(15,2) DEFAULT 0,
  amount_total DECIMAL(15,2) DEFAULT 0,
  amount_total_signed DECIMAL(15,2),
  
  -- Currency
  currency_id INTEGER DEFAULT 1,  -- IDR
  currency_name VARCHAR(10) DEFAULT 'IDR',
  
  -- Notes
  note TEXT,  -- Terms & conditions (shown to customer)
  internal_notes TEXT,  -- Internal notes (not shown)
  
  -- Tracking
  created_by VARCHAR(100),
  created_by_id INTEGER,
  company_id INTEGER DEFAULT 1,
  user_id INTEGER,
  
  -- Timestamps
  date_order TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  -- State management
  state VARCHAR(20) DEFAULT 'draft',  -- draft, sent, confirm, done, cancel
  locked BOOLEAN DEFAULT FALSE,
  
  -- Additional Odoo fields
  origin VARCHAR(100),  -- Source document
  commitment_date DATE,
  expected_date DATE,
  invoice_status VARCHAR(20) DEFAULT 'no',  -- no, to invoice, invoiced, upselling
  sale_order_template_id INTEGER,
  require_signature BOOLEAN DEFAULT TRUE,
  require_payment BOOLEAN DEFAULT FALSE,
  signed_by VARCHAR(100),
  signed_on TIMESTAMP,
  
  -- Indexes
  CONSTRAINT quotations_name_unique UNIQUE (name, company)
);

-- Create indexes for performance
CREATE INDEX idx_quotations_company ON quotations(company);
CREATE INDEX idx_quotations_customer ON quotations(customer_id);
CREATE INDEX idx_quotations_status ON quotations(status);
CREATE INDEX idx_quotations_date ON quotations(date);
CREATE INDEX idx_quotations_state ON quotations(state);

-- Quotation Lines Table
CREATE TABLE IF NOT EXISTS quotation_lines (
  id SERIAL PRIMARY KEY,
  quotation_id INTEGER REFERENCES quotations(id) ON DELETE CASCADE,
  sequence INTEGER DEFAULT 10,
  product_id INTEGER,  -- References products table (inventory)
  product_template_id INTEGER,
  
  -- Product info (denormalized for performance)
  product_name VARCHAR(200),
  product_code VARCHAR(100),  -- SKU
  product_uom VARCHAR(50) DEFAULT 'Units',
  product_uom_qty DECIMAL(10,2) DEFAULT 1,
  product_uom_category_id INTEGER,
  
  -- Description
  name TEXT,  -- Product description
  customer_lead INTEGER DEFAULT 0,
  
  -- Pricing
  price_unit DECIMAL(15,2) NOT NULL,
  price_subtotal DECIMAL(15,2),
  price_tax DECIMAL(15,2),
  price_total DECIMAL(15,2),
  
  -- Discounts
  discount DECIMAL(5,2) DEFAULT 0,
  
  -- Taxes
  tax_id INTEGER,
  tax_name VARCHAR(100) DEFAULT 'PPN 11%',
  tax_amount DECIMAL(5,2) DEFAULT 11,
  
  -- Amounts
  qty_delivered DECIMAL(10,2) DEFAULT 0,
  qty_invoiced DECIMAL(10,2) DEFAULT 0,
  qty_to_invoice DECIMAL(10,2) DEFAULT 0,
  
  -- Tracking
  salesperson_id INTEGER,
  team_id INTEGER,
  analytic_tag_ids INTEGER[],
  
  -- State
  state VARCHAR(20) DEFAULT 'draft',
  
  -- Additional fields
  is_expense BOOLEAN DEFAULT FALSE,
  purchase_price DECIMAL(15,2),  -- Cost price
  margin DECIMAL(15,2),  -- Profit margin
  margin_percent DECIMAL(5,2),
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX idx_quotation_lines_quotation ON quotation_lines(quotation_id);
CREATE INDEX idx_quotation_lines_product ON quotation_lines(product_id);
CREATE INDEX idx_quotation_lines_state ON quotation_lines(state);

-- Create trigger function for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers to tables
CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON customers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_quotations_updated_at BEFORE UPDATE ON quotations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_quotation_lines_updated_at BEFORE UPDATE ON quotation_lines
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample customer (AMI Scientific default)
INSERT INTO customers (name, company, email, phone, address, city, country, is_company)
VALUES 
  ('PT AMI Scientific', 'ami', 'info@amiscientific.com', '+62 21 1234567', 'Jl. Contoh No. 123', 'Jakarta', 'Indonesia', TRUE),
  ('PT Batari Energy', 'ami', 'info@batari.com', '+62 21 2345678', 'Jl. Batari No. 456', 'Jakarta', 'Indonesia', TRUE),
  ('CV Mitra Sejahtera', 'ami', 'contact@mitra.com', '+62 21 3456789', 'Jl. Mitra No. 789', 'Bandung', 'Indonesia', TRUE),
  ('PT Industri Jaya', 'ami', 'sales@industri.com', '+62 21 4567890', 'Jl. Industri No. 321', 'Surabaya', 'Indonesia', TRUE)
ON CONFLICT DO NOTHING;

-- Insert sample quotation
INSERT INTO quotations (name, company, customer_id, date, expiration_date, status, state, amount_untaxed, amount_tax, amount_total, currency_name, note, created_by)
VALUES 
  ('QT-2026-001', 'ami', 2, '2026-03-17', '2026-04-17', 'draft', 'draft', 45000000, 4950000, 49950000, 'IDR', 'Thank you for your business!', 'Kindi AI'),
  ('QT-2026-002', 'ami', 3, '2026-03-16', '2026-04-16', 'sent', 'sent', 28500000, 3135000, 31635000, 'IDR', 'Valid for 30 days', 'Kindi AI'),
  ('QT-2026-003', 'ami', 4, '2026-03-15', '2026-04-15', 'confirmed', 'confirm', 67200000, 7392000, 74592000, 'IDR', 'Please confirm by signing', 'Kindi AI')
ON CONFLICT DO NOTHING;

-- Insert sample quotation lines
INSERT INTO quotation_lines (quotation_id, sequence, product_name, product_code, product_uom, product_uom_qty, price_unit, price_subtotal, price_tax, price_total, tax_name, tax_amount)
SELECT 
  q.id,
  10,
  'Corrtest CS2350M - Advanced Corrosion Monitoring System',
  'CORR-CS2350M',
  'Unit',
  1,
  45000000,
  45000000,
  4950000,
  49950000,
  'PPN 11%',
  11
FROM quotations q WHERE q.name = 'QT-2026-001'
ON CONFLICT DO NOTHING;

-- Create view for quotation summary
CREATE OR REPLACE VIEW quotation_summary AS
SELECT 
  q.id,
  q.name,
  q.company,
  c.name as customer_name,
  q.date,
  q.expiration_date,
  q.status,
  q.state,
  q.amount_untaxed,
  q.amount_tax,
  q.amount_total,
  q.currency_name,
  q.created_by,
  q.created_at,
  COUNT(ql.id) as line_count
FROM quotations q
LEFT JOIN customers c ON q.customer_id = c.id
LEFT JOIN quotation_lines ql ON q.id = ql.quotation_id
GROUP BY q.id, c.name
ORDER BY q.created_at DESC;

-- Grant permissions (adjust as needed)
-- GRANT ALL ON ALL TABLES IN SCHEMA public TO erp_user;
-- GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO erp_user;

COMMENT ON TABLE quotations IS 'Sales quotations following Odoo 19.0 structure';
COMMENT ON TABLE quotation_lines IS 'Quotation line items following Odoo 19.0 structure';
COMMENT ON TABLE customers IS 'Customer records for quotations';
