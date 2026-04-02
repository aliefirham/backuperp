import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const entryId = id;
    
    const result = await callPythonConnector('fetch_journal_entry_detail', [entryId]);
    
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    
    return NextResponse.json({
      company: 'batari',
      ...result,
    });
    
  } catch (error) {
    console.error('Error fetching Journal Entry Detail:', error);
    return NextResponse.json(
      { error: 'Failed to fetch Journal Entry Detail from Odoo Batari' },
      { status: 500 }
    );
  }
}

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
