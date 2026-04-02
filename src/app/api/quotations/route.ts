import { NextRequest, NextResponse } from 'next/server';
import { getQuotations, createQuotation, getCustomers } from '@/lib/quotations/db';

// GET /api/quotations - List quotations
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const company = searchParams.get('company') || 'ami';
    const status = searchParams.get('status') || '';
    const customer_id = searchParams.get('customer_id') ? parseInt(searchParams.get('customer_id')!) : undefined;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    
    const offset = (page - 1) * limit;
    
    const result = await getQuotations({
      company,
      status: status || undefined,
      customer_id,
      limit,
      offset,
    });
    
    return NextResponse.json({
      success: true,
      data: {
        quotations: result.quotations,
        pagination: {
          page,
          limit,
          total: result.total,
          totalPages: Math.ceil(result.total / limit),
        },
      },
    });
  } catch (error: any) {
    console.error('Error getting quotations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch quotations', details: error.message },
      { status: 500 }
    );
  }
}

// POST /api/quotations - Create new quotation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    console.log('Creating quotation with data:', JSON.stringify(body, null, 2));
    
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
    
    const quotation = await createQuotation(body);
    
    console.log('Quotation created:', quotation);
    
    return NextResponse.json({
      success: true,
      data: quotation,
      message: 'Quotation created successfully',
    });
  } catch (error: any) {
    console.error('Error creating quotation:', error);
    console.error('Error stack:', error.stack);
    return NextResponse.json(
      { error: 'Failed to create quotation', details: error.message, stack: error.stack },
      { status: 500 }
    );
  }
}
