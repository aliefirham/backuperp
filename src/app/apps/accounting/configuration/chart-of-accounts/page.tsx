'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Home, Plus, Search, TrendingUp, Wallet, Building2, CreditCard, DollarSign, PieChart } from 'lucide-react';

// Account types
const ACCOUNT_TYPES = [
  { id: 'asset', name: 'Asset', icon: Wallet, color: '#2563eb' },
  { id: 'liability', name: 'Liability', icon: CreditCard, color: '#dc2626' },
  { id: 'equity', name: 'Equity', icon: Building2, color: '#16a34a' },
  { id: 'income', name: 'Income', icon: TrendingUp, color: '#059669' },
  { id: 'expense', name: 'Expense', icon: DollarSign, color: '#dc2626' },
];

// Default accounts (Odoo-style)
const DEFAULT_ACCOUNTS = [
  { code: '1-1000', name: 'Cash', type: 'asset', balance: 285000000 },
  { code: '1-1100', name: 'Cash on Hand', type: 'asset', balance: 5000000 },
  { code: '1-1200', name: 'Bank BCA', type: 'asset', balance: 150000000 },
  { code: '1-1300', name: 'Bank Mandiri', type: 'asset', balance: 130000000 },
  { code: '1-2000', name: 'Accounts Receivable', type: 'asset', balance: 45000000 },
  { code: '1-3000', name: 'Inventory', type: 'asset', balance: 120000000 },
  
  { code: '2-1000', name: 'Accounts Payable', type: 'liability', balance: 35000000 },
  { code: '2-2000', name: 'Short-term Loans', type: 'liability', balance: 50000000 },
  
  { code: '3-1000', name: 'Owner Equity', type: 'equity', balance: 500000000 },
  { code: '3-2000', name: 'Retained Earnings', type: 'equity', balance: 150000000 },
  
  { code: '4-1000', name: 'Sales - Solar Panels', type: 'income', balance: 450000000 },
  { code: '4-2000', name: 'Sales - Installation', type: 'income', balance: 120000000 },
  { code: '4-3000', name: 'Sales - Maintenance', type: 'income', balance: 45000000 },
  
  { code: '5-1000', name: 'Cost of Goods Sold', type: 'expense', balance: 280000000 },
  { code: '5-2000', name: 'Salaries', type: 'expense', balance: 85000000 },
  { code: '5-3000', name: 'Office Expenses', type: 'expense', balance: 25000000 },
];

