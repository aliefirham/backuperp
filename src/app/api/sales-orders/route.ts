import { NextRequest, NextResponse } from 'next/server';
import { getQuotations, createQuotation } from '@/lib/quotations/db';

// GET /api/sales-orders - List sales orders
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const company = searchParams.get('company') || 'ami';
    const status = searchParams.get('status') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    
    const offset = (page - 1) * limit;
    
    const result = await getQuotations({
      company,
      status: status || undefined,
      limit,
      offset,
    });
    
    return NextResponse.json({
      success: true,
      data: {
        salesOrders: result.quotations,
        pagination: {
          page,
          limit,
          total: result.total,
          totalPages: Math.ceil(result.total / limit),
        },
      },
    });
  } catch (error: any) {
    console.error('Error getting sales orders:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sales orders', details: error.message },
      { status: 500 }
    );
  }
}

// POST /api/sales-orders - Create sales order from quotation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    console.log('Creating sales order with data:', JSON.stringify(body, null, 2));
    
    // Validate required fields
    if (!body.customer_id) {
      return NextResponse.json(
        { error: 'Customer is required' },
        { status: 400 }
      );
    }
    
    if (!body.lines || body.lines.length === 0) {
      return NextResponse.json(
        { error: 'At least one line item is required' },
        { status: 400 }
      );
    }
    
    // Generate sales order number
    const year = new Date().getFullYear();
    const countResult = await fetch(`http://localhost:3000/api/sales-orders?company=${body.company || 'ami'}&limit=1`, {
      method: 'GET',
    });
    const countData = await countResult.json();
    const count = (countData.data?.pagination?.total || 0) + 1;
    const name = `SO-${year}-${String(count).padStart(3, '0')}`;
    
    // Create sales order (reuse quotation creation for now)
    const salesOrder = await createQuotation({
      ...body,
      name,
      status: 'confirmed',
      state: 'sale',
    });
    
    console.log('Sales order created:', salesOrder);
    
    return NextResponse.json({
      success: true,
      data: salesOrder,
      message: 'Sales order created successfully',
    });
  } catch (error: any) {
    console.error('Error creating sales order:', error);
    console.error('Error stack:', error.stack);
    return NextResponse.json(
      { error: 'Failed to create sales order', details: error.message, stack: error.stack },
      { status: 500 }
    );
  }
}
