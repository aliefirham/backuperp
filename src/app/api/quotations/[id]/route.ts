import { NextRequest, NextResponse } from 'next/server';
import { getQuotationById, updateQuotation, deleteQuotation } from '@/lib/quotations/db';

// GET /api/quotations/[id] - Get quotation detail
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params;
    const id = parseInt(idStr);
    const searchParams = request.nextUrl.searchParams;
    const company = searchParams.get('company') || 'ami';
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid quotation ID' },
        { status: 400 }
      );
    }
    
    const quotation = await getQuotationById(id, company);
    
    if (!quotation) {
      return NextResponse.json(
        { error: 'Quotation not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: quotation,
    });
  } catch (error: any) {
    console.error('Error getting quotation:', error);
    return NextResponse.json(
      { error: 'Failed to fetch quotation', details: error.message },
      { status: 500 }
    );
  }
}

// PUT /api/quotations/[id] - Update quotation
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params;
    const id = parseInt(idStr);
    const searchParams = request.nextUrl.searchParams;
    const company = searchParams.get('company') || 'ami';
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid quotation ID' },
        { status: 400 }
      );
    }
    
    const body = await request.json();
    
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
    
    const quotation = await updateQuotation(id, body, company);
    
    return NextResponse.json({
      success: true,
      data: quotation,
      message: 'Quotation updated successfully',
    });
  } catch (error: any) {
    console.error('Error updating quotation:', error);
    return NextResponse.json(
      { error: 'Failed to update quotation', details: error.message },
      { status: 500 }
    );
  }
}

// DELETE /api/quotations/[id] - Delete quotation
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params;
    const id = parseInt(idStr);
    const searchParams = request.nextUrl.searchParams;
    const company = searchParams.get('company') || 'ami';
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid quotation ID' },
        { status: 400 }
      );
    }
    
    const result = await deleteQuotation(id, company);
    
    return NextResponse.json({
      success: true,
      data: result,
      message: 'Quotation deleted successfully',
    });
  } catch (error: any) {
    console.error('Error deleting quotation:', error);
    return NextResponse.json(
      { error: 'Failed to delete quotation', details: error.message },
      { status: 500 }
    );
  }
}
