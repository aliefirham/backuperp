import { NextRequest, NextResponse } from 'next/server';
import { Pool } from 'pg';
import { spawn } from 'child_process';
import path from 'path';

const pool = new Pool({
  host: 'localhost', database: 'erp_db', user: 'erp_user',
  password: 'erp_password2026', port: 5432, max: 20,
  idleTimeoutMillis: 30000, connectionTimeoutMillis: 2000,
});

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const company = searchParams.get('company') || 'ami';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    
    if (company === 'ami') {
      return await getAMIProducts(searchParams, page, limit);
    }
    
    if (company === 'batari') {
      return await getBatariProducts(searchParams, limit);
    }
    
    return NextResponse.json({ error: 'Invalid company' }, { status: 400 });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

async function getAMIProducts(searchParams: URLSearchParams, page: number, limit: number) {
  const search = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const status = searchParams.get('status') || '';
  const offset = (page - 1) * limit;
  
  let paramIndex = 1;
  const conditions = ['company = $' + paramIndex];
  const values: any[] = ['ami'];
  paramIndex++;
  
  if (search) { conditions.push(`(sku ILIKE $${paramIndex} OR name ILIKE $${paramIndex})`); values.push(`%${search}%`); paramIndex++; }
  if (category) { conditions.push(`category = $${paramIndex}`); values.push(category); paramIndex++; }
  if (status) { conditions.push(`status = $${paramIndex}`); values.push(status); paramIndex++; }
  
  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const countResult = await pool.query(`SELECT COUNT(*) FROM products ${whereClause}`, values);
  const total = parseInt(countResult.rows[0].count);
  
  const result = await pool.query(`SELECT * FROM products ${whereClause} ORDER BY name ASC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`, [...values, limit, offset]);
  const statsResult = await pool.query(`SELECT COUNT(*) as total, COUNT(*) FILTER (WHERE quantity > 0) as inStock FROM products ${whereClause}`, values);
  const stats = statsResult.rows[0];
  
  return NextResponse.json({
    success: true,
    data: {
      products: result.rows,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
      stats: { total: parseInt(stats.total), inStock: parseInt(stats.inStock), outOfStock: 0, lowStock: 0, totalValue: 0 },
    },
  });
}

async function getBatariProducts(searchParams: URLSearchParams, limit: number) {
  const category = searchParams.get('category') || '';
  // Increase limit for Batari to get more products (max 1000)
  const batariLimit = Math.min(parseInt(limit.toString()) * 20, 1000);
  const result = await callPythonConnector('fetch_products', [category, batariLimit.toString()]);
  if (result.error) return NextResponse.json({ error: result.error }, { status: 400 });
  
  // Python connector returns { data: [...], count: N }
  const products = (result.data || []).map((prod: any) => {
    // Smart SKU extraction (Option A+B Hybrid)
    let sku = prod.code || '';
    let name = prod.name || '';
    
    // Priority 1: Use default_code if exists
    if (sku && sku.trim()) {
      sku = sku.trim();
    }
    // Priority 2: Extract from brackets like "[IN-SLI50KP3] Solis..."
    else if (name.startsWith('[') || name.startsWith('(')) {
      const match = name.match(/^[\[\(]([^)\]]+)[\]\)]\s*(.*)/);
      if (match) {
        sku = match[1].trim();
        name = match[2].trim();
      }
    }
    // Priority 3: Use first 2-3 words from name as SKU
    else if (name && name.includes(' ')) {
      const words = name.split(' ');
      // Take first 2-3 words, uppercase, replace spaces with dashes
      const skuWords = words.slice(0, Math.min(3, words.length));
      sku = skuWords.join('-').toUpperCase().replace(/[^A-Z0-9-]/g, '').substring(0, 20);
    }
    // Priority 4: Fallback to ODOO-ID
    else {
      sku = `ODOO-${prod.id}`;
    }
    
    return {
      id: prod.id,
      sku: sku,
      name: name,
      category: prod.category || 'Uncategorized',
      subcategory: '',
      type: 'product',
      unit: prod.unit || 'Units',
      quantity: prod.quantity || 0,
      min_stock: 10,
      cost_price: prod.cost_price || '0',
      sale_price: prod.sale_price || '0',
      location: 'Odoo Warehouse',
      status: prod.status || 'active',
      supplier: 'Odoo',
      brand: 'Odoo',
      casNumber: '',
      hsCode: '',
      purity: '',
      lastUpdated: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
  });
  
  return NextResponse.json({
    success: true,
    data: {
      products,
      pagination: { page: 1, limit: products.length, total: products.length, totalPages: 1 },
      stats: { total: products.length, inStock: products.filter((p: any) => p.quantity > 0).length, outOfStock: 0, lowStock: 0, totalValue: 0 },
    },
  });
}

function callPythonConnector(method: string, args: string[]): Promise<any> {
  return new Promise((resolve, reject) => {
    const pythonPath = '/usr/bin/python3';
    const connectorPath = path.join(process.cwd(), 'src/lib/odoo/batari_connector.py');
    const pythonProcess = spawn(pythonPath, [connectorPath, method, ...args]);
    
    let output = '';
    let errorOutput = '';
    
    pythonProcess.stdout.on('data', (data) => {
      output += data.toString();
    });
    
    pythonProcess.stderr.on('data', (data) => {
      errorOutput += data.toString();
      console.error('Python stderr:', data.toString());
    });
    
    pythonProcess.on('close', (code) => {
      console.log('Python process exited with code:', code);
      console.log('Python output:', output);
      
      if (code === 0) {
        try {
          const result = JSON.parse(output);
          resolve(result);
        } catch (e) {
          console.error('Failed to parse JSON:', output);
          resolve({ products: [], error: 'Failed to parse output' });
        }
      } else {
        reject(new Error(`Python exited ${code}: ${errorOutput}`));
      }
    });
    
    pythonProcess.on('error', (err) => {
      console.error('Python process error:', err);
      reject(err);
    });
  });
}
