'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Home, Search, Upload, CheckCircle, Clock, Edit, ChevronDown, FileText, Download, RefreshCw } from 'lucide-react';
import { useCompany } from '@/lib/company-context';

interface CashBookEntry {
  id: number;
  date: string;
  description: string;
  account_code: string;
  account_name: string;
  partner: string;
  reference: string;
  debit: number;
  credit: number;
  balance: number;
  reconciled: boolean;
  type: 'receipt' | 'payment';
}

interface CashBookData {
  account: {
    code: string;
    name: string;
    current_balance: number;
  };
  entries: CashBookEntry[];
  count: number;
  error?: string;
}

export default function CashBookDetail() {
  const { activeCompany, companyCode } = useCompany();
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [entries, setEntries] = useState<CashBookEntry[]>([]);
  const [accountInfo, setAccountInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data from Odoo based on active company
  useEffect(() => {
    const fetchCashBook = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Only fetch for Batari company
        if (activeCompany !== 'batari') {
          setAccountInfo({
            code: '11120001',
            name: 'Bank BCA (Demo)',
            current_balance: 24700474.21,
          });
          setLoading(false);
          return;
        }
        
        // Fetch from Odoo Batari API
        const response = await fetch('/api/odoo/batari/cash-book?accountCode=11120001&limit=200');
        const data: CashBookData = await response.json();
        
        if (data.error) {
          setError(data.error);
        } else {
          setAccountInfo(data.account);
          setEntries(data.entries);
        }
      } catch (err) {
        console.error('Error fetching cash book:', err);
        setError('Failed to load data from Odoo. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchCashBook();
  }, [activeCompany]);

  // Filter entries
  const filteredEntries = entries.filter((entry) => {
    const matchesSearch = entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.partner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.account_code.includes(searchTerm);
    const matchesDate = !dateFilter || entry.date === dateFilter;
    return matchesSearch && matchesDate;
  });

  // Format currency
  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Header */}

      {/* Toolbar */}
      <nav className="bg-white border-b" style={{ borderColor: '#e2e8f0' }}>
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Left: Filters */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: '#94a3b8' }} />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ borderColor: '#e2e8f0', backgroundColor: '#ffffff' }}
                />
              </div>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ borderColor: '#e2e8f0', backgroundColor: '#ffffff' }}
              />
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#f8fafc', color: '#475569' }}
                title="Refresh data from Odoo"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </button>
              <button
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#f8fafc', color: '#475569' }}
              >
                <Upload className="h-4 w-4" />
                Upload
              </button>
              <button
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#f8fafc', color: '#475569' }}
              >
                <FileText className="h-4 w-4" />
                Dashboard
              </button>
              <button
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
              >
                <CheckCircle className="h-4 w-4" />
                Bank Matching
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-[1920px] mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center py-12">
            <RefreshCw className="h-12 w-12 mx-auto mb-4 animate-spin" style={{ color: '#2563eb' }} />
            <p className="text-lg font-bold" style={{ color: '#0f172a' }}>Loading data from Odoo...</p>
            <p className="text-sm" style={{ color: '#64748b' }}>Fetching {companyCode} cash book</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-lg font-bold mb-4" style={{ color: '#dc2626' }}>Error Loading Data</p>
            <p className="text-sm mb-4" style={{ color: '#64748b' }}>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded font-bold"
              style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {/* Transaction List */}
            <div
              className="shadow-sm rounded-lg overflow-hidden"
              style={{ backgroundColor: '#ffffff' }}
            >
              {/* Table Header */}
              <div className="bg-slate-50 border-b px-6 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-300"
                    />
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>
                      Date
                    </span>
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>
                      Description
                    </span>
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>
                      Account
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>
                      Amount
                    </span>
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>
                      Reconciled
                    </span>
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>
                      Actions
                    </span>
                  </div>
                </div>
              </div>

              {/* Transaction Rows */}
              <div className="divide-y divide-[#e2e8f0]">
                {filteredEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="px-6 py-4 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-slate-300"
                        />
                        <div className="w-24">
                          <p className="text-sm font-bold" style={{ color: '#0f172a' }}>
                            {formatDate(entry.date)}
                          </p>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold" style={{ color: '#0f172a' }}>
                            {entry.description}
                          </p>
                          <p className="text-xs" style={{ color: '#64748b' }}>
                            {entry.partner}
                          </p>
                        </div>
                        <div className="w-48">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4" style={{ color: '#16a34a' }} />
                            <div>
                              <p className="text-sm font-mono" style={{ color: '#64748b' }}>
                                {entry.account_code}
                              </p>
                              <p className="text-sm" style={{ color: '#0f172a' }}>
                                {entry.account_name}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="w-32 text-right">
                          <p
                            className="text-sm font-bold"
                            style={{ color: entry.type === 'receipt' ? '#16a34a' : '#dc2626' }}
                          >
                            {entry.type === 'receipt' ? '+' : '-'}
                            {formatCurrency(entry.type === 'receipt' ? entry.debit : entry.credit)}
                          </p>
                          <p className="text-xs" style={{ color: '#64748b' }}>
                            {entry.reference}
                          </p>
                        </div>
                        <div className="w-24">
                          {entry.reconciled ? (
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: '#dcfce7', color: '#16a34a' }}>
                              <CheckCircle className="h-3 w-3" />
                              Reconciled
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: '#fef3c7', color: '#d97706' }}>
                              <Clock className="h-3 w-3" />
                              Pending
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="p-1 hover:bg-slate-100 rounded" style={{ color: '#64748b' }}>
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-1 hover:bg-slate-100 rounded" style={{ color: '#64748b' }}>
                            <ChevronDown className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="bg-slate-50 border-t px-6 py-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm" style={{ color: '#64748b' }}>
                    1-{filteredEntries.length} / {filteredEntries.length}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      className="px-3 py-1 rounded border text-sm font-bold disabled:opacity-50"
                      style={{ borderColor: '#e2e8f0', color: '#475569', backgroundColor: '#ffffff' }}
                      disabled
                    >
                      Previous
                    </button>
                    <button
                      className="px-3 py-1 rounded border text-sm font-bold disabled:opacity-50"
                      style={{ borderColor: '#e2e8f0', color: '#475569', backgroundColor: '#ffffff' }}
                      disabled
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Export Button */}
            <div className="mt-4 flex justify-end">
              <button
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#f8fafc', color: '#475569' }}
              >
                <Download className="h-4 w-4" />
                Export to Excel
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
