'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Home, BookOpen, Search, Filter, Download, ChevronRight } from 'lucide-react';
import { useCompany } from '@/lib/company-context';

interface AccountBalance {
  code: string;
  name: string;
  type: string;
  debit: number;
  credit: number;
  balance: number;
}

export default function GeneralLedgerPage() {
  const { activeCompany, companyCode } = useCompany();
  const [accounts, setAccounts] = useState<AccountBalance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [accountType, setAccountType] = useState('all');

  // Fetch General Ledger data
  useEffect(() => {
    const fetchGeneralLedger = async () => {
      setLoading(true);
      setError(null);
      
      try {
        if (activeCompany !== 'batari') {
          setLoading(false);
          return;
        }
        
        // Fetch from Odoo Batari API
        const response = await fetch('/api/odoo/batari/general-ledger');
        const result = await response.json();
        
        if (result.error) {
          setError(result.error);
        } else {
          setAccounts(result.data);
        }
      } catch (err) {
        setError('Failed to load General Ledger data');
      } finally {
        setLoading(false);
      }
    };
    
    fetchGeneralLedger();
  }, [activeCompany]);

  // Filter accounts
  const filteredAccounts = accounts.filter((account) => {
    const matchesSearch = account.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         account.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = accountType === 'all' || account.type === accountType;
    return matchesSearch && matchesType;
  });

  // Format currency
  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Get account type color
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Asset': return '#16a34a';
      case 'Liability': return '#dc2626';
      case 'Equity': return '#2563eb';
      case 'Income': return '#059669';
      case 'Expense': return '#dc2626';
      default: return '#64748b';
    }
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
                  placeholder="Search accounts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ borderColor: '#e2e8f0', backgroundColor: '#ffffff' }}
                />
              </div>
              <select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ borderColor: '#e2e8f0', backgroundColor: '#ffffff' }}
              >
                <option value="all">All Types</option>
                <option value="Asset">Assets</option>
                <option value="Liability">Liabilities</option>
                <option value="Equity">Equity</option>
                <option value="Income">Income</option>
                <option value="Expense">Expenses</option>
              </select>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#f8fafc', color: '#475569' }}
              >
                <Download className="h-4 w-4" />
                Export
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-[1920px] mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-lg font-bold" style={{ color: '#0f172a' }}>Loading General Ledger...</p>
            <p className="text-sm" style={{ color: '#64748b' }}>Fetching from Odoo {companyCode}</p>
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
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
              <div className="shadow-sm rounded-lg" style={{ backgroundColor: '#ffffff' }}>
                <div className="p-6">
                  <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>Total Accounts</p>
                  <p className="text-2xl font-extrabold" style={{ color: '#16a34a' }}>{filteredAccounts.length}</p>
                </div>
              </div>
              <div className="shadow-sm rounded-lg" style={{ backgroundColor: '#ffffff' }}>
                <div className="p-6">
                  <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>Assets</p>
                  <p className="text-2xl font-extrabold" style={{ color: '#16a34a' }}>
                    {filteredAccounts.filter(a => a.type === 'Asset').length}
                  </p>
                </div>
              </div>
              <div className="shadow-sm rounded-lg" style={{ backgroundColor: '#ffffff' }}>
                <div className="p-6">
                  <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>Liabilities</p>
                  <p className="text-2xl font-extrabold" style={{ color: '#dc2626' }}>
                    {filteredAccounts.filter(a => a.type === 'Liability').length}
                  </p>
                </div>
              </div>
              <div className="shadow-sm rounded-lg" style={{ backgroundColor: '#ffffff' }}>
                <div className="p-6">
                  <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>Equity</p>
                  <p className="text-2xl font-extrabold" style={{ color: '#2563eb' }}>
                    {filteredAccounts.filter(a => a.type === 'Equity').length}
                  </p>
                </div>
              </div>
              <div className="shadow-sm rounded-lg" style={{ backgroundColor: '#ffffff' }}>
                <div className="p-6">
                  <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>Income</p>
                  <p className="text-2xl font-extrabold" style={{ color: '#059669' }}>
                    {filteredAccounts.filter(a => a.type === 'Income').length}
                  </p>
                </div>
              </div>
            </div>

            {/* Accounts Table */}
            <div className="shadow-sm rounded-lg overflow-hidden" style={{ backgroundColor: '#ffffff' }}>
              <div className="bg-slate-50 border-b px-6 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Code</span>
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Account Name</span>
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Type</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Debit</span>
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Credit</span>
                    <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Balance</span>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-[#e2e8f0]">
                {filteredAccounts.map((account) => (
                  <div
                    key={account.code}
                    className="px-6 py-4 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-32">
                          <p className="text-sm font-mono font-bold" style={{ color: '#0f172a' }}>
                            {account.code}
                          </p>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold" style={{ color: '#0f172a' }}>
                            {account.name}
                          </p>
                        </div>
                        <div className="w-32">
                          <span
                            className="px-2 py-1 rounded-full text-xs font-bold"
                            style={{ 
                              backgroundColor: `${getTypeColor(account.type)}20`,
                              color: getTypeColor(account.type)
                            }}
                          >
                            {account.type}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="w-32 text-right">
                          <p className="text-sm font-bold" style={{ color: '#0f172a' }}>
                            {formatCurrency(account.debit)}
                          </p>
                        </div>
                        <div className="w-32 text-right">
                          <p className="text-sm font-bold" style={{ color: '#0f172a' }}>
                            {formatCurrency(account.credit)}
                          </p>
                        </div>
                        <div className="w-32 text-right">
                          <p
                            className="text-sm font-bold"
                            style={{ 
                              color: account.balance >= 0 ? '#16a34a' : '#dc2626'
                            }}
                          >
                            {formatCurrency(account.balance)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
