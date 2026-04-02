import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const result = await callPythonConnector('create_journal_entry', [
      body.date,
      body.ref || '',
      body.journal_id,
      JSON.stringify(body.lines),
    ]);
    
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    
    return NextResponse.json({
      company: 'batari',
      ...result,
    });
    
  } catch (error) {
    console.error('Error creating Journal Entry:', error);
    return NextResponse.json(
      { error: 'Failed to create Journal Entry in Odoo Batari' },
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
