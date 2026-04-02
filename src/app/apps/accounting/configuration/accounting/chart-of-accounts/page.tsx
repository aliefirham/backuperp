'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Home, Plus, Search, Filter, Eye, Download } from 'lucide-react';
import { useCompany } from '@/lib/company-context';

interface Account {
  id: number;
  code: string;
  name: string;
  type: 'Asset' | 'Liability' | 'Equity' | 'Income' | 'Expense';
  debit: number;
  credit: number;
  balance: number;
}

export default function ChartOfAccountsPage() {
  const { activeCompany, companyCode } = useCompany();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    const fetchAccounts = async () => {
      setLoading(true);
      setError(null);
      
      try {
        if (activeCompany !== 'batari') {
          setLoading(false);
          return;
        }
        
        const response = await fetch('/api/odoo/batari/chart-of-accounts');
        const result = await response.json();
        
        if (result.error) {
          setError(result.error);
        } else {
          setAccounts(result.data);
        }
      } catch (err) {
        setError('Failed to load Chart of Accounts');
      } finally {
        setLoading(false);
      }
    };
    
    fetchAccounts();
  }, [activeCompany]);

  const filteredAccounts = accounts.filter((account) => {
    const matchesSearch = account.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         account.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || account.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const getTypeBadge = (type: string) => {
    const colors: any = {
      Asset: { bg: '#dcfce7', color: '#16a34a' },
      Liability: { bg: '#fee2e2', color: '#dc2626' },
      Equity: { bg: '#dbeafe', color: '#1e40af' },
      Income: { bg: '#dcfce7', color: '#16a34a' },
      Expense: { bg: '#fee2e2', color: '#dc2626' },
    };
    const color = colors[type] || { bg: '#f1f5f9', color: '#64748b' };
    return (
      <span className="px-2 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: color.bg, color: color.color }}>
        {type}
      </span>
    );
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      <header className="bg-white shadow-sm">
        <div className="max-w-[1920px] mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/apps/accounting"
                className="p-2 hover:bg-slate-100 rounded-full"
                style={{ color: '#0f172a' }}
              >
                <Home className="h-6 w-6 sm:h-8 sm:w-8" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: '#0f172a' }}>
                  Chart of Accounts
                </h1>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  All Accounts
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
              >
                <Plus className="h-4 w-4" />
                New Account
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

      <nav className="bg-white border-b" style={{ borderColor: '#e2e8f0' }}>
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="flex items-center justify-between py-4">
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
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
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

      <main className="max-w-[1920px] mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-lg font-bold" style={{ color: '#0f172a' }}>Loading Chart of Accounts...</p>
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
                  <span className="text-sm font-bold" style={{ color: '#0f172a' }}>Actions</span>
                </div>
              </div>
            </div>

            <div className="divide-y divide-[#e2e8f0]">
              {filteredAccounts.map((account) => (
                <div
                  key={account.id}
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
                        {getTypeBadge(account.type)}
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="w-32 text-right">
                        <p className="text-sm" style={{ color: '#0f172a' }}>
                          {formatCurrency(account.debit)}
                        </p>
                      </div>
                      <div className="w-32 text-right">
                        <p className="text-sm" style={{ color: '#0f172a' }}>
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
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/apps/accounting/configuration/accounting/chart-of-accounts/${account.id}`}
                          className="p-1 hover:bg-slate-100 rounded"
                          style={{ color: '#2563eb' }}
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