export default function ChartOfAccounts() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [accounts, setAccounts] = useState(DEFAULT_ACCOUNTS);

  // Filter accounts
  const filteredAccounts = accounts.filter((acc) => {
    const matchesSearch = acc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         acc.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = activeTab === 'all' || acc.type === activeTab;
    return matchesSearch && matchesType;
  });

  // Get account by type
  const getAccountsByType = (type: string) => {
    return accounts.filter(acc => acc.type === type);
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Header */}

      {/* Navigation */}
      <nav className="bg-white border-b" style={{ borderColor: '#e2e8f0' }}>
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Account Type Tabs */}
            <div className="flex space-x-4 overflow-x-auto whitespace-nowrap">
              <button
                onClick={() => setActiveTab('all')}
                className="border-b-2 py-2 px-4 font-bold flex-shrink-0 transition-colors"
                style={{
                  borderBottomColor: activeTab === 'all' ? '#2563eb' : 'transparent',
                  backgroundColor: activeTab === 'all' ? '#eff6ff' : 'transparent',
                  color: activeTab === 'all' ? '#2563eb' : '#64748b',
                }}
              >
                All Accounts
              </button>
              {ACCOUNT_TYPES.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setActiveTab(type.id)}
                  className="border-b-2 py-2 px-4 font-bold flex-shrink-0 transition-colors flex items-center gap-2"
                  style={{
                    borderBottomColor: activeTab === type.id ? type.color : 'transparent',
                    backgroundColor: activeTab === type.id ? '#eff6ff' : 'transparent',
                    color: activeTab === type.id ? type.color : '#64748b',
                  }}
                >
                  <type.icon className="h-4 w-4" />
                  {type.name}
                </button>
              ))}
            </div>

            {/* Search & Add */}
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
              <button
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
              >
                <Plus className="h-4 w-4" />
                New Account
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-[1920px] mx-auto px-4 py-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          {ACCOUNT_TYPES.map((type) => {
            const typeAccounts = getAccountsByType(type.id);
            const totalBalance = typeAccounts.reduce((sum, acc) => sum + acc.balance, 0);
            
            return (
              <div
                key={type.id}
                className="shadow-sm rounded-lg overflow-hidden"
                style={{ backgroundColor: '#ffffff' }}
              >
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <type.icon className="h-6 w-6" style={{ color: type.color }} />
                    <h3 className="font-bold" style={{ color: '#0f172a' }}>{type.name}</h3>
                  </div>
                  <p className="text-2xl font-extrabold" style={{ color: type.color }}>
                    {typeAccounts.length}
                  </p>
                  <p className="text-sm" style={{ color: '#64748b' }}>
                    {formatCurrency(totalBalance)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Accounts Table */}
        <div
          className="shadow-sm rounded-lg overflow-hidden"
          style={{ backgroundColor: '#ffffff' }}
        >
          <div className="p-6">
            <h2 className="text-lg font-bold mb-4" style={{ color: '#0f172a' }}>
              Accounts ({filteredAccounts.length})
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                    <th className="text-left py-3 font-bold" style={{ color: '#0f172a' }}>Code</th>
                    <th className="text-left py-3 font-bold" style={{ color: '#0f172a' }}>Account Name</th>
                    <th className="text-left py-3 font-bold" style={{ color: '#0f172a' }}>Type</th>
                    <th className="text-right py-3 font-bold" style={{ color: '#0f172a' }}>Balance</th>
                    <th className="text-center py-3 font-bold" style={{ color: '#0f172a' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAccounts.map((account) => {
                    const accountType = ACCOUNT_TYPES.find(t => t.id === account.type);
                    return (
                      <tr key={account.code} style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td className="py-3" style={{ color: '#0f172a', fontFamily: 'monospace' }}>
                          {account.code}
                        </td>
                        <td className="py-3" style={{ color: '#0f172a' }}>
                          <div className="flex items-center gap-2">
                            {accountType && <accountType.icon className="h-4 w-4" style={{ color: accountType.color }} />}
                            {account.name}
                          </div>
                        </td>
                        <td className="py-3">
                          <span
                            className="px-3 py-1 rounded-full text-sm font-bold"
                            style={{
                              backgroundColor: `${accountType?.color}20`,
                              color: accountType?.color,
                            }}
                          >
                            {accountType?.name}
                          </span>
                        </td>
                        <td className="py-3 text-right font-bold" style={{ color: '#0f172a' }}>
                          {formatCurrency(account.balance)}
                        </td>
                        <td className="py-3 text-center">
                          <button
                            className="px-3 py-1 rounded font-bold text-sm transition-colors"
                            style={{ backgroundColor: '#eff6ff', color: '#2563eb' }}
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Linkage Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Income Accounts - Linked to Quotations */}
          <div
            className="shadow-sm rounded-lg overflow-hidden"
            style={{ backgroundColor: '#ffffff' }}
          >
            <div className="p-6">
              <h3 className="text-lg font-bold mb-4" style={{ color: '#0f172a' }}>
                📊 Income Accounts - Linked to Quotations
              </h3>
              <div className="space-y-3">
                {getAccountsByType('income').map((acc) => (
                  <div
                    key={acc.code}
                    className="p-3 rounded-lg flex items-center justify-between"
                    style={{ backgroundColor: '#f0fdf4' }}
                  >
                    <div>
                      <p className="font-bold" style={{ color: '#0f172a' }}>{acc.name}</p>
                      <p className="text-sm" style={{ color: '#64748b' }}>Code: {acc.code}</p>
                    </div>
                    <p className="font-bold" style={{ color: '#059669' }}>
                      {formatCurrency(acc.balance)}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-sm mt-4" style={{ color: '#64748b' }}>
                💡 These accounts are automatically credited when quotations are confirmed
              </p>
            </div>
          </div>

          {/* Cash Accounts - Linked to Bank */}
          <div
            className="shadow-sm rounded-lg overflow-hidden"
            style={{ backgroundColor: '#ffffff' }}
          >
            <div className="p-6">
              <h3 className="text-lg font-bold mb-4" style={{ color: '#0f172a' }}>
                💵 Cash & Bank Accounts
              </h3>
              <div className="space-y-3">
                {getAccountsByType('asset').filter(acc => 
                  acc.code.startsWith('1-1')
                ).map((acc) => (
                  <div
                    key={acc.code}
                    className="p-3 rounded-lg flex items-center justify-between"
                    style={{ backgroundColor: '#eff6ff' }}
                  >
                    <div>
                      <p className="font-bold" style={{ color: '#0f172a' }}>{acc.name}</p>
                      <p className="text-sm" style={{ color: '#64748b' }}>Code: {acc.code}</p>
                    </div>
                    <p className="font-bold" style={{ color: '#2563eb' }}>
                      {formatCurrency(acc.balance)}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-sm mt-4" style={{ color: '#64748b' }}>
                💡 Account 1-1000 (Cash) is the default cash account for all transactions
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
