import { NextRequest, NextResponse } from 'next/server';
import { getCustomers, createCustomer } from '@/lib/quotations/db';

// GET /api/customers - List customers
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const company = searchParams.get('company') || 'ami';
    
    const customers = await getCustomers(company);
    
    return NextResponse.json({
      success: true,
      data: {
        customers,
      },
    });
  } catch (error: any) {
    console.error('Error getting customers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch customers', details: error.message },
      { status: 500 }
    );
  }
}

// POST /api/customers - Create customer
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (!body.name) {
      return NextResponse.json(
        { error: 'Customer name is required' },
        { status: 400 }
      );
    }
    
    const customer = await createCustomer(body);
    
    return NextResponse.json({
      success: true,
      data: customer,
      message: 'Customer created successfully',
    });
  } catch (error: any) {
    console.error('Error creating customer:', error);
    return NextResponse.json(
      { error: 'Failed to create customer', details: error.message },
      { status: 500 }
    );
  }
}
