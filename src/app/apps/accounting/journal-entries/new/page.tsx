'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Home, Save, X } from 'lucide-react';
import { useCompany } from '@/lib/company-context';

interface JournalLine {
  account_id: number;
  account_code: string;
  account_name: string;
  debit: number;
  credit: number;
  name: string;
}

export default function CreateJournalEntryPage() {
  const router = useRouter();
  const { activeCompany, companyCode } = useCompany();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [entry, setEntry] = useState({
    date: new Date().toISOString().split('T')[0],
    ref: '',
    journal_id: '',
  });
  
  const [lines, setLines] = useState<JournalLine[]>([
    { account_id: 0, account_code: '', account_name: '', debit: 0, credit: 0, name: '' },
    { account_id: 0, account_code: '', account_name: '', debit: 0, credit: 0, name: '' },
  ]);

  const addLine = () => {
    setLines([...lines, { account_id: 0, account_code: '', account_name: '', debit: 0, credit: 0, name: '' }]);
  };

  const removeLine = (index: number) => {
    if (lines.length > 2) {
      setLines(lines.filter((_, i) => i !== index));
    }
  };

  const updateLine = (index: number, field: keyof JournalLine, value: any) => {
    const newLines = [...lines];
    newLines[index] = { ...newLines[index], [field]: value };
    setLines(newLines);
  };

  const totalDebit = lines.reduce((sum, line) => sum + line.debit, 0);
  const totalCredit = lines.reduce((sum, line) => sum + line.credit, 0);
  const isBalanced = totalDebit === totalCredit && totalDebit > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isBalanced) {
      setError('Journal entry must be balanced (Debit = Credit)');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/odoo/batari/journal-entries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: entry.date,
          ref: entry.ref,
          journal_id: parseInt(entry.journal_id),
          lines: lines.map(line => ({
            account_id: line.account_id,
            name: line.name,
            debit: line.debit,
            credit: line.credit,
          })),
        }),
      });
      
      const result = await response.json();
      
      if (result.error) {
        setError(result.error);
      } else {
        router.push('/apps/accounting/journal-entries');
      }
    } catch (err) {
      setError('Failed to create Journal Entry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      <header className="bg-white shadow-sm">
        <div className="max-w-[1920px] mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/apps/accounting/journal-entries"
                className="p-2 hover:bg-slate-100 rounded-full"
                style={{ color: '#0f172a' }}
              >
                <Home className="h-6 w-6" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: '#0f172a' }}>
                  Create Journal Entry
                </h1>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  New Journal Entry
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded text-sm font-bold" style={{ 
                backgroundColor: activeCompany === 'batari' ? '#dcfce7' : '#dbeafe',
                color: activeCompany === 'batari' ? '#166534' : '#1e40af'
              }}>
                {activeCompany === 'batari' ? '⚡ BATARI' : '🏢 AMI'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        <form onSubmit={handleSubmit}>
          {/* Entry Info */}
          <div className="shadow-sm rounded-lg p-6 mb-6" style={{ backgroundColor: '#ffffff' }}>
            <h2 className="text-lg font-bold mb-4" style={{ color: '#0f172a' }}>Entry Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold mb-2" style={{ color: '#0f172a' }}>Date</label>
                <input
                  type="date"
                  value={entry.date}
                  onChange={(e) => setEntry({ ...entry, date: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ borderColor: '#e2e8f0' }}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold mb-2" style={{ color: '#0f172a' }}>Reference</label>
                <input
                  type="text"
                  value={entry.ref}
                  onChange={(e) => setEntry({ ...entry, ref: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ borderColor: '#e2e8f0' }}
                  placeholder="Optional reference"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-2" style={{ color: '#0f172a' }}>Journal</label>
                <select
                  value={entry.journal_id}
                  onChange={(e) => setEntry({ ...entry, journal_id: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ borderColor: '#e2e8f0' }}
                  required
                >
                  <option value="">Select Journal</option>
                  <option value="1">Miscellaneous Operations</option>
                  <option value="2">Sales</option>
                  <option value="3">Purchases</option>
                  <option value="4">Bank</option>
                  <option value="5">Cash</option>
                </select>
              </div>
            </div>
          </div>

          {/* Journal Lines */}
          <div className="shadow-sm rounded-lg p-6 mb-6" style={{ backgroundColor: '#ffffff' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold" style={{ color: '#0f172a' }}>Journal Items</h2>
              <button
                type="button"
                onClick={addLine}
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
              >
                Add Line
              </button>
            </div>

            <div className="space-y-4">
              {lines.map((line, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-lg" style={{ backgroundColor: '#f8fafc' }}>
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Account Name"
                      value={line.account_name}
                      onChange={(e) => updateLine(index, 'account_name', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      style={{ borderColor: '#e2e8f0' }}
                    />
                  </div>
                  <div className="w-32">
                    <input
                      type="number"
                      placeholder="Debit"
                      value={line.debit || ''}
                      onChange={(e) => updateLine(index, 'debit', parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      style={{ borderColor: '#e2e8f0' }}
                    />
                  </div>
                  <div className="w-32">
                    <input
                      type="number"
                      placeholder="Credit"
                      value={line.credit || ''}
                      onChange={(e) => updateLine(index, 'credit', parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      style={{ borderColor: '#e2e8f0' }}
                    />
                  </div>
                  <div className="w-32">
                    <input
                      type="text"
                      placeholder="Description"
                      value={line.name}
                      onChange={(e) => updateLine(index, 'name', e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      style={{ borderColor: '#e2e8f0' }}
                    />
                  </div>
                  {lines.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeLine(index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="mt-6 pt-6 border-t" style={{ borderColor: '#e2e8f0' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-sm font-bold" style={{ color: '#0f172a' }}>Total Debit</p>
                    <p className="text-lg font-bold" style={{ color: totalDebit > 0 ? '#16a34a' : '#64748b' }}>
                      Rp {totalDebit.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: '#0f172a' }}>Total Credit</p>
                    <p className="text-lg font-bold" style={{ color: totalCredit > 0 ? '#dc2626' : '#64748b' }}>
                      Rp {totalCredit.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
                <div>
                  {isBalanced ? (
                    <span className="px-4 py-2 rounded-full text-sm font-bold" style={{ backgroundColor: '#dcfce7', color: '#16a34a' }}>
                      ✓ Balanced
                    </span>
                  ) : (
                    <span className="px-4 py-2 rounded-full text-sm font-bold" style={{ backgroundColor: '#fee2e2', color: '#dc2626' }}>
                      ✗ Not Balanced
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: '#fee2e2', color: '#dc2626' }}>
              {error}
            </div>
          )}

          {/* Submit Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Link
              href="/apps/accounting/journal-entries"
              className="px-4 py-2 rounded font-bold transition-colors"
              style={{ backgroundColor: '#f8fafc', color: '#475569' }}
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading || !isBalanced}
              className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
            >
              <Save className="h-4 w-4" />
              {loading ? 'Creating...' : 'Create Journal Entry'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
