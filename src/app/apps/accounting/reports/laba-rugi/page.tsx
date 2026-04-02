'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Home, TrendingUp, FileText, Calendar, Download } from 'lucide-react';

// Odoo-based account structure
const ACCOUNT_STRUCTURE = {
  income: [
    { code: '41000010', name: 'Sales', balance: 570000000 },
  ],
  cogs: [
    { code: '51000010', name: 'Cost of Goods Sold', balance: 280000000 },
    { code: '51000020', name: 'Purchases - Raw Materials', balance: 85000000 },
  ],
  expenses: [
    { code: '52000001', name: 'Biaya Kerjasama (Bagi Hasil)', balance: 45000000 },
    { code: '52000010', name: 'Salaries', balance: 85000000 },
    { code: '52000020', name: 'Office Expenses', balance: 25000000 },
    { code: '52000030', name: 'Utilities', balance: 8000000 },
    { code: '52000040', name: 'Marketing', balance: 15000000 },
  ],
};

export default function LaporanLabaRugi() {
  const [period, setPeriod] = useState('monthly');
  const [month, setMonth] = useState('2026-03');

  // Calculate totals
  const totalIncome = ACCOUNT_STRUCTURE.income.reduce((sum, acc) => sum + acc.balance, 0);
  const totalCOGS = ACCOUNT_STRUCTURE.cogs.reduce((sum, acc) => sum + acc.balance, 0);
  const grossProfit = totalIncome - totalCOGS;
  const totalExpenses = ACCOUNT_STRUCTURE.expenses.reduce((sum, acc) => sum + acc.balance, 0);
  const netIncome = grossProfit - totalExpenses;

  // Format currency
  const formatCurrency = (amount: number) => {
    return `Rp ${amount.toLocaleString()}`;
  };

  // Format percentage
  const formatPercent = (amount: number, base: number) => {
    return `${((amount / base) * 100).toFixed(1)}%`;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
      {/* Header */}

      {/* Toolbar */}
      <nav className="bg-white border-b" style={{ borderColor: '#e2e8f0' }}>
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Period Selection */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" style={{ color: '#64748b' }} />
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ borderColor: '#e2e8f0', backgroundColor: '#ffffff' }}
                >
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
              {period === 'monthly' && (
                <input
                  type="month"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ borderColor: '#e2e8f0', backgroundColor: '#ffffff' }}
                />
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                className="px-4 py-2 rounded font-bold transition-colors flex items-center gap-2"
                style={{ backgroundColor: '#2563eb', color: '#ffffff' }}
              >
                <Download className="h-4 w-4" />
                Export PDF
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-[1200px] mx-auto px-4 py-6">
        {/* Report Header */}
        <div
          className="shadow-sm rounded-lg mb-6"
          style={{ backgroundColor: '#ffffff' }}
        >
          <div className="p-6 text-center">
            <h2 className="text-xl font-bold mb-2" style={{ color: '#0f172a' }}>
              AMI SCIENTIFIC
            </h2>
            <h3 className="text-lg font-bold mb-4" style={{ color: '#0f172a' }}>
              Laporan Laba Rugi
            </h3>
            <p className="text-sm" style={{ color: '#64748b' }}>
              Periode: {period === 'monthly' ? 'Maret 2026' : 'Tahun 2026'}
            </p>
          </div>
        </div>

        {/* Income Section */}
        <div
          className="shadow-sm rounded-lg mb-6"
          style={{ backgroundColor: '#ffffff' }}
        >
          <div className="p-6">
            <h4 className="font-bold mb-4" style={{ color: '#0f172a' }}>
              PENDAPATAN
            </h4>
            <div className="space-y-2">
              {ACCOUNT_STRUCTURE.income.map((acc) => (
                <div
                  key={acc.code}
                  className="flex items-center justify-between py-2"
                  style={{ borderBottom: '1px solid #e2e8f0' }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="text-sm font-mono"
                      style={{ color: '#64748b' }}
                    >
                      {acc.code}
                    </span>
                    <span className="font-bold" style={{ color: '#0f172a' }}>
                      {acc.name}
                    </span>
                  </div>
                  <span className="font-bold" style={{ color: '#059669' }}>
                    {formatCurrency(acc.balance)}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="flex items-center justify-between mt-4 pt-4"
              style={{
                borderTop: '2px solid #059669',
                backgroundColor: '#f0fdf4',
              }}
            >
              <span className="font-bold" style={{ color: '#0f172a' }}>
                Total Pendapatan
              </span>
              <div className="text-right">
                <span className="text-2xl font-extrabold" style={{ color: '#059669' }}>
                  {formatCurrency(totalIncome)}
                </span>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  100%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* COGS Section */}
        <div
          className="shadow-sm rounded-lg mb-6"
          style={{ backgroundColor: '#ffffff' }}
        >
          <div className="p-6">
            <h4 className="font-bold mb-4" style={{ color: '#0f172a' }}>
              HARGA POKOK PENJUALAN (HPP)
            </h4>
            <div className="space-y-2">
              {ACCOUNT_STRUCTURE.cogs.map((acc) => (
                <div
                  key={acc.code}
                  className="flex items-center justify-between py-2"
                  style={{ borderBottom: '1px solid #e2e8f0' }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="text-sm font-mono"
                      style={{ color: '#64748b' }}
                    >
                      {acc.code}
                    </span>
                    <span className="font-bold" style={{ color: '#0f172a' }}>
                      {acc.name}
                    </span>
                  </div>
                  <span className="font-bold" style={{ color: '#dc2626' }}>
                    {formatCurrency(acc.balance)}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="flex items-center justify-between mt-4 pt-4"
              style={{
                borderTop: '2px solid #dc2626',
                backgroundColor: '#fef2f2',
              }}
            >
              <span className="font-bold" style={{ color: '#0f172a' }}>
                Total HPP
              </span>
              <div className="text-right">
                <span className="text-2xl font-extrabold" style={{ color: '#dc2626' }}>
                  {formatCurrency(totalCOGS)}
                </span>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  {formatPercent(totalCOGS, totalIncome)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Gross Profit */}
        <div
          className="shadow-sm rounded-lg mb-6"
          style={{ backgroundColor: '#eff6ff' }}
        >
          <div className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold" style={{ color: '#0f172a' }}>
                LABA KOTOR
              </span>
              <div className="text-right">
                <span className="text-3xl font-extrabold" style={{ color: '#2563eb' }}>
                  {formatCurrency(grossProfit)}
                </span>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  {formatPercent(grossProfit, totalIncome)} margin
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Expenses Section */}
        <div
          className="shadow-sm rounded-lg mb-6"
          style={{ backgroundColor: '#ffffff' }}
        >
          <div className="p-6">
            <h4 className="font-bold mb-4" style={{ color: '#0f172a' }}>
              BEBAN OPERASIONAL
            </h4>
            <div className="space-y-2">
              {ACCOUNT_STRUCTURE.expenses.map((acc) => (
                <div
                  key={acc.code}
                  className="flex items-center justify-between py-2"
                  style={{ borderBottom: '1px solid #e2e8f0' }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="text-sm font-mono"
                      style={{ color: '#64748b' }}
                    >
                      {acc.code}
                    </span>
                    <span className="font-bold" style={{ color: '#0f172a' }}>
                      {acc.name}
                    </span>
                  </div>
                  <span className="font-bold" style={{ color: '#dc2626' }}>
                    {formatCurrency(acc.balance)}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="flex items-center justify-between mt-4 pt-4"
              style={{
                borderTop: '2px solid #dc2626',
                backgroundColor: '#fef2f2',
              }}
            >
              <span className="font-bold" style={{ color: '#0f172a' }}>
                Total Beban Operasional
              </span>
              <div className="text-right">
                <span className="text-2xl font-extrabold" style={{ color: '#dc2626' }}>
                  {formatCurrency(totalExpenses)}
                </span>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  {formatPercent(totalExpenses, totalIncome)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Net Income */}
        <div
          className={`shadow-sm rounded-lg ${netIncome >= 0 ? 'bg-green-50' : 'bg-red-50'}`}
          style={{ backgroundColor: netIncome >= 0 ? '#f0fdf4' : '#fef2f2' }}
        >
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <TrendingUp
                  className="h-8 w-8 mb-2"
                  style={{ color: netIncome >= 0 ? '#16a34a' : '#dc2626' }}
                />
                <span className="text-2xl font-bold" style={{ color: '#0f172a' }}>
                  LABA BERSIH
                </span>
              </div>
              <div className="text-right">
                <span
                  className={`text-4xl font-extrabold ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}
                  style={{ color: netIncome >= 0 ? '#16a34a' : '#dc2626' }}
                >
                  {formatCurrency(netIncome)}
                </span>
                <p className="text-sm" style={{ color: '#64748b' }}>
                  {formatPercent(netIncome, totalIncome)} net margin
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {/* Gross Margin */}
          <div
            className="shadow-sm rounded-lg"
            style={{ backgroundColor: '#ffffff' }}
          >
            <div className="p-6">
              <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>
                Gross Margin
              </p>
              <p className="text-2xl font-extrabold" style={{ color: '#059669' }}>
                {formatPercent(grossProfit, totalIncome)}
              </p>
              <p className="text-sm" style={{ color: '#64748b' }}>
                {formatCurrency(grossProfit)}
              </p>
            </div>
          </div>

          {/* Operating Margin */}
          <div
            className="shadow-sm rounded-lg"
            style={{ backgroundColor: '#ffffff' }}
          >
            <div className="p-6">
              <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>
                Operating Margin
              </p>
              <p className="text-2xl font-extrabold" style={{ color: '#2563eb' }}>
                {formatPercent(netIncome, totalIncome)}
              </p>
              <p className="text-sm" style={{ color: '#64748b' }}>
                {formatCurrency(netIncome)}
              </p>
            </div>
          </div>

          {/* Expense Ratio */}
          <div
            className="shadow-sm rounded-lg"
            style={{ backgroundColor: '#ffffff' }}
          >
            <div className="p-6">
              <p className="text-sm font-bold mb-2" style={{ color: '#64748b' }}>
                Expense Ratio
              </p>
              <p className="text-2xl font-extrabold" style={{ color: '#dc2626' }}>
                {formatPercent(totalExpenses, totalIncome)}
              </p>
              <p className="text-sm" style={{ color: '#64748b' }}>
                {formatCurrency(totalExpenses)}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
