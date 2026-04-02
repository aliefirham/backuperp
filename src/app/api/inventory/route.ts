import { NextRequest, NextResponse } from 'next/server';
import { Pool } from 'pg';

// PostgreSQL connection pool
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

// GET /api/inventory
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const search = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    const status = searchParams.get('status') || '';
    const company = searchParams.get('company') || 'ami'; // Default to AMI
    
    // Calculate offset
    const offset = (page - 1) * limit;
    
    // Build WHERE clause
    let paramIndex = 1;
    const conditions = [`company = $${paramIndex}`];
    const values: any[] = [company];
    paramIndex = 2;
    
    if (search) {
      conditions.push(`(sku ILIKE $${paramIndex} OR name ILIKE $${paramIndex})`);
      values.push(`%${search}%`);
      paramIndex++;
    }
    
    if (category) {
      conditions.push(`category = $${paramIndex}`);
      values.push(category);
      paramIndex++;
    }
    
    if (status) {
      conditions.push(`status = $${paramIndex}`);
      values.push(status);
      paramIndex++;
    }
    
    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    
    // Get total count
    const countQuery = `SELECT COUNT(*) FROM products ${whereClause}`;
    const countResult = await pool.query(countQuery, values);
    const total = parseInt(countResult.rows[0].count);
    
    // Get products
    const query = `
      SELECT 
        id, sku, name, category, subcategory, type, unit,
        quantity, min_stock, cost_price, sale_price,
        location, status, supplier, brand,
        cas_number as "casNumber", hs_code as "hsCode", purity,
        last_updated as "lastUpdated", created_at as "createdAt"
      FROM products
      ${whereClause}
      ORDER BY sku ASC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;
    
    const result = await pool.query(query, [...values, limit, offset]);
    
    // Get summary stats
    const statsQuery = `
      SELECT 
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE quantity > 0) as in_stock,
        COUNT(*) FILTER (WHERE quantity = 0) as out_of_stock,
        COUNT(*) FILTER (WHERE quantity < min_stock AND quantity > 0) as low_stock,
        SUM(cost_price * quantity) as total_value
      FROM products
      WHERE company = $1
    `;
    const statsResult = await pool.query(statsQuery, [company]);
    const stats = statsResult.rows[0];
    
    return NextResponse.json({
      success: true,
      data: {
        products: result.rows,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
        stats: {
          total: parseInt(stats.total),
          inStock: parseInt(stats.in_stock),
          outOfStock: parseInt(stats.out_of_stock),
          lowStock: parseInt(stats.low_stock),
          totalValue: parseFloat(stats.total_value) || 0,
        },
      },
    });
    
  } catch (error) {
    console.error('Inventory API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
