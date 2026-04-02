import { Pool, PoolClient } from 'pg';

// PostgreSQL connection pool for Quotations
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'erp_db',
  user: process.env.DB_USER || 'erp_user',
  password: process.env.DB_PASSWORD || 'erp_password2026',
  port: parseInt(process.env.DB_PORT || '5432'),
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Test connection
export async function testConnection() {
  try {
    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();
    console.log('✅ Quotations database connected');
    return true;
  } catch (error) {
    console.error('❌ Quotations database connection failed:', error);
    return false;
  }
}

// Get quotation by ID
export async function getQuotationById(id: number, company: string = 'ami') {
  try {
    const result = await pool.query(
      `SELECT 
        q.*,
        c.name as customer_name,
        c.email as customer_email,
        c.phone as customer_phone,
        c.address as customer_address,
        c.city as customer_city,
        c.npwp as customer_npwp
      FROM quotations q
      LEFT JOIN customers c ON q.customer_id = c.id
      WHERE q.id = $1 AND q.company = $2`,
      [id, company]
    );
    
    if (result.rows.length === 0) {
      return null;
    }
    
    // Get quotation lines
    const linesResult = await pool.query(
      `SELECT * FROM quotation_lines WHERE quotation_id = $1 ORDER BY id`,
      [id]
    );
    
    return {
      ...result.rows[0],
      lines: linesResult.rows,
    };
  } catch (error) {
    console.error('Error getting quotation:', error);
    throw error;
  }
}

// Get all quotations
export async function getQuotations(filters: {
  company?: string;
  status?: string;
  customer_id?: number;
  limit?: number;
  offset?: number;
}) {
  try {
    const {
      company = 'ami',
      status,
      customer_id,
      limit = 50,
      offset = 0,
    } = filters;
    
    const conditions = ['q.company = $1'];
    const values: any[] = [company];
    let paramIndex = 2;
    
    if (status) {
      conditions.push(`q.status = $${paramIndex}`);
      values.push(status);
      paramIndex++;
    }
    
    if (customer_id) {
      conditions.push(`q.customer_id = $${paramIndex}`);
      values.push(customer_id);
      paramIndex++;
    }
    
    const whereClause = `WHERE ${conditions.join(' AND ')}`;
    
    // Get quotations with customer info
    const result = await pool.query(
      `SELECT 
        q.*,
        c.name as customer_name,
        c.email as customer_email,
        c.phone as customer_phone
      FROM quotations q
      LEFT JOIN customers c ON q.customer_id = c.id
      ${whereClause}
      ORDER BY q.created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
      [...values, limit, offset]
    );
    
    // Get total count
    const countResult = await pool.query(
      `SELECT COUNT(*) FROM quotations q ${whereClause}`,
      values
    );
    
    return {
      quotations: result.rows,
      total: parseInt(countResult.rows[0].count),
      limit,
      offset,
    };
  } catch (error) {
    console.error('Error getting quotations:', error);
    throw error;
  }
}

// Create new quotation
export async function createQuotation(data: any) {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Generate quotation number
    const year = new Date().getFullYear();
    const countResult = await client.query(
      `SELECT COUNT(*) FROM quotations WHERE name LIKE $1`,
      [`QT-${year}-%`]
    );
    const count = parseInt(countResult.rows[0].count) + 1;
    const name = `QT-${year}-${String(count).padStart(3, '0')}`;
    
    // Insert quotation
    const quotationResult = await client.query(
      `INSERT INTO quotations (
        name, company, customer_id, date, expiration_date, status, state,
        amount_untaxed, amount_tax, amount_total, currency_name,
        note, internal_notes, created_by, client_order_ref
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      RETURNING *`,
      [
        name,
        data.company || 'ami',
        data.customer_id,
        data.date || new Date().toISOString().split('T')[0],
        data.expiration_date,
        data.status || 'draft',
        data.state || 'draft',
        data.amount_untaxed || 0,
        data.amount_tax || 0,
        data.amount_total || 0,
        data.currency_name || 'IDR',
        data.note || '',
        data.internal_notes || '',
        data.created_by || 'System',
        data.client_order_ref || '',
      ]
    );
    
    const quotation = quotationResult.rows[0];
    
    // Insert quotation lines
    if (data.lines && data.lines.length > 0) {
      for (let i = 0; i < data.lines.length; i++) {
        const line = data.lines[i];
        await client.query(
          `INSERT INTO quotation_lines (
            quotation_id, product_id, product_name, product_code,
            quantity, unit, price_unit, discount, tax_amount,
            price_subtotal, price_tax, price_total
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
          [
            quotation.id,
            line.product_id || null,
            line.product_name,
            line.product_code,
            line.quantity,
            line.unit || 'Unit',
            line.price_unit,
            line.discount || 0,
            line.tax_amount || 11,
            line.price_subtotal,
            line.price_tax,
            line.price_total,
          ]
        );
      }
    }
    
    await client.query('COMMIT');
    
    return {
      ...quotation,
      lines: data.lines || [],
    };
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error creating quotation:', error);
    throw error;
  } finally {
    client.release();
  }
}

