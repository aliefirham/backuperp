import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit') || '200';
    
    // Call Python connector to fetch General Ledger
    const result = await callPythonConnector('fetch_general_ledger', [limit]);
    
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    
    return NextResponse.json({
      company: 'batari',
      ...result,
    });
    
  } catch (error) {
    console.error('Error fetching General Ledger:', error);
    return NextResponse.json(
      { error: 'Failed to fetch General Ledger from Odoo Batari' },
      { status: 500 }
    );
  }
}

// Helper function to call Python connector
function callPythonConnector(method: string, args: string[]): Promise<any> {
  return new Promise((resolve, reject) => {
    const pythonPath = '/usr/bin/python3';
    const connectorPath = path.join(process.cwd(), 'src/lib/odoo/batari-connector.py');
    
    const pythonProcess = spawn(pythonPath, [connectorPath, method, ...args]);
    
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
