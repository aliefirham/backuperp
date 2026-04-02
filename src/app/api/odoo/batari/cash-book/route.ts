import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const accountCode = searchParams.get('accountCode') || '11120001';
    const limit = searchParams.get('limit') || '200';
    
    // Call Python connector
    const result = await callPythonConnector('fetch_cash_book', [accountCode, limit]);
    
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    
    return NextResponse.json({
      company: 'batari',
      ...result,
    });
    
  } catch (error) {
    console.error('Error fetching cash book:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cash book from Odoo Batari' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { accountCode, limit } = body;
    
    const result = await callPythonConnector('fetch_cash_book', [
      accountCode || '11120001',
      limit || '200',
    ]);
    
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    
    return NextResponse.json({
      company: 'batari',
      ...result,
    });
    
  } catch (error) {
    console.error('Error fetching cash book:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cash book from Odoo Batari' },
      { status: 500 }
    );
  }
}

// Helper function to call Python connector
function callPythonConnector(method: string, args: string[]): Promise<any> {
  return new Promise((resolve, reject) => {
    const pythonPath = '/usr/bin/python3';
    const connectorPath = path.join(process.cwd(), 'src/lib/odoo/batari-connector.py');
    
    const pythonProcess = spawn(pythonPath, [connectorPath]);
    
    let output = '';
    let errorOutput = '';
    
    pythonProcess.stdout.on('data', (data) => {
      output += data.toString();
    });
    
    pythonProcess.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });
    
    pythonProcess.on('close', (code) => {
      if (code === 0) {
        try {
          // Parse the output (we'll modify the Python script to output JSON)
          const result = JSON.parse(output);
          resolve(result);
        } catch (e) {
          resolve({ output, raw: true });
        }
      } else {
        reject(new Error(`Python process exited with code ${code}: ${errorOutput}`));
      }
    });
    
    pythonProcess.on('error', (err) => {
      reject(err);
    });
  });
}