// Update quotation
export async function updateQuotation(id: number, data: any, company: string = 'ami') {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Update quotation
    const quotationResult = await client.query(
      `UPDATE quotations SET
        customer_id = $1,
        date = $2,
        expiration_date = $3,
        status = $4,
        state = $5,
        amount_untaxed = $6,
        amount_tax = $7,
        amount_total = $8,
        note = $9,
        internal_notes = $10,
        client_order_ref = $11,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $12 AND company = $13
      RETURNING *`,
      [
        data.customer_id,
        data.date,
        data.expiration_date,
        data.status,
        data.state,
        data.amount_untaxed,
        data.amount_tax,
        data.amount_total,
        data.note,
        data.internal_notes,
        data.client_order_ref,
        id,
        company,
      ]
    );
    
    if (quotationResult.rows.length === 0) {
      throw new Error('Quotation not found');
    }
    
    const quotation = quotationResult.rows[0];
    
    // Delete existing lines
    await client.query(
      `DELETE FROM quotation_lines WHERE quotation_id = $1`,
      [id]
    );
    
    // Insert new lines
    if (data.lines && data.lines.length > 0) {
      for (let i = 0; i < data.lines.length; i++) {
        const line = data.lines[i];
        await client.query(
          `INSERT INTO quotation_lines (
            quotation_id, product_id, product_name, product_code,
            quantity, unit, price_unit, discount, tax_amount,
            price_subtotal, price_tax, price_total
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
          [
            id,
            (i + 1) * 10,
            line.product_id || null,
            line.product_name,
            line.product_code,
            line.unit || 'Unit',
            line.quantity,
            line.price_unit,
            line.price_subtotal,
            line.price_tax,
            line.price_total,
            line.tax_name || 'PPN 11%',
            line.tax_amount || 11,
            line.discount || 0,
          ]
        );
      }
    }
    
    await client.query('COMMIT');
    
    // Get updated lines
    const linesResult = await client.query(
      `SELECT * FROM quotation_lines WHERE quotation_id = $1 ORDER BY id`,
      [id]
    );
    
    return {
      ...quotation,
      lines: linesResult.rows,
    };
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error updating quotation:', error);
    throw error;
  } finally {
    client.release();
  }
}

// Delete quotation
export async function deleteQuotation(id: number, company: string = 'ami') {
  try {
    const result = await pool.query(
      `DELETE FROM quotations WHERE id = $1 AND company = $2 RETURNING *`,
      [id, company]
    );
    
    if (result.rows.length === 0) {
      throw new Error('Quotation not found');
    }
    
    return { success: true, id };
  } catch (error) {
    console.error('Error deleting quotation:', error);
    throw error;
  }
}

// Get customers
export async function getCustomers(company: string = 'ami') {
  try {
    const result = await pool.query(
      `SELECT * FROM customers WHERE company = $1 AND active = TRUE ORDER BY name`,
      [company]
    );
    
    return result.rows;
  } catch (error) {
    console.error('Error getting customers:', error);
    throw error;
  }
}

// Create customer
export async function createCustomer(data: any) {
  try {
    const result = await pool.query(
      `INSERT INTO customers (
        name, company, email, phone, mobile, website,
        address, street, street2, city, state, zip, country,
        npwp, tax_id, vat, is_company
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
      RETURNING *`,
      [
        data.name,
        data.company || 'ami',
        data.email,
        data.phone,
        data.mobile,
        data.website,
        data.address,
        data.street,
        data.street2,
        data.city,
        data.state,
        data.zip,
        data.country || 'Indonesia',
        data.npwp,
        data.tax_id,
        data.vat,
        data.is_company !== false,
      ]
    );
    
    return result.rows[0];
  } catch (error) {
    console.error('Error creating customer:', error);
    throw error;
  }
}

export default {
  testConnection,
  getQuotationById,
  getQuotations,
  createQuotation,
  updateQuotation,
  deleteQuotation,
  getCustomers,
  createCustomer,
};
