'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Home, ArrowLeft, CheckCircle, XCircle, Clock, Download, Edit, Trash2 } from 'lucide-react';
import { useCompany } from '@/lib/company-context';

interface JournalEntry {
  id: number;
  name: string;
  date: string;
  partnerId: number | null;
  partnerName: string | null;
  journalId: number;
  journalName: string;
  state: 'draft' | 'posted' | 'cancel';
  moveType: string;
  amountTotal: number;
  ref: string | null;
  lines: JournalLine[];
}

interface JournalLine {
  id: number;
  account_id: number;
  account_code: string;
  account_name: string;
  debit: number;
  credit: number;
  balance: number;
  partner_name: string | null;
  name: string;
}

export default function JournalEntryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { activeCompany, companyCode } = useCompany();
  const [entry, setEntry] = useState<JournalEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEntry = async () => {
      setLoading(true);
      setError(null);
      
      try {
        if (activeCompany !== 'batari') {
          setLoading(false);
          return;
        }
        
        const response = await fetch(`/api/odoo/batari/journal-entries/${params.id}`);
        const result = await response.json();
        
        if (result.error) {
          setError(result.error);
        } else {
          setEntry(result.data);
        }
      } catch (err) {
        setError('Failed to load Journal Entry');
      } finally {
        setLoading(false);
      }
    };
    
    if (params.id) {
      fetchEntry();
    }
  }, [params.id, activeCompany]);

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const getStateBadge = (state: string) => {
    switch (state) {
      case 'posted':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold" style={{ backgroundColor: '#dcfce7', color: '#16a34a' }}><CheckCircle className="h-4 w-4" /> Posted</span>;
      case 'draft':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold" style={{ backgroundColor: '#fef3c7', color: '#d97706' }}><Clock className="h-4 w-4" /> Draft</span>;
      case 'cancel':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold" style={{ backgroundColor: '#fee2e2', color: '#dc2626' }}><XCircle className="h-4 w-4" /> Cancelled</span>;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f1f5f9' }}>
        <div className="text-center">
          <p className="text-lg font-bold" style={{ color: '#0f172a' }}>Loading Journal Entry...</p>
          <p className="text-sm" style={{ color: '#64748b' }}>Fetching from Odoo {companyCode}</p>
        </div>
      </div>
    );
  }

  if (error || !entry) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
        <header className="bg-white shadow-sm">
          <div className="max-w-[1920px] mx-auto px-4 py-4">
            <Link href="/apps/accounting/journal-entries" className="flex items-center gap-2 text-blue-600">
              <ArrowLeft className="h-5 w-5" />
              Back to Journal Entries
            </Link>
          </div>
        </header>
        <div className="text-center py-12">
          <p className="text-lg font-bold mb-4" style={{ color: '#dc2626' }}>{error || 'Entry not found'}</p>
          <button
            onClick={() => router.back()}
            className="px-4 py-2 rounded font-bold"
            style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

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
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: '#0f172a' }}>
                  {entry.name}
                </h1>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  {entry.journalName} • {entry.date}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {entry.state === 'draft' && (
                <>
                  <button className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2" style={{ backgroundColor: '#2563eb', color: '#ffffff' }}>
                    <Edit className="h-4 w-4" />
                    Edit
                  </button>
                  <button className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2" style={{ backgroundColor: '#dc2626', color: '#ffffff' }}>
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </>
              )}
              <button className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2" style={{ backgroundColor: '#f8fafc', color: '#475569' }}>
                <Download className="h-4 w-4" />
                Export
              </button>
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

      <main className="max-w-[1920px] mx-auto px-4 py-6">
        {/* Entry Info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="shadow-sm rounded-lg p-4" style={{ backgroundColor: '#ffffff' }}>
            <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>Reference</p>
            <p className="text-lg font-bold" style={{ color: '#0f172a' }}>{entry.ref || '-'}</p>
          </div>
          <div className="shadow-sm rounded-lg p-4" style={{ backgroundColor: '#ffffff' }}>
            <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>Date</p>
            <p className="text-lg font-bold" style={{ color: '#0f172a' }}>{entry.date}</p>
          </div>
          <div className="shadow-sm rounded-lg p-4" style={{ backgroundColor: '#ffffff' }}>
            <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>Journal</p>
            <p className="text-lg font-bold" style={{ color: '#0f172a' }}>{entry.journalName}</p>
          </div>
          <div className="shadow-sm rounded-lg p-4" style={{ backgroundColor: '#ffffff' }}>
            <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>Status</p>
            <div>{getStateBadge(entry.state)}</div>
          </div>
        </div>

        {/* Journal Lines */}
        <div className="shadow-sm rounded-lg overflow-hidden" style={{ backgroundColor: '#ffffff' }}>
          <div className="bg-slate-50 border-b px-6 py-3">
            <h2 className="text-lg font-bold" style={{ color: '#0f172a' }}>Journal Items</h2>
          </div>

          <div className="divide-y divide-[#e2e8f0]">
            {entry.lines.map((line) => (
              <div
                key={line.id}
                className="px-6 py-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-32">
                      <p className="text-sm font-mono font-bold" style={{ color: '#0f172a' }}>
                        {line.account_code}
                      </p>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold" style={{ color: '#0f172a' }}>
                        {line.account_name}
                      </p>
                      {line.partner_name && (
                        <p className="text-xs" style={{ color: '#64748b' }}>
                          {line.partner_name}
                        </p>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm" style={{ color: '#0f172a' }}>
                        {line.name}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-32 text-right">
                      <p className="text-sm font-bold" style={{ color: line.debit > 0 ? '#16a34a' : '#64748b' }}>
                        {formatCurrency(line.debit)}
                      </p>
                    </div>
                    <div className="w-32 text-right">
                      <p className="text-sm font-bold" style={{ color: line.credit > 0 ? '#dc2626' : '#64748b' }}>
                        {formatCurrency(line.credit)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="bg-slate-50 border-t px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-32 text-right">
                  <p className="text-sm font-bold" style={{ color: '#0f172a' }}>
                    Total Debit
                  </p>
                </div>
                <div className="w-32 text-right">
                  <p className="text-lg font-bold" style={{ color: '#16a34a' }}>
                    {formatCurrency(entry.lines.reduce((sum, line) => sum + line.debit, 0))}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-32 text-right">
                  <p className="text-sm font-bold" style={{ color: '#0f172a' }}>
                    Total Credit
                  </p>
                </div>
                <div className="w-32 text-right">
                  <p className="text-lg font-bold" style={{ color: '#dc2626' }}>
                    {formatCurrency(entry.lines.reduce((sum, line) => sum + line.credit, 0))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
